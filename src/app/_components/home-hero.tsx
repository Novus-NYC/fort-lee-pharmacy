"use client"

import Image from "next/image"
import Link from "next/link"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import PinIcon from "@/lib/components/icons/pin-icon"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus } from "@/lib/store-hours"
import styles from "./home-hero.module.css"

const headline = {
  en: "Your pharmacy, in your language.",
  ko: "우리 동네 약국, 우리말로 편하게.",
}

export default function HomeHero() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const status = describeStoreStatus(useStoreHoursStatus(), language)

  return (
    <section aria-labelledby="home-hero-heading" className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-content items-center gap-8 px-5 py-8 sm:py-12 md:grid-cols-[1.05fr_1fr] md:gap-9 lg:gap-12 lg:py-14">
        <div className="min-w-0">
          <a
            href={siteData.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-blue-dark underline-offset-4 hover:underline"
          >
            <PinIcon className="h-[18px] w-[18px] text-brand" />
            {siteData.address.street}, {siteData.address.city}
          </a>
          <h1 id="home-hero-heading" className="mt-3 text-[clamp(42px,6vw,84px)]">
            {headline[language]}
          </h1>
          <p
            lang={otherLanguage}
            className="mt-3 text-[clamp(18px,2vw,24px)] font-bold leading-snug text-blue-dark"
            style={{ fontFamily: isEnglish ? "var(--font-korean)" : "var(--font-display)" }}
          >
            {headline[otherLanguage]}
          </p>
          <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed sm:text-[19px]">
            {isEnglish
              ? "Prescriptions, walk-in vaccines and medical supplies. We speak Korean and English."
              : "처방전, 예약 없는 예방접종, 의료용품까지. 한국어와 영어로 도와드립니다."}
          </p>
          <div id="hero-actions" className="mt-5 grid grid-cols-2 gap-3 min-[561px]:flex min-[561px]:flex-wrap">
            <a
              href={siteData.phone.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-action-edge bg-action px-3 font-bold no-underline hover:bg-action-hover min-[561px]:px-5"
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
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-ink px-3 font-bold no-underline hover:bg-ink hover:text-white min-[561px]:px-5"
            >
              {isEnglish ? "Directions" : "길찾기"}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="mt-5 flex items-center gap-x-4 border-t border-line pt-2.5 text-[14px]">
            <p role="status" className="flex items-start gap-2 font-semibold">
              <span
                aria-hidden="true"
                className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${
                  status.state === "open" ? "bg-ok" : status.state === "closed" ? "bg-alert" : "bg-muted"
                }`}
              />
              <span>{status.summary}</span>
            </p>
            <Link href="/#visit" className="inline-flex min-h-11 shrink-0 items-center font-bold text-blue-dark underline underline-offset-4 hover:text-brand">
              {isEnglish ? "Store hours" : "영업시간"}
            </Link>
          </div>
        </div>

        <figure className={`${styles.window} m-0 w-full bg-blue-dark`}>
          <div className="relative aspect-[5/4] overflow-hidden md:aspect-[1/1.03]">
            <Image
              src={siteData.storefrontImage}
              alt={isEnglish
                ? "Fort Lee Pharmacy’s blue awning, red 약 window sign and entrance on Lemoine Avenue"
                : "르무안 애비뉴 포트리 약국의 파란 차양, 빨간 약 간판, 출입문"}
              fill
              preload
              sizes="(min-width: 1120px) 505px, (min-width: 768px) 46vw, calc(100vw - 40px)"
              className="object-cover object-[50%_39%]"
            />
          </div>
          <figcaption className="flex items-center justify-between gap-3 bg-blue px-4 py-2.5 text-sm font-semibold text-white sm:px-5">
            <span>{siteData.name[language]}</span>
            <span lang={otherLanguage} className="text-white/85">{siteData.name[otherLanguage]}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
