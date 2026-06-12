import { useState, useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Button } from '@/components/ui/Button'

export function Connect() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  })
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!contentRef.current || reducedMotion) return

    const elements = contentRef.current.querySelectorAll('.connect-animate')
    gsap.fromTo(elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === contentRef.current) st.kill()
      })
    }
  }, [reducedMotion])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const inputStyles = 'w-full bg-forest-900/60 border border-forest-700/40 text-cream px-4 py-3.5 text-sm font-body focus:outline-none focus:border-forest-500 transition-colors placeholder:text-mist/40 rounded-sm'

  return (
    <section
      id="connect"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden"
      aria-labelledby="connect-heading"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/researchers-in-apron-carry-wooden-boxes-and-collec-2025-12-17-22-38-05-utc.mov"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-forest-950/80" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10" ref={contentRef}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left: CTA + Contact Details */}
          <div>
            <div className="connect-animate">
              <p className="text-forest-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">Connect</p>
              <h2
                id="connect-heading"
                className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-cream tracking-tight leading-tight"
              >
                Ready to explore a new pathway?
              </h2>
            </div>

            <div className="connect-animate mt-8 md:mt-12 space-y-6">
              <div>
                <p className="text-mist/70 text-xs uppercase tracking-wider mb-1">Email</p>
                <a href="mailto:hello@plantmattertherapeutics.com.au" className="text-cream text-sm hover:text-forest-400 transition-colors">
                  hello@plantmattertherapeutics.com.au
                </a>
              </div>
              <div>
                <p className="text-mist/70 text-xs uppercase tracking-wider mb-1">Location</p>
                <p className="text-cream text-sm">Melbourne, Australia</p>
              </div>
              <div>
                <p className="text-mist/70 text-xs uppercase tracking-wider mb-1">Connect</p>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-cream text-sm hover:text-forest-400 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="connect-animate">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <div className="w-16 h-16 mb-6 rounded-full bg-forest-500/20 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="#4A7C5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-semibold text-cream mb-3">Message Sent</h3>
                <p className="text-mist text-sm max-w-xs">Thank you for reaching out. We'll respond within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="connect-name" className="block text-xs uppercase tracking-wider text-mist/80 mb-2">Name</label>
                  <input id="connect-name" name="name" type="text" required value={formData.name} onChange={handleChange} className={inputStyles} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="connect-company" className="block text-xs uppercase tracking-wider text-mist/80 mb-2">Company</label>
                  <input id="connect-company" name="company" type="text" value={formData.company} onChange={handleChange} className={inputStyles} placeholder="Your company" />
                </div>
                <div>
                  <label htmlFor="connect-email" className="block text-xs uppercase tracking-wider text-mist/80 mb-2">Email</label>
                  <input id="connect-email" name="email" type="email" required value={formData.email} onChange={handleChange} className={inputStyles} placeholder="you@company.com" />
                </div>
                <div>
                  <label htmlFor="connect-message" className="block text-xs uppercase tracking-wider text-mist/80 mb-2">Message</label>
                  <textarea id="connect-message" name="message" rows={5} required value={formData.message} onChange={handleChange} className={`${inputStyles} resize-none`} placeholder="Tell us about your business and what you're looking for..." />
                </div>
                <Button type="submit" variant="primary" className="w-full mt-2">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
