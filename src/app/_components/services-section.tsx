"use client"

import Link from "next/link"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import ServiceSpot, { hasServiceSpot } from "@/lib/components/illustrations/service-spots"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

/** The three services with drawings get large cards; the rest a compact list. */
const featuredIds = ["vaccines", "prescriptions", "free-delivery"]

export default function ServicesSection() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const featured = siteData.services.filter((service) => featuredIds.includes(service.id))
  const others = siteData.services.filter((service) => !featuredIds.includes(service.id))

  return (
    <section
      id="home-services"
      aria-labelledby="home-services-heading"
      className="bg-cream py-[88px] max-[860px]:py-[68px]"
    >
      <div className="mx-auto max-w-content px-5">
        <SectionHeading
          id="home-services-heading"
          label={{ en: "Services", ko: "서비스" }}
          title={{ en: "Everything for your family’s health", ko: "온 가족의 건강을 한곳에서" }}
          className="mb-10"
        />

        <ul className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-4 max-[860px]:grid-cols-1">
          {featured.map((service, index) => {
            const isLead = index === 0
            return (
              <Reveal
                as="li"
                key={service.id}
                index={index}
                className={`relative flex min-w-0 rounded-lg bg-paper p-[26px] transition-colors hover:bg-[#EBE4D6] has-[a:focus-visible]:outline has-[a:focus-visible]:outline-[3px] has-[a:focus-visible]:outline-offset-[3px] has-[a:focus-visible]:outline-blue max-[560px]:p-5 ${
                  isLead
                    ? "row-span-2 flex-col justify-between gap-4 max-[860px]:row-span-1"
                    : "flex-row items-center gap-[22px] max-[560px]:gap-3.5"
                }`}
              >
                {hasServiceSpot(service.id) && (
                  <div className={isLead ? "max-w-[300px] max-[560px]:max-w-[200px]" : "flex-[0_0_clamp(92px,10vw,150px)] max-[560px]:flex-[0_0_96px] max-[380px]:flex-[0_0_68px]"}>
                    <ServiceSpot name={service.id} />
                  </div>
                )}
                <div className="flex min-w-0 flex-col gap-1.5">
                  <span
                    lang={otherLanguage}
                    className="text-[15px] font-bold text-blue-dark"
                  >
                    {service.name[otherLanguage]}
                  </span>
                  <h3
                    className={isEnglish ? "break-words text-[32px] font-black leading-none max-[560px]:text-[25px] max-[380px]:text-[22px]" : "text-[24px] font-bold leading-[1.25]"}
                    style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
                  >
                    {/* The link covers the whole card; only its name is announced. */}
                    <Link
                      href={`/pages/services#${service.id}`}
                      className="no-underline after:absolute after:inset-0 after:rounded-lg after:content-[''] hover:underline hover:decoration-2 hover:underline-offset-4 focus-visible:shadow-none focus-visible:outline-none"
                    >
                      {service.name[language]}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-muted max-[560px]:text-[15px]">
                    {service.description[language]}
                  </p>
                  {service.badge && (
                    <span className="mt-3 w-fit rounded-md border-[1.5px] border-blue px-3 py-0.5 text-[14px] font-bold text-blue">
                      {service.badge[language]}
                    </span>
                  )}
                </div>
              </Reveal>
            )
          })}
        </ul>

        <ul className="mt-6 grid grid-cols-3 gap-x-7 max-[860px]:grid-cols-2 max-[860px]:gap-y-5 max-[560px]:gap-x-4">
          {others.map((service, index) => (
            <Reveal
              as="li"
              key={service.id}
              index={index}
              className="min-w-0 border-t-2 border-ink pb-1 pt-[18px] max-[560px]:pt-3.5"
            >
              <span lang={otherLanguage} className="block text-[14px] font-bold text-blue-dark">
                {service.name[otherLanguage]}
              </span>
              <b className="block text-[16.5px] leading-[1.3]">{service.name[language]}</b>
              <span className="mt-1 block text-[15px] text-muted max-[560px]:hidden">
                {service.description[language]}
              </span>
            </Reveal>
          ))}
        </ul>

        <Link
          href="/pages/services"
          className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-md border-2 border-ink px-6 font-bold text-ink no-underline hover:bg-ink hover:text-white"
        >
          {isEnglish ? "See all services" : "서비스 전체 보기"}
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
