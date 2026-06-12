import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'


const pillars = [
  {
    id: 'gmp',
    title: 'GMP CERTIFIED',
    description: 'Our commitment to Good Manufacturing Practice is absolute. We ensure every gram of product meets the highest pharmaceutical standards, from pharmaceutical-grade facilities to rigorous batch testing. Our supply chain is audited to ensure total compliance with international GMP regulations, providing you with peace of mind and clinical reliability.',
    profile: ['PHARMA GRADE', 'BATCH TESTED', 'AUDITED', 'CERTIFIED', 'CLINICAL'],
    technicalInfo: {
      label1: 'REGULATORY STANDARD',
      value1: 'ICH Q7 / PIC/S',
      label2: 'CERTIFICATION',
      value2: 'EU & AU GMP'
    },
    image: '/gmp-good-manufacturing-practice-badge-2026-02-18-07-38-52-utc.mov'
  },
  {
    id: 'price',
    title: 'PRICE COMPETITIVE',
    description: 'By leveraging South African agricultural excellence and optimized supply chain logistics, we bridge the gap between premium quality and market-leading value. We offer a Tier-1 product at rates that allow your business to scale sustainably without compromising on the therapeutic integrity of your offerings.',
    profile: ['VALUE DRIVEN', 'SCALABLE', 'OPTIMIZED', 'TIER 1', 'GLOBAL'],
    technicalInfo: {
      label1: 'SOURCING MODEL',
      value1: 'DIRECT ORIGIN',
      label2: 'MARKET POSITION',
      value2: 'AGGRESSIVE T1'
    },
    image: 'https://images.unsplash.com/photo-1516103002235-985227d8816c?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'tga',
    title: 'TGA COMPLIANT',
    description: 'Designed specifically for the Australian therapeutic framework, our documentation suite is comprehensive and audit-ready. We provide all necessary certificates of analysis, stability data, and technical dossiers required for TGA listing and SAS-B approvals, simplifying your path to market.',
    profile: ['AUDIT READY', 'SAS-B READY', 'DOCUMENTED', 'COMPLIANT', 'APPROVED'],
    technicalInfo: {
      label1: 'GOVERNANCE',
      value1: 'TGO93 / TGO100',
      label2: 'DATA SUITE',
      value2: 'COA / MSDS / Stability'
    },
    image: 'https://images.unsplash.com/photo-1576085898323-2183ba9a200c?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'end-to-end',
    title: 'END-TO-END',
    description: 'Eliminate middleman friction with our integrated logistics network. We manage everything from initial cultivation and processing in South Africa to cold-chain air freight and final delivery to your licensed warehouse in Australia. Total visibility through every waypoint of the journey.',
    profile: ['INTEGRATED', 'VISIBLE', 'COLD CHAIN', 'FRICTIONLESS', 'SECURE'],
    technicalInfo: {
      label1: 'TRACKING SYSTEM',
      value1: 'REAL-TIME 24/7',
      label2: 'LOGISTICS TIER',
      value2: 'VAL-AIR COLD'
    },
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'ready',
    title: 'REGULATOR READY',
    description: "The medicinal cannabis landscape is constantly shifting. Our infrastructure is built to exceed current requirements and anticipate future changes in the Therapeutic Goods Order. We stay ahead of the curve so your business remains resilient against regulatory evolution.",
    profile: ['PROACTIVE', 'RESILIENT', 'ADAPTIVE', 'SECURE', 'FUTURE-PROOF'],
    technicalInfo: {
      label1: 'AGILITY RATING',
      value1: 'STRATEGIC V2',
      label2: 'MONITORING',
      value2: 'WEEKLY COMPLIANCE'
    },
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'relationships',
    title: 'RELATIONSHIP-DRIVEN',
    description: "We believe in transparency over transactions. Unlike faceless marketplaces, we offer direct access to our leadership and cultivation partners. We work as an extension of your procurement team, ensuring your specific batch requirements and timelines are met with precision and care.",
    profile: ['TRANSPARENT', 'PARTNERSHIP', 'DIRECT LINK', 'TRUSTED', 'BESPOKE'],
    technicalInfo: {
      label1: 'COMMUNICATION',
      value1: 'DIRECT LEAD',
      label2: 'REPORTING',
      value2: 'BI-WEEKLY OPS'
    },
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200'
  }
]

export function Standard() {
  const containerRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || reducedMotion) return

    const cards = containerRef.current.querySelectorAll('.pillar-card')

    cards.forEach((card) => {
      const content = card.querySelector('.pillar-content')

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      })

      tl.fromTo(content,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger?.classList?.contains('pillar-card')) st.kill()
      })
    }
  }, [reducedMotion])

  return (
    <section
      id="standard"
      className="relative py-24 md:py-48 bg-forest-950 overflow-hidden"
      aria-labelledby="standard-heading"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/a-man-s-hand-is-trimming-a-leaf-from-a-marijuana-f-2026-01-07-23-36-30-utc.jpg"
          alt="Trimming marijuana leaf"
          className="w-full h-full object-cover opacity-40 grayscale"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10" ref={containerRef}>
        {/* Section Header */}
        <div className="mb-32 md:mb-48 border-l border-forest-400/30 pl-8 md:pl-12">
          <p className="text-forest-400 text-xs uppercase tracking-[0.4em] font-medium mb-6">The Standard</p>
          <h2
            id="standard-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream tracking-tight leading-[0.9]"
          >
            <span className="block md:whitespace-nowrap">WHY <span className="text-forest-300">PLANT MATTER</span></span>
            <span className="block md:whitespace-nowrap">OPERATES DIFFERENTLY</span>
          </h2>
        </div>

        {/* Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-16 md:gap-y-24">
          {pillars.map((pillar) => {
            return (
              <div
                key={pillar.id}
                className="pillar-card group border-l border-forest-300/10 hover:border-forest-300/40 transition-all duration-700 pl-6 md:pl-8"
              >
                {/* Content Section */}
                <div className="pillar-content w-full">
                  <h3 className="font-display text-3xl md:text-4xl lg:text-3xl xl:text-4xl font-bold text-forest-300 mb-4 tracking-tighter leading-none group-hover:text-cream transition-colors duration-500">
                    {pillar.title}
                  </h3>
                  <p className="text-mist text-base md:text-lg leading-relaxed mb-8 max-w-xl font-normal opacity-100 transition-opacity duration-500 group-hover:text-cream drop-shadow-sm">
                    {pillar.description}
                  </p>

                  <div className="space-y-8">
                    {/* Profile Area */}
                    <div className="w-full">
                      <h4 className="text-forest-400/60 text-[8px] uppercase tracking-[0.3em] font-medium mb-4 border-b border-forest-400/10 pb-2">CORE ATTRIBUTES</h4>
                      <div className="flex flex-wrap gap-2">
                        {pillar.profile.slice(0, 3).map((item, i) => (
                          <span key={i} className="font-display text-lg font-bold text-cream/70 leading-none tracking-tight group-hover:text-cream transition-colors cursor-default">
                            {item}{i < 2 ? ' • ' : ''}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Technical Info Area */}
                    <div className="w-full">
                      <h4 className="text-forest-400/60 text-[8px] uppercase tracking-[0.3em] font-medium mb-4 border-b border-forest-400/10 pb-2">TECHNICAL DATA</h4>
                      <div className="space-y-3">
                        {/* Info Box 1 */}
                        <div className="p-4 border border-forest-300/10 rounded-xl bg-forest-900/10 backdrop-blur-sm group-hover:border-forest-300/20 transition-all duration-500">
                          <span className="block text-[8px] text-forest-400 uppercase tracking-widest mb-1 opacity-60">{pillar.technicalInfo.label1}</span>
                          <span className="font-display text-base font-bold text-forest-100 leading-tight block truncate">
                            {pillar.technicalInfo.value1}
                          </span>
                        </div>

                        {/* Info Box 2 */}
                        <div className="p-4 border border-forest-300/10 rounded-xl bg-forest-900/10 backdrop-blur-sm group-hover:border-forest-300/20 transition-all duration-500">
                          <span className="block text-[8px] text-forest-400 uppercase tracking-widest mb-1 opacity-60">{pillar.technicalInfo.label2}</span>
                          <span className="font-display text-base font-bold text-forest-100 leading-tight block truncate">
                            {pillar.technicalInfo.value2}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
