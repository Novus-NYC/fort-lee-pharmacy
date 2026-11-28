"use client"

import { useLanguage } from "@/lib/language-context"
import type { BilingualText } from "@/lib/site-data"

type SectionHeadingProps = {
  id: string
  /** Small label above the heading, e.g. "Services". */
  label: BilingualText
  title: BilingualText
  /** "light" on blue/navy sections, "dark" on paper sections. */
  tone?: "light" | "dark"
  /** "h1" for page heroes, "h2" for sections. */
  as?: "h1" | "h2"
  className?: string
}

/*
 * Section heading: a small uppercase label in the current language, the
 * heading, and the same heading in the other language underneath.
 */
export default function SectionHeading({
  id,
  label,
  title,
  tone = "light",
  as: Heading = "h2",
  className = "",
}: SectionHeadingProps) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const colors =
    tone === "light"
      ? { label: "text-[#CFE0FF]", other: "text-[#BCD0FF]" }
      : { label: "text-[#1E3FA8]", other: "text-[#17338F]" }

  return (
    <div className={className}>
      <p
        className={`mb-2.5 font-bold uppercase ${isEnglish ? "text-[13px] tracking-[0.14em]" : "text-[14px] tracking-[0.04em]"} ${colors.label}`}
      >
        {label[language]}
      </p>
      <Heading
        id={id}
        className={`font-extrabold leading-[1.05] ${
          Heading === "h1" ? "text-[clamp(40px,6.5vw,76px)]" : "text-[clamp(32px,4.6vw,52px)]"
        }`}
        style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
      >
        {title[language]}
      </Heading>
      <p
        lang={otherLanguage}
        className={`mt-2 ${colors.other} ${
          isEnglish ? "text-[clamp(18px,2vw,22px)] font-medium" : "text-[clamp(20px,2.2vw,26px)] font-extrabold"
        }`}
        style={{ fontFamily: isEnglish ? "var(--font-korean)" : "var(--font-display)" }}
      >
        {title[otherLanguage]}
      </p>
    </div>
  )
}
