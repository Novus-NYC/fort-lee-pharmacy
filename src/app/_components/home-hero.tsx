"use client"

import StreetIllustration from "@/lib/components/illustrations/street-illustration"
import PhoneIcon from "@/lib/components/icons/phone-icon"
import PinIcon from "@/lib/components/icons/pin-icon"
import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus, formatHoursRange } from "@/lib/store-hours"

/*
 * Street-level hero: the headline in both languages, Call and Directions,
 * and the pharmacy's hours sign hanging from the awning. Below it, the
 * storefront row on Lemoine Avenue, whose window neon follows the live hours.
 */
export default function HomeHero() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const otherLanguage = isEnglish ? "ko" : "en"
  const hoursStatus = useStoreHoursStatus()
  const status = describeStoreStatus(hoursStatus, language)

  const headline = {
    en: "Your neighborhood pharmacy, in your language.",
    ko: "우리 동네 약국, 우리말로 편하게.",
  }

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden pt-16 max-[560px]:pt-9"
    >
      {/* A still morning sky (no looping animation). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(34%_38%_at_22%_28%,#C9D8FF,transparent_70%),radial-gradient(30%_34%_at_80%_22%,#BFF3EC99,transparent_70%),radial-gradient(34%_40%_at_64%_70%,#FFD4DC66,transparent_72%),linear-gradient(180deg,#E3EAF9_0%,#EEF0F4_50%,#F3EFE6_78%)]"
      />

      <div className="mx-auto grid max-w-content grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-start gap-12 px-5 pb-10 max-[760px]:grid-cols-1 max-[980px]:gap-8 max-[560px]:gap-5 max-[560px]:pb-6">
        <div className="min-w-0 pt-2 max-[980px]:pt-0">
          <h1
            id="home-hero-heading"
            className="max-w-[16ch] text-[clamp(44px,6.2vw,80px)]"
          >
            {headline[language]}
          </h1>
          <p
            lang={otherLanguage}
            className={`mt-3 text-blue-dark ${
              isEnglish
                ? "text-[clamp(18px,2vw,22px)] font-medium"
                : "text-[clamp(20px,2.2vw,26px)] font-extrabold"
            }`}
            style={{ fontFamily: isEnglish ? "var(--font-korean)" : "var(--font-display)" }}
          >
            {headline[otherLanguage]}
          </p>
          <p className="my-6 max-w-[52ch] text-[19px] max-[560px]:my-4 max-[560px]:text-[17px]">
            {isEnglish
              ? "Prescriptions, walk-in vaccines and medical supplies. We speak Korean and English."
              : "처방전, 예약 없는 예방접종, 의료용품까지. 한국어와 영어로 도와드립니다."}
          </p>
          <div id="hero-actions" className="flex flex-wrap gap-3 max-[560px]:grid max-[560px]:grid-cols-2">
            <a
              href={siteData.phone.href}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border-2 border-action-edge bg-action px-6 text-[16px] font-bold text-ink no-underline hover:bg-action-hover max-[560px]:px-2"
            >
              <PhoneIcon />
              {isEnglish ? (
                <>
                  <span className="max-[560px]:hidden">Call the pharmacy</span>
                  <span className="hidden max-[560px]:inline">Call</span>
                </>
              ) : "전화하기"}
            </a>
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border-2 border-ink px-6 text-[16px] font-bold text-ink no-underline hover:bg-ink hover:text-white max-[560px]:px-2"
            >
              <PinIcon />
              {isEnglish ? (
                <>
                  <span className="max-[560px]:hidden">Get directions</span>
                  <span className="hidden max-[560px]:inline">Directions</span>
                </>
              ) : "길찾기"}
            </a>
          </div>
        </div>

        {/* The hours sign hangs from the awning on two chains, with a soft
            offset block behind it. On narrow screens it sits in the flow. */}
        <div className="relative -mt-16 pr-[18px] pt-24 max-[760px]:mt-0 max-[760px]:max-w-[460px] max-[760px]:pt-0 max-[560px]:pr-2.5">
          <span
            aria-hidden="true"
            className="absolute bottom-[-18px] left-[18px] right-0 top-[114px] rounded-[10px] bg-blue-soft max-[760px]:top-[18px] max-[560px]:bottom-[-10px] max-[560px]:left-2.5 max-[560px]:top-2.5"
          />
          <aside
            aria-label={isEnglish ? "Hours and location" : "영업시간과 위치"}
            className="relative rounded-[10px] border-[6px] border-[#1A2440] bg-[#0B1226] px-6 pb-5 pt-6 text-[#E8ECF7] min-[761px]:max-[980px]:px-4 shadow-[0_22px_44px_rgba(10,18,48,0.22)] max-[560px]:px-[18px] max-[560px]:pb-4 max-[560px]:pt-3.5"
          >
            {["left-[24%]", "right-[24%]"].map((side) => (
              <span
                key={side}
                aria-hidden="true"
                className={`absolute bottom-full mb-1.5 h-24 w-[3px] bg-[repeating-linear-gradient(180deg,#5B6275_0_7px,transparent_7px_10px)] max-[760px]:hidden ${side}`}
              />
            ))}

            <p
              role="status"
              className="mb-4 grid gap-1 border-b border-dashed border-white/20 pb-4 max-[560px]:mb-3 max-[560px]:pb-3"
            >
              <span
                className={`leading-[0.9] tracking-[0.08em] ${
                  isEnglish ? "text-[54px] font-black max-[560px]:text-[36px]" : "text-[40px] font-bold max-[560px]:text-[32px]"
                } ${
                  status.state === "open"
                    ? "text-[#C8FFDE] [text-shadow:0_0_6px_#3DF0DC,0_0_18px_#3DF0DC99]"
                    : status.state === "closed"
                      ? "text-[#FFD0D8] [text-shadow:0_0_6px_#FF4D6D,0_0_18px_#FF4D6D99]"
                      : "text-white/60"
                }`}
                style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
              >
                {status.label}
              </span>
              <span className="text-[16px] font-semibold text-[#CFD6EA]">
                {status.detail || status.headline}
              </span>
            </p>

            <dl className="grid tabular-nums max-[560px]:hidden">
              {siteData.hours.map((hours) => {
                const isToday =
                  hoursStatus !== null && hours.days.includes(hoursStatus.today)
                return (
                  <div
                    key={hours.label.en}
                    className={`flex justify-between gap-3 py-[7px] text-[15.5px] ${
                      isToday ? "text-action" : "text-[#AEB7D0]"
                    }`}
                  >
                    <dt className={isToday ? "font-bold" : ""}>
                      {hours.label[language]}
                      {isToday && <span className="font-bold"> · {isEnglish ? "Today" : "오늘"}</span>}
                    </dt>
                    <dd className="m-0 font-semibold text-white">
                      {formatHoursRange(hours, language)}
                    </dd>
                  </div>
                )
              })}
            </dl>

            <p className="mt-4 text-[15px] font-semibold leading-[1.45] text-white max-[560px]:mt-0">
              <a
                href={siteData.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/40 underline-offset-[3px] hover:decoration-white"
              >
                {siteData.address.street}
                <br />
                {siteData.address.city}, {siteData.address.state}{" "}
                {siteData.address.postalCode}
              </a>
            </p>
            <p className="mt-2 text-[14px] font-semibold text-[#9FE9DD] max-[560px]:hidden">
              {isEnglish ? "Free delivery" : "무료 배달"} · <span lang="ko">한국어</span> ·{" "}
              <span lang="en">English</span>
            </p>
          </aside>
        </div>
      </div>

      <StreetIllustration
        variant="hero"
        status={status.state}
        label={
          isEnglish
            ? "Illustration of the storefront row on Lemoine Avenue, with Fort Lee Pharmacy and its glowing red 약 sign in the middle"
            : "르무안 애비뉴의 상점가 그림. 가운데에 빨간 '약' 간판이 빛나는 포트리 약국"
        }
      />
    </section>
  )
}
