import { siteData, type Weekday } from "@/lib/site-data"

const schemaDays: Record<Weekday, string> = {
  0: "https://schema.org/Sunday",
  1: "https://schema.org/Monday",
  2: "https://schema.org/Tuesday",
  3: "https://schema.org/Wednesday",
  4: "https://schema.org/Thursday",
  5: "https://schema.org/Friday",
  6: "https://schema.org/Saturday",
}

/**
 * schema.org Pharmacy data, built from site-data so Google can show the
 * hours, phone and address in search results.
 */
export function getPharmacyStructuredData() {
  const { address } = siteData

  return {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    name: siteData.name.en,
    alternateName: siteData.name.ko,
    description: siteData.description.en,
    url: siteData.siteUrl,
    image: `${siteData.siteUrl}/opengraph-image.jpg`,
    telephone: siteData.phone.href.replace("tel:", ""),
    faxNumber: siteData.fax.display,
    email: siteData.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: "US",
    },
    hasMap: siteData.mapUrl,
    availableLanguage: ["English", "Korean"],
    openingHoursSpecification: siteData.hours
      .filter((schedule) => schedule.opensAt && schedule.closesAt)
      .map((schedule) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: schedule.days.map((day) => schemaDays[day]),
        opens: schedule.opensAt,
        closes: schedule.closesAt,
      })),
  }
}
