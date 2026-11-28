"use client"

import { useId } from "react"

/*
 * The storefront row on Lemoine Avenue: the pharmacy in the middle under its
 * blue awning, with neighbors on each side and towers behind. Repeated parts
 * (tower windows, shopfronts) are generated from small data lists.
 */

type StreetIllustrationProps = {
  /**
   * "hero": the whole row, full width (homepage).
   * "storefront": cropped to just the pharmacy; the parent sets its height
   * and the width follows (inner page heroes).
   */
  variant?: "hero" | "storefront"
  /** The window neon dims when the pharmacy is closed. */
  status: "open" | "closed" | "unknown"
  /** Accessible description, in the current language. */
  label: string
}

const color = {
  tower: "#DFE4EE",
  window: "#C9D1E1",
  facade: "#ECE6DA",
  cornice: "#D6CDBB",
  glass: "#3A4562",
  walk: "#D8D1C3",
  curb: "#C4BCAC",
  awning: "#1E3FA8",
  brand: "#9B3B35",
  dark: "#2B3350",
  night: "#0B1226",
}

/** Background towers: position, size, and their grid of lit windows. */
const towers = [
  { x: 120, y: -20, w: 90, h: 60, cols: 4, firstRow: -12 },
  { x: 260, y: -8, w: 140, h: 48, cols: 7, firstRow: 0 },
  { x: 700, y: -30, w: 120, h: 70, cols: 6, firstRow: -22 },
  { x: 900, y: -12, w: 160, h: 52, cols: 8, firstRow: -4 },
  { x: 1080, y: 0, w: 80, h: 40, cols: 4, firstRow: 8 },
]

function Towers() {
  return (
    <>
      {towers.map((tower) => (
        <g key={tower.x}>
          <rect x={tower.x} y={tower.y} width={tower.w} height={tower.h} fill={color.tower} />
          {Array.from({ length: tower.cols }, (_, col) =>
            Array.from(
              // Rows every 12 units, down to y = 32 (just above the facade).
              { length: Math.floor((32 - tower.firstRow) / 12) + 1 },
              (_, row) => (
                <rect
                  key={`${col}-${row}`}
                  x={tower.x + 10 + col * 18}
                  y={tower.firstRow + row * 12}
                  width={8}
                  height={5}
                  fill={color.window}
                />
              ),
            ),
          )}
        </g>
      ))}
    </>
  )
}

/** One shopfront bay: upper awning, three windows with lamps, lower awning. */
function Shopfront({ dx, dimmed }: { dx: number; dimmed?: boolean }) {
  return (
    <g opacity={dimmed ? 0.55 : 1}>
      <path d={`M${80 + dx} 62H${373 + dx}L${379 + dx} 84H${74 + dx}Z`} fill={color.awning} />
      {[92, 182, 271].map((x) => (
        <g key={x}>
          <rect x={x + dx} y={92} width={74} height={50} fill={color.glass} />
          <rect x={x - 3 + dx} y={142} width={80} height={4} fill={color.cornice} />
        </g>
      ))}
      {[110, 226.5, 343].map((x) => (
        <g key={x} fill="none" stroke={color.dark} strokeWidth={2.5}>
          <path d={`M${x + dx} 168v-12q0-6 6-6`} />
          <path d={`M${x + 2 + dx} 146l10 0-3 7h-4z`} fill={color.dark} stroke="none" />
        </g>
      ))}
      <path d={`M${44 + dx} 170H${409 + dx}L${417 + dx} 214H${36 + dx}Z`} fill={color.awning} />
      <path d={`M${44 + dx} 170H${409 + dx}L${411 + dx} 178H${42 + dx}Z`} fill="#fff" opacity={0.14} />
    </g>
  )
}

/** A neighbor's ground floor: two windows and a door, faded back. */
function NeighborFront({ dx }: { dx: number }) {
  return (
    <g opacity={0.5}>
      <rect x={60 + dx} y={222} width={179} height={62} fill={color.glass} />
      <rect x={249 + dx} y={222} width={46} height={70} fill={color.dark} />
      <rect x={305 + dx} y={222} width={82} height={62} fill={color.glass} />
    </g>
  )
}

function StreetLamp({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y={262} width={4} height={50} fill="#5B6275" />
      <rect x={x - 6} y={248} width={16} height={18} rx={5} fill="#3A4156" />
      <rect x={x - 2} y={252} width={8} height={5} rx={1} fill="#CFD6E6" />
    </g>
  )
}

export default function StreetIllustration({
  variant = "hero",
  status,
  label,
}: StreetIllustrationProps) {
  // Unique ids, so several illustrations can share a page.
  const id = useId().replace(/[^a-zA-Z0-9]/g, "")
  const glow = `glow-${id}`
  const light = `light-${id}`
  const neonOpacity = status === "closed" ? 0.28 : 1
  const isHero = variant === "hero"

  return (
    <svg
      // The storefront crop keeps the pharmacy bay (x 396 to 804).
      viewBox={isHero ? "0 -14 1200 334" : "396 -14 408 334"}
      preserveAspectRatio={isHero ? "xMidYMax slice" : "xMidYMax meet"}
      role="img"
      aria-label={label}
      className={`block ${
        isHero
          ? "w-full aspect-[1200/334] max-[760px]:aspect-auto max-[760px]:h-[240px] max-[560px]:h-[200px]"
          : "h-full w-auto"
      }`}
    >
      <defs>
        <filter id={glow} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id={light} cx=".5" cy="1" r=".8">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity=".55" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <Towers />
      <rect x={40} y={40} width={1120} height={252} fill={color.facade} />
      <rect x={34} y={34} width={1132} height={10} fill={color.cornice} />

      {/* Neighbors (faded) and the pharmacy (center). */}
      <g style={{ fontFamily: "var(--font-body)" }}>
        <Shopfront dx={0} dimmed />
        <text x={226.5} y={199} fontSize={20} fontWeight={800} fill="#E4E9F7" opacity={0.7} textAnchor="middle" letterSpacing={3}>
          EYE CARE
        </text>
        <Shopfront dx={373} />
        <Shopfront dx={747} dimmed />
        <text x={973.5} y={199} fontSize={20} fontWeight={800} fill="#E4E9F7" opacity={0.7} textAnchor="middle" letterSpacing={3}>
          SUSHI
        </text>
        <NeighborFront dx={0} />
        <NeighborFront dx={747} />

        {/* The awning's red "Rx 포트리 약국" sign and PHARMACY lettering. */}
        <rect x={450} y={179} width={68} height={28} rx={3} fill={color.brand} stroke="#fff" strokeWidth={1.5} />
        <text x={460} y={198} fontSize={14} fontWeight={700} fill="#fff" fontStyle="italic" style={{ fontFamily: "Georgia, serif" }}>
          Rx
        </text>
        <g fontSize={8.5} fontWeight={700} fill="#fff" textAnchor="middle" style={{ fontFamily: "var(--font-korean)" }}>
          <text x={496} y={191}>포트리</text>
          <text x={496} y={202}>약국</text>
        </g>
        <text x={630} y={201} fontSize={26} fontWeight={800} fill="#fff" textAnchor="middle" letterSpacing={4}>
          PHARMACY
        </text>

        {/* Window glow on the sidewalk, then the neon window itself. */}
        <ellipse cx={540} cy={292} rx={190} ry={58} fill={`url(#${light})`} opacity={neonOpacity} />
        <rect x={428} y={220} width={146} height={66} fill={color.night} />
        <g opacity={neonOpacity} style={{ transition: "opacity 300ms ease-out" }}>
          <rect x={431} y={223} width={140} height={60} fill="none" stroke="#C8FF9A" strokeWidth={1.5} opacity={0.75} filter={`url(#${glow})`} />
          <rect x={448} y={229} width={44} height={46} rx={2} fill="#fff" opacity={0.92} />
          <text x={470} y={265} fontSize={34} fontWeight={800} fill="#D4343F" textAnchor="middle" style={{ fontFamily: "var(--font-korean)" }}>
            약
          </text>
          <g fontSize={9} fontWeight={700} textAnchor="middle" filter={`url(#${glow})`}>
            <text x={532} y={242} fill="#3DF0DC">FORT LEE</text>
            <text x={532} y={254} fill="#FF4D6D">PHARMACY</text>
            <text x={532} y={266} fill="#8FD3FF" style={{ fontFamily: "var(--font-korean)" }}>
              포트리 약국
            </text>
            <text x={532} y={278} fontSize={8.5} fill="#FFD23F">FREE DELIVERY</text>
          </g>
        </g>

        {/* Pharmacy door. */}
        <rect x={584} y={218} width={58} height={74} fill="#1A2440" />
        <rect x={589} y={223} width={48} height={64} fill="#2B3A5E" />
        <rect x={596} y={250} width={3} height={14} fill={color.window} />
        <g fill="#7EE0A0">
          {[[236, 16], [241, 13], [246, 16], [251, 14], [256, 16], [261, 12]].map(([y, w]) => (
            <rect key={y} x={616} y={y} width={w} height={2} />
          ))}
        </g>
        <rect x={620} y={272} width={12} height={10} rx={1} fill="#2F6BFF" />

        {/* Side door. */}
        <g opacity={0.8}>
          <rect x={700} y={218} width={50} height={74} fill="#1A2440" />
          <rect x={705} y={223} width={40} height={64} fill={color.glass} />
          <rect x={711} y={236} width={28} height={22} fill="#2F6BFF" />
          <rect x={740} y={252} width={3} height={12} fill={color.window} />
        </g>

        {/* Sidewalk, curb, lamps. */}
        <rect x={0} y={292} width={1200} height={28} fill={color.walk} />
        <rect x={0} y={312} width={1200} height={8} fill={color.curb} />
        <StreetLamp x={360} />
        <StreetLamp x={850} />

        {/* Address pin above the pharmacy. */}
        <rect x={532} y={2} width={136} height={26} rx={13} fill={color.brand} />
        <path d="M594 27l6 8 6-8z" fill={color.brand} />
        <text x={600} y={20} fontSize={12.5} fontWeight={700} fill="#fff" textAnchor="middle">
          1562 Lemoine Ave
        </text>
      </g>
    </svg>
  )
}
