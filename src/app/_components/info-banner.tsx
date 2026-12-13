"use client"

import PhoneIcon from "@/lib/components/icons/phone-icon"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import styles from "./info-banner.module.css"

const steps = [
  {
    title: { en: "Tell us your pharmacy", ko: "현재 약국을 알려주세요" },
    text: {
      en: "Share your medicines and where you fill them now, by phone or in person, in Korean or English.",
      ko: "복용 중인 약과 현재 약국을 전화나 방문으로 알려주세요. 한국어도 영어도 괜찮습니다.",
    },
  },
  {
    title: { en: "We move your prescriptions", ko: "처방전 이전은 저희가" },
    text: {
      en: "We contact your old pharmacy so you don’t have to.",
      ko: "기존 약국과의 연락은 저희가 합니다.",
    },
  },
  {
    title: { en: "Get your medicine", ko: "약 받기" },
    text: {
      en: "Pick it up in store, or have it delivered.",
      ko: "매장에서 받거나 배달로 받으세요.",
    },
  },
]

const checklist = [
  { en: "The name of your current pharmacy", ko: "현재 이용 중인 약국 이름" },
  { en: "Your list of medicines", ko: "복용 중인 약 목록" },
  { en: "Your insurance card", ko: "보험 카드" },
]

/* The three stops along the route, drawn small. */
function OldPharmacy() {
  return (
    <svg viewBox="0 0 120 96" aria-hidden="true" className="h-auto w-full">
      <rect x="10" y="24" width="100" height="70" fill="#DCD6CB" />
      <path d="M6 24h108l-6 14H12z" fill="#A8AEBD" />
      <rect x="20" y="48" width="40" height="34" fill="#B7BDC9" />
      <rect x="70" y="48" width="26" height="46" fill="#9AA1B1" />
      <rect x="6" y="18" width="108" height="6" fill="#C7C0B2" />
    </svg>
  )
}

function OurPharmacy() {
  return (
    <svg viewBox="0 0 120 96" aria-hidden="true" className="h-auto w-full">
      <rect x="10" y="24" width="100" height="70" fill="#ECE6DA" />
      <path d="M6 24h108l-6 16H12z" fill="#1E3FA8" />
      <text x="60" y="36" fontSize="9" fontWeight="800" fill="#fff" textAnchor="middle" letterSpacing="1.5" style={{ fontFamily: "var(--font-body)" }}>
        PHARMACY
      </text>
      <rect x="18" y="48" width="44" height="34" fill="#0B1226" />
      <rect x="26" y="53" width="22" height="24" fill="#fff" />
      <text x="37" y="72" fontSize="17" fontWeight="800" fill="#D4343F" textAnchor="middle" style={{ fontFamily: "var(--font-korean)" }}>
        약
      </text>
      <rect x="70" y="48" width="28" height="46" fill="#2B3A5E" />
      <rect x="6" y="18" width="108" height="6" fill="#D6CDBB" />
    </svg>
  )
}

function HomeStop() {
  return (
    <svg viewBox="0 0 120 96" aria-hidden="true" className="h-auto w-full">
      <path d="M14 46L60 14l46 32" fill="#9B3B35" />
      <rect x="22" y="44" width="76" height="50" fill="#ECE6DA" />
      <rect x="52" y="62" width="18" height="32" fill="#1E3FA8" />
      <rect x="30" y="54" width="16" height="16" fill="#8FD3FF" />
      <rect x="76" y="54" width="16" height="16" fill="#8FD3FF" />
    </svg>
  )
}

function Bag() {
  return (
    <svg viewBox="0 0 40 44" aria-hidden="true" className="h-full w-full">
      <path d="M8 12h24l3 30H5z" fill="#E7D4B4" stroke="#0A1230" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M8 12l3-7h18l3 7" fill="#DCC59F" stroke="#0A1230" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="11" y="20" width="18" height="14" rx="2" fill="#9B3B35" />
      <text x="20" y="31" fontSize="9" fontStyle="italic" fontWeight="700" fill="#fff" textAnchor="middle" style={{ fontFamily: "Georgia, serif" }}>
        Rx
      </text>
    </svg>
  )
}

const stops = [OldPharmacy, OurPharmacy, HomeStop]

export default function InfoBanner() {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  return (
    <section id="switch" aria-labelledby="switch-heading" className="border-y border-blue-soft bg-blue-wash py-12 md:py-[72px]">
      <div className="mx-auto max-w-content px-5">
        <SectionHeading
          id="switch-heading"
          label={{ en: "Transfer prescriptions", ko: "처방전 이전" }}
          title={{ en: "Switching pharmacies is easy", ko: "약국 옮기기, 어렵지 않아요" }}
        />

        <div className={`${styles.route} relative mt-7 md:mt-9`}>
          <div aria-hidden="true" className={`${styles.track} absolute inset-x-[16.6667%] top-[110px] hidden h-[2px] md:block`}>
            <span className={`${styles.parcel} absolute top-[-40px] z-[1] h-8 w-7`}>
              <Bag />
            </span>
          </div>
          <ol className="grid md:grid-cols-3">
            {steps.map((step, index) => {
              const Stop = stops[index]
              return (
                <li
                  key={step.title.en}
                  className="relative grid min-w-0 grid-cols-[28px_minmax(0,1fr)_52px] items-start gap-x-3 pb-7 last:pb-0 sm:grid-cols-[28px_minmax(0,1fr)_72px] md:flex md:flex-col md:items-center md:gap-0 md:px-4 md:pb-0 md:text-center"
                >
                  {index < steps.length - 1 && (
                    <span aria-hidden="true" className={`${styles.leg} absolute -bottom-3.5 left-[13px] top-3.5 w-[2px] md:hidden`} />
                  )}
                  <span className="col-start-3 row-start-1 w-full md:h-[88px] md:w-[110px]">
                    <Stop />
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative col-start-1 row-start-1 grid h-7 w-7 place-items-center rounded-full border-2 border-brand bg-blue-wash text-[15px] font-bold leading-none text-brand md:mt-2"
                  >
                    {index + 1}
                  </span>
                  <div className="col-start-2 row-start-1 min-w-0 md:mt-4">
                    <h3 className="text-[19px] md:text-[21px]">{step.title[language]}</h3>
                    <p className="mt-1.5 max-w-[34ch] text-[16px] leading-relaxed text-muted">
                      {step.text[language]}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-blue-soft pt-5 md:mt-9 md:pt-6">
          <div>
            <p className="font-bold">{isEnglish ? "Helpful to have when you call" : "전화하실 때 준비하면 좋아요"}</p>
            <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted max-[560px]:grid">
              {checklist.map((item) => (
                <li key={item.en}>
                  <span aria-hidden="true" className="mr-1 font-bold text-brand">✓</span>
                  {item[language]}
                </li>
              ))}
            </ul>
          </div>
          <a
            href={siteData.phone.href}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-md border-2 border-action-edge bg-action px-5 font-bold no-underline hover:bg-action-hover"
          >
            <PhoneIcon />
            {isEnglish ? "Call to switch" : "전화로 옮기기"}
          </a>
        </div>
      </div>
    </section>
  )
}
