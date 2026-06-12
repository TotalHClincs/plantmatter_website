import { useState, useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Button } from '@/components/ui/Button'

export function StayClose() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const haloRef = useRef(null)
  const vignetteRef = useRef(null)
  const eyebrowRef = useRef(null)
  const headingRef = useRef(null)
  const copyRef = useRef(null)
  const formRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!sectionRef.current) return
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      // Scroll-scrubbed dolly zoom on the background — continuous immersion
      // while the section is in view.
      gsap.set(bgRef.current, { scale: 1.25, force3D: true })
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        animation: gsap.to(bgRef.current, {
          scale: 1,
          ease: 'none',
          force3D: true,
        }),
      })

      // Entry timeline — "pulled into focus" zoom reveal
      const arm = () => {
        gsap.set(haloRef.current, { scale: 0, autoAlpha: 0, force3D: true })
        gsap.set(vignetteRef.current, { autoAlpha: 0.95 })
        gsap.set(eyebrowRef.current, {
          autoAlpha: 0,
          y: 16,
          letterSpacing: '0.6em',
        })
        gsap.set(headingRef.current, {
          autoAlpha: 0,
          scale: 1.18,
          filter: 'blur(14px)',
          force3D: true,
        })
        gsap.set(copyRef.current, { autoAlpha: 0, y: 18 })
        gsap.set(formRef.current, { autoAlpha: 0, y: 24, scale: 0.96, force3D: true })
      }

      let tl = null
      const play = () => {
        if (tl) tl.kill()
        tl = gsap.timeline({ defaults: { ease: 'power3.out', force3D: true } })

        // Halo iris opens from the center
        tl.to(haloRef.current, {
          scale: 1,
          autoAlpha: 1,
          duration: 1.8,
          ease: 'expo.out',
        })

        // Vignette recedes as we "arrive"
        tl.to(
          vignetteRef.current,
          { autoAlpha: 0.45, duration: 1.6, ease: 'power2.out' },
          '-=1.6'
        )

        // Eyebrow contracts and settles
        tl.to(
          eyebrowRef.current,
          {
            autoAlpha: 1,
            y: 0,
            letterSpacing: '0.3em',
            duration: 1,
          },
          '-=1.4'
        )

        // Heading — the zoom-in moment: oversized + blurred pulls to focus
        tl.to(
          headingRef.current,
          {
            autoAlpha: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: 1.4,
            ease: 'expo.out',
          },
          '-=0.9'
        )

        // Copy then form rise into place
        tl.to(
          copyRef.current,
          { autoAlpha: 1, y: 0, duration: 0.9 },
          '-=0.8'
        )
        tl.to(
          formRef.current,
          { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'expo.out' },
          '-=0.7'
        )

        // Gentle halo breathing after arrival
        tl.to(
          haloRef.current,
          {
            scale: 1.06,
            duration: 4,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          },
          '-=0.2'
        )
      }

      arm()

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 30%',
        onEnter: () => {
          arm()
          play()
        },
        onEnterBack: () => {
          arm()
          play()
        },
        onLeave: () => {
          if (tl) tl.kill()
          arm()
        },
        onLeaveBack: () => {
          if (tl) tl.kill()
          arm()
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="stay-close"
      ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden"
      aria-labelledby="stayclose-heading"
    >
      {/* Background video — dolly zoom via scrubbed scroll */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/researchers-in-apron-carry-wooden-boxes-and-collec-2025-12-17-22-38-05-utc.mov"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      </div>
      <div className="absolute inset-0 bg-forest-950/85" />

      {/* Halo iris — "into the circle" */}
      <div
        ref={haloRef}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 'min(110vw, 120vh)',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(169,207,176,0.18) 0%, rgba(124,176,140,0.08) 35%, rgba(124,176,140,0) 70%)',
          border: '1px solid rgba(169,207,176,0.18)',
          willChange: 'transform, opacity',
        }}
        aria-hidden="true"
      />

      {/* Vignette */}
      <div
        ref={vignetteRef}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 30%, rgba(3,11,7,0.85) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-2xl mx-auto px-6 md:px-10 text-center">
        <p
          ref={eyebrowRef}
          className="text-forest-400 text-xs uppercase tracking-[0.3em] font-medium mb-6"
          style={reducedMotion ? {} : { opacity: 0 }}
        >
          Stay Close
        </p>
        <h2
          id="stayclose-heading"
          ref={headingRef}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-cream tracking-tight leading-[1.1]"
          style={reducedMotion ? {} : { opacity: 0, willChange: 'transform, filter' }}
        >
          Come into the circle.
        </h2>
        <p
          ref={copyRef}
          className="mt-8 text-mist/85 text-base md:text-lg leading-relaxed max-w-lg mx-auto"
          style={reducedMotion ? {} : { opacity: 0 }}
        >
          Occasional notes on craft, drops, and the people we grow with. No noise.
        </p>

        <div ref={formRef} style={reducedMotion ? {} : { opacity: 0 }}>
          {submitted ? (
            <div className="mt-12">
              <p className="font-display text-xl text-cream">You're in. Talk soon.</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-12 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent border-b border-forest-500/40 text-cream px-2 py-3 text-sm font-body focus:outline-none focus:border-forest-400 transition-colors placeholder:text-mist/40"
                placeholder="your email"
                aria-label="Email address"
              />
              <Button type="submit" variant="ghost" size="md">
                Join
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
