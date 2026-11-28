"use client"

import { useEffect, useRef, useState } from "react"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import SectionHeading from "@/lib/components/section-heading"
import { useLanguage } from "@/lib/language-context"
import { siteData, type BilingualText } from "@/lib/site-data"

type Step = {
  title: BilingualText
  description: BilingualText
}

const steps: Step[] = [
  {
    title: {
      en: "Tell us your pharmacy",
      ko: "현재 약국을 알려주세요",
    },
    description: {
      en: "Share your medicines and where you fill them now, by phone or in person, in Korean or English.",
      ko: "복용 중인 약과 현재 약국을 전화나 방문으로 알려주세요. 한국어도 영어도 괜찮습니다.",
    },
  },
  {
    title: {
      en: "We move your prescriptions",
      ko: "처방전 이전은 저희가",
    },
    description: {
      en: "We contact your old pharmacy so you don’t have to.",
      ko: "기존 약국과의 연락은 저희가 합니다.",
    },
  },
  {
    title: {
      en: "Get your medicine",
      ko: "약 받기",
    },
    description: {
      en: "Pick it up in store, or have it delivered.",
      ko: "매장에서 받거나 배달로 받으세요.",
    },
  },
]

const checklist: BilingualText[] = [
  { en: "The name of your current pharmacy", ko: "현재 이용 중인 약국 이름" },
  { en: "Your list of medicines", ko: "복용 중인 약 목록" },
  { en: "Your insurance card", ko: "보험 카드" },
]

/* The three stops along the route, drawn small. Awnings flare out from the
   wall, like the real one. */
function OldPharmacy() {
  return (
    <svg viewBox="0 0 120 96" aria-hidden="true" className="h-auto w-full">
      <rect x="10" y="18" width="100" height="76" fill="#DCD6CB" />
      <path d="M14 24h92l6 14H8z" fill="#A8AEBD" />
      <rect x="20" y="48" width="40" height="34" fill="#B7BDC9" />
      <rect x="70" y="48" width="26" height="46" fill="#9AA1B1" />
      <rect x="6" y="14" width="108" height="6" fill="#C7C0B2" />
    </svg>
  )
}

function OurPharmacy() {
  return (
    <svg viewBox="0 0 120 96" aria-hidden="true" className="h-auto w-full">
      <rect x="10" y="18" width="100" height="76" fill="#ECE6DA" />
      <path d="M14 24h92l6 16H8z" fill="#1E3FA8" />
      <text x="60" y="36" fontSize="9" fontWeight="800" fill="#fff" textAnchor="middle" letterSpacing="1.5" style={{ fontFamily: "var(--font-body)" }}>
        PHARMACY
      </text>
      <rect x="18" y="48" width="44" height="34" fill="#0B1226" />
      <rect x="26" y="53" width="22" height="24" fill="#fff" />
      <text x="37" y="72" fontSize="17" fontWeight="800" fill="#D4343F" textAnchor="middle" style={{ fontFamily: "var(--font-korean)" }}>
        약
      </text>
      <rect x="70" y="48" width="28" height="46" fill="#2B3A5E" />
      <rect x="6" y="14" width="108" height="6" fill="#D6CDBB" />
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

/** The bag of medicine that travels along the route. */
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

const stops = [
  { art: <OldPharmacy />, label: { en: "Your old pharmacy", ko: "기존 약국" } },
  { art: <OurPharmacy />, label: { en: "Fort Lee Pharmacy", ko: "포트리 약국" } },
  { art: <HomeStop />, label: { en: "Home", ko: "집" } },
]

/*
 * "Switching pharmacies is easy": a bag of medicine travels from your old
 * pharmacy, through ours, to your home as you scroll. Every step stays fully
 * readable; only the route and the step numbers fill in.
 */
export default function InfoBanner() {
  const { language } = useLanguage()
  const journeyRef = useRef<HTMLDivElement>(null)
  const [activeStage, setActiveStage] = useState(1)

  useEffect(() => {
    const journey = journeyRef.current
    if (!journey) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let animationFrame: number | null = null

    // Progress is written straight to a CSS variable, so scrolling never
    // re-renders the section; state only changes when a new step is reached.
    const updateProgress = () => {
      animationFrame = null
      const progress = reducedMotion.matches
        ? 1
        : Math.max(
            0,
            Math.min(1, (window.innerHeight * 0.78 - journey.getBoundingClientRect().top) / (window.innerHeight * 0.5)),
          )

      journey.style.setProperty("--journey-progress", progress.toFixed(3))
      const nextStage = progress >= 0.97 ? 3 : progress >= 0.5 ? 2 : 1
      setActiveStage((currentStage) => (currentStage === nextStage ? currentStage : nextStage))
    }

    const scheduleProgressUpdate = () => {
      if (animationFrame === null) animationFrame = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener("scroll", scheduleProgressUpdate, { passive: true })
    window.addEventListener("resize", scheduleProgressUpdate)
    reducedMotion.addEventListener("change", scheduleProgressUpdate)

    return () => {
      window.removeEventListener("scroll", scheduleProgressUpdate)
      window.removeEventListener("resize", scheduleProgressUpdate)
      reducedMotion.removeEventListener("change", scheduleProgressUpdate)
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <section
      id="switch"
      aria-labelledby="info-banner-heading"
      className="border-t-[3px] border-[#1E3FA8] bg-[#F3EFE6] py-11 text-[#0A1230]"
    >
      <div className="mx-auto max-w-[1120px] px-[22px]">
        <SectionHeading
          id="info-banner-heading"
          label={{ en: "New to us?", ko: "처음 오셨나요?" }}
          title={{ en: "Switching pharmacies is easy", ko: "약국 옮기기, 어렵지 않아요" }}
          tone="dark"
        />

        <div
          ref={journeyRef}
          role="group"
          aria-label={language === "en" ? "Three steps to transfer your prescriptions" : "처방전을 이전하는 세 단계"}
          className="[--journey-progress:0]"
        >
          {/* The route. Each stop is centered over its step column (same gap
              as the steps), and the line runs from the center of the first
              column to the center of the last, with the bag moving along it. */}
          <div aria-hidden="true" className="my-[30px] [--art:120px] [--gap:24px] max-[820px]:[--art:80px] max-[820px]:[--gap:12px]">
            <div className="grid grid-cols-3 justify-items-center gap-[var(--gap)]">
              {stops.map((stop) => (
                <span key={stop.label.en} className="grid w-[var(--art)] content-start justify-items-center gap-1.5 text-center">
                  {stop.art}
                  <small className="text-[14px] font-semibold text-[#4D5571] max-[560px]:text-[13px] min-[821px]:whitespace-nowrap">
                    {stop.label[language]}
                  </small>
                </span>
              ))}
            </div>
            <div className="relative ml-[calc((100%-2*var(--gap))/6)] mt-9 h-1 w-[calc((100%-2*var(--gap))*2/3+2*var(--gap))] bg-[repeating-linear-gradient(90deg,#C4BCAC_0_8px,transparent_8px_14px)]">
              <i className="absolute inset-y-0 left-0 w-[calc(var(--journey-progress)*100%)] rounded-sm bg-[#1E3FA8]" />
              {/* Stop markers: a small arrow on the line under each building
                  (start, middle, end), pointing up at it. It turns blue once
                  the bag gets there, like the step numbers below. */}
              {["left-0", "left-1/2", "left-full"].map((position, index) => (
                <svg
                  key={position}
                  viewBox="0 0 14 10"
                  className={`absolute bottom-[calc(100%+3px)] h-2.5 w-3.5 -translate-x-1/2 transition-colors duration-500 motion-reduce:transition-none ${position} ${
                    index + 1 <= activeStage ? "fill-[#1E3FA8]" : "fill-[#B9B1A1]"
                  }`}
                >
                  <path d="M7 0l7 10H0z" />
                </svg>
              ))}
              <span className="absolute left-[calc(var(--journey-progress)*100%)] top-1/2 h-11 w-10 -translate-x-1/2 -translate-y-[62%]">
                <Bag />
              </span>
            </div>
          </div>

          <ol className="mt-5 grid list-none grid-cols-3 gap-6 p-0 max-[820px]:grid-cols-1">
            {steps.map((step, index) => {
              const stage = index + 1
              const isActive = stage <= activeStage

              return (
                // Every step stays fully readable; only the top border and the
                // number fill in as the bag reaches each step.
                <li
                  key={step.title.en}
                  className={`border-t-2 pt-3 transition-[border-color] duration-500 motion-reduce:transition-none ${
                    isActive ? "border-[#1E3FA8]" : "border-[#0A1230]/20"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mb-2 inline-grid h-[30px] w-[30px] place-items-center rounded-full border-2 border-[#1E3FA8] text-base font-extrabold transition-colors duration-500 motion-reduce:transition-none ${
                      isActive ? "bg-[#1E3FA8] text-white" : "bg-transparent text-[#1E3FA8]"
                    }`}
                  >
                    {stage}
                  </span>
                  <h3
                    className="mb-1.5 text-2xl font-extrabold"
                    style={{
                      fontFamily: language === "en" ? "var(--font-display)" : "var(--font-korean)",
                    }}
                  >
                    {step.title[language]}
                  </h3>
                  <p className="text-base leading-relaxed">{step.description[language]}</p>
                </li>
              )
            })}
          </ol>
        </div>

        {/* What to have ready, with the call right beside it. */}
        <div className="mt-9 flex items-center gap-x-8 gap-y-4 rounded-[6px] border border-[#D9D2C3] bg-white px-[22px] py-[18px] max-[820px]:flex-col max-[820px]:items-start">
          <div className="min-w-0 flex-1">
            <b className="block">{language === "en" ? "Helpful to have when you call" : "전화하실 때 준비하면 좋아요"}</b>
            <ul className="mt-1.5 flex flex-wrap gap-x-[22px] gap-y-1.5 text-[#4D5571] max-[560px]:grid">
              {checklist.map((item) => (
                <li key={item.en}>
                  <span aria-hidden="true" className="font-bold text-[#1E3FA8]">
                    ✓{" "}
                  </span>
                  {item[language]}
                </li>
              ))}
            </ul>
          </div>
          <a
            href={siteData.phone.href}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-[var(--radius-small)] border-2 border-[#FFD23F] bg-[#FFD23F] px-5 font-bold text-[#0A1230] no-underline hover:brightness-95"
          >
            <PhoneIcon />
            {language === "en" ? "Call to switch" : "전화로 옮기기"}
          </a>
        </div>
      </div>
    </section>
  )
}
