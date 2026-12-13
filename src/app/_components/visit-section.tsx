"use client"

import Link from "next/link"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import HoursCard from "@/lib/components/hours-card"
import StreetIllustration from "@/lib/components/illustrations/street-illustration"
import SectionHeading from "@/lib/components/section-heading"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus } from "@/lib/store-hours"

export default function VisitSection() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const status = describeStoreStatus(useStoreHoursStatus(), language)

  return (
    <section id="visit" aria-labelledby="visit-heading" className="bg-paper">
      <div className="mx-auto grid max-w-content items-center gap-8 px-5 pb-8 pt-12 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pb-12 md:pt-16">
        <div>
          <SectionHeading
            id="visit-heading"
            label={{ en: "Visit", ko: "오시는 길" }}
            title={{ en: "Look for the red 약 sign.", ko: "빨간 ‘약’ 간판을 찾으세요." }}
          />
          <address className="mt-4 font-semibold not-italic text-muted">
            {siteData.address.street}, {siteData.address.city}, {siteData.address.state} {siteData.address.postalCode}
          </address>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-md border-2 border-action-edge bg-action px-5 font-bold no-underline hover:bg-action-hover"
            >
              {isEnglish ? "Get directions" : "길찾기"}
              <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/pages/contact#contact-message"
              className="inline-flex min-h-11 items-center gap-1.5 font-bold text-blue-dark underline-offset-4 hover:underline"
            >
              {isEnglish ? "Send us a message" : "메시지 보내기"}
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
        <HoursCard />
      </div>
      <StreetIllustration
        status={status.state}
        label={isEnglish
          ? "Illustration of the pharmacy under its blue awning at 1562 Lemoine Avenue"
          : "1562 르무안 애비뉴의 파란 차양 아래에 있는 포트리 약국 그림"}
      />
    </section>
  )
}
