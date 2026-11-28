"use client"

import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { describeStoreStatus, formatHoursRange } from "@/lib/store-hours"

/* The week's hours, with live status on top and today's row marked. */
export default function HoursCard({ className = "" }: { className?: string }) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const hoursStatus = useStoreHoursStatus()
  const status = describeStoreStatus(hoursStatus, language)

  return (
    <div className={`rounded-lg border border-line bg-white px-6 pb-2 pt-5 max-[560px]:px-5 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-line pb-3">
        <p className="text-[14px] font-bold uppercase tracking-[0.14em] text-blue">
          {isEnglish ? "Hours" : "영업시간"}
        </p>
        {status.state !== "unknown" && (
          <p
            className={`flex items-center gap-2.5 text-[15px] font-bold ${
              status.state === "open" ? "text-ok" : "text-alert"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full ${
                status.state === "open"
                  ? "bg-[#2F9E5B] shadow-[0_0_0_4px_#2F9E5B2E]"
                  : "bg-[#C0392B] shadow-[0_0_0_4px_#C0392B2E]"
              }`}
            />
            {status.summary}
          </p>
        )}
      </div>
      <dl className="tabular-nums">
        {siteData.hours.map((hours) => {
          const isToday = hoursStatus !== null && hours.days.includes(hoursStatus.today)
          return (
            <div
              key={hours.label.en}
              className="flex justify-between gap-3 border-t border-line py-3 text-[16px] text-muted first:border-t-0"
            >
              <dt className={isToday ? "font-bold text-blue" : ""}>
                {hours.label[language]}
                {isToday && <span> · {isEnglish ? "Today" : "오늘"}</span>}
              </dt>
              <dd className="m-0 font-semibold text-ink">{formatHoursRange(hours, language)}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
