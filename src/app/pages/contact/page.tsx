import type { Metadata } from "next"
import ContactPageContent from "@/app/_components/contact-page-content"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit, call or write Fort Lee Pharmacy & Surgicals at 1562 Lemoine Avenue, Fort Lee, NJ. Address, hours and quick answers. 포트리 약국 오시는 길과 영업시간.",
}

export default function ContactPage() {
  return <ContactPageContent />
}
