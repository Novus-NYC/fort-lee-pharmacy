"use client"

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { siteData, type BilingualText, type Service } from "@/lib/site-data"

const yellowButton =
  "inline-flex min-h-11 w-fit items-center gap-2 rounded-[6px] border-2 border-[#FFD23F] bg-[#FFD23F] px-4 text-[15px] font-bold text-[#0A1230] no-underline hover:brightness-95"

function serviceById(id: string): Service {
  const service = siteData.services.find((item) => item.id === id)
  if (!service) throw new Error(`Missing service data: ${id}`)
  return service
}

type ShelfItem = { id: string; name: BilingualText; description: BilingualText }

/*
 * What's on the shelves. Korean health supplements get their own item (a
 * real draw for Korean-speaking neighbors, and on show at the counter), so
 * over-the-counter gets a shorter description than in the services data.
 * Ids match the homepage cards, which link to /pages/services#<id>.
 */
const shelf: ShelfItem[] = [
  { ...serviceById("over-the-counter"), description: { en: "Medicines and vitamins.", ko: "의약품과 비타민." } },
  {
    id: "korean-health-supplements",
    name: { en: "Korean health supplements", ko: "한국 건강기능식품" },
    description: {
      en: "Supplements from Korean brands, at the counter.",
      ko: "계산대에서 한국 브랜드 건강기능식품을 만나보세요.",
    },
  },
  serviceById("medical-supplies"),
  serviceById("household-and-personal-care"),
]

/** A small bullet list with sky-blue dots, used inside the service cards. */
function DotList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item, index) => (
        <li key={index} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#8FD3FF] before:content-['']">
          {item}
        </li>
      ))}
    </ul>
  )
}

/* One featured service: header, then its details on show (no dropdowns).
   No call button per card: the hero and navbar already have one. */
function ServiceCard({
  service,
  index,
  children,
}: {
  service: Service
  index: number
  children: ReactNode
}) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"

  return (
    <Reveal
      as="article"
      id={service.id}
      index={index}
      className="flex min-w-0 flex-col rounded-[4px] border-t-4 border-[#8FD3FF] bg-[#0B1636] p-[22px] pb-6"
    >
      <span lang={otherLanguage} className="text-[14.5px] font-bold text-[#8FD3FF]">
        {service.name[otherLanguage]}
      </span>
      <h2
        id={`${service.id}-heading`}
        className={isEnglish ? "mt-0.5 text-[30px] leading-[1.05]" : "mt-0.5 text-[23px] font-bold leading-[1.3]"}
        style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
      >
        {service.name[language]}
      </h2>
      {service.badge && (
        <span
          className={`mt-3 inline-flex w-fit rounded-[4px] border-[1.5px] border-[#8FD3FF] px-2.5 py-1 text-[13px] font-bold leading-tight text-[#8FD3FF] ${
            isEnglish ? "uppercase tracking-[0.08em]" : ""
          }`}
        >
          {service.badge[language]}
        </span>
      )}
      <div className="mt-4 flex-1 border-t border-white/15 pt-4 text-[15.5px] leading-[1.55] text-[#D5DCEF]">{children}</div>
    </Reveal>
  )
}

export default function ServicesPageContent() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const t = (text: BilingualText) => text[language]

  const vaccines: { name: BilingualText; seasonal?: boolean }[] = [
    { name: { en: "COVID-19 (Pfizer and Moderna)", ko: "코로나19 (화이자·모더나)" } },
    { name: { en: "Flu", ko: "독감" }, seasonal: true },
    { name: { en: "Shingles", ko: "대상포진" } },
    { name: { en: "Pneumococcal", ko: "폐렴구균" } },
    { name: { en: "Tdap (tetanus, diphtheria, whooping cough)", ko: "Tdap (파상풍·디프테리아·백일해)" } },
  ]

  const deliveryFacts: { term: BilingualText; detail: BilingualText }[] = [
    { term: { en: "Free", ko: "무료" }, detail: { en: "No delivery charge.", ko: "배달비가 없습니다." } },
    {
      term: { en: "Call to set up", ko: "전화로 신청" },
      detail: { en: "Ask how delivery works for your area.", ko: "사시는 지역의 배달 방법을 문의하세요." },
    },
    {
      term: { en: "Korean and English", ko: "한국어 · 영어" },
      detail: { en: "Arrange it in the language you prefer.", ko: "편한 언어로 신청하세요." },
    },
  ]

  return (
    <>
      <PageHero
        id="services-page-heading"
        label={{ en: "Services", ko: "서비스" }}
        title={{ en: "What we can do for you", ko: "저희가 도와드립니다" }}
        lead={{
          en: "Prescriptions, vaccines, delivery and everyday health, in Korean and English.",
          ko: "처방전, 예방접종, 배달, 생활 건강까지. 한국어와 영어로.",
        }}
        aside={
          <div className="grid justify-items-start gap-2 min-[821px]:justify-items-end">
            <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#CFE0FF]">
              {isEnglish ? "Questions? Ask the pharmacist" : "궁금한 점은 약사에게"}
            </span>
            <a href={siteData.phone.href} className={yellowButton}>
              <PhoneIcon />
              {siteData.phone.display}
            </a>
          </div>
        }
      />

      {/* The three main services, with their details on show. */}
      <section aria-label={isEnglish ? "Main services" : "주요 서비스"} className="bg-[var(--color-blue)] py-14 text-white max-[820px]:py-10">
        <div className="mx-auto grid max-w-[1120px] grid-cols-3 items-stretch gap-4 px-[22px] max-[980px]:grid-cols-1 max-[980px]:max-w-[640px]">
          <ServiceCard
            service={serviceById("vaccines")}
            index={0}
          >
            <p className="mb-3">
              {isEnglish
                ? "No appointment needed. Call first if you want to check that a vaccine is in stock."
                : "예약은 필요 없습니다. 원하시는 백신의 재고는 전화로 먼저 확인하실 수 있습니다."}
            </p>
            <DotList
              items={vaccines.map((vaccine) => (
                <span key={vaccine.name.en} className="text-white">
                  {t(vaccine.name)}
                  {vaccine.seasonal && <span className="text-[#8FD3FF]"> · {isEnglish ? "in season" : "접종 시즌"}</span>}
                </span>
              ))}
            />
          </ServiceCard>

          <ServiceCard
            service={serviceById("prescriptions")}
            index={1}
          >
            <DotList
              items={[
                <span key="new" className="text-white">{isEnglish ? "New prescriptions" : "새 처방"}</span>,
                <span key="refills" className="text-white">{isEnglish ? "Refills" : "리필"}</span>,
                <span key="transfers" className="text-white">
                  {isEnglish ? "Transfers from another pharmacy" : "다른 약국에서 이전"}
                </span>,
              ]}
            />
            <dl className="mt-4 grid gap-2.5 border-t border-white/15 pt-4">
              <div>
                <dt className={`text-[12.5px] font-bold text-[#8FD3FF] ${isEnglish ? "uppercase tracking-[0.1em]" : ""}`}>
                  {isEnglish ? "Insurance" : "보험"}
                </dt>
                <dd className="m-0">
                  {isEnglish
                    ? `${siteData.insurance.en}. Call to check your plan.`
                    : `${siteData.insurance.ko}. 보험 적용은 전화로 확인하세요.`}
                </dd>
              </div>
              <div>
                <dt className={`text-[12.5px] font-bold text-[#8FD3FF] ${isEnglish ? "uppercase tracking-[0.1em]" : ""}`}>
                  {isEnglish ? "Payment" : "결제"}
                </dt>
                <dd className="m-0">{t(siteData.paymentMethods)}</dd>
              </div>
            </dl>
          </ServiceCard>

          <ServiceCard
            service={serviceById("free-delivery")}
            index={2}
          >
            <p className="mb-3">{t(serviceById("free-delivery").description)}</p>
            <dl className="grid gap-2.5">
              {deliveryFacts.map((fact) => (
                <div key={fact.term.en}>
                  <dt className="font-bold text-white">{t(fact.term)}</dt>
                  <dd className="m-0">{t(fact.detail)}</dd>
                </div>
              ))}
            </dl>
          </ServiceCard>
        </div>
      </section>

      {/* In the store: real photos and what's on the shelves. */}
      <section aria-labelledby="in-the-store-heading" className="bg-[var(--color-paper)] py-16 text-[var(--color-navy)] max-[820px]:py-12">
        <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-14 px-[22px] max-[820px]:grid-cols-1 max-[820px]:gap-10">
          <Reveal className="relative mx-auto h-[340px] w-full max-w-[440px] max-[560px]:h-[290px]">
            <Image
              src="/store-aisle.webp"
              alt={
                isEnglish
                  ? "A store aisle lined with shelves of vitamins, supplements and over-the-counter medicine"
                  : "비타민, 건강보조식품, 일반의약품이 진열된 매장 통로"
              }
              width={294}
              height={220}
              sizes="228px"
              className="absolute left-[4%] top-0 w-[228px] -rotate-2 rounded border-[6px] border-white shadow-[0_6px_16px_rgba(10,18,48,0.14)] max-[560px]:w-[180px]"
            />
            <Image
              src="/store-counter.webp"
              alt={
                isEnglish
                  ? "The front counter with Korean health supplements and vitamins on display"
                  : "한국 건강보조식품과 비타민이 진열된 계산대"
              }
              width={294}
              height={220}
              sizes="228px"
              className="absolute bottom-0 right-[4%] w-[228px] rotate-2 rounded border-[6px] border-white shadow-[0_6px_16px_rgba(10,18,48,0.14)] max-[560px]:w-[180px]"
            />
          </Reveal>

          <div className="min-w-0">
            <SectionHeading
              id="in-the-store-heading"
              label={{ en: "In the store", ko: "매장 상품" }}
              title={{ en: "Everyday health, close to home", ko: "가까운 곳에서 챙기는 건강" }}
              tone="dark"
            />
            <p className="mt-4 max-w-[56ch]">
              {isEnglish
                ? "Stop in for the things you need between prescriptions. If you don’t see it, ask at the counter."
                : "처방약 외에 필요한 것들도 들러서 챙겨 가세요. 찾는 물건이 안 보이면 계산대에 물어보세요."}
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-7 gap-y-5 max-[560px]:grid-cols-1">
              {shelf.map((item) => (
                <li key={item.id} id={item.id} className="min-w-0 border-t-2 border-[var(--color-navy)] pt-3">
                  <span lang={otherLanguage} className="mb-0.5 block text-[14px] font-bold text-[#17338F]">
                    {item.name[otherLanguage]}
                  </span>
                  <b className="block text-[17px] leading-[1.3]">{t(item.name)}</b>
                  <span className="mt-1 block text-[15px] text-[#4D5571]">{t(item.description)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 font-semibold">
              {isEnglish ? "Not sure if we carry it?" : "찾는 상품이 있는지 궁금하세요?"}{" "}
              <a href={siteData.phone.href} className="text-[var(--color-blue)] underline underline-offset-4">
                {isEnglish ? `Call ${siteData.phone.display}` : `${siteData.phone.display}로 전화하세요`}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Closing band: the next step for someone switching pharmacies. */}
      <section aria-labelledby="services-switch-heading" className="bg-[var(--color-blue)] py-12 text-white">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-5 px-[22px]">
          <div>
            <h2
              id="services-switch-heading"
              className={isEnglish ? "text-[clamp(30px,3.6vw,46px)] leading-[1.05]" : "text-[clamp(24px,3vw,34px)] font-bold"}
              style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
            >
              {isEnglish ? "Moving your prescriptions to us?" : "처방전을 옮기고 싶으신가요?"}
            </h2>
            <p className="mt-2 text-[#DFE5F5]">
              {isEnglish ? "We contact your old pharmacy so you don’t have to." : "기존 약국과의 연락은 저희가 합니다."}
            </p>
          </div>
          <Link href="/#switch" className={`${yellowButton} min-h-12 px-5 text-base`}>
            {isEnglish ? "See how switching works" : "약국 옮기는 방법"}
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
