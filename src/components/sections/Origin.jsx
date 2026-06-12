import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { MapPathway } from '@/components/ui/MapPathway'
import { EtheralShadow } from '@/components/ui/etheral-shadow'

const blocks = [
  {
    label: '01',
    title: 'Grown with patience',
    text: "Every plant we work with starts life in carefully tended soil, under sun that matters. Our growers have spent generations learning the land — and it shows in the finish.",
  },
  {
    label: '02',
    title: 'Chosen by hand',
    text: "No anonymous marketplaces. No shortcuts. We walk the facilities, meet the people, and pick the flower ourselves — because what reaches you should feel personal.",
  },
  {
    label: '03',
    title: 'Held to a higher bar',
    text: "Tested, documented, and quietly over-qualified. The rigour runs in the background so the experience can feel effortless.",
  },
]

export function Origin() {
  const sectionRef = useRef(null)
  const blocksRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!blocksRef.current || reducedMotion) return

    const items = blocksRef.current.querySelectorAll('.origin-block')
    items.forEach((item) => {
      gsap.fromTo(item,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        const trigger = st.trigger
        if (trigger?.classList?.contains('origin-block')) st.kill()
      })
    }
  }, [reducedMotion])

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden lg:overflow-visible"
      aria-labelledby="origin-heading"
    >
      <div className="absolute inset-0 z-0">
        <EtheralShadow
          color="#0F2A1A"
          animation={{ scale: 80, speed: 100 }}
          noise={{ opacity: 0.2, scale: 0.8 }}
          sizing="fill"
          className="w-full h-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-forest-400 text-xs uppercase tracking-[0.3em] font-medium mb-6">The Source</p>
          <h2 id="origin-heading" className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-cream tracking-tight leading-[1.1]">
            Where it comes from matters.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(30rem,32rem)] xl:grid-cols-[minmax(0,1fr)_minmax(32rem,34rem)] gap-12 lg:gap-16 items-start">
          <div ref={blocksRef} className="space-y-12 md:space-y-16">
            {blocks.map((block) => (
              <div key={block.label} className="origin-block">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-forest-500 text-xs font-body tracking-wider">{block.label}</span>
                  <div className="h-px flex-1 bg-forest-700/30" />
                </div>
                <h3 className="font-display text-xl md:text-2xl font-semibold text-cream mb-4">{block.title}</h3>
                <p className="text-mist text-sm md:text-base leading-relaxed">{block.text}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center overflow-visible lg:sticky lg:top-28 lg:min-h-[44rem]">
            <MapPathway className="max-w-sm lg:w-[30rem] xl:w-[32rem] opacity-100" />
          </div>
        </div>

      </div>
    </section>
  )
}
