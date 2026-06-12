import { useRef, useEffect } from 'react'
import { gsap } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function ProcessHero() {
  const headingRef = useRef(null)
  const taglineRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!headingRef.current || reducedMotion) return

    const tl = gsap.timeline({ delay: 0.3 })
    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
    tl.fromTo(
      taglineRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
  }, [reducedMotion])

  return (
    <section
      id="process-hero"
      className="relative h-[80vh] min-h-[520px] flex items-end overflow-hidden bg-forest-950"
      aria-label="The Process"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/professional-researchers-are-checking-plants-and-d-2025-12-17-06-59-40-utc (1).mov"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/40 via-forest-950/30 to-forest-950" />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-10 pb-20 md:pb-32">
        <p className="text-forest-400 text-xs uppercase tracking-[0.3em] font-medium mb-6">
          The Process
        </p>
        <h1
          ref={headingRef}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-cream tracking-tight leading-[1.05] max-w-3xl"
          style={reducedMotion ? {} : { opacity: 0 }}
        >
          Soil to shelf, slowly.
        </h1>
        <p
          ref={taglineRef}
          className="mt-8 md:mt-10 text-base md:text-lg text-mist/85 leading-relaxed max-w-xl font-body"
          style={reducedMotion ? {} : { opacity: 0 }}
        >
          A closer look at the hands, rooms, and rituals behind every jar.
        </p>
      </div>
    </section>
  )
}
