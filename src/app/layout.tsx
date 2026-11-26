import "./globals.css"
import Navbar from "@/lib/components/navbar"
import Footer from "@/lib/components/footer"
import { LanguageProvider } from "@/lib/language-context"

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

export const metadata = {
  title: "Fort Lee Pharmacy & Surgicals",
  description:
    "A neighborhood pharmacy on Lemoine Avenue in Fort Lee, New Jersey."
}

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
