import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'

function InquiryDrawerBody({ service, inputStyles, firstFocusRef }) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState(() => ({
    company: '',
    name: '',
    email: '',
    phone: '',
    service: service || '',
    message: '',
  }))

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  if (submitted) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-forest-500/18 shadow-[0_0_35px_rgba(123,175,142,0.16)]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke="#A7D8B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mb-3 font-display text-xl font-semibold text-cream">Message Received</h3>
        <p className="text-sm text-mist">We&apos;ll be in touch within 24 hours to discuss your needs.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="drawer-company" className="mb-2 block text-xs uppercase tracking-wider text-mist">Company</label>
        <input
          ref={firstFocusRef}
          id="drawer-company"
          name="company"
          type="text"
          required
          value={formData.company}
          onChange={handleChange}
          className={inputStyles}
          placeholder="Your company name"
        />
      </div>

      <div>
        <label htmlFor="drawer-name" className="mb-2 block text-xs uppercase tracking-wider text-mist">Contact Name</label>
        <input
          id="drawer-name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={handleChange}
          className={inputStyles}
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="drawer-email" className="mb-2 block text-xs uppercase tracking-wider text-mist">Email</label>
        <input
          id="drawer-email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          className={inputStyles}
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label htmlFor="drawer-phone" className="mb-2 block text-xs uppercase tracking-wider text-mist">Phone</label>
        <input
          id="drawer-phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          className={inputStyles}
          placeholder="+61 400 000 000"
        />
      </div>

      <div>
        <label htmlFor="drawer-service" className="mb-2 block text-xs uppercase tracking-wider text-mist">Service Interest</label>
        <select
          id="drawer-service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className={inputStyles}
        >
          <option value="">Select a pathway</option>
          <option value="Bulk Supply">Bulk Supply</option>
          <option value="Concierge Finishing">Concierge Finishing</option>
          <option value="Brand Creation">Brand Creation</option>
          <option value="Custom Pathways">Custom Pathways</option>
        </select>
      </div>

      <div>
        <label htmlFor="drawer-message" className="mb-2 block text-xs uppercase tracking-wider text-mist">Tell Us About Your Needs</label>
        <textarea
          id="drawer-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className={`${inputStyles} resize-none`}
          placeholder="What are you looking to achieve?"
        />
      </div>

      <Button type="submit" variant="primary" className="mt-2 w-full rounded-full">
        Send Inquiry
      </Button>
    </form>
  )
}

export function InquiryDrawer({ isOpen, onClose, service }) {
  const MotionDiv = motion.div
  const firstFocusRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      const timeoutId = window.setTimeout(() => firstFocusRef.current?.focus(), reducedMotion ? 0 : 320)

      return () => {
        window.clearTimeout(timeoutId)
        document.body.style.overflow = ''
      }
    }

    document.body.style.overflow = ''
    return undefined
  }, [isOpen, reducedMotion])

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape' && isOpen) onClose()
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const inputStyles = 'w-full rounded-[1.1rem] border border-forest-700/45 bg-forest-950/72 px-4 py-3 text-sm font-body text-cream transition-colors placeholder:text-mist/42 focus:border-forest-400/60 focus:outline-none'

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[rgba(1,5,3,0.72)] backdrop-blur-md"
            onClick={onClose}
          />

          <MotionDiv
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-lg overflow-y-auto border-l border-forest-700/30 bg-[linear-gradient(180deg,rgba(5,14,9,0.98),rgba(9,23,15,0.94)_22%,rgba(6,16,10,0.98))] shadow-[-24px_0_60px_rgba(0,0,0,0.35)]"
            role="dialog"
            aria-modal="true"
            aria-label={`Inquire about ${service || 'our services'}`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(148,214,172,0.14),transparent_30%),radial-gradient(circle_at_60%_20%,rgba(98,172,132,0.08),transparent_34%)]" />

            <div className="relative z-10 p-8 md:p-10">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-forest-300/72">Inquiry Drawer</p>
                  <h2 className="font-display text-2xl font-semibold text-cream">Start a Conversation</h2>
                  {service && (
                    <p className="mt-2 max-w-xs text-sm text-mist/76">
                      Continuing from <span className="text-cream">{service}</span>.
                    </p>
                  )}
                </div>

                <button
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-700/35 text-mist transition-colors hover:text-cream cursor-pointer"
                  aria-label="Close drawer"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <line x1="2" y1="2" x2="18" y2="18" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="18" y1="2" x2="2" y2="18" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
              </div>

              <InquiryDrawerBody
                key={service || 'general'}
                service={service}
                inputStyles={inputStyles}
                firstFocusRef={firstFocusRef}
              />
            </div>
          </MotionDiv>
        </>
      )}
    </AnimatePresence>
  )
}
