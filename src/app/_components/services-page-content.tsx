"use client"

import Link from "next/link"
import Reveal from "@/lib/components/reveal"
import SectionLabel from "@/lib/components/section-label"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

export default function ServicesPageContent() {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  return (
    <>
      <header className="pt-11 pb-2">
        <div className="mx-auto max-w-[1120px] px-[22px]">
          <SectionLabel text={{ en: "Services", ko: "서비스" }} />
          <h1
            className="text-[clamp(40px,6.5vw,76px)] font-extrabold leading-[1.05]"
            style={{
              fontFamily: isEnglish
                ? "var(--font-display)"
                : "var(--font-korean)",
            }}
          >
            {isEnglish ? "What we can do for you" : "저희가 도와드립니다"}
          </h1>
        </div>
      </header>

      <section
        aria-label={isEnglish ? "Pharmacy services" : "약국 서비스"}
        className="mt-6 w-full bg-[var(--color-blue)] py-11 text-white"
      >
        <div className="mx-auto max-w-[1120px] px-[22px]">
          <div className="mb-5">
            <p className="mb-[14px] text-base">
              {isEnglish
                ? "Questions about any of these? Ask the pharmacist, in Korean or English."
                : "궁금한 점은 약사에게 물어보세요. 한국어와 영어 모두 가능합니다."}
            </p>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
            {siteData.services.map((service, index) => (
              <Reveal
                as="article"
                key={service.id}
                id={service.id}
                index={index}
                className="flex h-full min-w-0 scroll-mt-28 flex-col rounded-[4px] border border-white/25 border-t-[6px] border-t-[#8FD3FF] bg-[var(--color-navy)] p-[18px]"
              >
                {/* Homepage cards link here: /pages/services#<service id>. */}
                <div className="grid gap-1.5">
                  <span
                    lang={isEnglish ? "ko" : "en"}
                    className="text-[17px] font-extrabold text-[#8FD3FF]"
                  >
                    {service.name[isEnglish ? "ko" : "en"]}
                  </span>
                  <h2
                    className={`m-0 text-[32px] font-extrabold ${
                      isEnglish ? "leading-[1.05]" : "leading-[1.2]"
                    }`}
                    style={{
                      fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)",
                    }}
                  >
                    {service.name[language]}
                  </h2>
                  {service.badge && (
                    <span className="inline-flex w-fit rounded-full bg-white px-[9px] py-[3px] text-xs font-bold leading-normal text-[var(--color-blue)]">
                      {service.badge[language]}
                    </span>
                  )}
                  <p className="m-0 max-w-[52ch] text-[17px] leading-[1.55]">
                    {service.description[language]}
                  </p>
                </div>

                {/* Expandable details, shown only once the client confirms them. */}
                {service.details && (
                  <details className="group/dtl mt-auto border-t border-dashed border-white/25 pt-0.5">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                      <span>
                        {isEnglish
                          ? `More about ${(service.shortName ?? service.name).en.toLowerCase()}`
                          : `${service.name.ko} 자세히 보기`}
                      </span>
                      <span aria-hidden="true" className="ml-auto text-2xl leading-none">
                        <span className="group-open/dtl:hidden">+</span>
                        <span className="hidden group-open/dtl:inline">−</span>
                      </span>
                    </summary>

                    <div className="animate-[services-reveal_350ms_ease] motion-reduce:animate-none">
                      <p className="mb-[14px] mt-1 max-w-[60ch] text-[17px] leading-[1.55]">
                        {service.details[language]}
                      </p>
                      <a
                        href={siteData.phone.href}
                        className="inline-block rounded-[6px] border-2 border-current px-5 py-[11px] text-[15px] font-bold no-underline transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3FF]"
                      >
                        {isEnglish ? "Ask the pharmacist" : "약사에게 문의"}
                      </a>
                    </div>
                  </details>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-paper)] py-[50px] text-[var(--color-navy)]">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-[22px]">
          <h2
            className="text-[clamp(28px,4vw,52px)] font-extrabold leading-tight"
            style={{
              fontFamily: isEnglish
                ? "var(--font-display)"
                : "var(--font-korean)",
            }}
          >
            {isEnglish
              ? "Moving your prescriptions to us?"
              : "처방전을 옮기고 싶으신가요?"}
          </h2>
          {/* Yellow = clickable. A navy edge keeps it defined on the cream background. */}
          <Link
            href="/pages/contact"
            className="inline-flex min-h-11 items-center justify-center rounded-[4px] border-2 border-[var(--color-navy)] bg-[var(--color-yellow)] px-5 py-2 text-[15px] font-bold text-[var(--color-navy)] no-underline transition-transform hover:-translate-y-0.5"
          >
            {isEnglish ? "Message the pharmacy" : "약국에 문의하기"}
          </Link>
        </div>
      </section>

      <style jsx global>{`
        @keyframes services-reveal {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }

      `}</style>
    </>
  )
}
