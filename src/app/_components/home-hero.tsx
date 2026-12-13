"use client"

import Link from "next/link"
import HeroArtwork from "@/lib/components/hero-art/hero-artwork"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import PinIcon from "@/lib/components/icons/pin-icon"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus } from "@/lib/store-hours"

const headline = {
  en: "Your pharmacy. Your language.",
  ko: "우리 동네 약국, 우리말로 편하게.",
}

export default function HomeHero() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const status = describeStoreStatus(useStoreHoursStatus(), language)

  return (
    <section aria-labelledby="home-hero-heading" className="border-b border-blue bg-[#0A1735] text-cream">
      <div className="mx-auto grid max-w-[1320px] items-center gap-7 px-5 pb-7 pt-8 sm:px-8 sm:py-12 min-[821px]:grid-cols-[0.9fr_1.1fr] min-[821px]:gap-10 lg:px-12 lg:py-14">
        <div className="min-w-0">
          <a
            href={siteData.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-[#C4D6FF] underline-offset-4 hover:underline"
          >
            <PinIcon className="h-[18px] w-[18px] text-[#FF8975]" />
            {siteData.address.city}, {siteData.address.state}
          </a>
          <h1 id="home-hero-heading" className="mt-1.5 text-[clamp(38px,11vw,60px)] min-[821px]:text-[clamp(44px,5.35vw,73px)]">
            {isEnglish ? (
              <>
                <span className="block">Your pharmacy.</span>{" "}
                <span className="block">Your language.</span>
              </>
            ) : headline.ko}
          </h1>
          <p
            lang={otherLanguage}
            className="mt-4 text-[clamp(17px,2vw,23px)] font-bold leading-snug text-[#F8B0A1]"
            style={{ fontFamily: isEnglish ? "var(--font-korean)" : "var(--font-display)" }}
          >
            {headline[otherLanguage]}
          </p>
          <p className="mt-4 max-w-[39ch] text-[17px] leading-relaxed text-[#D6DFF7] sm:mt-5 sm:text-[19px]">
            {isEnglish
              ? "Prescriptions, walk-in vaccines and medical supplies. We speak Korean and English."
              : "처방전, 예약 없는 예방접종, 의료용품까지. 한국어와 영어로 도와드립니다."}
          </p>
          <div id="hero-actions" className="mt-5 grid grid-cols-2 gap-3 min-[561px]:flex min-[561px]:flex-wrap">
            <a
              href={siteData.phone.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 border-action bg-action px-3 font-bold text-ink no-underline hover:bg-action-hover min-[561px]:px-5"
            >
              <PhoneIcon />
              {isEnglish ? (
                <>
                  <span className="max-[560px]:hidden">Call the pharmacy</span>
                  <span className="hidden max-[560px]:inline">Call</span>
                </>
              ) : "전화하기"}
            </a>
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border border-[#8DA8E2] px-3 font-bold text-cream no-underline hover:bg-white/10 min-[561px]:px-5"
            >
              {isEnglish ? "Directions" : "길찾기"}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="mt-5 flex max-w-[425px] items-center gap-x-4 border-t border-[#3B5286] pt-1.5 text-[14px]">
            <p role="status" className="flex items-start gap-2 font-semibold text-[#D6DFF7]">
              <span
                aria-hidden="true"
                className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${
                  status.state === "open" ? "bg-[#89DDB7]" : status.state === "closed" ? "bg-[#FF8975]" : "bg-[#8DA8E2]"
                }`}
              />
              <span>{status.summary}</span>
            </p>
            <Link href="/#visit" className="inline-flex min-h-11 shrink-0 items-center font-bold text-cream underline underline-offset-4 hover:text-[#F8B0A1]">
              {isEnglish ? "Store hours" : "영업시간"}
            </Link>
          </div>
        </div>

        <HeroArtwork scene="window" />
      </div>
    </section>
  )
}
