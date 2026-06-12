import { useState, useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { InquiryDrawer } from '@/components/ui/InquiryDrawer'
import { ParticleField } from '@/components/ui/ParticleField'
import { BulkSupplyIcon } from '@/components/icons/BulkSupplyIcon'
import { ConciergeIcon } from '@/components/icons/ConciergeIcon'
import { BrandCreationIcon } from '@/components/icons/BrandCreationIcon'
import { CustomPathwaysIcon } from '@/components/icons/CustomPathwaysIcon'

const PATHWAYS_PARTICLE_PROPS = {
  density: 40,
  color: '164, 219, 184',
  sizeRange: [1.2, 3.8],
  speedXRange: [-0.08, 0.08],
  speedYRange: [-0.14, -0.03],
  opacityRange: [0.22, 0.64],
  blurMultiplier: 6,
  maxParticles: 220,
}

const services = [
  {
    id: 'bulk',
    title: 'Bulk Supply',
    icon: BulkSupplyIcon,
    videoSrc: '/Pathway/shot-of-a-cannabis-plants-growing-in-a-grow-tent-d-2026-01-22-20-17-42-utc.mp4',
    description: 'GMP-certified flower, warehoused in Australia. Ready when you are.',
    details: [
      'Pre-selected strains from SAHPRA-certified facilities',
      'Competitive pricing with immediate Australian availability',
      'Full TGA-compliant documentation included with every batch',
      'Scalable volumes to match your production schedule',
    ],
  },
  {
    id: 'concierge',
    title: 'Concierge Finishing',
    icon: ConciergeIcon,
    videoSrc: '/Pathway/leaves-of-medical-cannabis-2025-12-17-21-13-31-utc.mov',
    description: 'Your product. Your brand. Finished to spec in South Africa, landed in your warehouse.',
    details: [
      'Custom strain selection from our curated cultivator network',
      'Packaging and labeling to your exact specifications',
      'GMP processing at SAHPRA-certified facilities',
      'Complete import logistics and regulatory documentation handled',
    ],
  },
  {
    id: 'brand',
    title: 'Brand Creation',
    icon: BrandCreationIcon,
    videoSrc: '/Pathway/weed-greenhouse-and-pollen-on-marijuana-buds-for-2025-12-18-00-07-22-utc.mov',
    description: 'From concept to shelf. We help you build a brand the market remembers.',
    details: [
      'Strain curation tailored to your target market',
      'Label design, packaging, and compliance guidance',
      'Full supply-chain setup from cultivation to distribution',
      'Ideal for clinics seeking their own branded product line',
    ],
  },
  {
    id: 'custom',
    title: 'Custom Pathways',
    icon: CustomPathwaysIcon,
    videoSrc: '/Pathway/dolly-shot-of-a-cannabis-plants-growing-in-a-grow-2025-12-17-16-31-47-utc.mov',
    description: 'Complex problems need elegant routes. We design supply chains that just work.',
    details: [
      'Bespoke logistics design for unique requirements',
      'Multi-origin sourcing and sponsor/brand-owner matching',
      'TGA regulatory consulting and framework navigation',
      'Scalable infrastructure that grows with your business',
    ],
  },
]

export function Pathways() {
  const [expandedId, setExpandedId] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerService, setDrawerService] = useState('')
  const sectionRef = useRef(null)
  const cardsRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!cardsRef.current || reducedMotion) return

    const cards = cardsRef.current.children
    const trigger = ScrollTrigger.create({
      trigger: cardsRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.fromTo(cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
          }
        )
      },
    })

    return () => trigger.kill()
  }, [reducedMotion])

  const handleInquire = ({ title }) => {
    setDrawerService(title)
    setDrawerOpen(true)
  }

  return (
    <section
      id="pathways"
      ref={sectionRef}
      className="relative overflow-hidden bg-forest-950 py-24 md:py-36"
      aria-labelledby="pathways-heading"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.06]"
        style={{ backgroundImage: "url('/empty-path-through-the-forest-2026-01-08-07-22-14-utc.jpg')" }}
      />
      <div className="pathways-wave-overlay absolute inset-[-14%] opacity-85" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_14%,rgba(169,207,176,0.12),transparent_22%),radial-gradient(circle_at_20%_30%,rgba(124,176,140,0.16),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(102,156,118,0.18),transparent_30%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_18%,rgba(8,18,11,0.32)_54%,rgba(3,9,6,0.9)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,16,10,0.82),rgba(15,44,28,0.42)_22%,rgba(12,36,24,0.34)_48%,rgba(5,13,8,0.9)_100%)]" />
      <ParticleField {...PATHWAYS_PARTICLE_PROPS} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-16 text-center md:mb-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-forest-300/80">Our Services</p>
          <h2
            id="pathways-heading"
            className="font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl"
          >
            Four Pathways. One Standard.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-mist/78 md:text-base">
            Built as a living system rather than a flat grid: four service pathways, each with its own motion language, all grounded in the same rigorous standard.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6"
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              videoSrc={service.videoSrc}
              title={service.title}
              description={service.description}
              details={service.details}
              isExpanded={expandedId === service.id}
              onHoverChange={(nextHovered) => {
                setExpandedId((currentId) => {
                  if (nextHovered) return service.id
                  return currentId === service.id ? null : currentId
                })
              }}
              onInquire={handleInquire}
            />
          ))}
        </div>
      </div>

      <InquiryDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        service={drawerService}
      />
    </section>
  )
}
