import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ParticleField } from '@/components/ui/ParticleField'

export function Hero() {
  const sectionRef = useRef(null)
  const curtainRef = useRef(null)
  const bgRef = useRef(null)
  const vignetteRef = useRef(null)
  const wordmarkRef = useRef(null)
  const subtitleRef = useRef(null)
  const ruleRef = useRef(null)
  const taglineRef = useRef(null)
  const particlesWrapRef = useRef(null)
  const scrollIndicatorRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!wordmarkRef.current) return

    if (reducedMotion) {
      gsap.set(curtainRef.current, { yPercent: -100 })
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // 1. Curtain lifts away
      tl.fromTo(
        curtainRef.current,
        { yPercent: 0 },
        { yPercent: -100, duration: 1.6, ease: 'power4.inOut' }
      )

      // 2. Background Ken Burns: scale down + unblur
      tl.fromTo(
        bgRef.current,
        { scale: 1.22, filter: 'blur(14px)' },
        { scale: 1, filter: 'blur(0px)', duration: 2.6, ease: 'power3.out' },
        '-=1.4'
      )

      // 3. Vignette pulses open
      tl.fromTo(
        vignetteRef.current,
        { opacity: 0.9 },
        { opacity: 0.45, duration: 1.8, ease: 'power2.out' },
        '-=2.2'
      )

      // 4. Wordmark: mask-reveal with char stagger
      const chars = wordmarkRef.current.querySelectorAll('.char')
      tl.fromTo(
        chars,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.045,
          ease: 'expo.out',
        },
        '-=1.6'
      )

      // 5. Subtitle fade + blur release
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 16, filter: 'blur(10px)', letterSpacing: '0.55em' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          letterSpacing: '0.3em',
          duration: 1.2,
          ease: 'power3.out',
        },
        '-=0.7'
      )

      // 6. Horizontal rule draws outward
      tl.fromTo(
        ruleRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 1.1, ease: 'power3.inOut' },
        '-=0.8'
      )

      // 7. Tagline
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 22, filter: 'blur(8px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1 },
        '-=0.7'
      )

      // 8. Particles fade in last
      tl.fromTo(
        particlesWrapRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.4, ease: 'power2.out' },
        '-=0.9'
      )

      // 9. Scroll indicator
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.5'
      )

      // Continuous subtle drift on background for ambient depth
      gsap.to(bgRef.current, {
        scale: 1.06,
        duration: 14,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 3.5,
      })

      // Scroll-driven parallax on background
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        animation: gsap.to(bgRef.current, { yPercent: 18, ease: 'none' }),
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const plantMatter = 'PLANT MATTER'
  const therapeutics = 'THERAPEUTICS'

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-forest-950"
      aria-label="Welcome to Plant Matter Therapeutics"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage:
            'url(/indica-rasterized-herbal-cannabis-in-glowing-neon-2026-01-08-08-22-26-utc.jpg)',
        }}
      />

      {/* Vignette */}
      <div
        ref={vignetteRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, transparent 35%, rgba(3, 11, 7, 0.7) 100%)',
        }}
      />

      {/* Ambient particles */}
      <div ref={particlesWrapRef} className="absolute inset-0" style={reducedMotion ? {} : { opacity: 0 }}>
        <ParticleField density={40} />
      </div>

      {/* Tonal overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/55 via-forest-950/30 to-forest-950/80 pointer-events-none" />

      {/* Content */}
      <div className="relative z-30 text-center px-6">
        <div ref={wordmarkRef}>
          <h1
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tight text-cream leading-none mb-5"
          >
            {plantMatter.split('').map((char, i) => {
              if (char === ' ') {
                return (
                  <span key={i} className="inline-block" style={{ width: '0.4em' }}>
                    {'\u00A0'}
                  </span>
                )
              }
              return (
                <span
                  key={i}
                  className="inline-block overflow-hidden align-bottom"
                  style={{ lineHeight: 1 }}
                >
                  <span className="char inline-block">{char}</span>
                </span>
              )
            })}
          </h1>

          <p
            ref={subtitleRef}
            className="font-display text-base sm:text-lg md:text-xl lg:text-2xl tracking-[0.3em] text-forest-300 font-normal"
            style={reducedMotion ? {} : { opacity: 0 }}
          >
            {therapeutics}
          </p>

          {/* Decorative rule */}
          <div
            ref={ruleRef}
            className="mx-auto mt-10 md:mt-14 h-px w-24 md:w-32 bg-gradient-to-r from-transparent via-forest-400/80 to-transparent origin-center"
            style={reducedMotion ? {} : { opacity: 0 }}
          />
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="mt-10 md:mt-14 text-lg md:text-xl lg:text-2xl text-cream/90 font-body font-light tracking-wide max-w-2xl mx-auto"
          style={reducedMotion ? {} : { opacity: 0 }}
        >
          Plant medicine, grown with intention.
        </p>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-30"
        style={reducedMotion ? {} : { opacity: 0 }}
      >
        <span className="text-mist/50 text-[10px] uppercase tracking-[0.2em] font-body">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-forest-400/60 to-transparent relative overflow-hidden">
          <div className="w-full h-3 bg-forest-400" style={{ animation: 'scrollIndicator 1.5s ease-in-out infinite' }} />
        </div>
      </div>

      {/* Curtain overlay */}
      <div
        ref={curtainRef}
        className="absolute inset-0 z-40 bg-forest-950 pointer-events-none"
        aria-hidden="true"
      />
    </section>
  )
}
