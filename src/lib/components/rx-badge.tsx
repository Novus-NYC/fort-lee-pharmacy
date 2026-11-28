type RxBadgeProps = {
  /** "sm" for compact headers, "md" for the footer or roomier spots. */
  size?: "sm" | "md"
  className?: string
}

/**
 * Wide brand badge: the red "Rx 포트리 약국" sign on the pharmacy's blue awning.
 * Decorative; pair it with the business name (as visible text or a label).
 */
export default function RxBadge({ size = "md", className = "" }: RxBadgeProps) {
  const sizes =
    size === "sm"
      ? { box: "gap-1.5 px-2 py-1", rx: "text-[18px]", ko: "text-[10px]" }
      : { box: "gap-2 px-2.5 py-1.5", rx: "text-[22px]", ko: "text-[12px]" }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-[4px] border-[1.5px] border-white bg-[#9B3B35] text-white ${sizes.box} ${className}`}
    >
      <span className={`font-bold italic leading-none ${sizes.rx}`} style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
        Rx
      </span>
      <span lang="ko" className={`font-bold leading-[1.15] ${sizes.ko}`} style={{ fontFamily: "var(--font-korean)" }}>
        포트리
        <br />
        약국
      </span>
    </span>
  )
}
