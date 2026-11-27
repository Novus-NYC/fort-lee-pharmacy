"use client"

import Image from "next/image"
import { useEffect, useId, useRef, useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { useContactForm, contactFormCopy, type ContactField } from "@/lib/hooks/use-contact-form"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus, formatHoursRange } from "@/lib/store-hours"

const fieldClass =
  "min-h-12 w-full rounded-[8px] border-2 border-[var(--color-navy)] bg-white px-3 py-[10px] text-base font-normal text-[#0b1220] focus:border-[var(--color-blue)] focus:outline-none focus:ring-[3px] focus:ring-[#1E3FA8]/20 aria-[invalid=true]:border-[var(--color-alert)]"

function PinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-9 w-9 text-[var(--color-red)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export default function ContactSection({
  hideHeading = false,
}: {
  /** The Contact page already has its own headline above this section. */
  hideHeading?: boolean
}) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const formId = useId()
  const headingId = useId()
  const form = useContactForm(formId, language)
  const hoursStatus = useStoreHoursStatus()
  const statusText = describeStoreStatus(hoursStatus, language)
  const mapBoxRef = useRef<HTMLDivElement>(null)
  const [mapRequested, setMapRequested] = useState(false)
  const [mapLoaded, setMapLoaded] = useState(false)
  // With the section headline hidden (Contact page), subheadings move up a
  // level so the page goes h1 then h2, with no skipped level.
  const Subheading = hideHeading ? "h2" : "h3"

  // Load the map when its box comes within 300px of the screen.
  useEffect(() => {
    const box = mapBoxRef.current
    if (!box) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapRequested(true)
          observer.disconnect()
        }
      },
      { rootMargin: "300px 0px" },
    )

    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  const label = (field: ContactField, en: string, ko: string) => {
    const props = form.fieldProps(field)
    return (
      <label htmlFor={props.id} className="text-[14px] font-bold">
        {isEnglish ? en : ko}
        {props.required && (
          <span aria-hidden="true" className="text-[var(--color-alert)]">
            {" "}*
          </span>
        )}
      </label>
    )
  }

  const error = (field: ContactField) => {
    const message = form.errorFor(field)
    return message ? (
      <p id={form.errorId(field)} className="text-[14px] font-semibold text-[var(--color-alert)]">
        {message}
      </p>
    ) : null
  }

  return (
    <section
      id={hideHeading ? "contact-page-contact" : "contact-home"}
      aria-labelledby={hideHeading ? undefined : headingId}
      aria-label={
        hideHeading
          ? isEnglish
            ? "Contact details and message form"
            : "연락처와 문의 양식"
          : undefined
      }
      className="bg-[var(--color-blue)] py-11 text-white"
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-[1fr_1.15fr] items-start gap-x-10 gap-y-6 px-[22px] max-[820px]:grid-cols-1">
        <div className="min-w-0">
          {!hideHeading && (
            <h2
              id={headingId}
              className="mb-[14px] text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.05]"
              style={{
                fontFamily: isEnglish
                  ? "var(--font-display)"
                  : "var(--font-korean)",
              }}
            >
              {isEnglish
                ? "Questions about a prescription? Stop by or write."
                : "처방전이 궁금하세요? 방문하거나 문의하세요."}
            </h2>
          )}

          <address className="mb-[10px] not-italic text-[19px] font-semibold">
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              {siteData.address.street}
              <br />
              {siteData.address.city}, {siteData.address.state}{" "}
              {siteData.address.postalCode}
            </a>
          </address>

          <p className="mb-[10px]">
            <a className="underline underline-offset-2" href={siteData.phone.href}>
              {siteData.phone.display}
            </a>
            <br />
            {isEnglish ? "Fax" : "팩스"} {siteData.fax.display}
            <br />
            <a
              className="underline underline-offset-2"
              href={`mailto:${siteData.email}`}
            >
              {siteData.email}
            </a>
          </p>

          <p className="mt-5 flex items-start gap-2 font-semibold">
            <span
              aria-hidden="true"
              className={`mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full ${
                statusText.state === "open"
                  ? "bg-green-400"
                  : statusText.state === "closed"
                    ? "bg-[var(--color-coral)]"
                    : "bg-white/40"
              }`}
            />
            {statusText.summary}
          </p>

          <dl className="mt-3 border-t border-white/25">
            {siteData.hours.map((hours) => {
              const isToday =
                hoursStatus !== null && hours.days.includes(hoursStatus.today)

              return (
                <div
                  key={hours.label.en}
                  className={`flex justify-between gap-3 border-b border-white/25 py-[9px] ${
                    isToday ? "font-bold" : ""
                  }`}
                >
                  <dt>
                    {hours.label[language]}
                    {isToday && (
                      <span className="ml-2 rounded-[4px] bg-white/15 px-1.5 py-0.5 text-[13px]">
                        {isEnglish ? "Today" : "오늘"}
                      </span>
                    )}
                  </dt>
                  <dd className="m-0 text-right">
                    {formatHoursRange(hours, language)}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>

        <div className="min-w-0 rounded-[6px] bg-[var(--color-paper)] p-[22px] text-[var(--color-navy)]">
          {/* noValidate: the shared hook shows messages in the page's
              language; `required` still tells screen readers which fields
              are needed. */}
          <form noValidate onSubmit={form.handleSubmit} className="grid gap-[14px]">
            <div>
              <Subheading
                className="mb-1 text-[30px] font-extrabold leading-tight"
                style={{
                  fontFamily: isEnglish
                    ? "var(--font-display)"
                    : "var(--font-korean)",
                }}
              >
                {isEnglish ? "Send us a message" : "메시지 보내기"}
              </Subheading>
              <p className="text-[14px] text-[#0A1230]/75">
                {contactFormCopy.requiredNote[language]}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-[14px] max-[820px]:grid-cols-1">
              <div className="grid gap-1">
                {label("name", "Name", "이름")}
                <input type="text" autoComplete="name" className={fieldClass} {...form.fieldProps("name")} />
                {error("name")}
              </div>
              <div className="grid gap-1">
                {label("phone", "Phone", "전화번호")}
                <input type="tel" autoComplete="tel" className={fieldClass} {...form.fieldProps("phone")} />
                {error("phone")}
              </div>
            </div>

            <div className="grid gap-1">
              {label("email", "Email", "이메일")}
              <input type="email" autoComplete="email" className={fieldClass} {...form.fieldProps("email")} />
              {error("email")}
            </div>

            <div className="grid gap-1">
              {label("message", "How can we help?", "무엇을 도와드릴까요?")}
              <textarea
                rows={4}
                className={`${fieldClass} min-h-[110px] resize-y`}
                {...form.fieldProps("message")}
              />
              {error("message")}
            </div>

            <p className="text-[14px] text-[#0A1230]/75">
              {contactFormCopy.healthNote[language]}
            </p>

            <div>
              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-[6px] bg-[var(--color-yellow)] px-5 py-[11px] text-[15px] font-bold text-[var(--color-navy)] hover:brightness-95"
              >
                {isEnglish ? "Send message" : "보내기"}
              </button>

              {/* Always rendered, so screen readers announce new messages. */}
              <div role="status" className="mt-3 text-[15px] font-semibold">
                {form.statusMessage && (
                  <p
                    className={
                      form.status === "invalid"
                        ? "text-[var(--color-alert)]"
                        : form.status === "sent"
                          ? "text-[#1f6b3a]"
                          : "text-[var(--color-navy)]"
                    }
                  >
                    {form.statusMessage}
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>

        <div className="col-span-2 min-w-0 max-[820px]:col-span-1">
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <Subheading className="text-lg font-bold">
              {isEnglish ? "Find us" : "오시는 길"}
            </Subheading>
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-2"
            >
              {isEnglish ? "Open in Google Maps" : "Google 지도에서 열기"}
            </a>
          </div>
          <div className="grid gap-4 min-[821px]:grid-cols-[280px_minmax(0,1fr)]">
            {/* The real storefront, so visitors recognize it from the street. */}
            <figure className="relative m-0 h-[220px] overflow-hidden rounded-[12px] min-[821px]:h-[380px]">
              <Image
                src={siteData.storefrontImage}
                alt={
                  isEnglish
                    ? "Fort Lee Pharmacy's storefront on Lemoine Avenue: the blue Pharmacy awning, with neon 약 and Free Delivery signs in the window"
                    : "르무안 애비뉴의 포트리 약국 외관: 파란 PHARMACY 차양과 창문의 네온 '약', 무료 배달 간판"
                }
                fill
                sizes="(max-width: 820px) calc(100vw - 44px), 280px"
                className="object-cover object-[50%_32%]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-[#0A1230]/85 px-3 py-2 text-[14px] font-semibold text-white">
                {isEnglish
                  ? "Look for the blue awning and the red 약 sign."
                  : "파란 차양과 빨간 '약' 간판을 찾으세요."}
              </figcaption>
            </figure>

            {/* The pin and address show until the map has loaded, so the box
                never looks empty or broken. The iframe is only created once the
                box nears the screen (after React is running), so its load event
                is never missed. */}
            <div
              ref={mapBoxRef}
              className="relative h-[380px] min-h-[300px] overflow-hidden rounded-[12px] bg-[var(--color-paper)] text-[var(--color-navy)] max-[820px]:h-[340px]"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,#f3efe6_0_14px,#ece6da_14px_28px)] p-6 text-center">
                <PinIcon />
                <p className="font-bold">{siteData.name[language]}</p>
                <p className="text-[15px]">
                  {siteData.address.street}, {siteData.address.city},{" "}
                  {siteData.address.state} {siteData.address.postalCode}
                </p>
              </div>
              {mapRequested && (
                <iframe
                  title={
                    isEnglish
                      ? "Google Maps showing Fort Lee Pharmacy at 1562 Lemoine Avenue"
                      : "1562 Lemoine Avenue 포트리 약국 위치 Google 지도"
                  }
                  src={siteData.mapEmbedUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  onLoad={() => setMapLoaded(true)}
                  className={`relative h-full w-full border-0 transition-opacity duration-500 motion-reduce:transition-none ${
                    mapLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
