"use client"

import PinIcon from "@/lib/components/icons/pin-icon"
import PharmacyStorefrontIllustration from "@/lib/components/illustrations/pharmacy-storefront-illustration"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import { useLanguage } from "@/lib/language-context"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus } from "@/lib/store-hours"

export default function HomeHero() {
  const { language } = useLanguage()
  const storeStatus = useStoreHoursStatus()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const statusText = describeStoreStatus(storeStatus, language)

  const headline = {
    en: "Your neighborhood pharmacy, in your language.",
    ko: "우리 동네 약국, 우리말로 편하게.",
  }

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden bg-[var(--color-navy)] pb-14 pt-10 min-[821px]:pb-20 min-[821px]:pt-[86px]"
    >
      {/* Soft light slowly drifting behind the hero (it stays still for
          reduced-motion users; see globals.css). */}
      <div aria-hidden="true" className="hero-aurora absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-[44px] px-6 max-[820px]:grid-cols-1 max-[820px]:gap-8">
        <div>
          <h1
            id="home-hero-heading"
            className="text-balance text-[clamp(36px,4.9vw,68px)] font-black leading-none"
            style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
          >
            {headline[language]}
          </h1>
          {/* The same line in the other language, for bilingual visitors. */}
          <p
            lang={otherLanguage}
            className={`mt-3 text-[#BCD0FF] ${
              isEnglish ? "text-[clamp(18px,2vw,22px)] font-medium" : "text-[clamp(20px,2.2vw,26px)] font-extrabold"
            }`}
            style={{ fontFamily: isEnglish ? "var(--font-korean)" : "var(--font-display)" }}
          >
            {headline[otherLanguage]}
          </p>
          <p className="mb-[26px] mt-[18px] max-w-[46ch] text-[18px] leading-[1.55] text-[#DFE5F5]">
            {isEnglish
              ? "Prescriptions, walk-in vaccines and medical supplies, with Korean and English service on Lemoine Avenue."
              : "처방전, 예약 없는 예방접종, 의료용품까지. 르무안 애비뉴에서 한국어와 영어로 모십니다."}
          </p>
          <div className="flex flex-wrap gap-3 max-[420px]:flex-col">
            <a
              href={siteData.phone.href}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-small)] border-2 border-[var(--color-yellow)] bg-[var(--color-yellow)] px-5 py-[11px] text-[15px] font-bold text-[var(--color-navy)] no-underline hover:brightness-95 max-[420px]:w-full"
            >
              <PhoneIcon />
              {isEnglish ? "Call the pharmacy" : "전화하기"}
            </a>
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-small)] border-2 border-white/90 bg-transparent px-5 py-[11px] text-[15px] font-bold text-white no-underline hover:bg-white/10 max-[420px]:w-full"
            >
              <PinIcon />
              {isEnglish ? "Get directions" : "길찾기"}
            </a>
          </div>

          {/* Live status right under the actions it affects: call or come by. */}
          <p role="status" className="mt-5 flex items-center gap-2 text-[16px] font-semibold text-white">
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                statusText.state === "open"
                  ? "bg-[#2F9E5B] shadow-[0_0_0_4px_#2F9E5B40]"
                  : statusText.state === "closed"
                    ? "bg-[#E05A4F] shadow-[0_0_0_4px_#E05A4F40]"
                    : "bg-white/40"
              }`}
            />
            <b
              className={`font-extrabold ${
                statusText.state === "open" ? "text-[#9EE6B9]" : statusText.state === "closed" ? "text-[#FFB3AB]" : ""
              }`}
            >
              {statusText.headline}
            </b>
            {/* Leading space keeps "Open now · Until…" spaced for screen
                readers; the flex gap handles it visually. */}
            {statusText.detail && <span className="text-[#DFE5F5]">{` · ${statusText.detail}`}</span>}
          </p>
        </div>

        <figure className="relative mx-auto w-[60%] max-w-[460px] rotate-[1.5deg] min-[821px]:w-full">
          {/* Neon light spilling from the window; dims with the sign when closed. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 inset-y-[-12%] -z-10 bg-[radial-gradient(closest-side,rgba(255,77,109,0.26),rgba(30,63,168,0.2)_55%,transparent)] blur-2xl transition-opacity duration-300"
            style={{ opacity: statusText.state === "open" ? 1 : 0.4 }}
          />
          <PharmacyStorefrontIllustration
            status={statusText.state}
            signLabel={statusText.state === "unknown" ? "" : statusText.label}
          />
        </figure>
      </div>
    </section>
  )
}
