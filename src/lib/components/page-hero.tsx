"use client"

import type { ReactNode } from "react"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import type { BilingualText } from "@/lib/site-data"

type PageHeroProps = {
  id: string
  label: BilingualText
  title: BilingualText
  lead: BilingualText
  tone?: "paper" | "ink" | "wash"
  aside: ReactNode
  children?: ReactNode
}

const surface = {
  paper: "border-line bg-paper",
  ink: "border-ink bg-ink text-white",
  wash: "border-blue-soft bg-blue-wash",
}

export default function PageHero({ id, label, title, lead, tone = "paper", aside, children }: PageHeroProps) {
  const { language } = useLanguage()
  const isDark = tone === "ink"

  return (
    <section aria-labelledby={id} className={`border-b ${surface[tone]}`}>
      <div className="mx-auto grid max-w-[1240px] items-center gap-7 px-5 py-9 sm:px-8 min-[821px]:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] min-[821px]:gap-10 min-[821px]:py-14 lg:gap-16 lg:px-12 lg:py-16">
        <div className="min-w-0">
          <SectionHeading
            id={id}
            as="h1"
            label={label}
            title={title}
            className={isDark ? "[&>p]:text-[#C5D4FF]" : undefined}
          />
          <p className={`mt-4 max-w-[48ch] text-[18px] leading-relaxed ${isDark ? "text-white/85" : "text-muted"}`}>
            {lead[language]}
          </p>
          {children}
        </div>
        <div className="min-w-0">{aside}</div>
      </div>
    </section>
  )
}
