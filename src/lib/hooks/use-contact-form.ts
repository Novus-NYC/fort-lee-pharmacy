"use client"

import { useState, type FormEvent } from "react"
import { siteData, type BilingualText, type Language } from "@/lib/site-data"

export type ContactField = "name" | "phone" | "email" | "message"

export type ContactFormStatus =
  /** Nothing submitted yet. */
  | "idle"
  /** Submitted with missing or invalid fields. */
  | "invalid"
  /** Valid, but online sending is not connected yet (see sendContactMessage). */
  | "unavailable"
  /** Sent successfully. */
  | "sent"

type ContactValues = Record<ContactField, string>
type ContactErrors = Partial<Record<ContactField, string>>

/** Fields that get the `required` attribute. Phone or email is also needed. */
export const requiredContactFields: readonly ContactField[] = ["name", "message"]

const fieldOrder: readonly ContactField[] = ["name", "phone", "email", "message"]

export const contactFormCopy = {
  requiredNote: {
    en: "* Required. Include a phone number or email so we can reply.",
    ko: "* 필수 항목입니다. 답변받으실 전화번호 또는 이메일을 남겨 주세요.",
  },
  // These messages go to an email inbox, so keep health details out of them.
  healthNote: {
    en: "Please don’t include prescription or health details here. Call us instead.",
    ko: "처방이나 건강 관련 내용은 적지 마시고 전화로 문의해 주세요.",
  },
} satisfies Record<string, BilingualText>

const errorCopy = {
  name: { en: "Add your name.", ko: "이름을 입력해 주세요." },
  contact: {
    en: "Add a phone number or email so we can reply.",
    ko: "답장을 받을 전화번호나 이메일을 입력해 주세요.",
  },
  email: {
    en: "Check the email address, for example name@example.com.",
    ko: "이메일 주소를 확인해 주세요. 예: name@example.com",
  },
  message: { en: "Tell us how we can help.", ko: "문의 내용을 입력해 주세요." },
} satisfies Record<string, BilingualText>

function statusCopy(status: ContactFormStatus, language: Language) {
  const isEnglish = language === "en"

  switch (status) {
    case "invalid":
      return isEnglish
        ? "Please fix the highlighted fields."
        : "표시된 항목을 확인해 주세요."
    case "unavailable":
      return isEnglish
        ? `Online messages aren’t connected yet. Please call ${siteData.phone.display}.`
        : `온라인 메시지는 아직 준비 중입니다. ${siteData.phone.display}로 전화해 주세요.`
    case "sent":
      return isEnglish
        ? "Thanks, your message was sent. We’ll be in touch soon."
        : "메시지가 전송되었습니다. 곧 연락드리겠습니다."
    default:
      return ""
  }
}

function validate(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const trimmed = Object.fromEntries(
    fieldOrder.map((field) => [field, values[field].trim()]),
  ) as ContactValues

  if (!trimmed.name) errors.name = "name"
  if (!trimmed.phone && !trimmed.email) {
    errors.phone = "contact"
    errors.email = "contact"
  } else if (trimmed.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
    errors.email = "email"
  }
  if (!trimmed.message) errors.message = "message"

  return errors
}

/**
 * Sends a valid message. Returns false while no sending service is set up,
 * which shows the "please call us" message instead of pretending it was sent.
 * Replace this once the mentor picks a service (e.g. a server action + Resend).
 */
async function sendContactMessage(values: ContactValues): Promise<boolean> {
  void values
  return false
}

/**
 * Shared contact form behaviour for any form markup.
 * Give each input `{...fieldProps("name")}` and render `errorFor("name")`.
 */
export function useContactForm(formId: string, language: Language) {
  const [errorKeys, setErrorKeys] = useState<ContactErrors>({})
  const [status, setStatus] = useState<ContactFormStatus>("idle")

  const errorId = (field: ContactField) => `${formId}-${field}-error`
  const errorFor = (field: ContactField) => {
    const key = errorKeys[field] as keyof typeof errorCopy | undefined
    return key ? errorCopy[key][language] : undefined
  }

  const fieldProps = (field: ContactField) => {
    const hasError = Boolean(errorKeys[field])
    return {
      id: `${formId}-${field}`,
      name: field,
      required: requiredContactFields.includes(field),
      "aria-invalid": hasError || undefined,
      "aria-describedby": hasError ? errorId(field) : undefined,
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(
      fieldOrder.map((field) => [field, String(data.get(field) ?? "")]),
    ) as ContactValues

    const errors = validate(values)
    setErrorKeys(errors)

    const firstInvalid = fieldOrder.find((field) => errors[field])
    if (firstInvalid) {
      setStatus("invalid")
      const element = form.elements.namedItem(firstInvalid)
      if (element instanceof HTMLElement) element.focus()
      return
    }

    const sent = await sendContactMessage(values)
    setStatus(sent ? "sent" : "unavailable")
    if (sent) form.reset()
  }

  return {
    status,
    statusMessage: statusCopy(status, language),
    fieldProps,
    errorFor,
    errorId,
    handleSubmit,
  }
}
