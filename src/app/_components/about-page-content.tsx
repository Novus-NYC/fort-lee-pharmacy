"use client"

import Image from "next/image"
import Link from "next/link"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus, formatHoursRange } from "@/lib/store-hours"

/*
 * The hours as an LED board, like the green STORE HOUR sign on the real
 * door: glowing green text, a faint dot-matrix texture, today's row brighter
 * and the live status on top.
 */
function LedHoursBoard() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const hoursStatus = useStoreHoursStatus()
  const status = describeStoreStatus(hoursStatus, language)
  const led = "#7CFF6B"

  return (
    <div className="relative overflow-hidden rounded-[8px] border-4 border-[#1A2440] bg-[#05091A] px-[26px] py-[22px] shadow-[inset_0_0_0_1px_#ffffff12] max-[560px]:px-5">
      {/* Dot-matrix texture. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1.2px)] [background-size:5px_5px]"
      />
      <div className="relative">
        <p
          className={`mb-1.5 text-center text-[26px] font-black text-[#7CFF6B] [text-shadow:0_0_8px_#7CFF6B66] ${
            isEnglish ? "tracking-[0.3em]" : "tracking-[0.1em]"
          }`}
          style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
        >
          {isEnglish ? "STORE HOURS" : "영업시간"}
        </p>
        {status.state !== "unknown" && (
          <p
            className={`mb-3 text-center text-[15px] font-bold ${
              status.state === "open" ? "text-[#9EE6B9]" : "text-[#FFB3AB]"
            }`}
          >
            {status.summary}
          </p>
        )}
        <dl className="tabular-nums">
          {siteData.hours.map((hours) => {
            const isToday = hoursStatus !== null && hours.days.includes(hoursStatus.today)
            return (
              <div
                key={hours.label.en}
                className="flex justify-between gap-4 border-t border-[#7CFF6B26] py-2.5 text-[18px] font-bold max-[560px]:text-[16px]"
                style={{
                  color: isToday ? "#D8FFCF" : led,
                  textShadow: isToday ? "0 0 6px #7CFF6B88" : undefined,
                }}
              >
                <dt>
                  {hours.label[language]}
                  {isToday && <span className="text-[14px]"> · {isEnglish ? "Today" : "오늘"}</span>}
                </dt>
                <dd className="m-0 text-right">{formatHoursRange(hours, language)}</dd>
              </div>
            )
          })}
        </dl>
      </div>
    </div>
  )
}

export default function AboutPageContent() {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  const facts = [
    { term: isEnglish ? "Languages" : "언어", value: siteData.languages[language] },
    { term: isEnglish ? "Insurance" : "보험", value: siteData.insurance[language] },
    { term: isEnglish ? "Payment" : "결제", value: siteData.paymentMethods[language] },
    { term: isEnglish ? "Access" : "출입", value: isEnglish ? "Wheelchair accessible" : "휠체어 접근 가능" },
    { term: isEnglish ? "Delivery" : "배달", value: isEnglish ? "Free, ask us" : "무료, 문의하세요" },
  ]

  return (
    <>
      <PageHero
        id="about-heading"
        label={{ en: "About", ko: "소개" }}
        title={{ en: "A Fort Lee pharmacy that speaks your language", ko: "우리말이 통하는 포트리 약국" }}
        lead={{
          en: "Serving Fort Lee families in Korean and English, right on Lemoine Avenue.",
          ko: "르무안 애비뉴에서 한국어와 영어로 포트리 이웃을 모십니다.",
        }}
      />

      <section aria-labelledby="story-heading" className="bg-[var(--color-paper)] py-16 text-[var(--color-navy)] max-[820px]:py-12">
        <div className="mx-auto grid max-w-[1120px] grid-cols-[auto_minmax(0,1fr)] items-center gap-[72px] px-[22px] max-[820px]:grid-cols-1 max-[820px]:gap-10">
          {/* The real storefront, with a soft offset block behind it. */}
          <Reveal className="relative mb-[18px] mr-[18px] w-[280px] before:absolute before:inset-[18px_-18px_-18px_18px] before:rounded-[6px] before:bg-[#CDD9F6] before:content-[''] max-[560px]:w-[220px]">
            <Image
              src={siteData.storefrontImage}
              alt={
                isEnglish
                  ? "Fort Lee Pharmacy’s storefront on Lemoine Avenue, under the blue Pharmacy awning"
                  : "르무안 애비뉴, 파란 PHARMACY 차양 아래의 포트리 약국 외관"
              }
              width={727}
              height={1020}
              sizes="280px"
              priority
              className="relative h-auto w-full rounded-[6px]"
            />
          </Reveal>

          <div className="min-w-0">
            <SectionHeading
              id="story-heading"
              label={{ en: "The pharmacy", ko: "약국 소개" }}
              title={{ en: "On Lemoine Avenue", ko: "르무안 애비뉴에서" }}
              tone="dark"
            />
            <p className="mt-5 max-w-[60ch]">
              {isEnglish
                ? "Fort Lee Pharmacy & Surgicals is under the blue Pharmacy awning on Lemoine Avenue. Look for the red 약 sign in the window."
                : "포트리 약국은 르무안 애비뉴의 파란 ‘PHARMACY’ 차양 아래에 있습니다. 창문의 빨간 ‘약’ 간판을 찾으세요."}
            </p>
            <p className="mt-3.5 max-w-[60ch]">
              {isEnglish
                ? "Neighbors come in for prescriptions, walk-in vaccines, medical supplies and everyday care. Ask the pharmacist anything, in Korean or English."
                : "이웃분들이 처방약, 예약 없는 예방접종, 의료용품, 생활 건강용품을 찾아 들르십니다. 궁금한 것은 무엇이든 한국어나 영어로 약사에게 물어보세요."}
            </p>
            {siteData.aboutStory && <p className="mt-3.5 max-w-[60ch]">{siteData.aboutStory[language]}</p>}

            <dl className="mt-7 border-t border-[#D9D2C3]">
              {facts.map((fact) => (
                <div
                  key={fact.term}
                  className="grid grid-cols-[120px_minmax(0,1fr)] gap-3.5 border-b border-[#D9D2C3] py-3 max-[560px]:grid-cols-1 max-[560px]:gap-0.5"
                >
                  <dt className={`pt-0.5 text-[13px] font-bold text-[#4D5571] ${isEnglish ? "uppercase tracking-[0.1em]" : ""}`}>
                    {fact.term}
                  </dt>
                  <dd className="m-0 font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/pages/services"
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-[var(--color-blue)] underline-offset-4 hover:underline"
            >
              {isEnglish ? "See what we offer" : "서비스 보기"}
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-hours-heading" className="bg-[var(--color-blue)] py-16 text-white max-[820px]:py-12">
        <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] items-center gap-14 px-[22px] max-[820px]:grid-cols-1 max-[820px]:gap-9">
          <div className="min-w-0">
            <SectionHeading
              id="about-hours-heading"
              label={{ en: "Hours", ko: "영업시간" }}
              title={{ en: "Come by any day but Sunday", ko: "일요일만 빼고 언제든 오세요" }}
            />
            <Link
              href="/pages/contact"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-[6px] border-2 border-[#FFD23F] bg-[#FFD23F] px-5 font-bold text-[#0A1230] no-underline hover:brightness-95"
            >
              {isEnglish ? "Get directions and contact" : "오시는 길 · 문의"}
              <ArrowRightIcon />
            </Link>
          </div>
          <Reveal>
            <LedHoursBoard />
          </Reveal>
        </div>
      </section>
    </>
  )
}
