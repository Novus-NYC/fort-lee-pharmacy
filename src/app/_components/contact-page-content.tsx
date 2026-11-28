"use client"

import Image from "next/image"
import ContactForm from "@/lib/components/contact-form"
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
        label={{ en: "Contact", ko: "문의" }}
        title={{ en: "Visit, call or write", ko: "방문, 전화, 메시지 모두 좋아요" }}
        lead={{ en: "We answer in Korean and English.", ko: "한국어와 영어로 답해 드립니다." }}
      >
        <p className="mt-6">
          <span className="block text-[14px] font-bold uppercase tracking-[0.1em] text-blue">
            {isEnglish ? "Call the pharmacy" : "약국 전화"}
          </span>
          <a
            href={siteData.phone.href}
            className="mt-1 inline-block text-[clamp(44px,5.4vw,64px)] font-black leading-none text-blue no-underline hover:text-brand"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {siteData.phone.display}
          </a>
        </p>
      </PageHero>

      <section aria-label={isEnglish ? "Contact details and message form" : "연락처와 메시지"} className="bg-paper py-[88px] max-[860px]:py-16">
        <div className="mx-auto grid max-w-content grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] items-start gap-14 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-10">
          <div className="grid min-w-0 content-start gap-[34px]">
            <div>
              <h2
                id="reach-heading"
                className="text-[14px] font-bold uppercase leading-normal tracking-[0.14em] text-blue"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {isEnglish ? "Reach us" : "연락처"}
              </h2>
              <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 max-[560px]:grid-cols-1">
                <div className="col-span-2 max-[560px]:col-span-1">
                  <dt className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
                    {isEnglish ? "Address" : "주소"}
                  </dt>
                  <dd className="m-0 mt-0.5 font-semibold">
                    <a href={siteData.mapUrl} target="_blank" rel="noreferrer" className={factLink}>
                      {siteData.address.street}
                      <br />
                      {siteData.address.city}, {siteData.address.state} {siteData.address.postalCode}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
                    {isEnglish ? "Fax" : "팩스"}
                  </dt>
                  <dd className="m-0 mt-0.5 font-semibold">{siteData.fax.display}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
                    {isEnglish ? "Email" : "이메일"}
                  </dt>
                  <dd className="m-0 mt-0.5 break-words font-semibold">
                    <a href={`mailto:${siteData.email}`} className={factLink}>
                      {siteData.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <HoursCard />
          </div>

          <Reveal className="rounded-[10px] border border-line bg-cream p-[30px] max-[560px]:p-5">
            <ContactForm headingAs="h2" />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="find-heading" className="bg-cream py-[88px] max-[860px]:py-16">
        <div className="mx-auto grid max-w-content grid-cols-[auto_minmax(0,1fr)] items-center gap-16 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-10">
          <Reveal className="relative mb-3 mr-3 w-[200px] before:absolute before:inset-[12px_-12px_-12px_12px] before:rounded-md before:bg-blue-soft before:content-[''] max-[860px]:w-[170px]">
            <Image
              src="/storefront-door.webp"
              alt={
                isEnglish
                  ? "The pharmacy’s front door beside the window with the glowing red 약 sign, under the blue Pharmacy awning"
                  : "파란 PHARMACY 차양 아래, 빨간 ‘약’ 네온 창문 옆의 약국 입구"
              }
              width={228}
              height={381}
              sizes="200px"
              className="relative h-auto w-full rounded-md"
            />
          </Reveal>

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
            <StoreMap className="mt-6 h-[320px] max-[560px]:h-[280px]" />
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-bold text-blue underline-offset-4 hover:underline"
            >
              {isEnglish ? "Open in Google Maps" : "구글 지도에서 보기"}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="bg-paper py-[88px] max-[860px]:py-16">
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
                    className="text-[26px] font-black leading-none text-brand"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">–</span>
                  </span>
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
