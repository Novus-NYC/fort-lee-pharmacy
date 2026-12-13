export type BilingualText = {
  en: string
  ko: string
}

export type Language = keyof BilingualText

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type BusinessHour = {
  days: readonly Weekday[]
  label: BilingualText
  opensAt: string | null
  closesAt: string | null
}

export type Service = {
  id: string
  name: BilingualText
  description: BilingualText
  badge?: BilingualText
  /** Shorter name for small labels, e.g. "More about household items". */
  shortName?: BilingualText
  details?: BilingualText
}

export type NavigationItem = {
  label: BilingualText
  href: string
}

export type ContactNumber = {
  display: string
  href: string
}

export type Address = {
  street: string
  city: string
  state: string
  postalCode: string
}

export type Review = {
  /** First name and last initial, as shown on Google. */
  author: string
  /** Month and year, e.g. { en: "October 2026", ko: "2026년 10월" }. */
  date: BilingualText
  rating: 1 | 2 | 3 | 4 | 5
  /** The review exactly as written, in its original language. */
  quote: string
  quoteLanguage: Language
  /**
   * A faithful translation into the other language, written and checked by
   * a person (never machine-translated live). Shown on request, labelled.
   */
  translation?: string
}

export type SiteData = {
  name: BilingualText
  description: BilingualText
  footerDescription: BilingualText
  phone: ContactNumber
  /** Fax is display-only: browsers and phones cannot open fax: links. */
  fax: { display: string }
  email: string
  address: Address
  hours: BusinessHour[]
  services: Service[]
  navigation: NavigationItem[]
  languages: BilingualText
  paymentMethods: BilingualText
  insurance: BilingualText
  /** Short facts for quick scanning, e.g. under the hero. */
  quickFacts: BilingualText[]
  /** Owner's story for the About page. Omit until the client provides it. */
  aboutStory?: BilingualText
  /** Real Google reviews only. The reviews section is hidden while empty. */
  reviews: Review[]
  googleRating?: { rating: number; count: number }
  mapUrl: string
  mapEmbedUrl: string
  storefrontImage: string
  novusUrl: string
  /** Canonical site address, used for metadata, sitemap and structured data. */
  siteUrl: string
}

/** Searching the business name shows its Google listing, not just the street address. */
const mapQuery =
  "Fort Lee Pharmacy & Surgicals, 1562 Lemoine Ave, Fort Lee, NJ 07024"

export const siteData: SiteData = {
  name: {
    en: "Fort Lee Pharmacy & Surgicals",
    ko: "포트리 약국",
  },
  description: {
    en: "A neighborhood pharmacy on Lemoine Avenue in Fort Lee, New Jersey.",
    ko: "뉴저지 포트리 르무안 애비뉴에 있는 동네 약국입니다.",
  },
  footerDescription: {
    en: "Your neighborhood pharmacy in Fort Lee, in Korean and English.",
    ko: "포트리 이웃을 위한 약국. 한국어와 영어로 모십니다.",
  },
  phone: {
    display: "201-346-9202",
    href: "tel:+12013469202",
  },
  fax: {
    display: "201-346-9212",
  },
  email: "fortleepharmacy@gmail.com",
  address: {
    street: "1562 Lemoine Avenue",
    city: "Fort Lee",
    state: "NJ",
    postalCode: "07024",
  },
  hours: [
    {
      days: [1, 2, 3, 4, 5],
      label: {
        en: "Mon–Fri",
        ko: "월요일–금요일",
      },
      opensAt: "09:00",
      closesAt: "18:00",
    },
    {
      days: [6],
      label: {
        en: "Saturday",
        ko: "토요일",
      },
      opensAt: "09:00",
      closesAt: "16:00",
    },
    {
      days: [0],
      label: {
        en: "Sunday",
        ko: "일요일",
      },
      opensAt: null,
      closesAt: null,
    },
  ],
  services: [
    {
      id: "vaccines",
      name: {
        en: "Vaccines",
        ko: "예방접종",
      },
      description: {
        en: "COVID-19 (Pfizer and Moderna), flu, shingles, pneumococcal, and Tdap. No appointment needed.",
        ko: "코로나19(화이자·모더나), 독감, 대상포진, 폐렴구균, Tdap 접종. 예약 없이 방문하세요.",
      },
      badge: {
        en: "Walk-ins welcome",
        ko: "예약 불필요",
      },
    },
    {
      id: "prescriptions",
      name: {
        en: "Prescriptions",
        ko: "처방전",
      },
      description: {
        en: "Transfer, fill, and refill. Call us with questions.",
        ko: "처방전 이전, 조제, 리필. 궁금한 점은 전화로 문의하세요.",
      },
    },
    {
      id: "free-delivery",
      name: {
        en: "Free delivery",
        ko: "무료 배달",
      },
      description: {
        en: "Can’t make it in? Ask us about delivery to your door.",
        ko: "오시기 어려우신가요? 집까지 배달해 드립니다.",
      },
    },
    {
      id: "over-the-counter",
      name: {
        en: "Over-the-counter",
        ko: "일반의약품",
      },
      description: {
        en: "Medicines, vitamins, and Korean health supplements.",
        ko: "일반의약품, 비타민, 한국 건강기능식품.",
      },
    },
    {
      id: "medical-supplies",
      name: {
        en: "Medical supplies",
        ko: "의료용품",
      },
      description: {
        en: "Wheelchairs, walkers, canes, crutches and more.",
        ko: "휠체어, 보행기, 지팡이, 목발 등.",
      },
    },
    {
      id: "household-and-personal-care",
      name: {
        en: "Household & personal care",
        ko: "생활용품",
      },
      shortName: {
        en: "Household items",
        ko: "생활용품",
      },
      description: {
        en: "Everyday essentials close to home.",
        ko: "집 가까이에서 만나는 생활필수품.",
      },
    },
  ],
  navigation: [
    {
      label: {
        en: "Home",
        ko: "홈",
      },
      href: "/",
    },
    {
      label: {
        en: "Services",
        ko: "서비스",
      },
      href: "/pages/services",
    },
    {
      label: {
        en: "About",
        ko: "소개",
      },
      href: "/pages/about",
    },
    {
      label: {
        en: "Contact",
        ko: "문의",
      },
      href: "/pages/contact",
    },
  ],
  languages: {
    en: "Korean and English",
    ko: "한국어 및 영어",
  },
  // Needs client confirmation (cash, other cards, HSA/FSA?).
  paymentMethods: {
    en: "Visa and Mastercard",
    ko: "Visa 및 Mastercard",
  },
  // Needs client confirmation. The mentor suggested "Most insurance plans
  // accepted, call to check yours" if the owner agrees.
  insurance: {
    en: "Medicare and Medicaid",
    ko: "메디케어와 메디케이드",
  },
  quickFacts: [
    { en: "Walk-in vaccines", ko: "예약 없는 예방접종" },
    { en: "Free delivery", ko: "무료 배달" },
    { en: "Korean and English", ko: "한국어 가능" },
  ],
  reviews: [
    {
      author: "Larry T.",
      date: { en: "November 2026", ko: "2026년 11월" },
      rating: 5,
      quote:
        "Treated ALWAYS like we are their most important customer... (not just a 'number'). Pharmacist Miss Lee, is a 12 out of 10. Personalized, attentive, caring customer service...at its B E S T !!!",
      quoteLanguage: "en",
      translation:
        "항상 저희를 가장 중요한 고객처럼 대해 주십니다... ('번호'가 아니라요). 이 약사님은 10점 만점에 12점입니다. 세심하고 친절한 정성 어린 서비스... 최고입니다!!!",
    },
    {
      author: "Peter K.",
      date: { en: "November 2026", ko: "2026년 11월" },
      rating: 5,
      quote: "항상 친절하고 전문적인 지식으로 잘 설명하고 정말 감사합니다",
      quoteLanguage: "ko",
      translation:
        "Always kind, and explains everything clearly with expert knowledge. Thank you so much.",
    },
    {
      author: "Mimi J.",
      date: { en: "November 2026", ko: "2026년 11월" },
      rating: 5,
      quote:
        "여기 약국직원들 너무 다 친절하세여!!! 일루오세요!! 여기 없는게 없습니다 🩷",
      quoteLanguage: "ko",
      translation: "The staff here are all so kind!!! Come here!! They have everything 🩷",
    },
  ],
  googleRating: { rating: 4.9, count: 34 },
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
  storefrontImage: "/storefront.webp",
  novusUrl: "https://novusnyc.org",
  siteUrl: "https://fort-lee-pharmacy.vercel.app",
}