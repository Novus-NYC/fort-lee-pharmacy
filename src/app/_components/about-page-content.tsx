"use client"

import Image from "next/image"
import Link from "next/link"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import HoursCard from "@/lib/components/hours-card"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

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
        title={{ en: "A Fort Lee pharmacy that speaks your language", ko: "우리말이 통하는 포트리 동네 약국" }}
        lead={{
          en: "Fort Lee Pharmacy & Surgicals is a neighborhood pharmacy on Lemoine Avenue, serving families in Korean and English.",
          ko: "포트리 약국은 르무안 애비뉴에서 한국어와 영어로 이웃 가족과 함께하는 동네 약국입니다.",
        }}
      />

      <section aria-labelledby="story-heading" className="bg-cream py-[88px] max-[860px]:py-16">
        <div className="mx-auto grid max-w-content grid-cols-[auto_minmax(0,1fr)] items-center gap-20 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-10">
          {/* The real storefront, with a soft offset block behind it. */}
          <Reveal className="relative mb-[18px] mr-[18px] w-[240px] before:absolute before:inset-[18px_-18px_-18px_18px] before:rounded-md before:bg-blue-soft before:content-[''] max-[560px]:w-[200px]">
            <Image
              src={siteData.storefrontImage}
              alt={
                isEnglish
                  ? "Fort Lee Pharmacy’s storefront on Lemoine Avenue, under the blue Pharmacy awning"
                  : "르무안 애비뉴, 파란 PHARMACY 차양 아래의 포트리 약국 외관"
              }
              width={727}
              height={1020}
              sizes="240px"
              className="relative h-auto w-full rounded-md"
            />
          </Reveal>

          <div className="min-w-0">
            <SectionHeading
              id="story-heading"
              label={{ en: "The pharmacy", ko: "약국 소개" }}
              title={{ en: "On Lemoine Avenue", ko: "르무안 애비뉴에서" }}
            />
            <p className="mt-[18px] max-w-[56ch]">
              {isEnglish
                ? "Fort Lee Pharmacy & Surgicals is under the blue Pharmacy awning on Lemoine Avenue. Look for the red 약 sign in the window."
                : "포트리 약국은 르무안 애비뉴의 파란 ‘PHARMACY’ 차양 아래에 있습니다. 창문의 빨간 ‘약’ 간판을 찾으세요."}
            </p>
            <p className="mt-3.5 max-w-[56ch]">
              {isEnglish
                ? "Neighbors come in for prescriptions, walk-in vaccines, medical supplies and everyday care. Ask the pharmacist anything, in Korean or English."
                : "이웃분들이 처방약, 예약 없는 예방접종, 의료용품, 생활 건강용품을 찾아 들르십니다. 궁금한 것은 무엇이든 한국어나 영어로 약사에게 물어보세요."}
            </p>
            {siteData.aboutStory && <p className="mt-3.5 max-w-[56ch]">{siteData.aboutStory[language]}</p>}
            <Link
              href="/pages/services"
              className="mt-[22px] inline-flex min-h-11 items-center gap-2 font-bold text-blue underline-offset-4 hover:underline"
            >
              {isEnglish ? "See what we offer" : "서비스 보기"}
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick facts on one blue bar. */}
      <section aria-label={isEnglish ? "Quick facts" : "한눈에 보기"} className="bg-blue py-[26px] text-white">
        <dl className="mx-auto grid max-w-content grid-cols-5 gap-y-5 px-5 max-[860px]:grid-cols-3 max-[560px]:grid-cols-2">
          {facts.map((fact) => (
            <div
              key={fact.term}
              className="min-w-0 py-0.5 pr-4 min-[861px]:border-l min-[861px]:border-white/25 min-[861px]:px-[22px] min-[861px]:first:border-l-0 min-[861px]:first:pl-0"
            >
              <dt className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#C5D4FF]">{fact.term}</dt>
              <dd className="m-0 mt-1 text-[17px] font-bold leading-[1.3]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="about-hours-heading" className="bg-paper py-[88px] max-[860px]:py-16">
        <div className="mx-auto grid max-w-content grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] items-center gap-14 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-9">
          <div className="min-w-0">
            <SectionHeading
              id="about-hours-heading"
              label={{ en: "Hours", ko: "영업시간" }}
              title={{ en: "Come by any day but Sunday", ko: "일요일만 빼고 언제든 오세요" }}
            />
            <Link
              href="/pages/contact"
              className="mt-[26px] inline-flex min-h-12 items-center gap-2 rounded-md border-2 border-action-edge bg-action px-5 font-bold text-ink no-underline hover:bg-action-hover"
            >
              {isEnglish ? "Get directions and contact" : "오시는 길 · 문의"}
              <ArrowRightIcon />
            </Link>
          </div>
          <Reveal>
            <HoursCard />
          </Reveal>
        </div>
      </section>
    </>
  )
}
