export function Marquee({ children, speed = 30, direction = 'left', className = '' }) {
  const animDirection = direction === 'left' ? 'normal' : 'reverse'

  return (
    <div
      className={`overflow-hidden whitespace-nowrap ${className}`}
      aria-hidden="true"
    >
      <div
        className="inline-flex animate-marquee hover:[animation-play-state:paused]"
        style={{
          animationDirection: animDirection,
          animationDuration: `${speed}s`,
        }}
      >
        <span className="inline-flex shrink-0 items-center">{children}</span>
        <span className="inline-flex shrink-0 items-center">{children}</span>
        <span className="inline-flex shrink-0 items-center">{children}</span>
        <span className="inline-flex shrink-0 items-center">{children}</span>
      </div>
    </div>
  )
}
