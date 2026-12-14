interface WaveDividerProps {
  /** The fill color of the wave shape (the section below the wave) */
  fill?: string
  /** Whether the wave faces upward (top divider) or downward (bottom divider) */
  flip?: boolean
  className?: string
}

export function WaveDivider({ fill = "#04201c", flip = false, className = "" }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full leading-none overflow-hidden ${className}`}
      style={{ lineHeight: 0 }}
    >
      <svg
        viewBox="0 0 1440 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`block w-full h-12 sm:h-16 lg:h-20 ${flip ? "rotate-180" : ""}`}
      >
        <path
          d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}
