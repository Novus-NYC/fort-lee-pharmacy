"use client"

import Link from "next/link"
import RxBadge from "@/lib/components/rx-badge"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus, formatHoursRange } from "@/lib/store-hours"

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-[14px] font-bold text-white/70">{children}</p>
}

/* One dark footer that closes every page: brand, links, how to reach us. */
export default function Footer() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const status = describeStoreStatus(useStoreHoursStatus(), language)

  return (
    <footer className="bg-ink text-[#E6E9F3]">
      <div className="mx-auto grid max-w-content grid-cols-2 gap-x-8 gap-y-10 px-5 pb-10 pt-16 md:grid-cols-[1.4fr_0.8fr_0.9fr]">
        <div className="col-span-2 min-w-0 md:col-span-1">
          <Link
            href="/"
            aria-label={`${siteData.name.en} ${siteData.name.ko}`}
            className="inline-flex items-center gap-3 text-white no-underline"
          >
            <RxBadge />
            <span lang="en" className="leading-[1.1]">
              <span className="block text-[17px] font-bold">Fort Lee Pharmacy</span>
              <span className="block text-[14px] text-white/80">&amp; Surgicals</span>
            </span>
          </Link>
          <p
            className={`mb-5 mt-6 max-w-[16ch] text-white ${
              isEnglish ? "text-[28px] font-black leading-[1.1]" : "text-[22px] font-bold leading-[1.35]"
            }`}
            style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
          >
            {isEnglish
              ? "Your neighborhood pharmacy, in your language."
              : "우리 동네 약국, 우리말로 편하게."}
          </p>
          <p className="inline-block rounded-md border-[1.5px] border-white/40 px-3.5 py-1.5 text-[14px] font-bold text-white">
            {isEnglish ? "Korean & English service" : "한국어 · 영어 상담"}
          </p>
        </div>

        <nav aria-label={isEnglish ? "Footer" : "하단 메뉴"} className="min-w-0">
          <ColumnTitle>{isEnglish ? "Explore" : "바로가기"}</ColumnTitle>
          <ul className="grid gap-1 text-[17px]">
            {siteData.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-10 items-center text-white/90 no-underline hover:text-white hover:underline hover:underline-offset-4"
                >
                  {item.label[language]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <ColumnTitle>{isEnglish ? "Visit" : "방문"}</ColumnTitle>
          {/* Live status first, then how to reach us, then the hours. */}
          <p className="mb-3.5 inline-flex items-start gap-2 rounded bg-white/[0.06] px-2.5 py-1.5 text-[14px] font-semibold">
            <span
              aria-hidden="true"
              className={`mt-[6px] h-2.5 w-2.5 shrink-0 rounded-full ${
                status.state === "open"
                  ? "bg-[#4ADE80]"
                  : status.state === "closed"
                    ? "bg-[#FF6B6B]"
                    : "bg-white/40"
              }`}
            />
            {status.summary}
          </p>
          <ul className="grid gap-3 text-[17px]">
            <li>
              <a
                href={siteData.phone.href}
                className="inline-flex min-h-10 items-center font-bold text-white no-underline hover:underline hover:underline-offset-4"
              >
                {siteData.phone.display}
              </a>
            </li>
            <li>
              <a
                href={siteData.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white/90 underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                {siteData.address.street}
                <br />
                {siteData.address.city}, {siteData.address.state}{" "}
                {siteData.address.postalCode}
              </a>
            </li>
            <li className="text-[15px] leading-[1.5] text-[#C3C9DB]">
              {siteData.hours.map((hours) => (
                <span key={hours.label.en} className="block">
                  {hours.label[language]} {formatHoursRange(hours, language)}
                </span>
              ))}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-content flex-col gap-1 px-5 py-5 text-[15px] text-[#C3C9DB] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {siteData.name.en} ·{" "}
            <span lang="ko">{siteData.name.ko}</span>
          </span>
          <a
            href={siteData.novusUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white"
          >
            Made by Novus
          </a>
        </div>
      </div>
    </footer>
  )
}
