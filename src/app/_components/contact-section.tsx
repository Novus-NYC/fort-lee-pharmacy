"use client"

import Image from "next/image"
import { useEffect, useId, useRef, useState } from "react"
import PinIcon from "@/lib/components/icons/pin-icon"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { useContactForm, contactFormCopy, type ContactField } from "@/lib/hooks/use-contact-form"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus, formatHoursRange } from "@/lib/store-hours"

const fieldClass =
  "min-h-12 w-full rounded-[6px] border-[1.5px] border-[#B9B2A4] bg-white px-[13px] py-[11px] text-base font-normal text-[var(--color-navy)] focus:border-[var(--color-blue)] focus:outline-none focus:ring-[3px] focus:ring-[#1E3FA8]/20 aria-[invalid=true]:border-[var(--color-alert)]"

const factLink = "underline decoration-[#0A1230]/30 underline-offset-[3px] hover:text-[var(--color-blue)] hover:decoration-current"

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
      <label htmlFor={props.id} className="text-[15px] font-semibold">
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

  const facts = [
    {
      term: isEnglish ? "Address" : "주소",
      value: (
        <a href={siteData.mapUrl} target="_blank" rel="noreferrer" className={factLink}>
          {siteData.address.street}, {siteData.address.city}, {siteData.address.state}{" "}
          {siteData.address.postalCode}
        </a>
      ),
    },
    {
      term: isEnglish ? "Phone" : "전화",
      value: (
        <a href={siteData.phone.href} className={factLink}>
          {siteData.phone.display}
        </a>
      ),
    },
    { term: isEnglish ? "Fax" : "팩스", value: siteData.fax.display },
    {
      term: isEnglish ? "Email" : "이메일",
      value: (
        <a href={`mailto:${siteData.email}`} className={`${factLink} break-words`}>
          {siteData.email}
        </a>
      ),
    },
  ]

  return (
    <section
      id={hideHeading ? "contact-page-contact" : "contact-home"}
      aria-labelledby={hideHeading ? undefined : headingId}
      aria-label={hideHeading ? (isEnglish ? "Contact details and message form" : "연락처와 문의 양식") : undefined}
      className="bg-[var(--color-paper)] py-[72px] text-[var(--color-navy)] max-[820px]:py-14"
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 items-start gap-14 px-[22px] max-[820px]:grid-cols-1 max-[820px]:gap-10">
        <div className="min-w-0">
          {!hideHeading && (
            <SectionHeading
              id={headingId}
              label={{ en: "Visit or write", ko: "방문 · 문의" }}
              title={{
                en: "Questions about a prescription? Stop by or write.",
                ko: "처방전이 궁금하세요? 방문하거나 문의하세요.",
              }}
              tone="dark"
            />
          )}

          {/* On the Contact page the big heading is hidden, so the details get
              a small title, lined up with the form's title on desktop. */}
          {hideHeading && (
            <Subheading
              className="text-[26px] font-extrabold min-[821px]:mt-[31px]"
              style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
            >
              {isEnglish ? "Reach us" : "연락처"}
            </Subheading>
          )}

          {/* Label / value rows. */}
          <dl className={`border-t border-[#D9D2C3] ${hideHeading ? "mt-4" : "mt-7"}`}>
            {facts.map((fact) => (
              <div
                key={fact.term}
                className="grid grid-cols-[110px_minmax(0,1fr)] gap-3.5 border-b border-[#D9D2C3] py-3 max-[560px]:grid-cols-1 max-[560px]:gap-0.5"
              >
                <dt
                  className={`pt-0.5 text-[13px] font-bold text-[#4D5571] ${isEnglish ? "uppercase tracking-[0.1em]" : ""}`}
                >
                  {fact.term}
                </dt>
                <dd className="m-0 min-w-0 font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>

        </div>

        <div className="min-w-0 rounded-[10px] border border-[#D9D2C3] bg-white p-[30px] max-[560px]:p-5">
          {/* noValidate: the shared hook shows messages in the page's
              language; `required` still tells screen readers which fields
              are needed. */}
          <form noValidate onSubmit={form.handleSubmit} className="grid gap-[14px]">
            <div>
              <Subheading
                className="mb-1 text-[32px] font-extrabold leading-tight"
                style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
              >
                {isEnglish ? "Send us a message" : "메시지 보내기"}
              </Subheading>
              <p className="text-[15px] text-[#4D5571]">{contactFormCopy.requiredNote[language]}</p>
            </div>

            <div className="grid grid-cols-2 gap-[14px] max-[560px]:grid-cols-1">
              <div className="grid gap-1.5">
                {label("name", "Name", "이름")}
                <input type="text" autoComplete="name" className={fieldClass} {...form.fieldProps("name")} />
                {error("name")}
              </div>
              <div className="grid gap-1.5">
                {label("phone", "Phone", "전화번호")}
                <input type="tel" autoComplete="tel" className={fieldClass} {...form.fieldProps("phone")} />
                {error("phone")}
              </div>
            </div>

            <div className="grid gap-1.5">
              {label("email", "Email", "이메일")}
              <input type="email" autoComplete="email" className={fieldClass} {...form.fieldProps("email")} />
              {error("email")}
            </div>

            <div className="grid gap-1.5">
              {label("message", "How can we help?", "무엇을 도와드릴까요?")}
              <textarea rows={4} className={`${fieldClass} min-h-[110px] resize-y`} {...form.fieldProps("message")} />
              {error("message")}
            </div>

            <p className="text-[14px] text-[#4D5571]">{contactFormCopy.healthNote[language]}</p>

            <div>
              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-[6px] border-2 border-[var(--color-yellow)] bg-[var(--color-yellow)] px-5 font-bold text-[var(--color-navy)] hover:brightness-95"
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
                          ? "text-[#1F7A45]"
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

        {/* Find us: the real storefront and the map. */}
        <div className="col-span-2 min-w-0 border-t border-[#D9D2C3] pt-10 max-[820px]:col-span-1">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <Subheading
              className="text-[26px] font-extrabold"
              style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
            >
              {isEnglish ? "Find us" : "오시는 길"}
            </Subheading>
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 font-bold text-[var(--color-blue)] underline-offset-4 hover:underline"
            >
              {isEnglish ? "Open in Google Maps" : "Google 지도에서 열기"}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          {/* Photo on the left; hours and a shorter map stacked on the right.
              The photo stretches to the height of that stack. */}
          <div className="grid gap-4 min-[821px]:grid-cols-[280px_minmax(0,1fr)]">
            {/* The real storefront, so visitors recognize it from the street. */}
            <figure className="relative m-0 h-[260px] overflow-hidden rounded-[10px] min-[821px]:h-auto min-[821px]:min-h-[320px]">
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
                {isEnglish ? "Look for the blue awning and the red 약 sign." : "파란 차양과 빨간 '약' 간판을 찾으세요."}
              </figcaption>
            </figure>

            <div className="grid min-w-0 content-start gap-4">
              {/* Hours card: live status on top, today's row marked. */}
              <div className="rounded-[8px] border border-[#D9D2C3] bg-white px-6 pb-2 pt-5 max-[560px]:px-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-[#D9D2C3] pb-3">
                  <p
                    className={`text-[13px] font-bold text-[var(--color-blue)] ${isEnglish ? "uppercase tracking-[0.14em]" : "text-[14px]"}`}
                  >
                    {isEnglish ? "Hours" : "영업시간"}
                  </p>
                  {statusText.state !== "unknown" && (
                    <p
                      className={`flex items-center gap-2.5 text-[15px] font-bold ${
                        statusText.state === "open" ? "text-[#1F7A45]" : "text-[#A3271F]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 rounded-full ${
                          statusText.state === "open"
                            ? "bg-[#2F9E5B] shadow-[0_0_0_4px_#2F9E5B2E]"
                            : "bg-[#C0392B] shadow-[0_0_0_4px_#C0392B2E]"
                        }`}
                      />
                      {statusText.summary}
                    </p>
                  )}
                </div>
                <dl className="tabular-nums">
                  {siteData.hours.map((hours) => {
                    const isToday = hoursStatus !== null && hours.days.includes(hoursStatus.today)
                    return (
                      <div
                        key={hours.label.en}
                        className="flex justify-between gap-3 border-t border-[#D9D2C3] py-3 text-[#4D5571] first:border-t-0"
                      >
                        <dt className={isToday ? "font-bold text-[var(--color-blue)]" : ""}>
                          {hours.label[language]}
                          {isToday && <span> · {isEnglish ? "Today" : "오늘"}</span>}
                        </dt>
                        <dd className="m-0 font-semibold text-[var(--color-navy)]">{formatHoursRange(hours, language)}</dd>
                      </div>
                    )
                  })}
                </dl>
              </div>
              {/* The pin and address show until the map has loaded, so the box
                  never looks empty or broken. The iframe is only created once the
                  box nears the screen (after React is running), so its load event
                  is never missed. */}
              <div
                ref={mapBoxRef}
                className="relative h-[210px] overflow-hidden rounded-[10px] border border-[#D9D2C3] bg-white max-[820px]:h-[240px]"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,#f3efe6_0_14px,#fffdf9_14px_28px)] p-6 text-center">
                  <PinIcon className="h-9 w-9 text-[var(--color-red)]" />
                  <p className="font-bold">{siteData.name[language]}</p>
                  <p className="text-[15px]">
                    {siteData.address.street}, {siteData.address.city}, {siteData.address.state}{" "}
                    {siteData.address.postalCode}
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
      </div>
    </section>
  )
}
