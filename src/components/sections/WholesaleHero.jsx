import { useRef, useEffect } from 'react'
import { gsap } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function WholesaleHero() {
  const wordmarkRef = useRef(null)
  const taglineRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!wordmarkRef.current || reducedMotion) return

    const tl = gsap.timeline({ delay: 0.3 })
    tl.fromTo(
      wordmarkRef.current,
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
      id="wholesale-hero"
      className="relative h-[85vh] min-h-[560px] flex items-end overflow-hidden bg-forest-950"
      aria-label="Plant Matter for Partners"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(/empty-path-through-the-forest-2026-01-08-07-22-14-utc.jpg)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/50 via-forest-950/40 to-forest-950" />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-10 pb-20 md:pb-32">
        <p className="text-forest-400 text-xs uppercase tracking-[0.3em] font-medium mb-6">
          For Partners
        </p>
        <h1
          ref={wordmarkRef}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-cream tracking-tight leading-[1.05] max-w-3xl"
          style={reducedMotion ? {} : { opacity: 0 }}
        >
          Supply pathways, designed with the same care.
        </h1>
        <p
          ref={taglineRef}
          className="mt-8 md:mt-10 text-base md:text-lg text-mist/85 leading-relaxed max-w-xl font-body"
          style={reducedMotion ? {} : { opacity: 0 }}
        >
          For distributors, clinics, and brands building the next generation of Australian plant medicine.
        </p>
      </div>
    </section>
  )
}
