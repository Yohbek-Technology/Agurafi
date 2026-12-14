interface WaveDividerProps {
  /** Fill color — the section that appears below the curve */
  fill?: string
  /** Flip vertically so the curve bowls downward instead of upward */
  flip?: boolean
  className?: string
}


export function WaveDivider({ fill = "#04201c", flip = false, className = "" }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none curve-divider-animate ${className}`}
      style={{ lineHeight: 0 }}
    >
      <svg
        viewBox="0 0 1440 90"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`block w-full h-14 sm:h-18 lg:h-[90px] ${flip ? "scale-y-[-1]" : ""}`}
        style={{ display: "block" }}
      >
  
        <path
          d="M0,90 C360,0 1080,0 1440,90 L1440,90 L0,90 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}
