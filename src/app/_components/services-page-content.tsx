"use client"

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import HeroArtwork from "@/lib/components/hero-art/hero-artwork"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import ServiceSpot, { type ServiceSpotName } from "@/lib/components/illustrations/service-spots"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { siteData, type BilingualText, type Service } from "@/lib/site-data"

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

function serviceById(id: string): Service {
  const service = siteData.services.find((item) => item.id === id)
  if (!service) throw new Error(`Missing service data: ${id}`)
  return service
}

const primaryServices = ["vaccines", "prescriptions", "free-delivery"].map(serviceById)

type ShelfItem = { id: string; name: BilingualText; description: BilingualText }

/*
 * What's on the shelves. Korean health supplements get their own item here
 * (a real draw for Korean-speaking neighbors, and on show at the counter),
 * so over-the-counter gets a shorter description than in the services data.
 * Ids match the homepage list, which links to /pages/services#<id>.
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

/** Small dotted list used inside the service cards. */
function DotList({ items }: { items: { key: string; content: ReactNode }[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li
          key={item.key}
          className="relative pl-4 font-semibold before:absolute before:left-0 before:top-[0.62em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-blue before:content-['']"
        >
          {item.content}
        </li>
      ))}
    </ul>
  )
}

/*
 * One service as a card: drawing, names, then its details on show. The cards
 * sit side by side, so the three main services read at a glance. No call
 * button per card: the navbar (and the phone bar) always has one.
 */
function ServiceCard({ id, index, children }: { id: ServiceSpotName; index: number; children: ReactNode }) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const service = serviceById(id)

  return (
    <Reveal
      as="article"
      id={id}
      index={index}
      className="flex min-w-0 flex-col rounded-lg border border-line bg-paper p-[26px] target:border-blue max-[560px]:p-5"
    >
      <ServiceSpot name={id} className="mb-5 max-w-[220px]" />
      <span lang={otherLanguage} className="text-[15px] font-bold text-blue-dark">
        {service.name[otherLanguage]}
      </span>
      <h2
        id={`${id}-heading`}
        className={isEnglish ? "mt-1 text-[32px] leading-none" : "mt-1 text-[24px] leading-[1.25]"}
      >
        {service.name[language]}
      </h2>
      {service.badge && (
        <span className="mt-3 w-fit rounded-md border-[1.5px] border-blue px-3 py-0.5 text-[14px] font-bold text-blue">
          {service.badge[language]}
        </span>
      )}
      <div className="mt-4 flex-1 border-t border-line pt-4 text-[16px]">{children}</div>
    </Reveal>
  )
}

export default function ServicesPageContent() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const t = (text: BilingualText) => text[language]

  return (
    <>
      <PageHero
        id="services-heading"
        tone="ink"
        label={{ en: "Services", ko: "서비스" }}
        title={{ en: "From the counter to your door.", ko: "약국에서 집 앞까지." }}
        lead={{
          en: "Questions about any of these? Ask the pharmacist, in Korean or English.",
          ko: "궁금한 점은 약사에게 물어보세요. 한국어와 영어 모두 가능합니다.",
        }}
        aside={<HeroArtwork scene="foil" />}
      >
        <nav aria-label={isEnglish ? "Jump to a service" : "서비스 바로가기"} className="mt-4 flex flex-wrap gap-x-5">
          {primaryServices.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="group inline-flex min-h-11 items-center gap-1.5 font-bold underline underline-offset-4 hover:text-action focus-visible:text-action"
            >
              {service.name[language]}
              <ArrowRightIcon className="h-4 w-4 rotate-90 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-y-0.5" />
            </a>
          ))}
        </nav>
      </PageHero>

      {/* The three main services, side by side. */}
      <section aria-label={isEnglish ? "Main services" : "주요 서비스"} className="bg-cream py-[72px] max-[860px]:py-14">
        <div className="mx-auto grid max-w-content grid-cols-3 items-stretch gap-5 px-5 max-[980px]:max-w-[620px] max-[980px]:grid-cols-1">
          <ServiceCard id="vaccines" index={0}>
            <p className="mb-3 text-muted">
              {isEnglish
                ? "No appointment needed. Call first if you want to check that a vaccine is in stock."
                : "예약은 필요 없습니다. 원하시는 백신의 재고는 전화로 먼저 확인하실 수 있습니다."}
            </p>
            <DotList
              items={vaccines.map((vaccine) => ({
                key: vaccine.name.en,
                content: (
                  <>
                    {t(vaccine.name)}
                    {vaccine.seasonal && (
                      <span className="font-bold text-blue"> · {isEnglish ? "in season" : "접종 시즌"}</span>
                    )}
                  </>
                ),
              }))}
            />
          </ServiceCard>

          <ServiceCard id="prescriptions" index={1}>
            <DotList
              items={[
                { key: "new", content: isEnglish ? "New prescriptions" : "새 처방" },
                { key: "refills", content: isEnglish ? "Refills" : "리필" },
                { key: "transfers", content: isEnglish ? "Transfers from another pharmacy" : "다른 약국에서 이전" },
              ]}
            />
            <dl className="mt-4 grid gap-2.5 border-t border-line pt-4">
              <div>
                <dt className={`text-[13px] font-bold text-muted ${isEnglish ? "uppercase tracking-[0.1em]" : ""}`}>
                  {isEnglish ? "Insurance" : "보험"}
                </dt>
                <dd className="m-0">
                  {isEnglish
                    ? `${siteData.insurance.en}. Call to check your plan.`
                    : `${siteData.insurance.ko}. 보험 적용은 전화로 확인하세요.`}
                </dd>
              </div>
              <div>
                <dt className={`text-[13px] font-bold text-muted ${isEnglish ? "uppercase tracking-[0.1em]" : ""}`}>
                  {isEnglish ? "Payment" : "결제"}
                </dt>
                <dd className="m-0">{t(siteData.paymentMethods)}</dd>
              </div>
            </dl>
            <Link
              href="/#switch"
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-blue underline-offset-4 hover:underline"
            >
              {isEnglish ? "How switching works" : "약국 옮기는 방법"}
              <ArrowRightIcon />
            </Link>
          </ServiceCard>

          <ServiceCard id="free-delivery" index={2}>
            <p className="mb-3 text-muted">{t(serviceById("free-delivery").description)}</p>
            <dl className="grid gap-2.5">
              {deliveryFacts.map((fact) => (
                <div key={fact.term.en}>
                  <dt className="font-bold">{t(fact.term)}</dt>
                  <dd className="m-0 text-muted">{t(fact.detail)}</dd>
                </div>
              ))}
            </dl>
          </ServiceCard>
        </div>
      </section>

      {/* In the store: real photos and what's on the shelves. */}
      <section aria-labelledby="in-the-store-heading" className="bg-paper py-[84px] max-[860px]:py-16">
        <div className="mx-auto grid max-w-content grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-14 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-8">
          {/* Two real photos from the store, pinned up like snapshots. */}
          <Reveal className="relative mx-auto h-[360px] w-full max-w-[440px] max-[560px]:h-[300px]">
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
          </Reveal>

          <div className="min-w-0">
            <SectionHeading
              id="in-the-store-heading"
              label={{ en: "In the store", ko: "매장 상품" }}
              title={{ en: "Everyday health, close to home", ko: "가까운 곳에서 챙기는 건강" }}
            />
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
          </div>
        </div>
      </section>

      <section aria-labelledby="services-band-heading" className="bg-blue py-11 text-white">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-[18px] px-5">
          <h2 id="services-band-heading" className="text-[clamp(30px,3.6vw,44px)]">
            {isEnglish ? "Not sure if we carry it? Call and ask." : "찾는 상품이 있는지 궁금하세요? 전화로 물어보세요."}
          </h2>
          <a
            href={siteData.phone.href}
            className="inline-flex min-h-12 items-center gap-2 rounded-md border-2 border-action-edge bg-action px-5 font-bold text-ink no-underline hover:bg-action-hover"
          >
            <PhoneIcon />
            {siteData.phone.display}
          </a>
        </div>
      </section>
    </>
  )
}
