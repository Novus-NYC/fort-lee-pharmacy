"use client"

import { useEffect, useRef, useState } from "react"
import PinIcon from "@/lib/components/icons/pin-icon"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"

/*
 * Google map of the pharmacy. The pin and address show until the map has
 * loaded, so the box never looks empty. The iframe is only created once the
 * box nears the screen (after React is running), so its load event is never
 * missed and the map costs nothing for visitors who don't scroll to it.
 */
export default function StoreMap({ className = "" }: { className?: string }) {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const boxRef = useRef<HTMLDivElement>(null)
  const [requested, setRequested] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const box = boxRef.current
    if (!box) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRequested(true)
          observer.disconnect()
        }
      },
      { rootMargin: "300px 0px" },
    )

    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={boxRef} className={`relative overflow-hidden rounded-lg border border-line bg-paper ${className}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,#F3EFE6_0_12px,#FFFDF9_12px_24px)] p-6 text-center text-muted">
        <PinIcon />
        <p className="font-bold text-ink">{siteData.name[language]}</p>
        <p className="text-[15px]">
          {siteData.address.street}, {siteData.address.city}, {siteData.address.state}{" "}
          {siteData.address.postalCode}
        </p>
      </div>
      {requested && (
        <iframe
          title={
            isEnglish
              ? "Google Maps showing Fort Lee Pharmacy at 1562 Lemoine Avenue"
              : "1562 Lemoine Avenue 포트리 약국 위치 Google 지도"
          }
          src={siteData.mapEmbedUrl}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onLoad={() => setLoaded(true)}
          className={`relative h-full w-full border-0 transition-opacity duration-500 motion-reduce:transition-none ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  )
}
