"use client"

import Image from "next/image"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import ContactForm from "@/lib/components/contact-form"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

/*
 * Homepage "Visit or write": the real front door, how to find and reach us,
 * and the message form (shared validation and messages).
 */
export default function VisitSection() {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  return (
    <section id="visit" aria-labelledby="visit-heading" className="bg-paper py-[88px] max-[860px]:py-[68px]">
      <div className="mx-auto grid max-w-content grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] items-start gap-14 px-5 max-[860px]:grid-cols-1 max-[860px]:gap-10">
        <div className="min-w-0">
          <SectionHeading
            id="visit-heading"
            label={{ en: "Visit or write", ko: "방문 · 문의" }}
            title={{ en: "Look for the red 약 sign.", ko: "빨간 ‘약’ 간판을 찾으세요." }}
          />

          <div className="mt-7 grid grid-cols-[150px_minmax(0,1fr)] items-start gap-6 max-[560px]:grid-cols-1">
            {/* Real photo with a soft offset block behind it. */}
            <figure className="relative m-0 mb-3 mr-3 w-[150px] before:absolute before:inset-[12px_-12px_-12px_12px] before:rounded-md before:bg-blue-soft before:content-[''] max-[560px]:w-[180px]">
              <Image
                src="/storefront-door.webp"
                alt={
                  isEnglish
                    ? "The pharmacy’s front door beside the window with the glowing red 약 sign, under the blue Pharmacy awning"
                    : "파란 PHARMACY 차양 아래, 빨간 ‘약’ 네온 창문 옆의 약국 입구"
                }
                width={228}
                height={381}
                sizes="180px"
                className="relative h-auto w-full rounded-md"
              />
            </figure>

            <div className="min-w-0">
              <p>
                {isEnglish
                  ? "We’re under the blue Pharmacy awning on Lemoine Avenue. Our door is right beside the window with the glowing 약 sign."
                  : "르무안 애비뉴의 파란 ‘PHARMACY’ 차양 아래에 있습니다. 입구는 빛나는 ‘약’ 간판 창문 바로 옆입니다."}
              </p>
              <dl className="my-5 grid grid-cols-2 gap-x-6 gap-y-3.5 border-t border-line pt-5 max-[560px]:grid-cols-1">
                {[
                  {
                    term: isEnglish ? "Address" : "주소",
                    wide: true,
                    value: (
                      <a href={siteData.mapUrl} target="_blank" rel="noreferrer" className="underline decoration-1 underline-offset-[3px] hover:text-blue">
                        {siteData.address.street}
                        <br />
                        {siteData.address.city}, {siteData.address.state} {siteData.address.postalCode}
                      </a>
                    ),
                  },
                  {
                    term: isEnglish ? "Phone" : "전화",
                    value: (
                      <a href={siteData.phone.href} className="underline decoration-1 underline-offset-[3px] hover:text-blue">
                        {siteData.phone.display}
                      </a>
                    ),
                  },
                  { term: isEnglish ? "Fax" : "팩스", value: siteData.fax.display },
                  {
                    term: isEnglish ? "Email" : "이메일",
                    wide: true,
                    value: (
                      <a href={`mailto:${siteData.email}`} className="break-words underline decoration-1 underline-offset-[3px] hover:text-blue">
                        {siteData.email}
                      </a>
                    ),
                  },
                ].map((fact) => (
                  <div key={fact.term} className={`min-w-0 ${fact.wide ? "col-span-2 max-[560px]:col-span-1" : ""}`}>
                    <dt className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">{fact.term}</dt>
                    <dd className="m-0 mt-0.5 font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={siteData.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-bold text-blue underline-offset-4 hover:underline"
              >
                {isEnglish ? "Open in Google Maps" : "구글 지도에서 보기"}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <Reveal className="rounded-[10px] border border-line bg-cream p-[30px] max-[560px]:p-5">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
