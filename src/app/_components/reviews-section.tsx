"use client"

import { useState } from "react"
import SectionLabel from "@/lib/components/section-label"
import Reveal from "@/lib/components/reveal"
import { useLanguage } from "@/lib/language-context"
import { siteData, type Language, type Review } from "@/lib/site-data"

const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" }

const copy = {
  en: {
    patient: "Patient",
    filled: "Date filled",
    directions: "Directions",
    rating: "Rating",
    show: "See translation",
    hide: "Hide translation",
    from: "Translated from Korean",
  },
  ko: {
    patient: "고객",
    filled: "날짜",
    directions: "후기",
    rating: "평점",
    show: "번역 보기",
    hide: "번역 숨기기",
    from: "영어에서 번역",
  },
} as const

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[12px] font-bold uppercase leading-[1.2] tracking-[0.08em] text-[#4D5571]" style={mono}>
      {children}
    </span>
  )
}

/** One review, styled as a prescription label. The quote is never changed. */
function ReviewLabel({ review, language, id }: { review: Review; language: Language; id: string }) {
  const [showTranslation, setShowTranslation] = useState(false)
  const text = copy[language]
  const canTranslate = Boolean(review.translation) && review.quoteLanguage !== language

  return (
    <>
      <div className="flex items-center gap-3 border-b-[1.5px] border-[#0A1230] px-4 py-3">
        <i aria-hidden="true" className="text-[32px] font-bold leading-none text-[#1E3FA8]" style={{ fontFamily: "Georgia, serif" }}>
          Rx
        </i>
        <div className="min-w-0">
          <b className="block text-[14px] leading-tight">{siteData.name.en}</b>
          <span className="block truncate text-[13px] text-[#4D5571]">
            {siteData.address.street} · {siteData.address.city}, {siteData.address.state}
          </span>
        </div>
      </div>

      <dl className="m-0 grid grid-cols-2 border-b border-[#0A1230]">
        <div className="min-w-0 px-4 py-2.5">
          <dt><FieldLabel>{text.patient}</FieldLabel></dt>
          <dd className="m-0 mt-1 text-[14.5px] font-semibold" style={mono}>{review.author}</dd>
        </div>
        <div className="min-w-0 border-l border-[#0A1230] px-4 py-2.5">
          <dt><FieldLabel>{text.filled}</FieldLabel></dt>
          <dd className="m-0 mt-1 text-[14.5px] font-semibold" style={mono}>{review.date[language]}</dd>
        </div>
      </dl>

      <div className="flex-1 px-4 py-3.5">
        <FieldLabel>{text.directions}</FieldLabel>
        <blockquote lang={review.quoteLanguage} className="m-0 mt-1.5 text-[17px] leading-normal">
          “{review.quote}”
        </blockquote>
        {canTranslate && (
          <>
            <button
              type="button"
              aria-expanded={showTranslation}
              aria-controls={id}
              onClick={() => setShowTranslation((open) => !open)}
              className="mt-2 inline-flex min-h-6 items-center text-[15px] font-bold text-[#1E3FA8] underline decoration-2 underline-offset-4 hover:decoration-[#1E3FA8]/40"
            >
              {showTranslation ? text.hide : text.show}
            </button>
            <div id={id} hidden={!showTranslation} className="mt-1 border-l-[3px] border-[#1E3FA8]/40 pl-3">
              <p className="text-[13px] font-bold text-[#4D5571]">{text.from}</p>
              <p lang={language} className="mt-1 text-[16px] leading-relaxed">{review.translation}</p>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t-[1.5px] border-dashed border-[#0A1230] px-4 py-2.5">
        <span className="flex items-center gap-2">
          <FieldLabel>{text.rating}</FieldLabel>
          <span
            role="img"
            aria-label={language === "en" ? `${review.rating} out of 5 stars` : `별점 5점 만점에 ${review.rating}점`}
            className="tracking-[2px]"
          >
            {"★".repeat(review.rating)}
            <span className="opacity-30">{"★".repeat(5 - review.rating)}</span>
          </span>
        </span>
        <span
          aria-hidden="true"
          className="h-[22px] w-[70px] bg-[repeating-linear-gradient(90deg,#0A1230_0_2px,transparent_2px_4px,#0A1230_4px_5px,transparent_5px_8px)]"
        />
      </div>
    </>
  )
}

/* Real Google reviews, styled as prescription labels. Hidden while empty. */
export default function ReviewsSection() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const { reviews, googleRating } = siteData

  if (reviews.length === 0) return null

  return (
    <section aria-labelledby="reviews-heading" className="bg-[var(--color-navy)] px-0 py-11 text-white">
      <div className="mx-auto max-w-[1120px] px-[22px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <SectionLabel text={{ en: "Reviews", ko: "고객 후기" }} />
            <h2
              id="reviews-heading"
              className="mb-4 text-[clamp(32px,4.6vw,52px)] font-extrabold leading-[1.05]"
              style={{ fontFamily: isEnglish ? "var(--font-display)" : "var(--font-korean)" }}
            >
              {isEnglish ? "Filled by your neighbors" : "이웃들이 남긴 후기"}
            </h2>
            {googleRating && (
              <p className="-mt-2 text-base opacity-85">
                {isEnglish
                  ? `Google rating: ${googleRating.rating} from ${googleRating.count} reviews`
                  : `구글 평점: ${googleRating.rating} / 후기 ${googleRating.count}개`}
              </p>
            )}
          </div>
          <a
            href={siteData.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-[6px] border-2 border-white px-6 font-bold text-white no-underline hover:bg-white hover:text-[var(--color-navy)]"
          >
            {isEnglish ? "Read our reviews on Google" : "구글 후기 보기"}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-[18px] min-[821px]:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal
              as="article"
              key={`${review.author}-${review.date.en}`}
              index={index}
              className="flex min-w-0 flex-col overflow-hidden rounded-[6px] bg-white text-[var(--color-navy)]"
            >
              <ReviewLabel review={review} language={language} id={`review-${index}-translation`} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
