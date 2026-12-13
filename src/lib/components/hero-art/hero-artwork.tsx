"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import HeroLight from "./hero-light"
import type { LightScene } from "./hero-light-renderer"
import styles from "./hero-art.module.css"

const [buildingNumber, ...streetName] = siteData.address.street.split(" ")
const capsules = ["ivory", "blue", "coral", "blue", "ivory", "coral"] as const

export default function HeroArtwork({ scene }: { scene: LightScene }) {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  if (scene === "window") {
    return (
      <figure className={`${styles.frame} ${styles.window}`} data-hero-art={scene}>
        <div className={styles.windowPhoto}>
          <Image
            src={siteData.storefrontImage}
            alt={isEnglish
              ? "Fort Lee Pharmacy’s blue awning, red 약 sign and entrance on Lemoine Avenue"
              : "르무안 애비뉴 포트리 약국의 파란 차양, 빨간 약 간판, 출입문"}
            fill
            preload
            sizes="(min-width: 1280px) 470px, (min-width: 821px) 34vw, 68vw"
            className="object-cover object-[48%_41%]"
          />
        </div>
        <span lang="ko" aria-hidden="true" className={styles.windowMark}>약</span>
        <div className={styles.sill} aria-hidden="true" />
        <HeroLight scene={scene} />
        <figcaption className={styles.windowAddress}>
          <span>{siteData.address.street}</span>
          <span lang={isEnglish ? "ko" : "en"}>{isEnglish ? siteData.name.ko : siteData.address.city + ", " + siteData.address.state}</span>
        </figcaption>
      </figure>
    )
  }

  if (scene === "foil") {
    return (
      <figure className={`${styles.frame} ${styles.foil}`} aria-hidden="true" data-hero-art={scene}>
        <span className={styles.foilMark}>Rx</span>
        <div className={styles.blister}>
          {capsules.map((color, index) => (
            <span className={styles.pocket} key={index}>
              <span className={styles[color]} />
            </span>
          ))}
        </div>
        <HeroLight scene={scene} />
      </figure>
    )
  }

  if (scene === "counter") {
    return (
      <figure className={`${styles.frame} ${styles.counter}`} data-hero-art={scene}>
        <div className={styles.counterPhoto}>
          <Image
            src="/store-counter.webp"
            alt={isEnglish ? "Medicines and health supplies displayed at the Fort Lee Pharmacy counter" : "포트리 약국 계산대에 진열된 의약품과 건강용품"}
            fill
            loading="eager"
            sizes="(min-width: 1100px) 330px, (min-width: 821px) 32vw, 64vw"
            className="object-cover"
          />
        </div>
        <div className={styles.counterDoor}>
          <Image
            src="/storefront-door.webp"
            alt={isEnglish ? "The pharmacy entrance under its blue awning" : "파란 차양 아래의 포트리 약국 출입문"}
            fill
            sizes="(min-width: 1000px) 145px, 27vw"
            className="object-cover object-top"
          />
        </div>
        <HeroLight scene={scene} />
        <figcaption className={styles.counterCaption}>
          {isEnglish ? "Inside Fort Lee Pharmacy" : "포트리 약국 내부"}
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className={`${styles.frame} ${styles.beacon}`} data-hero-art={scene}>
      <div className={styles.beaconPhoto}>
        <Image
          src={siteData.storefrontImage}
          alt={isEnglish ? "The pharmacy door beside the red 약 sign" : "빨간 약 간판 옆 포트리 약국 출입문"}
          fill
          sizes="(min-width: 1100px) 225px, (min-width: 821px) 22vw, 45vw"
          className="object-cover object-[43%_45%]"
        />
      </div>
      <span className={styles.beaconNumber} aria-hidden="true">{buildingNumber}</span>
      <HeroLight scene={scene} />
      <figcaption className={styles.beaconAddress}>
        <a href={siteData.mapUrl} target="_blank" rel="noreferrer">
          <span className="sr-only">{buildingNumber} </span>{streetName.join(" ")} <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  )
}
