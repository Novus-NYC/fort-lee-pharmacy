"use client"

import Link from "next/link"
import SectionHeading from "@/lib/components/section-heading"
import ArrowRightIcon from "@/lib/components/icons/arrow-right-icon"
import Reveal from "@/lib/components/reveal"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

export default function ServicesSection() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"

  return (
    <section
      id="home-services"
      aria-labelledby="home-services-heading"
      className="bg-[#1E3FA8] py-11 text-white"
    >
      <div className="mx-auto max-w-[1120px] px-[22px]">
        <SectionHeading
          id="home-services-heading"
          label={{ en: "Services", ko: "서비스" }}
          title={{ en: "Everything for your family’s health", ko: "온 가족의 건강을 한곳에서" }}
          className="mb-8"
        />

        {/* Two columns on phones (names only), more detail from 640px up. */}
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {siteData.services.map((service, index) => (
            <Reveal as="li" key={service.id} index={index} className="min-w-0">
              <Link
                href={`/pages/services#${service.id}`}
                className="group flex h-full flex-col rounded-[4px] border border-white/25 border-t-[6px] border-t-[#8FD3FF] bg-[#0A1230] p-3.5 no-underline transition-colors hover:bg-[#111a38] sm:p-[18px]"
              >
                <span
                  lang={otherLanguage}
                  className="mb-1.5 block text-[13px] font-extrabold text-[#8FD3FF] sm:mb-2 sm:text-[15px]"
                >
                  {service.name[otherLanguage]}
                </span>
                <h3
                  className="text-[21px] font-extrabold leading-[1.1] sm:text-[30px] sm:leading-[1.05]"
                  style={{
                    fontFamily: isEnglish
                      ? "var(--font-display)"
                      : "var(--font-korean)",
                  }}
                >
                  {service.name[language]}
                </h3>
                <p className="mb-0 mt-3 hidden max-w-[52ch] text-base leading-relaxed sm:block">
                  {service.description[language]}
                </p>
                {/* Bottom row: the badge (if any) on the left, the arrow on
                    the right. The arrow says "this whole card is a link";
                    cards in a row share a height, so the arrows line up. */}
                <span className="mt-auto flex items-end justify-between gap-2 pt-3 sm:pt-4">
                  {service.badge && (
                    <span
                      className={`inline-flex w-fit rounded-[4px] border-[1.5px] border-[#8FD3FF] px-2.5 py-1 text-[12px] font-bold leading-tight text-[#8FD3FF] sm:text-[13px] ${
                        isEnglish ? "uppercase tracking-[0.08em]" : ""
                      }`}
                    >
                      {service.badge[language]}
                    </span>
                  )}
                  <span aria-hidden="true" className="ml-auto shrink-0 text-[#8FD3FF]">
                    <ArrowRightIcon className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none sm:h-6 sm:w-6" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Link
          href="/pages/services"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[#FFD23F] px-5 py-[11px] text-[15px] font-bold text-[#0A1230] no-underline transition-transform hover:-translate-y-0.5"
        >
          {isEnglish ? "See all services" : "서비스 전체 보기"}
        </Link>
      </div>
    </section>
  )
}
