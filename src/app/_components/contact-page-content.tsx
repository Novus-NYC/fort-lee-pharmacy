"use client"

import Image from "next/image"
import ContactForm from "@/lib/components/contact-form"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import HoursCard from "@/lib/components/hours-card"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import StoreMap from "@/lib/components/store-map"
import { useLanguage } from "@/lib/language-context"
import { siteData, type BilingualText } from "@/lib/site-data"

const quickAnswers: { question: BilingualText; answer: BilingualText }[] = [
  {
    question: { en: "Do I need an appointment for a vaccine?", ko: "예방접종은 예약이 필요한가요?" },
    answer: {
      en: "No. Walk-ins are welcome. Call if you want to check that a specific vaccine is in stock.",
      ko: "아니요. 예약 없이 방문하셔도 됩니다. 특정 백신 재고는 전화로 확인하세요.",
    },
  },
  {
    question: { en: "Do you deliver?", ko: "배달도 하나요?" },
    answer: {
      en: "Yes, free delivery is available. Call us to arrange it.",
      ko: "네, 무료 배달이 가능합니다. 전화로 문의해 주세요.",
    },
  },
  {
    question: { en: "Do you accept Medicare and Medicaid?", ko: "메디케어와 메디케이드를 받나요?" },
    answer: {
      en: "Insurance coverage can vary. Please call us to confirm whether your plan is accepted.",
      ko: "보험 적용 여부는 다를 수 있습니다. 이용 가능한 보험은 전화로 확인해 주세요.",
    },
  },
  {
    question: { en: "Can I speak Korean with the pharmacist?", ko: "약사님과 한국어로 상담할 수 있나요?" },
    answer: {
      en: "Yes. We serve customers in Korean and English.",
      ko: "네, 한국어와 영어로 상담해 드립니다.",
    },
  },
]

const factLink = "underline decoration-1 underline-offset-[3px] hover:text-blue"

export default function ContactPageContent() {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  return (
    <>
      <PageHero
        id="contact-heading"
        tone="wash"
        label={{ en: "Contact", ko: "문의" }}
        title={{ en: "Visit, call or write", ko: "방문, 전화, 메시지 모두 좋아요" }}
        lead={{ en: "We answer in Korean and English.", ko: "한국어와 영어로 답해 드립니다." }}
        aside={
          <div className="border-l-[3px] border-brand py-1 pl-4 sm:pl-5">
            <p className="text-[15px] font-bold text-blue-dark">
              {isEnglish ? "Call the pharmacy" : "약국 전화"}
            </p>
            <a
              href={siteData.phone.href}
              className="mt-1 inline-block text-[clamp(38px,5.4vw,60px)] font-black leading-none tabular-nums text-ink no-underline hover:text-brand"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {siteData.phone.display}
            </a>
          </div>
        }
      >
        <div className="mt-4 flex flex-wrap gap-x-5">
          <a href="#find-heading" className="inline-flex min-h-11 items-center gap-1.5 font-bold text-blue-dark underline underline-offset-4 hover:text-brand">
            {isEnglish ? "Hours and directions" : "영업시간 및 오시는 길"}
            <ArrowRightIcon className="h-[18px] w-[18px] rotate-90" />
          </a>
          <a href="#contact-message" className="inline-flex min-h-11 items-center gap-1.5 font-bold text-blue-dark underline underline-offset-4 hover:text-brand">
            {isEnglish ? "Send a message" : "메시지 보내기"}
            <ArrowRightIcon className="h-[18px] w-[18px] rotate-90" />
          </a>
        </div>
      </PageHero>

      {/* Contact us: details next to the form. */}
      <section aria-label={isEnglish ? "Contact details and message form" : "연락처와 메시지"} className="bg-paper py-16 max-[860px]:py-11">
        <div className="mx-auto grid max-w-content grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] items-start gap-14 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-10">
          <div className="min-w-0">
            {/* Lined up with the form's title on desktop. */}
            <h2
              id="reach-heading"
              className={`min-[861px]:mt-[31px] ${isEnglish ? "text-[32px] font-black leading-none" : "text-[24px] font-bold"}`}
              style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
            >
              {isEnglish ? "Reach us" : "연락처"}
            </h2>
            <dl className="mt-5 border-t border-line">
              {[
                {
                  term: isEnglish ? "Address" : "주소",
                  value: (
                    <a href={siteData.mapUrl} target="_blank" rel="noreferrer" className={factLink}>
                      {siteData.address.street}, {siteData.address.city}, {siteData.address.state}{" "}
                      {siteData.address.postalCode}
                    </a>
                  ),
                },
                {
                  term: isEnglish ? "Phone" : "전화",
                  value: (
                    <a href={siteData.phone.href} className={factLink}>
                      {siteData.phone.display}
                    </a>
                  ),
                },
                { term: isEnglish ? "Fax" : "팩스", value: siteData.fax.display },
                {
                  term: isEnglish ? "Email" : "이메일",
                  value: (
                    <a href={`mailto:${siteData.email}`} className={`${factLink} break-words`}>
                      {siteData.email}
                    </a>
                  ),
                },
              ].map((fact) => (
                <div
                  key={fact.term}
                  className="grid grid-cols-[110px_minmax(0,1fr)] gap-3.5 border-b border-line py-3.5 max-[560px]:grid-cols-1 max-[560px]:gap-0.5"
                >
                  <dt className={`pt-0.5 text-[13px] font-bold text-muted ${isEnglish ? "uppercase tracking-[0.1em]" : ""}`}>
                    {fact.term}
                  </dt>
                  <dd className="m-0 min-w-0 font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal id="contact-message" className="rounded-[10px] border border-line bg-cream p-[30px] max-[560px]:p-5">
            <ContactForm headingAs="h2" />
          </Reveal>
        </div>
      </section>

      {/* Come visit: how to find us, then the door, the hours and the map. */}
      <section aria-labelledby="find-heading" className="bg-cream py-16 max-[860px]:py-11">
        <div className="mx-auto max-w-content px-5">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div className="min-w-0">
              <SectionHeading
                id="find-heading"
                label={{ en: "Find us", ko: "오시는 길" }}
                title={{ en: "Look for the red 약 sign.", ko: "빨간 ‘약’ 간판을 찾으세요." }}
              />
              <p className="mt-[18px] max-w-[56ch]">
                {isEnglish
                  ? "We’re under the blue Pharmacy awning on Lemoine Avenue. Our door is right beside the 약 window."
                  : "르무안 애비뉴의 파란 ‘PHARMACY’ 차양 아래에 있습니다. 입구는 ‘약’ 간판 창문 바로 옆입니다."}
              </p>
            </div>
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 font-bold text-blue underline-offset-4 hover:underline"
            >
              {isEnglish ? "Open in Google Maps" : "구글 지도에서 보기"}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-12 max-[860px]:grid-cols-1 max-[860px]:gap-8">
            {/* The real front door, with a soft offset block behind it. */}
            <Reveal className="relative mb-3 mr-3 w-[220px] before:absolute before:inset-[12px_-12px_-12px_12px] before:rounded-md before:bg-blue-soft before:content-[''] max-[860px]:w-[180px]">
              <Image
                src="/storefront-door.webp"
                alt={
                  isEnglish
                    ? "The pharmacy’s front door beside the window with the glowing red 약 sign, under the blue Pharmacy awning"
                    : "파란 PHARMACY 차양 아래, 빨간 ‘약’ 네온 창문 옆의 약국 입구"
                }
                width={228}
                height={381}
                sizes="220px"
                className="relative h-auto w-full rounded-md"
              />
            </Reveal>

            <div className="grid min-w-0 gap-4">
              <HoursCard />
              <StoreMap className="h-[200px] max-[560px]:h-[240px]" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="bg-paper py-16 max-[860px]:py-11">
        <div className="mx-auto grid max-w-content grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-14 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-8">
          <SectionHeading
            id="faq-heading"
            label={{ en: "FAQ", ko: "자주 묻는 질문" }}
            title={{ en: "Quick answers", ko: "빠른 답변" }}
          />
          <div className="border-b border-line">
            {quickAnswers.map((item) => (
              <details key={item.question.en} className="group border-t border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[18px] font-bold [&::-webkit-details-marker]:hidden">
                  {item.question[language]}
                  <span
                    aria-hidden="true"
                    className="relative h-4 w-4 shrink-0 text-brand before:absolute before:inset-x-0 before:top-[7px] before:h-0.5 before:bg-current after:absolute after:inset-y-0 after:left-[7px] after:w-0.5 after:bg-current group-open:after:rotate-90 motion-safe:after:transition-transform"
                  />
                </summary>
                <p className="mb-[18px] max-w-[60ch] text-muted">{item.answer[language]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
