"use client"

import type { ReactNode } from "react"
import StreetIllustration from "@/lib/components/illustrations/street-illustration"
import SectionHeading from "@/lib/components/section-heading"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import type { BilingualText } from "@/lib/site-data"
import { describeStoreStatus } from "@/lib/store-hours"

type PageHeroProps = {
  id: string
  label: BilingualText
  title: BilingualText
  lead: BilingualText
  /** Extra content under the lead, e.g. the Contact page's phone number. */
  children?: ReactNode
}

/** A street lamp standing on the sidewalk beside the storefront. */
function Lamp() {
  return (
    <svg viewBox="0 0 34 170" aria-hidden="true" className="h-full w-full" preserveAspectRatio="xMidYMax meet">
      <path d="M17 170V30" stroke="#3A4156" strokeWidth="4" />
      <path d="M17 40q0-22 12-22" fill="none" stroke="#3A4156" strokeWidth="4" />
      <rect x="11" y="160" width="12" height="10" rx="2" fill="#3A4156" />
      <path d="M21 18h14l-3 8H24z" fill="#3A4156" />
      <ellipse cx="28" cy="27" rx="5" ry="2" fill="#FFE9A8" />
    </svg>
  )
}

/*
 * Inner page hero: the title on the left, our storefront on the right, both
 * standing on one sidewalk that runs the full width of the screen.
 *
 * --sh is the storefront's height. The sidewalk strip is 28/334 of it, the
 * same share the sidewalk takes in the drawing, so the two line up.
 */
export default function PageHero({ id, label, title, lead, children }: PageHeroProps) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const status = describeStoreStatus(useStoreHoursStatus(), language)

  return (
    <section
      aria-labelledby={id}
      className="relative bg-paper pt-14 [--sh:260px] max-[760px]:pt-10 max-[760px]:[--sh:190px]"
    >
      <div className="relative z-[1] mx-auto grid max-w-content grid-cols-[minmax(0,1fr)_auto] items-end gap-10 px-5 max-[760px]:grid-cols-1 max-[760px]:gap-6">
        <div className="min-w-0 pb-[calc(var(--sh)*28/334+40px)] max-[760px]:pb-0">
          <SectionHeading id={id} as="h1" label={label} title={title} />
          <p className="mt-4 max-w-[52ch] text-[19px]">{lead[language]}</p>
          {children}
        </div>

        <div className="relative h-[var(--sh)] justify-self-end max-[760px]:-mr-5">
          <span
            aria-hidden="true"
            className="absolute -left-7 bottom-[calc(var(--sh)*28/334-4px)] h-[calc(var(--sh)*0.62)] w-[34px] max-[760px]:hidden"
          >
            <Lamp />
          </span>
          {/* Soft edges, so the storefront blends into the street. */}
          <div className="h-full [mask-image:linear-gradient(90deg,transparent,#000_22%,#000_78%,transparent)]">
            <StreetIllustration
              variant="storefront"
              status={status.state}
              label={
                isEnglish
                  ? "Illustration of Fort Lee Pharmacy under its blue awning, with the glowing red 약 sign in the window"
                  : "파란 차양 아래, 창문에 빨간 '약' 간판이 빛나는 포트리 약국 그림"
              }
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[calc(var(--sh)*28/334)] bg-[linear-gradient(#D8D1C3_0_71%,#C4BCAC_71%)]"
      />
    </section>
  )
}
