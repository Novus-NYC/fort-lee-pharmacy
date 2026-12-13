"use client"

import { useId } from "react"
import { contactFormCopy, useContactForm, type ContactField } from "@/lib/hooks/use-contact-form"
import { useLanguage } from "@/lib/language-context"

const fieldClass =
  "w-full rounded-md border-[1.5px] border-[#B9B2A4] bg-white px-[13px] py-[11px] text-ink focus:border-blue focus:shadow-[0_0_0_3px_#1E3FA833] focus:outline-none aria-[invalid=true]:border-alert"

/*
 * The message form (homepage and Contact page). Validation and messages come
 * from the shared hook, in the page's language.
 */
export default function ContactForm({
  headingAs: Heading = "h3",
  headingId,
}: {
  /** "h2" when the form starts its own section, "h3" inside another. */
  headingAs?: "h2" | "h3"
  headingId?: string
}) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const form = useContactForm(useId(), language)

  const label = (field: ContactField, en: string, ko: string) => {
    const props = form.fieldProps(field)
    return (
      <label htmlFor={props.id} className="mb-1.5 mt-3.5 block text-[15px] font-semibold">
        {isEnglish ? en : ko}
        {props.required && (
          <span aria-hidden="true" className="text-alert">
            {" "}*
          </span>
        )}
      </label>
    )
  }

  const error = (field: ContactField) => {
    const message = form.errorFor(field)
    return message ? (
      <p id={form.errorId(field)} className="mt-1.5 text-[14px] font-semibold text-alert">
        {message}
      </p>
    ) : null
  }

  return (
    // noValidate: messages come from the shared hook in the page's language;
    // `required` still tells screen readers what's needed.
    <form noValidate onSubmit={form.handleSubmit}>
      <Heading
        id={headingId}
        className={isEnglish ? "text-[32px] font-black leading-none" : "text-[24px] font-bold"}
        style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
      >
        {isEnglish ? "Send us a message" : "메시지 보내기"}
      </Heading>
      <p className="mb-1 mt-2 text-[15px] text-muted">{contactFormCopy.requiredNote[language]}</p>

      <div className="grid grid-cols-2 gap-x-3.5 max-[560px]:grid-cols-1">
        <div>
          {label("name", "Name", "이름")}
          <input type="text" autoComplete="name" className={fieldClass} {...form.fieldProps("name")} />
          {error("name")}
        </div>
        <div>
          {label("phone", "Phone", "전화번호")}
          <input type="tel" autoComplete="tel" className={fieldClass} {...form.fieldProps("phone")} />
          {error("phone")}
        </div>
      </div>
      {label("email", "Email", "이메일")}
      <input type="email" autoComplete="email" className={fieldClass} {...form.fieldProps("email")} />
      {error("email")}
      {label("message", "How can we help?", "무엇을 도와드릴까요?")}
      <textarea rows={4} className={`${fieldClass} resize-y`} {...form.fieldProps("message")} />
      {error("message")}

      <p className="mt-2.5 text-[14px] text-muted">{contactFormCopy.healthNote[language]}</p>
      <button
        type="submit"
        className="mt-[18px] inline-flex min-h-12 w-full items-center justify-center rounded-md border-2 border-action-edge bg-action font-bold text-ink hover:bg-action-hover"
      >
        {isEnglish ? "Send message" : "보내기"}
      </button>
      {/* Always rendered, so screen readers announce new messages. */}
      <div role="status" className="mt-3.5 font-semibold">
        {form.statusMessage && (
          <p className={form.status === "invalid" ? "text-alert" : form.status === "sent" ? "text-ok" : "text-ink"}>
            {form.statusMessage}
          </p>
        )}
      </div>
    </form>
  )
}
