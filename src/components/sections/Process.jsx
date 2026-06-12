import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function Process() {
  const sectionRef = useRef(null)
  const inlineVideoRef = useRef(null)
  const imageRefs = useRef([])
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return

    // Fade-in for image cards
    imageRefs.current.forEach((el) => {
      if (!el) return
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    // Inline video reveal
    if (inlineVideoRef.current) {
      gsap.fromTo(inlineVideoRef.current,
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: inlineVideoRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    }

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (
          imageRefs.current.includes(st.trigger) ||
          st.trigger === inlineVideoRef.current
        ) {
          st.kill()
        }
      })
    }
  }, [reducedMotion])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-forest-950"
      aria-labelledby="process-heading"
    >
      <h2 id="process-heading" className="sr-only">The Process</h2>
      {/* ── Image Showcase Grid ── */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Image 1 — Scientist inspecting plants */}
          <div
            ref={(el) => (imageRefs.current[0] = el)}
            className="group relative overflow-hidden rounded-sm aspect-[4/3]"
          >
            <img
              src="/a-scientist-inspects-plants-on-multi-level-indoor-2026-01-09-11-39-31-utc.jpg"
              alt="Scientist inspecting plants on a multi-level indoor cultivation facility"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="text-forest-400 text-xs uppercase tracking-[0.2em] font-medium mb-3">
                Cultivation
              </p>
              <h3 className="font-display text-xl md:text-2xl font-light text-cream">
                Grown slowly
              </h3>
              <p className="mt-3 text-mist/85 text-sm leading-relaxed max-w-sm">
                Controlled rooms, patient cycles, and a quiet obsession with what a plant can become.
              </p>
            </div>
          </div>

          {/* Image 2 — Lab technician evaluating */}
          <div
            ref={(el) => (imageRefs.current[1] = el)}
            className="group relative overflow-hidden rounded-sm aspect-[4/3]"
          >
            <img
              src="/lab-technician-measures-and-evaluates-medical-mari-2026-01-09-11-40-43-utc.jpg"
              alt="Lab technician measures and evaluates medical-grade cannabis product"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="text-forest-400 text-xs uppercase tracking-[0.2em] font-medium mb-3">
                Care
              </p>
              <h3 className="font-display text-xl md:text-2xl font-light text-cream">
                Tested, thoroughly
              </h3>
              <p className="mt-3 text-mist/85 text-sm leading-relaxed max-w-sm">
                Quiet rigour behind every batch — so what lands in your hands is exactly what it should be.
              </p>
            </div>
          </div>
        </div>

        {/* ── Inline Video Block ── */}
        <div
          ref={inlineVideoRef}
          className="mt-12 md:mt-16 relative overflow-hidden rounded-sm aspect-video"
        >
          <video
            className="w-full h-full object-cover"
            src="/scientist-test-cannabis-product-in-curative-indoor-2025-12-17-12-30-50-utc.mov"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-forest-950/30 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <p className="text-forest-400 text-xs uppercase tracking-[0.2em] font-medium mb-3">
              Inside
            </p>
            <h3 className="font-display text-xl md:text-2xl lg:text-3xl font-light text-cream max-w-lg">
              Honest work, out in the open.
            </h3>
          </div>
        </div>
      </div>
    </section>
  )
}
