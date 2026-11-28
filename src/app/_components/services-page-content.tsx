"use client"

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import ServiceSpot from "@/lib/components/illustrations/service-spots"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { siteData, type BilingualText } from "@/lib/site-data"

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

const jumpLinks: { id: string; label: BilingualText }[] = [
  { id: "vaccines", label: { en: "Vaccines", ko: "예방접종" } },
  { id: "prescriptions", label: { en: "Prescriptions", ko: "처방전" } },
  { id: "free-delivery", label: { en: "Delivery", ko: "배달" } },
  { id: "in-the-store", label: { en: "In the store", ko: "매장 상품" } },
]

type ShelfItem = { id: string; name: BilingualText; description: BilingualText }

function serviceById(id: string): ShelfItem {
  const service = siteData.services.find((item) => item.id === id)
  if (!service) throw new Error(`Missing service data: ${id}`)
  return { id: service.id, name: service.name, description: service.description }
}

/*
 * What's on the shelves. Korean health supplements get their own item here
 * (a real draw for Korean-speaking neighbors, and on show at the counter),
 * so over-the-counter gets a shorter description than in the services data.
 */
const shelf: ShelfItem[] = [
  {
    ...serviceById("over-the-counter"),
    description: { en: "Medicines and vitamins.", ko: "의약품과 비타민." },
  },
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

function CallButton({ children }: { children: ReactNode }) {
  return (
    <a
      href={siteData.phone.href}
      className="inline-flex min-h-12 items-center gap-2 rounded-md border-2 border-action-edge bg-action px-5 font-bold text-ink no-underline hover:bg-action-hover"
    >
      <PhoneIcon />
      {children}
    </a>
  )
}

/* One service: art on the left, the details on the right. */
function ServiceRow({
  id,
  tone,
  art,
  label,
  title,
  children,
}: {
  id: string
  tone: "cream" | "paper"
  art: ReactNode
  label: BilingualText
  title: BilingualText
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`py-[84px] max-[860px]:py-16 ${tone === "cream" ? "bg-cream" : "bg-paper"}`}
    >
      <div className="mx-auto grid max-w-content grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-14 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-8">
        <Reveal className="min-w-0">{art}</Reveal>
        <div className="min-w-0">
          <SectionHeading id={`${id}-heading`} label={label} title={title} />
          {children}
        </div>
      </div>
    </section>
  )
}

export default function ServicesPageContent() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"

  return (
    <>
      <PageHero
        id="services-heading"
        label={{ en: "Services", ko: "서비스" }}
        title={{ en: "What we can do for you", ko: "저희가 도와드릴 수 있는 것들" }}
        lead={{
          en: "Questions about any of these? Ask the pharmacist, in Korean or English.",
          ko: "궁금한 점은 약사에게 물어보세요. 한국어와 영어 모두 가능합니다.",
        }}
      />

      <nav aria-label={isEnglish ? "On this page" : "이 페이지에서"} className="border-b border-line bg-cream">
        <ul className="mx-auto flex max-w-content flex-wrap gap-x-[26px] gap-y-1 px-5 py-3">
          {jumpLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="inline-flex min-h-11 items-center font-bold text-blue underline decoration-[1.5px] underline-offset-[5px] hover:text-ink"
              >
                {link.label[language]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ServiceRow
        id="vaccines"
        tone="cream"
        art={<ServiceSpot name="vaccines" className="mx-auto max-w-[340px]" />}
        label={{ en: "Vaccines", ko: "예방접종" }}
        title={{ en: "Walk in. Roll up your sleeve.", ko: "예약 없이 오세요. 바로 맞으세요." }}
      >
        <p className="mt-[18px] max-w-[56ch]">
          {isEnglish
            ? "No appointment needed. Call first if you want to check that a vaccine is in stock."
            : "예약은 필요 없습니다. 원하시는 백신의 재고는 전화로 먼저 확인하실 수 있습니다."}
        </p>
        <ul className="mb-[26px] mt-[22px] border-t border-line">
          {vaccines.map((vaccine) => (
            <li
              key={vaccine.name.en}
              className="flex items-center justify-between gap-3 border-b border-line py-[13px] text-[17px] font-semibold"
            >
              {vaccine.name[language]}
              {vaccine.seasonal && (
                <span className="shrink-0 rounded-md border-[1.5px] border-blue px-2.5 py-0.5 text-[13px] font-bold text-blue">
                  {isEnglish ? "In season" : "접종 시즌"}
                </span>
              )}
            </li>
          ))}
        </ul>
        <CallButton>{isEnglish ? "Call to check stock" : "재고 문의하기"}</CallButton>
      </ServiceRow>

      <ServiceRow
        id="prescriptions"
        tone="paper"
        art={<ServiceSpot name="prescriptions" className="mx-auto max-w-[340px]" />}
        label={{ en: "Prescriptions", ko: "처방전" }}
        title={{ en: "New, refills and transfers", ko: "새 처방, 리필, 이전까지" }}
      >
        <p className="mt-[18px] max-w-[56ch]">
          {isEnglish
            ? "Bring in a new prescription, call about a refill, or move your prescriptions to us. The pharmacist can answer questions in Korean or English."
            : "새 처방전을 가져오시거나, 리필을 전화로 요청하시거나, 처방전을 저희 약국으로 옮기세요. 약사가 한국어와 영어로 답해 드립니다."}
        </p>
        <dl className="mt-[22px] max-w-[560px] border-t border-line">
          {[
            {
              term: isEnglish ? "Insurance" : "보험",
              value: isEnglish
                ? `${siteData.insurance.en}. Call to check your plan.`
                : `${siteData.insurance.ko}. 보험 적용은 전화로 확인하세요.`,
            },
            { term: isEnglish ? "Payment" : "결제", value: siteData.paymentMethods[language] },
          ].map((row) => (
            <div
              key={row.term}
              className="grid grid-cols-[150px_minmax(0,1fr)] gap-4 border-b border-line py-3.5 max-[560px]:grid-cols-1 max-[560px]:gap-0.5"
            >
              <dt className="pt-0.5 text-[14px] font-bold uppercase tracking-[0.06em] text-muted">{row.term}</dt>
              <dd className="m-0 font-semibold">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-3.5 rounded-lg border border-line bg-cream px-5 py-[18px]">
          <p>
            <b className="block">{isEnglish ? "Moving your prescriptions to us?" : "처방전을 옮기고 싶으신가요?"}</b>
            <span className="block text-[15px] text-muted">
              {isEnglish
                ? "We contact your old pharmacy so you don’t have to."
                : "기존 약국과의 연락은 저희가 합니다."}
            </span>
          </p>
          <Link
            href="/#switch"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-ink px-4 font-bold text-ink no-underline hover:bg-ink hover:text-white"
          >
            {isEnglish ? "How switching works" : "약국 옮기는 방법"}
            <ArrowRightIcon />
          </Link>
        </div>
      </ServiceRow>

      <ServiceRow
        id="free-delivery"
        tone="cream"
        art={<ServiceSpot name="free-delivery" className="mx-auto max-w-[340px]" />}
        label={{ en: "Free delivery", ko: "무료 배달" }}
        title={{ en: "We bring it to your door", ko: "집 앞까지 가져다 드립니다" }}
      >
        <dl className="mb-[26px] mt-[22px] border-t border-line">
          {deliveryFacts.map((fact) => (
            <div
              key={fact.term.en}
              className="grid grid-cols-[180px_minmax(0,1fr)] gap-3 border-b border-line py-[13px] max-[560px]:grid-cols-1 max-[560px]:gap-0.5"
            >
              <dt className="font-bold">{fact.term[language]}</dt>
              <dd className="m-0 text-muted">{fact.detail[language]}</dd>
            </div>
          ))}
        </dl>
        <CallButton>{isEnglish ? "Call to arrange delivery" : "배달 신청하기"}</CallButton>
      </ServiceRow>

      <ServiceRow
        id="in-the-store"
        tone="paper"
        art={
          // Two real photos from the store, pinned up like snapshots.
          <div className="relative mx-auto h-[360px] max-w-[440px] max-[560px]:h-[300px]">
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
              className="absolute left-[4%] top-0 w-[228px] -rotate-2 rounded border-[6px] border-white shadow-[0_6px_16px_rgba(10,18,48,0.12)] max-[560px]:w-[180px]"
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
              className="absolute bottom-0 right-[4%] w-[228px] rotate-2 rounded border-[6px] border-white shadow-[0_6px_16px_rgba(10,18,48,0.12)] max-[560px]:w-[180px]"
            />
          </div>
        }
        label={{ en: "In the store", ko: "매장 상품" }}
        title={{ en: "Everyday health, close to home", ko: "가까운 곳에서 챙기는 건강" }}
      >
        <p className="mt-[18px] max-w-[56ch]">
          {isEnglish
            ? "Stop in for the things you need between prescriptions. If you don’t see it, ask at the counter."
            : "처방약 외에 필요한 것들도 들러서 챙겨 가세요. 찾는 물건이 안 보이면 계산대에 물어보세요."}
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-x-7 gap-y-[22px] max-[560px]:grid-cols-1">
          {shelf.map((item) => (
            <li key={item.id} id={item.id} className="min-w-0 border-t-2 border-ink pt-3">
              <span lang={otherLanguage} className="mb-0.5 block text-[14px] font-bold text-blue-dark">
                {item.name[otherLanguage]}
              </span>
              <b className="block text-[17px] leading-[1.3]">{item.name[language]}</b>
              <span className="mt-1 block text-[15px] text-muted">{item.description[language]}</span>
            </li>
          ))}
        </ul>
      </ServiceRow>

      <section aria-labelledby="services-band-heading" className="bg-blue py-11 text-white">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-[18px] px-5">
          <h2 id="services-band-heading" className="text-[clamp(30px,3.6vw,44px)]">
            {isEnglish ? "Not sure if we carry it? Call and ask." : "찾는 상품이 있는지 궁금하세요? 전화로 물어보세요."}
          </h2>
          <CallButton>{siteData.phone.display}</CallButton>
        </div>
      </section>
    </>
  )
}
