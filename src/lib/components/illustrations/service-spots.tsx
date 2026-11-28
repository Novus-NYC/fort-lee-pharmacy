/*
 * Small decorative drawings for the main services, keyed by service id.
 * They repeat information already in the text, so they are hidden from
 * screen readers.
 */

const ink = "#0A1230"

function VaccineSpot() {
  return (
    <>
      <ellipse cx="120" cy="108" rx="96" ry="7" fill="#0A123014" />
      <g transform="rotate(-14 120 70)">
        <rect x="54" y="58" width="110" height="26" rx="4" fill="#fff" stroke={ink} strokeWidth="3" />
        <rect x="58" y="62" width="62" height="18" rx="2" fill="#8FD3FF" />
        <path d="M74 58v8M88 58v10M102 58v8M116 58v10M130 58v8" stroke={ink} strokeWidth="2" />
        <rect x="164" y="64" width="22" height="14" fill={ink} />
        <rect x="186" y="56" width="8" height="30" rx="2" fill={ink} />
        <path d="M54 71H30" stroke={ink} strokeWidth="3" />
        <path d="M30 71H12" stroke="#9AA3B5" strokeWidth="2" />
      </g>
      <rect x="170" y="70" width="34" height="40" rx="6" fill="#fff" stroke={ink} strokeWidth="3" />
      <rect x="172" y="60" width="30" height="12" rx="3" fill="#9B3B35" />
      <rect x="176" y="84" width="22" height="14" fill="#FFD23F" />
      <g transform="rotate(20 40 98)">
        <rect x="18" y="90" width="46" height="16" rx="8" fill="#F2C7A8" stroke={ink} strokeWidth="2.5" />
        <rect x="34" y="90" width="14" height="16" fill="#E6A985" />
      </g>
    </>
  )
}

function PrescriptionSpot() {
  return (
    <>
      <ellipse cx="120" cy="110" rx="92" ry="7" fill="#0A123014" />
      <path d="M62 30h80l6 80H56z" fill="#E7D4B4" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M62 30l6-12h68l6 12" fill="#DCC59F" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <rect x="72" y="50" width="62" height="40" rx="3" fill="#9B3B35" stroke="#fff" strokeWidth="2" />
      <text x="84" y="76" fontSize="20" fontStyle="italic" fontWeight="700" fill="#fff" style={{ fontFamily: "Georgia, serif" }}>
        Rx
      </text>
      <g fontSize="9" fontWeight="700" fill="#fff" textAnchor="middle" style={{ fontFamily: "var(--font-korean)" }}>
        <text x="116" y="68">포트리</text>
        <text x="116" y="80">약국</text>
      </g>
      <rect x="160" y="58" width="36" height="52" rx="5" fill="#F2A33A" stroke={ink} strokeWidth="3" />
      <rect x="156" y="46" width="44" height="14" rx="3" fill="#fff" stroke={ink} strokeWidth="3" />
      <rect x="164" y="72" width="28" height="22" fill="#fff" />
      <path d="M168 79h12M168 86h18" stroke={ink} strokeWidth="2" />
    </>
  )
}

function DeliverySpot() {
  return (
    <>
      <path d="M8 108H232" stroke={ink} strokeWidth="3" />
      <path d="M20 116h30M80 116h30M140 116h30M200 116h24" stroke="#C4BCAC" strokeWidth="3" />
      <path d="M14 54h22M6 68h26M16 82h18" stroke="#9AA3B5" strokeWidth="3" strokeLinecap="round" />
      <path d="M44 34h104v66H44z" fill="#1E3FA8" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M148 52h34l22 24v24h-56z" fill="#1E3FA8" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M156 60h24l14 16h-38z" fill="#8FD3FF" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="80" y="50" width="32" height="32" rx="4" fill="#fff" />
      <path d="M96 56v20M86 66h20" stroke="#9B3B35" strokeWidth="6" />
      <circle cx="74" cy="100" r="12" fill={ink} />
      <circle cx="74" cy="100" r="5" fill="#DFE4EE" />
      <circle cx="178" cy="100" r="12" fill={ink} />
      <circle cx="178" cy="100" r="5" fill="#DFE4EE" />
      <rect x="198" y="84" width="8" height="6" fill="#FFD23F" />
    </>
  )
}

/** Store shelves, for the "In the store" items. */
function ShelfSpot() {
  const items = [
    [40, 18, 16, 24, "#1E3FA8"], [58, 24, 14, 18, "#FFD23F"], [74, 16, 18, 26, "#fff"],
    [94, 22, 14, 20, "#9B3B35"], [110, 18, 20, 24, "#8FD3FF"], [132, 24, 14, 18, "#fff"],
    [148, 20, 22, 22, "#3DA06B"], [40, 54, 22, 22, "#F2A33A"], [64, 58, 12, 18, "#fff"],
    [78, 50, 20, 26, "#1E3FA8"], [100, 56, 26, 20, "#E7D4B4"], [128, 52, 14, 24, "#FF4D6D"],
    [144, 58, 26, 18, "#fff"], [40, 86, 30, 24, "#fff"], [72, 90, 18, 20, "#FFD23F"],
    [92, 84, 24, 26, "#8FD3FF"], [118, 90, 22, 20, "#E7D4B4"], [142, 86, 28, 24, "#1E3FA8"],
  ] as const
  return (
    <>
      <ellipse cx="120" cy="112" rx="100" ry="6" fill="#0A123014" />
      <rect x="30" y="8" width="150" height="102" fill="#ECE6DA" stroke={ink} strokeWidth="3" />
      <path d="M30 42h150M30 76h150" stroke={ink} strokeWidth="3" />
      <g stroke={ink} strokeWidth="2.2">
        {items.map(([x, y, w, h, fill]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill={fill} />
        ))}
      </g>
      <path d="M206 112V40q0-14 -12-14" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <rect x="199" y="106" width="14" height="6" rx="2" fill={ink} />
    </>
  )
}

const spots = {
  vaccines: VaccineSpot,
  prescriptions: PrescriptionSpot,
  "free-delivery": DeliverySpot,
  shelf: ShelfSpot,
} as const

export type ServiceSpotName = keyof typeof spots

export function hasServiceSpot(name: string): name is ServiceSpotName {
  return name in spots
}

export default function ServiceSpot({
  name,
  className = "",
}: {
  name: ServiceSpotName
  className?: string
}) {
  const Spot = spots[name]
  return (
    <svg viewBox="0 0 240 120" aria-hidden="true" className={`block h-auto w-full ${className}`}>
      <Spot />
    </svg>
  )
}
