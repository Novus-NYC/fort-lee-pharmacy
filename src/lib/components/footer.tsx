"use client"

import Link from "next/link"
import PharmacyLogo from "@/lib/components/pharmacy-logo"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import { siteData } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"

/*
 * A slim footer: name, phone, address and page links. Full contact details
 * and hours live in the contact section and on the Contact page, so they
 * are not repeated here.
 */

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[14px] font-bold text-white/70">{children}</p>
}

export default function Footer() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"

  return (
    <footer className="border-t-4 border-[var(--color-blue)] bg-[var(--color-footer)] text-white">
      <div className="mx-auto grid max-w-[var(--content-width)] grid-cols-2 gap-x-6 gap-y-10 px-6 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_0.8fr] md:gap-10">
        <div className="col-span-2 min-w-0 md:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3 no-underline">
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
          <p className="mt-4 max-w-[38ch] text-[15px] text-white/75">
            {siteData.footerDescription[language]}
          </p>
        </div>

        <div className="min-w-0">
          <ColumnTitle>{isEnglish ? "Visit" : "방문"}</ColumnTitle>
          <address className="not-italic">
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[15px] leading-relaxed underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              {siteData.address.street}
              <br />
              {siteData.address.city}, {siteData.address.state}{" "}
              {siteData.address.postalCode}
            </a>
          </address>
          <a
            href={siteData.phone.href}
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-[17px] font-bold text-[var(--color-yellow)] no-underline hover:underline"
          >
            <PhoneIcon />
            {siteData.phone.display}
          </a>
        </div>

        <nav aria-label={isEnglish ? "Footer" : "하단 메뉴"} className="min-w-0">
          <ColumnTitle>{isEnglish ? "Explore" : "둘러보기"}</ColumnTitle>
          <ul className="grid gap-1 text-[15px]">
            {siteData.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-9 items-center text-white/85 no-underline hover:text-white hover:underline"
                >
                  {item.label[language]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[var(--content-width)] flex-col gap-2 px-6 py-5 text-[14px] text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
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
