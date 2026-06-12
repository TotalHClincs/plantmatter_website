import { createElement, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function ServiceCard({
  icon,
  videoSrc,
  title,
  description,
  details,
  isExpanded,
  onHoverChange,
  onInquire,
}) {
  const MotionDiv = motion.div
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isTouchLayout, setIsTouchLayout] = useState(false)
  const [isCentered, setIsCentered] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px), (hover: none), (pointer: coarse)')
    const updateTouchLayout = () => setIsTouchLayout(mediaQuery.matches)

    updateTouchLayout()
    mediaQuery.addEventListener('change', updateTouchLayout)

    return () => mediaQuery.removeEventListener('change', updateTouchLayout)
  }, [])

  useEffect(() => {
    if (!isTouchLayout || !cardRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCentered(entry.isIntersecting)
      },
      {
        root: null,
        rootMargin: '-30% 0px -30% 0px',
        threshold: 0.35,
      }
    )

    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [isTouchLayout])

  const isOpen = isExpanded || (isTouchLayout && isCentered)
  const videoActive = isOpen || (!isTouchLayout && isHovered)

  const handleMouseEnter = () => {
    if (isTouchLayout) return
    setIsHovered(true)
    onHoverChange?.(true)
  }

  const handleMouseLeave = () => {
    if (isTouchLayout) return
    setIsHovered(false)
    onHoverChange?.(false)
  }

  const handleFocusCapture = () => {
    if (isTouchLayout) return
    onHoverChange?.(true)
  }

  const handleBlurCapture = (event) => {
    if (isTouchLayout) return
    if (cardRef.current?.contains(event.relatedTarget)) return
    setIsHovered(false)
    onHoverChange?.(false)
  }

  const handleInquire = (event) => {
    event.stopPropagation()
    onInquire({ title })
  }

  return (
    <MotionDiv
      ref={cardRef}
      layout
      tabIndex={0}
      className={`group relative overflow-hidden rounded-[1.75rem] border p-6 md:p-8 cursor-pointer transition-colors duration-500 ${
        isOpen
          ? 'border-forest-400/45 bg-forest-900/90 shadow-[0_25px_80px_rgba(5,13,8,0.45)]'
          : 'border-forest-700/35 bg-forest-950/55 hover:border-forest-400/35 hover:bg-forest-900/72'
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      whileHover={!isTouchLayout && !isOpen && !reducedMotion ? { y: -4, scale: 1.015 } : {}}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${videoActive ? 'opacity-100' : 'opacity-0'}`}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,7,0.52),rgba(4,10,7,0.28)_36%,rgba(4,10,7,0.82)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(121,192,149,0.16),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(9,20,14,0.14),rgba(9,20,14,0.7)_70%)]" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(155,224,179,0.12),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(85,145,108,0.16),transparent_42%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.05),transparent_38%,rgba(255,255,255,0.02))]" />
      <div className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(7,18,11,0.72),rgba(8,18,12,0.2)_40%,rgba(7,18,11,0.7)_100%)] transition-opacity duration-500 ${videoActive ? 'opacity-55' : 'opacity-100'}`} />
      <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-forest-300/30 to-transparent" />

      <div className="absolute left-5 top-5 h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(152,219,177,0.22),rgba(152,219,177,0.02)_62%,transparent_72%)] blur-xl transition-opacity duration-500 group-hover:opacity-100 opacity-70" />

      <div className="relative z-10">
        <div className="mb-4 flex items-start gap-4">
          <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-full border border-forest-400/20 bg-forest-950/70 text-forest-300 shadow-[0_0_24px_rgba(126,184,147,0.12)] backdrop-blur-sm">
            {createElement(icon, { className: 'h-8 w-8' })}
          </div>
          <div className={`flex-1 pr-10 rounded-2xl transition-all duration-500 ${videoActive ? 'bg-[rgba(6,16,10,0.38)] px-4 py-3 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.18)] -ml-4' : ''}`}>
            <h3 className={`mb-2 font-display font-semibold transition-all duration-500 ${
              videoActive
                ? 'text-2xl md:text-[2rem] text-white tracking-[0.01em] drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)]'
                : 'text-xl md:text-2xl text-cream'
            }`}>
              {title}
            </h3>
            <p className={`leading-relaxed transition-all duration-500 ${
              videoActive
                ? 'max-w-[34ch] text-base md:text-lg text-cream/96 drop-shadow-[0_2px_10px_rgba(0,0,0,0.38)]'
                : 'text-sm md:text-base text-mist'
            }`}>
              {description}
            </p>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.42, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-5 border-t border-forest-700/30">
                <ul className="mb-6 space-y-3">
                  {details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-cream/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-300 shadow-[0_0_12px_rgba(123,175,142,0.6)]" />
                      {detail}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={handleInquire}
                  className="w-full rounded-full border border-forest-400/30 bg-forest-500/90 px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-cream transition-colors hover:bg-forest-400 cursor-pointer"
                >
                  Start a Conversation
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute right-6 top-6 md:right-8 md:top-8">
        <MotionDiv
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-forest-400/20 bg-forest-950/60 text-forest-300"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="7" y1="0" x2="7" y2="14" stroke="currentColor" strokeWidth="1.5" />
            <line x1="0" y1="7" x2="14" y2="7" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </MotionDiv>
      </div>
    </MotionDiv>
  )
}
