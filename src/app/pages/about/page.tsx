import type { Metadata } from "next"
import AboutPageContent from "@/app/_components/about-page-content"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Fort Lee Pharmacy & Surgicals, a neighborhood pharmacy on Lemoine Avenue serving Fort Lee in Korean and English. 포트리 약국 소개.",
}

export default function AboutPage() {
  return <AboutPageContent />
}
