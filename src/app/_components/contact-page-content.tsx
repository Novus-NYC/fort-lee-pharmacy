"use client"

import ContactSection from "@/app/_components/contact-section"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

const quickAnswers = [
  {
    question: {
      en: "Do I need an appointment for a vaccine?",
      ko: "예방접종은 예약이 필요한가요?",
    },
    answer: {
      en: "No. Walk-ins are welcome. Call if you want to check that a specific vaccine is in stock.",
      ko: "아니요. 예약 없이 방문하셔도 됩니다. 특정 백신 재고는 전화로 확인하세요.",
    },
  },
  {
    question: {
      en: "Do you deliver?",
      ko: "배달도 하나요?",
    },
    answer: {
      en: "Yes, free delivery is available. Call us to arrange it.",
      ko: "네, 무료 배달이 가능합니다. 전화로 문의해 주세요.",
    },
  },
  {
    question: {
      en: "Do you accept Medicare and Medicaid?",
      ko: "메디케어와 메디케이드를 받나요?",
    },
    answer: {
      en: "Insurance coverage can vary. Please call us to confirm whether your plan is accepted.",
      ko: "보험 적용 여부는 다를 수 있습니다. 이용 가능한 보험은 전화로 확인해 주세요.",
    },
  },
  {
    question: {
      en: "Can I speak Korean with the pharmacist?",
      ko: "약사님과 한국어로 상담할 수 있나요?",
    },
    answer: {
      en: "Yes. We serve customers in Korean and English.",
      ko: "네, 한국어와 영어로 상담해 드립니다.",
    },
  },
]

export default function ContactPageContent() {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  return (
    <>
      <PageHero
        id="contact-page-heading"
        label={{ en: "Contact", ko: "문의" }}
        title={{ en: "Visit, call, or write", ko: "방문, 전화, 문의" }}
        lead={{ en: "We answer in Korean and English.", ko: "한국어와 영어로 답해 드립니다." }}
        aside={
          // The fastest way to reach the pharmacy, as big as the title.
          <p className="grid justify-items-start gap-1.5 min-[821px]:justify-items-end">
            <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#CFE0FF]">
              {isEnglish ? "Call the pharmacy" : "약국 전화"}
            </span>
            <a
              href={siteData.phone.href}
              className="text-[clamp(40px,5vw,60px)] font-black leading-none text-white no-underline hover:text-[#FFD23F]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {siteData.phone.display}
            </a>
          </p>
        }
      />

      <ContactSection hideHeading />

      <section aria-labelledby="contact-faq-heading" className="bg-[#FFFDF9] py-16 text-[var(--color-navy)] max-[820px]:py-12">
        <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-14 px-[22px] max-[820px]:grid-cols-1 max-[820px]:gap-7">
          <SectionHeading
            id="contact-faq-heading"
            label={{ en: "FAQ", ko: "자주 묻는 질문" }}
            title={{ en: "Quick answers", ko: "빠른 답변" }}
            tone="dark"
          />

          <div className="border-b border-[#D9D2C3]">
            {quickAnswers.map((item, index) => (
              <Reveal as="details" key={item.question.en} index={index} className="group border-t border-[#D9D2C3]">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[18px] font-bold [&::-webkit-details-marker]:hidden">
                  {item.question[language]}
                  <span
                    aria-hidden="true"
                    className="text-[26px] font-black leading-none text-[var(--color-blue)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">–</span>
                  </span>
                </summary>
                <p className="mb-[18px] max-w-[60ch] text-[16px] leading-relaxed text-[#4D5571]">{item.answer[language]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
