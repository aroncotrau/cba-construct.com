type LogoProps = {
  /** Rendered size in pixels (square). */
  size?: number
  className?: string
}

/**
 * CBA Construct TM mark — a gold roof line over a cream house outline with a
 * rust door and a gold chimney. Brand colors are fixed (do not tokenize).
 * Ported verbatim from prototype.html (#cba-mark).
 */
export default function Logo({ size = 38, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 24 L24 9 L42 24"
        fill="none"
        stroke="#E0A92E"
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M10 23 V40 H38 V23"
        fill="none"
        stroke="#F3ECDE"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="20" y="29" width="8" height="11" fill="#C2592F" />
      <path d="M33 11 V19" stroke="#E0A92E" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}
