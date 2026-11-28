"use client"

import ContactSection from "@/app/_components/contact-section"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"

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

  return (
    <>
      <header className="pt-11 pb-2">
        <div className="mx-auto max-w-[1120px] px-[22px]">
          <SectionHeading
            id="contact-page-heading"
            as="h1"
            label={{ en: "Contact", ko: "문의" }}
            title={{ en: "Visit, call, or write", ko: "방문, 전화, 문의" }}
          />
        </div>
      </header>

      <ContactSection hideHeading />

      <section
        aria-labelledby="contact-faq-heading"
        className="bg-[var(--color-paper)] py-11 text-[var(--color-navy)]"
      >
        <div className="mx-auto max-w-[1120px] px-[22px]">
          <SectionHeading
            id="contact-faq-heading"
            label={{ en: "FAQ", ko: "자주 묻는 질문" }}
            title={{ en: "Quick answers", ko: "빠른 답변" }}
            tone="dark"
            className="mb-6"
          />

          <div className="border-t-2 border-[#0A1230]/20">
            {quickAnswers.map((item, index) => (
              <Reveal
                as="details"
                key={item.question.en}
                index={index}
                className="border-b-2 border-[#0A1230]/20 py-1.5"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                  {item.question[language]}
                </summary>
                <p className="max-w-[60ch] pb-3 text-[16px] leading-relaxed">
                  {item.answer[language]}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
