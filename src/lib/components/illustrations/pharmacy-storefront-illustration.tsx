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
  // Each neon piece glows in its own color, only while the store is open.
  const glow = (color: string) => (isLit ? { filter: `drop-shadow(0 0 3px ${color})` } : undefined)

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
        {/* Darker where the awning meets the wall, lighter as it slopes out. */}
        <linearGradient id="awning-slope" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#17338F" />
          <stop offset="1" stopColor="#2A4FC0" />
        </linearGradient>
      </defs>
      <path
        d="M30 404C-14 300 14 120 140 66S384 40 394 200 336 404 30 404Z"
        fill="#1E3FA8"
        opacity=".6"
      />
      <rect x="24" y="40" width="352" height="330" rx="6" fill="url(#g2w)" />
      {/* Awning: fixed to the wall at the top, sloping out toward the
          street (so the bottom edge is wider), with a front flap below. */}
      <path d="M30 48H370L390 112H10Z" fill="url(#awning-slope)" />
      <rect x="10" y="112" width="380" height="18" fill="#1E3FA8" />
      <rect x="10" y="112" width="380" height="2" fill="#fff" opacity=".25" />
      <rect x="10" y="128" width="380" height="2" fill="#14307f" />
      <rect x="24" y="130" width="352" height="8" fill="#0A1230" opacity=".15" />
      {/* The red sign on the real awning: italic serif "Rx", then
          포트리 over 약국, with a thin white border (same as RxBadge). */}
      <rect x="36" y="62" width="92" height="40" rx="4" fill="#9B3B35" stroke="#fff" strokeWidth="2" />
      <text
        x="46"
        y="90"
        fontSize="24"
        fontWeight="700"
        fontStyle="italic"
        fill="#fff"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        Rx
      </text>
      <g fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="var(--font-korean)">
        <text x="103" y="79">포트리</text>
        <text x="103" y="95">약국</text>
      </g>
      <text
        x="256"
        y="92"
        fontSize="32"
        fontWeight="900"
        fill="#fff"
        textAnchor="middle"
        letterSpacing="4"
        fontFamily="var(--font-body)"
      >
        PHARMACY
      </text>
      {/* Shop window: light frame, dark glass, neon signs inside. */}
      <rect x="36" y="142" width="164" height="220" fill="#0B1226" stroke="#C9C1B2" strokeWidth="5" />
      <rect x="44" y="150" width="148" height="204" fill="#101A36" />
      {/* The neon dims when closed; only the OPEN / CLOSED word stays lit. */}
      <g
        opacity={isLit ? 1 : 0.35}
        style={{ transition: "opacity 300ms ease-out" }}
      >
        <rect x="62" y="158" width="112" height="104" rx="10" fill="none" stroke="#fff" strokeWidth="2.5" style={glow("#ffffff")} />
        <text x="118" y="210" fontSize="48" fontWeight="900" fill="#FF4D6D" textAnchor="middle" fontFamily="var(--font-korean)" style={glow("#FF4D6D")}>
          약
        </text>
        <path d="M76 222h84M76 250h84" stroke="#FFD23F" strokeWidth="2.5" style={glow("#FFD23F")} />
        <g fontSize="15" fontWeight="700" textAnchor="middle" fontFamily="var(--font-body)">
          <text x="118" y="284" fill="#3DF0DC" style={glow("#3DF0DC")}>FORT LEE</text>
          <text x="118" y="301" fill="#FF4D6D" style={glow("#FF4D6D")}>PHARMACY</text>
        </g>
        <rect x="72" y="308" width="92" height="22" rx="5" fill="none" stroke="#FFD23F" strokeWidth="2" style={glow("#FFD23F")} />
        <text x="118" y="324" fontSize="12.5" fontWeight="800" fill="#FFD23F" textAnchor="middle" fontFamily="var(--font-korean)" style={glow("#FFD23F")}>
          포트리 약국
        </text>
        <text x="118" y="346" fontSize="13" fontWeight="800" fill="#3DF0DC" textAnchor="middle" fontFamily="var(--font-body)" style={glow("#3DF0DC")}>
          FREE DELIVERY
        </text>
      </g>
      <text
        x="118"
        y="243"
        fontSize={signLabel.length > 6 ? 15 : 19}
        fontWeight="700"
        fill={isLit ? "#fff" : "#FFB3AB"}
        textAnchor="middle"
        letterSpacing={/[가-힣]/.test(signLabel) ? 0 : 2}
        fontFamily="var(--font-body)"
        style={{ filter: `drop-shadow(0 0 4px ${isLit ? "#ffffff" : "#FF6B5E"})` }}
      >
        {signLabel}
      </text>

      {/* Glass front door: notice and push bar up top, hours sticker and
          accessibility sign below. */}
      <rect x="212" y="142" width="118" height="226" fill="#151B2E" />
      <rect x="220" y="150" width="102" height="92" fill="#2E3D63" />
      <rect x="244" y="156" width="44" height="20" fill="#E8ECF4" />
      <rect x="250" y="161" width="32" height="3" fill="#9AA3B5" />
      <rect x="250" y="167" width="22" height="3" fill="#9AA3B5" />
      <g fill="#41537F">
        <rect x="226" y="190" width="90" height="3" />
        <rect x="226" y="214" width="90" height="3" />
      </g>
      <rect x="226" y="232" width="70" height="4" rx="2" fill="#C9D1E1" />
      <rect x="220" y="248" width="102" height="112" fill="#2E3D63" />
      <text x="271" y="266" fontSize="8" fontWeight="800" fill="#7CFF6B" textAnchor="middle" fontFamily="var(--font-body)">
        STORE HOUR
      </text>
      <g fill="#7CFF6B">
        <rect x="243" y="272" width="56" height="3" />
        <rect x="243" y="280" width="56" height="3" />
        <rect x="243" y="288" width="56" height="3" />
        <rect x="243" y="296" width="56" height="3" />
        <rect x="243" y="304" width="56" height="3" />
        <rect x="243" y="312" width="56" height="3" />
        <rect x="255" y="320" width="32" height="3" />
      </g>
      <rect x="296" y="334" width="20" height="20" rx="2" fill="#2F6BFF" />
      <circle cx="306" cy="339" r="2" fill="#fff" />
      <path d="M306 342v5h4M301 349a5 5 0 0 0 10 0" fill="none" stroke="#fff" strokeWidth="1.6" />
      <rect x="208" y="362" width="126" height="5" fill="#B9B1A1" />

      {/* Address plate on the wall beside the door. */}
      <rect x="341" y="196" width="30" height="18" rx="2" fill="#1E3FA8" />
      <text x="356" y="209" fontSize="10" fontWeight="800" fill="#fff" textAnchor="middle" fontFamily="var(--font-body)">
        1562
      </text>
      {/* Sidewalk with paving joints, then the curb. It starts just above
          the wall's rounded bottom corners so there's no gap. */}
      <rect y="366" width="400" height="32" fill="#CFC8BA" />
      <g fill="#BDB4A3">
        <rect x="110" y="366" width="2" height="32" />
        <rect x="250" y="366" width="2" height="32" />
        <rect x="360" y="366" width="2" height="32" />
      </g>
      <rect y="398" width="400" height="10" fill="#B9B1A1" />
    </svg>
  )
}
