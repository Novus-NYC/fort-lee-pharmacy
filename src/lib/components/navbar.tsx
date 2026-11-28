"use client"

import Link from "next/link"
import { Fragment, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import PharmacyLogo from "@/lib/components/pharmacy-logo"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

const copy = {
  en: {
    mainNav: "Main",
    call: "Call",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    otherLanguage: { label: "한국어", lang: "ko" },
  },
  ko: {
    mainNav: "주 메뉴",
    call: "전화",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    otherLanguage: { label: "English", lang: "en" },
  },
} as const

/** "Fort Lee Pharmacy & Surgicals" → ["Fort Lee Pharmacy", "& Surgicals"]. */
function splitBusinessName(name: string) {
  const [first, ...rest] = name.split(" & ")
  return rest.length ? [first, `& ${rest.join(" & ")}`] : [name]
}

export default function Navbar() {
  const pathname = usePathname()
  const { language, toggleLanguage } = useLanguage()
  const text = copy[language]

  // The menu remembers the page it was opened on, so it closes by itself
  // whenever the page changes (a link, the back button, anything).
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null)
  const menuOpen = menuOpenedOn === pathname

  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)

  const closeMenu = () => setMenuOpenedOn(null)
  const isActive = (href: string) => pathname === href

  useEffect(() => {
    if (!menuOpen) return

    // While the overlay covers the page, the page behind it (and the skip
    // link that points into it) can't be scrolled, clicked or tabbed into.
    const pageRegions = [
      document.querySelector(".skip-link"),
      document.getElementById("main"),
      document.querySelector("body > footer, footer"),
    ].filter((element): element is HTMLElement => element instanceof HTMLElement)

    document.body.style.overflow = "hidden"
    pageRegions.forEach((element) => (element.inert = true))
    firstMenuLinkRef.current?.focus()

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpenedOn(null)
        toggleButtonRef.current?.focus()
      }
    }
    document.addEventListener("keydown", closeOnEscape)

    return () => {
      document.body.style.overflow = ""
      pageRegions.forEach((element) => (element.inert = false))
      document.removeEventListener("keydown", closeOnEscape)
    }
  }, [menuOpen])

  return (
    <header className="site-nav sticky top-0 z-50 border-b border-white/20 bg-[var(--color-blue)] text-white">
      <div className="mx-auto flex min-h-[var(--nav-height)] max-w-[var(--content-width)] items-center gap-1.5 px-3 sm:gap-3 sm:px-6">
        <Link
          href="/"
          aria-label={`${siteData.name.ko} ${siteData.name.en}`}
          className="mr-auto flex min-w-0 flex-1 items-center gap-2 no-underline"
          onClick={closeMenu}
        >
          <span className="flex h-9 w-9 shrink-0 sm:h-[38px] sm:w-[38px] [&>svg]:h-full [&>svg]:w-full">
            <PharmacyLogo size={38} />
          </span>
          <span className="min-w-0 leading-tight">
            <span lang="ko" className="block whitespace-nowrap text-[15px] font-bold sm:text-base">
              {siteData.name.ko}
            </span>
            {/* Wraps only between "Fort Lee Pharmacy" and "& Surgicals" on
                phones. Hidden below 360px, where it cannot fit legibly. */}
            <span lang="en" className="block text-[13px] text-white/85 max-[359px]:hidden">
              {splitBusinessName(siteData.name.en).map((part, index) => (
                <Fragment key={part}>
                  {/* The space sits between the spans so the line can break there. */}
                  {index > 0 && " "}
                  <span className="whitespace-nowrap">{part}</span>
                </Fragment>
              ))}
            </span>
          </span>
        </Link>

        <nav aria-label={text.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-5 text-[15px] font-semibold">
            {siteData.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block border-b-2 py-2 ${
                    isActive(item.href)
                      ? "border-[var(--color-yellow)]"
                      : "border-transparent hover:border-[var(--color-yellow)]"
                  }`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label[language]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          lang={text.otherLanguage.lang}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[var(--radius-small)] border border-white/55 bg-transparent px-2.5 text-sm font-bold hover:bg-white/10"
          onClick={toggleLanguage}
        >
          {text.otherLanguage.label}
        </button>

        {/* Icon only on narrow phones (the hero's "Call the pharmacy" button
            sits right below), "Call" from 400px, the full number on desktop. */}
        <a
          href={siteData.phone.href}
          aria-label={`${text.call} ${siteData.phone.display}`}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-small)] border-2 border-[var(--color-yellow)] bg-[var(--color-yellow)] px-2.5 text-[15px] font-bold text-[var(--color-navy)] no-underline hover:brightness-95 min-[400px]:px-3 md:px-4"
        >
          <PhoneIcon />
          <span className="hidden min-[400px]:inline md:hidden">{text.call}</span>
          <span className="hidden md:inline">{siteData.phone.display}</span>
        </a>

        <button
          ref={toggleButtonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[var(--radius-small)] border border-white/60 bg-transparent hover:bg-white/10 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? text.closeMenu : text.openMenu}
          onClick={() => setMenuOpenedOn(menuOpen ? null : pathname)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu: an overlay under the awning that covers the page.
          Language and Call stay in the bar above, so they are not repeated. */}
      <nav
        id="mobile-navigation"
        aria-label={text.mainNav}
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[calc(var(--nav-height)+1px)] overflow-y-auto bg-[var(--color-navy)] px-6 pb-10 pt-8 md:hidden"
      >
        <ul className="mx-auto flex max-w-[var(--content-width)] flex-col">
          {siteData.navigation.map((item, index) => (
            <li key={item.href}>
              <Link
                ref={index === 0 ? firstMenuLinkRef : undefined}
                href={item.href}
                className={`flex min-h-14 items-center border-b-2 text-2xl font-bold ${
                  isActive(item.href)
                    ? "border-[var(--color-yellow)] text-[var(--color-yellow)]"
                    : "border-white/15"
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label[language]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
