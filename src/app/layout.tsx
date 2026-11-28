import "./globals.css"
import type { Metadata } from "next"
import Navbar from "@/lib/components/navbar"
import Footer from "@/lib/components/footer"
import { LanguageProvider } from "@/lib/language-context"
import { siteData } from "@/lib/site-data"
import { getPharmacyStructuredData } from "@/lib/structured-data"

import {
  Big_Shoulders,
  Instrument_Sans,
  Noto_Sans_KR,
} from "next/font/google"

// Variable font with the optical-size axis. globals.css pins opsz to 72,
// which matches the former "Big Shoulders Display" family.
const displayFont = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  axes: ["opsz"],
  adjustFontFallback: false,
})

const bodyFont = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  weight: ["400", "600", "700"],
})

const koreanFont = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  weight: ["400", "500", "800"],
})

const siteTitle = `${siteData.name.en} · ${siteData.name.ko}`
const siteDescription =
  "Neighborhood pharmacy on Lemoine Avenue in Fort Lee, NJ with Korean and English service, walk-in vaccines and free delivery. 포트리 약국: 한국어 상담, 예약 없는 예방접종, 무료 배달."

// Icons and the share image come from the file conventions in src/app:
// icon.svg, apple-icon.png, favicon.ico and opengraph-image.jpg.
export const metadata: Metadata = {
  metadataBase: new URL(siteData.siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteData.name.en}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: siteData.name.en,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    alternateLocale: ["ko_KR"],
  },
  twitter: {
    card: "summary_large_image",
  },
}

// Escape "<" so the JSON can never close the script tag early.
const structuredData = JSON.stringify(getPharmacyStructuredData()).replace(
  /</g,
  "\\u003c",
)

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${koreanFont.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
        <a href="#main" className="skip-link">
          Skip to content · <span lang="ko">본문 바로가기</span>
        </a>
        <LanguageProvider>
          <Navbar />
          <main
            id="main"
            tabIndex={-1}
            className="min-w-0 w-full flex-1 focus:outline-none"
          >
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
