import type { Metadata } from "next"
import ServicesPageContent from "@/app/_components/services-page-content"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Prescriptions, walk-in vaccines, free delivery, medical supplies and Korean health supplements at Fort Lee Pharmacy & Surgicals. 포트리 약국 서비스 안내.",
}

export default function ServicesPage() {
  return <ServicesPageContent />
}
