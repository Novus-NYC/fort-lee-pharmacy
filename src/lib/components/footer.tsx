"use client"

import Link from "next/link"
import PharmacyLogo from "@/lib/components/pharmacy-logo"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus } from "@/lib/store-hours"

const linkClass = "text-white no-underline decoration-white/40 underline-offset-4 hover:underline"

/* Plain labels, not headings, so the page's heading order stays clean (F19). */
function ColumnLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[14px] font-bold uppercase tracking-[0.12em] text-[#AEB7D0]">{children}</p>
}

/*
 * The footer that closes every page: who we are, how to find us, and where
 * to go next. The full hours and contact details live in the page content,
 * so only a one-line live status is shown here.
 */
export default function Footer() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const status = describeStoreStatus(useStoreHoursStatus(), language)

  return (
    <footer className="border-t-4 border-[var(--color-blue)] bg-[var(--color-footer)] text-[#E6E9F3]">
      <div className="mx-auto grid max-w-[var(--content-width)] grid-cols-[1.4fr_1fr_0.8fr] gap-x-12 gap-y-9 px-6 py-12 sm:px-8 max-[860px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:py-10">
        <div className="min-w-0 max-[860px]:col-span-2 max-[560px]:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3 text-white no-underline">
            <PharmacyLogo size={40} />
            <span className="leading-tight">
              <span lang={language} className="block text-[17px] font-extrabold">
                {siteData.name[language]}
              </span>
              <span lang={otherLanguage} className="block text-[14px] text-white/75">
                {siteData.name[otherLanguage]}
              </span>
            </span>
          </Link>
          <p
            className={`mt-5 max-w-[22ch] text-white ${
              isEnglish ? "text-[26px] font-black leading-[1.1]" : "text-[21px] font-bold leading-[1.4]"
            }`}
            style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
          >
            {isEnglish ? "Your neighborhood pharmacy, in your language." : "우리 동네 약국, 우리말로 편하게."}
          </p>
        </div>

        <div className="min-w-0">
          <ColumnLabel>{isEnglish ? "Visit" : "방문"}</ColumnLabel>
          <address className="grid gap-2.5 text-[16px] not-italic leading-snug">
            <a href={siteData.mapUrl} target="_blank" rel="noreferrer" className={linkClass}>
              {siteData.address.street}
              <br />
              {siteData.address.city}, {siteData.address.state} {siteData.address.postalCode}
            </a>
            <a href={siteData.phone.href} className={`${linkClass} inline-flex min-h-10 w-fit items-center font-bold`}>
              {siteData.phone.display}
            </a>
          </address>
          {status.state !== "unknown" && (
            <p className="mt-3 grid grid-cols-[auto_1fr] items-center gap-x-2.5 border-t border-white/15 pt-3 text-[15px]">
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full ${status.state === "open" ? "bg-[#4ADE80]" : "bg-[#FF6B6B]"}`}
              />
              <b className={status.state === "open" ? "text-[#86EFAC]" : "text-[#FFA3A3]"}>{status.headline}</b>
              {status.detail && <span className="col-start-2 text-[#C3C9DB]">{status.detail}</span>}
            </p>
          )}
        </div>

        <nav aria-label={isEnglish ? "Footer" : "하단 메뉴"} className="min-w-0">
          <ColumnLabel>{isEnglish ? "Explore" : "바로가기"}</ColumnLabel>
          <ul className="grid grid-cols-2 gap-x-6 text-[16px] min-[861px]:grid-cols-1">
            {siteData.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`${linkClass} inline-flex min-h-10 items-center`}>
                  {item.label[language]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[var(--content-width)] flex-wrap items-center justify-between gap-x-6 px-6 py-3 text-[14px] text-[#C3C9DB] sm:px-8">
          <span>
            © {new Date().getFullYear()} {siteData.name.en} · <span lang="ko">{siteData.name.ko}</span>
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
