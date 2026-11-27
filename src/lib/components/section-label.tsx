"use client"

import { useLanguage } from "@/lib/language-context"
import type { BilingualText } from "@/lib/site-data"

type SectionLabelProps = {
  text: BilingualText
  /** "light" text on blue/navy sections, "dark" text on paper sections. */
  tone?: "light" | "dark"
}

/**
 * The small label above a section heading, in both languages with the
 * current one first: "Services · 서비스" or "서비스 · Services".
 */
export default function SectionLabel({ text, tone = "light" }: SectionLabelProps) {
  const { language } = useLanguage()
  const otherLanguage = language === "en" ? "ko" : "en"
  const colors =
    tone === "light"
      ? { main: "text-white", other: "text-white/85", line: "bg-white/70" }
      : { main: "text-[var(--color-navy)]", other: "text-[#0A1230]/80", line: "bg-[var(--color-navy)]" }

  return (
    <p className={`mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] font-bold ${colors.main}`}>
      <span aria-hidden="true" className={`h-[2px] w-8 ${colors.line}`} />
      <span lang={language}>{text[language]}</span>
      <span aria-hidden="true" className={colors.other}>
        ·
      </span>
      <span lang={otherLanguage} className={`font-semibold ${colors.other}`}>
        {text[otherLanguage]}
      </span>
    </p>
  )
}
