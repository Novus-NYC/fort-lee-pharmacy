"use client"

import { useStoreHoursStatus } from "@/lib/hooks/use-store-hours-status"
import { useLanguage } from "@/lib/language-context"
import { describeStoreStatus } from "@/lib/store-hours"

/*
 * One-line live status for dark backgrounds: a colored dot, "Open now" or
 * "Closed now", then when that changes. Used in the home and About heroes.
 */
export default function StoreStatusLine({ className = "" }: { className?: string }) {
  const { language } = useLanguage()
  const status = describeStoreStatus(useStoreHoursStatus(), language)

  return (
    <p role="status" className={`flex flex-wrap items-center gap-x-2 text-[16px] font-semibold text-white ${className}`}>
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
          status.state === "open"
            ? "bg-[#2F9E5B] shadow-[0_0_0_4px_#2F9E5B40]"
            : status.state === "closed"
              ? "bg-[#E05A4F] shadow-[0_0_0_4px_#E05A4F40]"
              : "bg-white/40"
        }`}
      />
      <b
        className={`font-extrabold ${
          status.state === "open" ? "text-[#9EE6B9]" : status.state === "closed" ? "text-[#FFB3AB]" : ""
        }`}
      >
        {status.headline}
      </b>
      {/* Leading space keeps "Open now · Until…" spaced for screen readers;
          the flex gap handles it visually. */}
      {status.detail && <span className="text-[#DFE5F5]">{` · ${status.detail}`}</span>}
    </p>
  )
}
