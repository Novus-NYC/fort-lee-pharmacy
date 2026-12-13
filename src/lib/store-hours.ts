import type {
  BusinessHour,
  Language,
  Weekday,
} from "@/lib/site-data"

export type StoreHoursStatus = {
  isOpen: boolean
  /** Today's weekday in the pharmacy's time zone. */
  today: Weekday
  /** "HH:MM" closing time when open, otherwise null. */
  closesAt: string | null
  nextOpeningDay: "today" | "tomorrow" | Weekday | null
  /** "HH:MM" next opening time when closed, otherwise null. */
  nextOpensAt: string | null
}

export type StoreStatusText = {
  state: "open" | "closed" | "unknown"
  /** Short sign text, e.g. "OPEN" or "영업 종료". */
  label: string
  /** e.g. "Open now" or "Closed now". */
  headline: string
  /** e.g. "Until 6:00 PM" or "Opens tomorrow at 9:00 AM". May be empty. */
  detail: string
  /** headline and detail joined, e.g. "Closed now · Opens tomorrow at 9:00 AM". */
  summary: string
}

const englishWeekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const

export const weekdayNames: Record<Language, readonly string[]> = {
  en: englishWeekdays,
  ko: ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"],
}

const pharmacyTimeZone = "America/New_York"

function parseTime(time: string) {
  const match = time.match(/^([01]\d|2[0-3]):([0-5]\d)$/)
  if (!match) return null

  return { hour: Number(match[1]), minute: match[2] }
}

function toMinutes(time: string) {
  const parsed = parseTime(time)
  return parsed ? parsed.hour * 60 + Number(parsed.minute) : null
}

/** Non-breaking space, so a time like "9:00 AM" never wraps across lines. */
const nbsp = " "

/** Formats "18:00" as "6:00 PM" or "오후 6:00", without leading zeroes. */
export function formatTime(time: string, language: Language) {
  const parsed = parseTime(time)
  if (!parsed) return time

  const hour = parsed.hour % 12 || 12
  const isMorning = parsed.hour < 12

  return language === "ko"
    ? `${isMorning ? "오전" : "오후"}${nbsp}${hour}:${parsed.minute}`
    : `${hour}:${parsed.minute}${nbsp}${isMorning ? "AM" : "PM"}`
}

/** Formats a schedule row as "9:00 AM–6:00 PM", or "Closed" / "휴무". */
export function formatHoursRange(schedule: BusinessHour, language: Language) {
  if (!schedule.opensAt || !schedule.closesAt) {
    return language === "en" ? "Closed" : "휴무"
  }

  return `${formatTime(schedule.opensAt, language)}–${formatTime(
    schedule.closesAt,
    language,
  )}`
}

function getScheduleForDay(hours: readonly BusinessHour[], day: Weekday) {
  return hours.find((schedule) => schedule.days.includes(day))
}

export function getStoreHoursStatus(
  hours: readonly BusinessHour[],
  date: Date = new Date(),
): StoreHoursStatus {
  const dateParts = new Intl.DateTimeFormat("en-US", {
    timeZone: pharmacyTimeZone,
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date)
  const weekday = dateParts.find((part) => part.type === "weekday")?.value ?? ""
  const today = Math.max(
    0,
    englishWeekdays.indexOf(weekday as (typeof englishWeekdays)[number]),
  ) as Weekday
  const hour = Number(dateParts.find((part) => part.type === "hour")?.value)
  const minute = Number(dateParts.find((part) => part.type === "minute")?.value)
  const currentMinutes = (hour === 24 ? 0 : hour) * 60 + minute
  const todaySchedule = getScheduleForDay(hours, today)
  const todayOpensAt = todaySchedule?.opensAt
    ? toMinutes(todaySchedule.opensAt)
    : null
  const todayClosesAt = todaySchedule?.closesAt
    ? toMinutes(todaySchedule.closesAt)
    : null

  if (
    todayOpensAt !== null &&
    todayClosesAt !== null &&
    currentMinutes >= todayOpensAt &&
    currentMinutes < todayClosesAt
  ) {
    return {
      isOpen: true,
      today,
      closesAt: todaySchedule?.closesAt ?? null,
      nextOpeningDay: null,
      nextOpensAt: null,
    }
  }

  for (let dayOffset = 0; dayOffset < 7; dayOffset += 1) {
    const targetDay = ((today + dayOffset) % 7) as Weekday
    const schedule = getScheduleForDay(hours, targetDay)
    const openingMinutes = schedule?.opensAt
      ? toMinutes(schedule.opensAt)
      : null

    if (!schedule?.opensAt || openingMinutes === null) continue
    if (dayOffset === 0 && currentMinutes >= openingMinutes) continue

    return {
      isOpen: false,
      today,
      closesAt: null,
      nextOpeningDay:
        dayOffset === 0 ? "today" : dayOffset === 1 ? "tomorrow" : targetDay,
      nextOpensAt: schedule.opensAt,
    }
  }

  return {
    isOpen: false,
    today,
    closesAt: null,
    nextOpeningDay: null,
    nextOpensAt: null,
  }
}

function formatOpeningDay(
  day: StoreHoursStatus["nextOpeningDay"],
  language: Language,
) {
  if (day === null) return ""
  if (day === "today") return language === "en" ? "today" : "오늘"
  if (day === "tomorrow") return language === "en" ? "tomorrow" : "내일"
  return weekdayNames[language][day]
}

/**
 * Turns a status into display text. Pass null while the status is still
 * being computed on the client.
 */
export function describeStoreStatus(
  status: StoreHoursStatus | null,
  language: Language,
): StoreStatusText {
  const isEnglish = language === "en"

  if (!status) {
    const headline = isEnglish ? "Checking hours" : "영업시간 확인 중"
    return {
      state: "unknown",
      label: isEnglish ? "HOURS" : "영업시간",
      headline,
      detail: "",
      summary: headline,
    }
  }

  if (status.isOpen) {
    const headline = isEnglish ? "Open now" : "영업 중"
    const closing = status.closesAt ? formatTime(status.closesAt, language) : ""
    const detail = closing
      ? isEnglish
        ? `Until ${closing}`
        : `${closing}까지`
      : ""

    return {
      state: "open",
      label: isEnglish ? "OPEN" : "영업 중",
      headline,
      detail,
      summary: detail ? `${headline} · ${detail}` : headline,
    }
  }

  const headline = isEnglish ? "Closed now" : "영업 종료"
  const day = formatOpeningDay(status.nextOpeningDay, language)
  const opening = status.nextOpensAt
    ? formatTime(status.nextOpensAt, language)
    : ""
  const detail = opening
    ? isEnglish
      ? `Opens ${day} at ${opening}`
      : `${day} ${opening} 오픈`
    : ""

  return {
    state: "closed",
    label: isEnglish ? "CLOSED" : "영업 종료",
    headline,
    detail,
    summary: detail ? `${headline} · ${detail}` : headline,
  }
}
