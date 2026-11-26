"use client"

import Link from "next/link"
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
  const statusText = describeStoreStatus(storeStatus, language)

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="bg-[var(--color-navy)] pb-14 pt-10 min-[821px]:pb-20 min-[821px]:pt-[86px]"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-[44px] px-6 max-[820px]:grid-cols-1 max-[820px]:gap-8">
        <div>
          <h1
            id="home-hero-heading"
            className="text-balance text-[clamp(36px,4.9vw,68px)] font-black leading-none"
            style={{
              fontFamily: isEnglish
                ? "var(--font-display)"
                : "var(--font-korean)",
            }}
          >
            {isEnglish
              ? "Your neighborhood pharmacy, in your language."
              : "우리 동네 약국, 우리말로 편하게."}
          </h1>
          <p className="mb-[22px] mt-[18px] max-w-[46ch] text-[18px] leading-[1.55] text-white">
            {isEnglish ? (
              <>
                Prescriptions, walk-in vaccines, and medical supplies with
                Korean and English service on Lemoine Avenue.{" "}
                <span lang="ko">포트리 약국에 오신 것을 환영합니다.</span>
              </>
            ) : (
              <>
                처방전, 예방접종, 의료용품까지. 르무안 애비뉴에서 한국어와
                영어로 모십니다.{" "}
                <span lang="en">Welcome to Fort Lee Pharmacy.</span>
              </>
            )}
          </p>
          <div className="flex flex-wrap gap-3 max-[420px]:flex-col">
            <a
              href={siteData.phone.href}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-small)] border-2 border-[var(--color-yellow)] bg-[var(--color-yellow)] px-5 py-[11px] text-[15px] font-bold text-[var(--color-navy)] no-underline hover:brightness-95 max-[420px]:w-full"
            >
              <PhoneIcon />
              {isEnglish ? "Call the pharmacy" : "전화하기"}
            </a>
            <Link
              href="/pages/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-small)] border-2 border-white/90 bg-transparent px-5 py-[11px] text-[15px] font-bold text-white no-underline hover:bg-white/10 max-[420px]:w-full"
            >
              {isEnglish ? "Visit or message us" : "방문 · 문의"}
            </Link>
          </div>

          {/* Quick facts: live status first, since hours are what phone visitors check. */}
          <p
            role="status"
            className="mt-6 flex items-start gap-2 text-[16px] font-semibold text-white"
          >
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
          <ul className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] font-semibold text-white/85">
            {siteData.quickFacts.map((fact) => (
              <li key={fact.en} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="text-[var(--color-yellow)]">
                  ✓
                </span>
                {fact[language]}
              </li>
            ))}
          </ul>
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

          <span
            className="absolute bottom-[10px] left-[-18px] z-10 rotate-[-3deg] rounded-[4px] bg-[var(--color-coral)] px-[10px] py-[1px] text-[16px] font-black text-[var(--color-navy)] shadow-[0_0_22px_#ff4d6d88,4px_4px_0_#0a1230] md:px-[14px] md:text-[22px] lg:text-[26px]"
            style={{
              fontFamily: isEnglish
                ? "var(--font-display)"
                : "var(--font-korean)",
            }}
          >
            {isEnglish ? "Free delivery" : "무료 배달"}
          </span>
        </figure>
      </div>
    </section>
  )
}
