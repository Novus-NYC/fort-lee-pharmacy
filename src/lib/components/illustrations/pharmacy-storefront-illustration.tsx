type PharmacyStorefrontIllustrationProps = {
  /** Live store state, so the neon window sign never contradicts the real hours. */
  status: "open" | "closed" | "unknown"
  /** Text for the neon sign, e.g. "OPEN", "CLOSED" or "영업 종료". */
  signLabel: string
}

export default function PharmacyStorefrontIllustration({
  status,
  signLabel,
}: PharmacyStorefrontIllustrationProps) {
  const isLit = status === "open"

  return (
    <svg
      className="block h-auto w-full"
      viewBox="0 0 400 420"
      role="img"
      aria-label="Illustration of the Fort Lee Pharmacy storefront: blue awning, neon window sign, glass door"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="g2w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E4ECFF" />
          <stop offset="1" stopColor="#B3C6F5" />
        </linearGradient>
      </defs>
      <path
        d="M30 404C-14 300 14 120 140 66S384 40 394 200 336 404 30 404Z"
        fill="#1E3FA8"
        opacity=".6"
      />
      <rect x="24" y="84" width="352" height="286" rx="6" fill="url(#g2w)" />
      <path d="M10 50H390L380 112H20Z" fill="#1E3FA8" />
      <rect x="20" y="108" width="360" height="7" fill="#14307f" />
      <rect x="34" y="62" width="92" height="38" rx="4" fill="#9B3B35" />
      <text
        x="80"
        y="86"
        fontSize="14"
        fontWeight="800"
        fill="#fff"
        textAnchor="middle"
        fontFamily="var(--font-korean)"
      >
        Rx 포트리 약국
      </text>
      <text
        x="262"
        y="92"
        fontSize="34"
        fontWeight="900"
        fill="#fff"
        textAnchor="middle"
        letterSpacing="5"
        fontFamily="var(--font-body)"
      >
        PHARMACY
      </text>
      <rect x="40" y="132" width="146" height="218" fill="#0B1226" stroke="#1b2750" strokeWidth="5" />
      {/* Neon 약 / OPEN sign: lit when open, dimmed with CLOSED otherwise. */}
      <g
        opacity={isLit ? 1 : 0.45}
        style={{ transition: "opacity 300ms ease-out" }}
      >
        <rect x="58" y="146" width="108" height="96" rx="8" fill="none" stroke="#fff" strokeWidth="2.5" />
        <text
          x="112"
          y="196"
          fontSize="46"
          fontWeight="900"
          fill="#FF4D6D"
          textAnchor="middle"
          fontFamily="var(--font-korean)"
          style={isLit ? { filter: "drop-shadow(0 0 4px currentColor)" } : undefined}
        >
          약
        </text>
        <text
          x="112"
          y="228"
          fontSize={signLabel.length > 6 ? 15 : 19}
          fontWeight="700"
          fill="#fff"
          textAnchor="middle"
          letterSpacing={/[가-힣]/.test(signLabel) ? 0 : 2}
          fontFamily="var(--font-body)"
        >
          {signLabel}
        </text>
      </g>
      <text
        x="112"
        y="266"
        fontSize="15"
        fontWeight="700"
        fill="#3DF0DC"
        textAnchor="middle"
        fontFamily="var(--font-body)"
        style={{ filter: "drop-shadow(0 0 4px currentColor)" }}
      >
        FORT LEE
      </text>
      <text
        x="112"
        y="286"
        fontSize="15"
        fontWeight="700"
        fill="#FF4D6D"
        textAnchor="middle"
        fontFamily="var(--font-body)"
        style={{ filter: "drop-shadow(0 0 4px currentColor)" }}
      >
        PHARMACY
      </text>
      <rect x="62" y="296" width="100" height="26" rx="5" fill="none" stroke="#8FD3FF" strokeWidth="2.4" />
      <text
        x="112"
        y="315"
        fontSize="14"
        fontWeight="800"
        fill="#8FD3FF"
        textAnchor="middle"
        fontFamily="var(--font-korean)"
      >
        포트리 약국
      </text>
      <rect x="212" y="132" width="150" height="218" fill="#0B1226" stroke="#1b2750" strokeWidth="5" />
      <rect x="224" y="144" width="126" height="194" fill="#14203f" />
      <g fill="#2e3c66">
        <rect x="230" y="176" width="114" height="4" />
        <rect x="230" y="212" width="114" height="4" />
      </g>
      <g fill="#7CFF6B">
        <rect x="246" y="236" width="60" height="4" />
        <rect x="246" y="248" width="60" height="4" />
        <rect x="246" y="260" width="60" height="4" />
        <rect x="246" y="272" width="60" height="4" />
      </g>
      <rect x="224" y="236" width="126" height="3" fill="#0B1226" />
      <rect x="318" y="298" width="26" height="26" rx="3" fill="#1E3FA8" stroke="#fff" strokeWidth="1.5" />
      <rect y="370" width="400" height="40" fill="#0E1A4A" />
    </svg>
  )
}
