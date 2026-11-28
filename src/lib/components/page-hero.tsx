"use client"

import type { ReactNode } from "react"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import type { BilingualText } from "@/lib/site-data"

type PageHeroProps = {
  id: string
  label: BilingualText
  title: BilingualText
  lead?: BilingualText
  /** Right-hand slot for the page's most useful action, e.g. a call box. */
  aside?: ReactNode
}

/*
 * Inner page title band: navy with the same drifting light as the home hero,
 * the page title on the left and one useful action or status on the right.
 */
export default function PageHero({ id, label, title, lead, aside }: PageHeroProps) {
  const { language } = useLanguage()

  return (
    <section
      aria-labelledby={id}
      className="relative isolate overflow-hidden bg-[var(--color-navy)] pb-14 pt-12 text-white max-[820px]:pb-10 max-[820px]:pt-9"
    >
      <div aria-hidden="true" className="hero-aurora absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)_auto] items-end gap-x-12 gap-y-7 px-[22px] max-[820px]:grid-cols-1">
        <div className="min-w-0">
          <SectionHeading id={id} as="h1" label={label} title={title} />
          {lead && <p className="mt-4 max-w-[52ch] text-[18px] leading-[1.55] text-[#DFE5F5]">{lead[language]}</p>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  )
}
