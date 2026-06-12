import { useRef, useEffect, useMemo } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const tiles = [
  {
    label: 'Welcomed',
    title: 'No white coats.',
    copy: 'A softer welcome into plant medicine — no jargon, no intimidation.',
    image: '/a-scientist-inspects-plants-on-multi-level-indoor-2026-01-09-11-39-31-utc.jpg',
  },
  {
    label: 'Informed',
    title: 'Clear, quietly.',
    copy: "Everything you need to understand the plant, told plainly and without pretence.",
    image: '/lab-technician-measures-and-evaluates-medical-mari-2026-01-09-11-40-43-utc.jpg',
  },
  {
    label: 'Connected',
    title: 'Part of something.',
    copy: 'A growing community of people who choose plants with intention.',
    image: '/a-man-s-hand-is-trimming-a-leaf-from-a-marijuana-f-2026-01-07-23-36-30-utc.jpg',
  },
]

const SHARD_COUNT = 6

export function Community() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const gridRef = useRef(null)
  const tileRefs = useRef([])
  const reducedMotion = useReducedMotion()

  // Pre-compute shard angles and distances once so the animation doesn't
  // churn Math.random() on every replay.
  const shardPlan = useMemo(() => {
    return Array.from({ length: SHARD_COUNT }).map((_, i) => {
      const angle = (i / SHARD_COUNT) * Math.PI * 2 + (i * 0.31) % 0.4
      const distance = 130 + (i * 47) % 90
      const rot = (i % 2 === 0 ? 1 : -1) * (90 + (i * 53) % 180)
      return {
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        rot,
      }
    })
  }, [])

  useEffect(() => {
    if (!gridRef.current) return

    if (reducedMotion) {
      tileRefs.current.forEach((tile) => {
        if (!tile) return
        gsap.set(tile, { x: 0, y: 0, scale: 1, opacity: 1, rotation: 0 })
      })
      return
    }

    const ctx = gsap.context(() => {
      const tileEls = tileRefs.current.filter(Boolean)
      let activeTl = null

      const computeOffsets = () => {
        const gridRect = gridRef.current.getBoundingClientRect()
        const cx = gridRect.left + gridRect.width / 2
        const cy = gridRect.top + gridRect.height / 2
        return tileEls.map((el) => {
          const r = el.getBoundingClientRect()
          return {
            dx: cx - (r.left + r.width / 2),
            dy: cy - (r.top + r.height / 2),
          }
        })
      }

      const arm = () => {
        if (activeTl) {
          activeTl.kill()
          activeTl = null
        }

        // Batch: clear transforms in one pass before measuring
        tileEls.forEach((tile) => gsap.set(tile, { clearProps: 'transform,opacity' }))
        const offsets = computeOffsets()

        tileEls.forEach((tile, i) => {
          const offset = offsets[i]
          gsap.set(tile, {
            x: offset.dx,
            y: offset.dy,
            scale: 0.14,
            autoAlpha: 0,
            force3D: true,
            transformOrigin: '50% 50%',
          })
          gsap.set(tile.querySelector('.tile-image'), { scale: 1.18, force3D: true })
          gsap.set(tile.querySelectorAll('.tile-info > *'), { autoAlpha: 0, y: 14 })
          gsap.set(tile.querySelector('.tile-burst'), { scale: 0, autoAlpha: 0 })
          gsap.set(tile.querySelectorAll('.shard'), {
            x: 0,
            y: 0,
            autoAlpha: 0,
            scale: 0.6,
            rotation: 0,
            force3D: true,
          })
        })
        gsap.set(headingRef.current.querySelectorAll('.eyebrow, h2'), {
          autoAlpha: 0,
          y: 24,
        })
      }

      const explode = () => {
        if (activeTl) activeTl.kill()
        const tl = gsap.timeline({ defaults: { ease: 'expo.out', force3D: true } })
        activeTl = tl

        // Heading
        tl.to(
          headingRef.current.querySelectorAll('.eyebrow, h2'),
          { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 }
        )

        // Main blast — single tween across all tiles
        tl.to(
          tileEls,
          {
            x: 0,
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 1.1,
            ease: 'expo.out',
            stagger: { amount: 0.1, from: 'center' },
          },
          '-=0.2'
        )

        // Burst rings — single tween across all three burst nodes
        tl.to(
          tileEls.map((t) => t.querySelector('.tile-burst')),
          { scale: 2.4, autoAlpha: 0, duration: 0.9, ease: 'power3.out' },
          '-=1.0'
        )

        // Shards — one tween per tile using function-based values instead of
        // a separate tween per shard. 30 tweens → 3 tweens.
        tileEls.forEach((tile) => {
          const shards = tile.querySelectorAll('.shard')
          tl.to(
            shards,
            {
              x: (i) => shardPlan[i].x,
              y: (i) => shardPlan[i].y,
              rotation: (i) => shardPlan[i].rot,
              autoAlpha: 0,
              scale: 0.25,
              duration: 0.85,
              ease: 'power3.out',
              onStart: () => gsap.set(shards, { autoAlpha: 1 }),
            },
            '-=0.85'
          )
        })

        // Image settle — scale only (drop filter:blur, GPU-cheap)
        tl.to(
          tileEls.map((t) => t.querySelector('.tile-image')),
          { scale: 1, duration: 1, ease: 'power3.out' },
          '-=0.95'
        )

        // Info reveal — single tween per tile, stagger children
        tileEls.forEach((tile, i) => {
          tl.to(
            tile.querySelectorAll('.tile-info > *'),
            { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07 },
            `-=${0.85 - i * 0.06}`
          )
        })

        tl.eventCallback('onComplete', () => {
          if (activeTl === tl) activeTl = null
          // Release will-change hints after reveal completes to let the
          // browser recycle GPU layers.
          tileEls.forEach((tile) => {
            gsap.set(tile, { willChange: 'auto' })
            gsap.set(tile.querySelector('.tile-image'), { willChange: 'auto' })
          })
        })
      }

      arm()

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 72%',
        end: 'bottom 28%',
        onEnter: () => {
          arm()
          explode()
        },
        onEnterBack: () => {
          arm()
          explode()
        },
        onLeave: () => arm(),
        onLeaveBack: () => arm(),
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion, shardPlan])

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative bg-forest-950 py-28 md:py-44 overflow-hidden"
      aria-labelledby="community-heading"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div ref={headingRef} className="max-w-2xl mb-20 md:mb-28">
          <p className="eyebrow text-forest-400 text-xs uppercase tracking-[0.3em] font-medium mb-6">
            For You
          </p>
          <h2
            id="community-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-cream tracking-tight leading-[1.1]"
          >
            A community, not a customer list.
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
        >
          {tiles.map((tile, i) => (
            <div
              key={tile.label}
              ref={(el) => (tileRefs.current[i] = el)}
              className="relative group"
              style={{ willChange: 'transform, opacity' }}
            >
              {/* Burst ring — flat color for cheap compositing (no radial gradient repaints) */}
              <div
                className="tile-burst pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: '55%',
                  aspectRatio: '1 / 1',
                  backgroundColor: 'rgba(169, 207, 176, 0.28)',
                  zIndex: 2,
                  willChange: 'transform, opacity',
                }}
                aria-hidden="true"
              />

              {/* Shard particles — no box-shadow during motion */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[3]"
                aria-hidden="true"
              >
                {Array.from({ length: SHARD_COUNT }).map((_, s) => (
                  <span
                    key={s}
                    className="shard absolute block"
                    style={{
                      width: s % 2 === 0 ? '4px' : '2px',
                      height: s % 2 === 0 ? '4px' : '12px',
                      background:
                        s % 3 === 0
                          ? 'rgba(234, 240, 226, 0.9)'
                          : 'rgba(169, 207, 176, 0.85)',
                      borderRadius: s % 2 === 0 ? '50%' : '1px',
                      left: 0,
                      top: 0,
                      willChange: 'transform, opacity',
                    }}
                  />
                ))}
              </div>

              {/* Image */}
              <div className="relative overflow-hidden rounded-sm aspect-[3/4] mb-6">
                <img
                  src={tile.image}
                  alt=""
                  className="tile-image w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                  decoding="async"
                  style={{ willChange: 'transform' }}
                />
              </div>

              {/* Info */}
              <div className="tile-info">
                <p className="text-forest-400 text-[10px] uppercase tracking-[0.3em] font-medium mb-3">
                  {tile.label}
                </p>
                <h3 className="font-display text-xl md:text-2xl font-light text-cream mb-3">
                  {tile.title}
                </h3>
                <p className="text-mist/80 text-sm leading-relaxed">
                  {tile.copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
