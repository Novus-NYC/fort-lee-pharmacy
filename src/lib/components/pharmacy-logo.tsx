type PharmacyLogoProps = {
  size?: number
}

/**
 * Square brand mark: the red 약 sign from the storefront window, in the
 * brick red of the awning's "Rx 포트리 약국" sign. Matches the favicon.
 * Decorative; the business name always appears next to it.
 */
export default function PharmacyLogo({ size = 48 }: PharmacyLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="10" fill="#9B3B35" />
      <rect
        x="2.5"
        y="2.5"
        width="43"
        height="43"
        rx="8"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="1.5"
      />
      <text
        x="24"
        y="34"
        textAnchor="middle"
        fontSize="28"
        fontWeight="800"
        fill="#FFFFFF"
        style={{ fontFamily: "var(--font-korean), 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" }}
      >
        약
      </text>
    </svg>
  )
}
