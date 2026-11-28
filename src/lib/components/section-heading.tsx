"use client"

import { useLanguage } from "@/lib/language-context"
import type { BilingualText } from "@/lib/site-data"

type SectionHeadingProps = {
  id: string
  label: BilingualText
  title: BilingualText
  /** "h1" for page heroes, "h2" for sections. */
  as?: "h1" | "h2"
  className?: string
}

/*
 * Storefront section heading: a small blue label, the title in the current
 * language, and the same title in the other language underneath.
 */
export default function SectionHeading({
  id,
  label,
  title,
  as: Heading = "h2",
  className = "",
}: SectionHeadingProps) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"

  return (
    <div className={className}>
      <p className="mb-2.5 text-[14px] font-bold uppercase tracking-[0.14em] text-blue">
        {label[language]}
      </p>
      <Heading
        id={id}
        className={
          Heading === "h1"
            ? "max-w-[18ch] text-[clamp(42px,6vw,72px)]"
            : "text-[clamp(36px,4.6vw,56px)]"
        }
      >
        {title[language]}
      </Heading>
      <p
        lang={otherLanguage}
        className={`mt-2.5 text-blue-dark ${
          isEnglish
            ? "text-[clamp(18px,2vw,22px)] font-medium"
            : "text-[clamp(20px,2.2vw,26px)] font-extrabold"
        }`}
        style={{ fontFamily: isEnglish ? "var(--font-korean)" : "var(--font-display)" }}
      >
        {title[otherLanguage]}
      </p>
    </div>
  )
}
