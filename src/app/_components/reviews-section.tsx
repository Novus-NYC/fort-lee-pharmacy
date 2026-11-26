"use client"

import { useState } from "react"
import Reveal from "@/lib/components/reveal"
import { useLanguage } from "@/lib/language-context"
import { siteData, type Language, type Review } from "@/lib/site-data"

const translationCopy = {
  en: { show: "See translation", hide: "Hide translation", from: "Translated from Korean" },
  ko: { show: "번역 보기", hide: "번역 숨기기", from: "영어에서 번역" },
} as const

function ReviewTranslation({
  review,
  language,
  id,
}: {
  review: Review
  language: Language
  id: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  if (!review.translation || review.quoteLanguage === language) return null

  const text = translationCopy[language]

  return (
    <div className="px-5 pb-4">
      <button
        type="button"
        className="inline-flex min-h-6 items-center text-[15px] font-bold text-[#1E3FA8] underline decoration-2 underline-offset-4 hover:decoration-[#1E3FA8]/40"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? text.hide : text.show}
      </button>
      <div
        id={id}
        hidden={!isOpen}
        className="mt-1 border-l-[3px] border-[#1E3FA8]/40 pl-3"
      >
        <p className="text-[13px] font-bold text-[#5b6070]">{text.from}</p>
        <p lang={language} className="mt-1 text-[17px] leading-relaxed">
          {review.translation}
        </p>
      </div>
    </div>
  )
}

export default function ReviewsSection() {
  const { language } = useLanguage()
  const { reviews, googleRating } = siteData

  if (reviews.length === 0) return null

  const isEnglish = language === "en"

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-[var(--color-navy)] px-0 py-11 text-white"
    >
      <div className="mx-auto max-w-[1120px] px-[22px]">
        <p className="mb-2 flex items-center gap-3 text-sm font-semibold text-white/75">
          <span aria-hidden="true" className="h-[2px] w-9 bg-white/80" />
          {isEnglish ? "고객 후기" : "Reviews"}
        </p>
        <h2
          id="reviews-heading"
          className="mb-4 text-[clamp(32px,4.6vw,52px)] font-extrabold leading-[1.05]"
          style={{
            fontFamily: isEnglish
              ? "var(--font-display)"
              : "var(--font-korean)",
          }}
        >
          {isEnglish ? "Filled by your neighbors" : "이웃들이 남긴 후기"}
        </h2>
        {googleRating && (
          <p className="mb-5 -mt-2 text-base opacity-85">
            {isEnglish
              ? `Google rating: ${googleRating.rating} from ${googleRating.count} reviews`
              : `구글 평점: ${googleRating.rating} / 후기 ${googleRating.count}개`}
          </p>
        )}

        <div className="grid grid-cols-1 gap-[18px] max-[820px]:grid-cols-1 min-[821px]:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal
              as="article"
              key={`${review.author}-${review.date.en}`}
              index={index}
              className="flex min-w-0 flex-col overflow-hidden rounded-[6px] bg-[var(--color-paper)] text-[var(--color-navy)]"
            >
              <div className="flex items-center justify-between gap-2 bg-[var(--color-red)] px-4 py-[10px] text-sm font-bold text-white">
                <span lang="ko">{siteData.name.ko}</span>
                <span>{siteData.phone.display}</span>
              </div>

              <dl className="grid grid-cols-[auto_1fr] gap-x-[14px] gap-y-1 px-5 pt-3 text-[15px]">
                <dt className="font-bold text-[#5b6070]">
                  {isEnglish ? "Patient" : "고객"}
                </dt>
                <dd className="m-0 font-semibold">{review.author}</dd>
                <dt className="font-bold text-[#5b6070]">
                  {isEnglish ? "Filled" : "날짜"}
                </dt>
                <dd className="m-0 font-semibold">{review.date[language]}</dd>
              </dl>

              <blockquote
                lang={review.quoteLanguage}
                className="m-0 px-5 pb-[10px] pt-[10px] text-[18px] leading-relaxed"
              >
                “{review.quote}”
              </blockquote>

              <ReviewTranslation
                review={review}
                language={language}
                id={`review-${index}-translation`}
              />

              <div className="mt-auto flex items-center justify-between border-t-2 border-dashed border-[#0A1230]/30 px-5 py-[10px]">
                <span
                  role="img"
                  aria-label={
                    isEnglish
                      ? `${review.rating} out of 5 stars`
                      : `별점 5점 만점에 ${review.rating}점`
                  }
                  className="font-bold tracking-[2px] text-[var(--color-red)]"
                >
                  {"★".repeat(review.rating)}
                  <span className="opacity-30">
                    {"★".repeat(5 - review.rating)}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-6 w-[90px] bg-[repeating-linear-gradient(90deg,#0A1230_0_2px,transparent_2px_4px,#0A1230_4px_5px,transparent_5px_8px)]"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
