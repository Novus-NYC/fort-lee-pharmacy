"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import PinIcon from "@/lib/components/icons/pin-icon"
import RxBadge from "@/lib/components/rx-badge"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

const copy = {
  en: {
    mainNav: "Main",
    quickActions: "Quick actions",
    home: "home",
    call: "Call",
    directions: "Directions",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    otherLanguage: { label: "한국어", lang: "ko" },
  },
  ko: {
    mainNav: "주 메뉴",
    quickActions: "빠른 연결",
    home: "홈",
    call: "전화",
    directions: "길찾기",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    otherLanguage: { label: "English", lang: "en" },
  },
} as const

/*
 * The blue awning: brand, page links, language and Call on desktop; a menu
 * overlay on tablets and phones; and a Call / Directions bar fixed to the
 * bottom of phone screens, so calling is always one tap away.
 */
export default function Navbar() {
  const pathname = usePathname()
  const { language, toggleLanguage } = useLanguage()
  const text = copy[language]

  // The menu remembers the page it was opened on, so it closes by itself
  // whenever the page changes (a link, the back button, anything).
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null)
  const menuOpen = menuOpenedOn === pathname
  const [scrolled, setScrolled] = useState(false)
  const [homeActionsVisible, setHomeActionsVisible] = useState(true)

  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)

  const closeMenu = () => setMenuOpenedOn(null)
  const isActive = (href: string) => pathname === href

  // A soft shadow once content scrolls under the awning.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (pathname !== "/") return

    const actions = document.getElementById("hero-actions")
    if (!actions) return

    const observer = new IntersectionObserver(
      ([entry]) => setHomeActionsVisible(entry.isIntersecting || entry.boundingClientRect.top > 80),
      { rootMargin: "-80px 0px 0px 0px" },
    )
    observer.observe(actions)
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return

    // While the overlay covers the page, the page behind it (and the skip
    // link that points into it) can't be scrolled, clicked or tabbed into.
    const pageRegions = [
      document.querySelector(".skip-link"),
      document.getElementById("main"),
      document.querySelector("footer"),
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
    <>
      <header
        className={`awning-edge sticky top-0 z-50 bg-blue text-white transition-shadow duration-200 ${
          scrolled ? "shadow-[0_6px_18px_rgba(10,18,48,0.18)]" : ""
        }`}
      >
        <div className="mx-auto flex min-h-[66px] max-w-content items-center gap-2.5 px-5 min-[561px]:gap-4">
          <Link
            href="/"
            aria-label={`${siteData.name.en} ${siteData.name.ko}, ${text.home}`}
            className="mr-auto flex min-w-0 items-center gap-2.5 no-underline max-[360px]:gap-1.5 sm:gap-3"
            onClick={closeMenu}
          >
            <RxBadge size="sm" />
            <span lang="en" className="min-w-0 leading-[1.1]">
              <span className="block text-[15px] font-bold max-[360px]:text-[13px] sm:text-base">
                Fort Lee Pharmacy
              </span>
              <span className="block whitespace-nowrap text-[13px] font-medium text-white/85 max-[360px]:text-[11px]">
                &amp; Surgicals
              </span>
            </span>
          </Link>

          <nav aria-label={text.mainNav} className="hidden min-[981px]:block">
            <ul className="flex items-center gap-1">
              {siteData.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center rounded-md px-3 text-[15px] font-semibold no-underline hover:bg-white/10 ${
                      isActive(item.href)
                        ? "after:absolute after:inset-x-3 after:bottom-0.5 after:h-[3px] after:rounded-sm after:bg-action after:content-['']"
                        : ""
                    }`}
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
            onClick={toggleLanguage}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border-[1.5px] border-white/50 px-3.5 text-sm font-semibold hover:bg-white/10"
          >
            {text.otherLanguage.label}
          </button>

          {/* On phones, Call lives in the bottom bar instead. */}
          <a
            href={siteData.phone.href}
            aria-label={`${text.call} ${siteData.phone.display}`}
            className="hidden min-h-11 shrink-0 items-center gap-2 rounded-md border-2 border-action bg-action px-4 text-[15px] font-bold text-ink no-underline hover:bg-action-hover min-[561px]:inline-flex"
          >
            <PhoneIcon />
            {siteData.phone.display}
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? text.closeMenu : text.openMenu}
            onClick={() => setMenuOpenedOn(menuOpen ? null : pathname)}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border-[1.5px] border-white/50 hover:bg-white/10 min-[981px]:hidden"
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

        {/* Menu overlay under the awning, for tablets and phones. */}
        <nav
          id="mobile-navigation"
          aria-label={text.mainNav}
          hidden={!menuOpen}
          className="fixed inset-x-0 bottom-0 top-[66px] overflow-y-auto bg-ink px-5 pb-10 pt-8 min-[981px]:hidden"
        >
          <ul className="mx-auto max-w-content">
            {siteData.navigation.map((item, index) => (
              <li key={item.href}>
                <Link
                  ref={index === 0 ? firstMenuLinkRef : undefined}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={closeMenu}
                  className={`flex min-h-[60px] items-center border-b border-white/15 no-underline ${
                    language === "en"
                      ? "text-[34px] font-black"
                      : "text-[26px] font-bold"
                  } ${isActive(item.href) ? "text-action" : "text-white"}`}
                  style={{
                    fontFamily:
                      language === "en" ? "var(--font-display)" : "var(--font-korean)",
                  }}
                >
                  {item.label[language]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Phone bottom bar: Call and Directions always one tap away. */}
      {!menuOpen && (pathname !== "/" || !homeActionsVisible) && (
        <nav
          aria-label={text.quickActions}
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2.5 border-t border-line bg-cream px-4 pb-[calc(10px+env(safe-area-inset-bottom,0px))] pt-2.5 min-[561px]:hidden"
        >
          <a
            href={siteData.phone.href}
            aria-label={`${text.call} ${siteData.phone.display}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-action-edge bg-action font-bold text-ink no-underline"
          >
            <PhoneIcon />
            {text.call}
          </a>
          <a
            href={siteData.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-ink bg-cream font-bold text-ink no-underline"
          >
            <PinIcon />
            {text.directions}
          </a>
        </nav>
      )}
    </>
  )
}
