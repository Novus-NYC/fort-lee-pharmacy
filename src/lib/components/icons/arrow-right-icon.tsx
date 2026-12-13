type ArrowRightIconProps = {
  className?: string
}

/** Decorative arrow in the same stroke style as PhoneIcon; uses the text color. */
export default function ArrowRightIcon({
  className = "h-5 w-5",
}: ArrowRightIconProps) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}
