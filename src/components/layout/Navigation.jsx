import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navigate } from '@/hooks/useRoute'

const homeLinks = [
  { label: 'Story', type: 'anchor', href: '#manifesto' },
  { label: 'Origin', type: 'anchor', href: '#origin' },
  { label: 'Process', type: 'route', to: '/process' },
  { label: 'Community', type: 'anchor', href: '#community' },
]

const wholesaleLinks = [
  { label: 'Pathways', type: 'anchor', href: '#pathways' },
  { label: 'Standard', type: 'anchor', href: '#standard' },
  { label: 'Connect', type: 'anchor', href: '#connect' },
]

export function Navigation({ route = 'home' }) {
  const MotionSpan = motion.span
  const MotionDiv = motion.div
  const MotionLink = motion.a
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const isWholesale = route === 'wholesale'
  const sectionLinks = isWholesale ? wholesaleLinks : homeLinks

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 80)
          ticking = false
        })
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleAnchorClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)

    // If not on home (and this is a home anchor), route home first then scroll.
    if (route !== 'home' && !isWholesale) {
      navigate('/')
      setTimeout(() => {
        const target = document.querySelector(href)
        if (target) target.scrollIntoView({ behavior: 'smooth' })
      }, 80)
      return
    }

    // Wholesale anchors navigate to home if somehow on wrong page — not expected, but guard.
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  const handleRouteClick = (e, to) => {
    e.preventDefault()
    setMobileOpen(false)
    navigate(to)
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    setMobileOpen(false)
    if (window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  const renderLink = (link, className) => {
    if (link.type === 'route') {
      return (
        <a
          key={link.label}
          href={link.to}
          onClick={(e) => handleRouteClick(e, link.to)}
          className={className}
        >
          {link.label}
          <span className="absolute -bottom-1 left-1/2 w-0 h-px bg-forest-400 transition-all duration-300 group-hover:w-full group-hover:left-0" />
        </a>
      )
    }
    return (
      <a
        key={link.label}
        href={link.href}
        onClick={(e) => handleAnchorClick(e, link.href)}
        className={className}
      >
        {link.label}
        <span className="absolute -bottom-1 left-1/2 w-0 h-px bg-forest-400 transition-all duration-300 group-hover:w-full group-hover:left-0" />
      </a>
    )
  }

  const desktopLinkClass =
    'relative text-sm uppercase tracking-widest text-mist hover:text-cream transition-colors duration-300 group'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-forest-950/90 backdrop-blur-md border-b border-forest-800/50'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-10 pt-4 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" onClick={handleLogoClick} className="flex items-center">
            <img src="/logo.png" alt="Plant Matter" className="h-39 md:h-39 w-auto" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {sectionLinks.map((link) => renderLink(link, desktopLinkClass))}

            {/* Cross-route link */}
            {isWholesale ? (
              <a
                href="/"
                onClick={(e) => handleRouteClick(e, '/')}
                className="relative text-xs uppercase tracking-[0.25em] text-forest-400 hover:text-cream transition-colors duration-300 pl-8 border-l border-forest-700/40"
              >
                For Patients
              </a>
            ) : (
              <a
                href="/wholesale"
                onClick={(e) => handleRouteClick(e, '/wholesale')}
                className="relative text-xs uppercase tracking-[0.25em] text-forest-400 hover:text-cream transition-colors duration-300 pl-8 border-l border-forest-700/40"
              >
                Partners
              </a>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <MotionSpan
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-cream"
            />
            <MotionSpan
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-px bg-cream"
            />
            <MotionSpan
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-cream"
            />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-forest-950/98 backdrop-blur-lg flex flex-col items-center justify-center md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {sectionLinks.map((link, i) => {
                const sharedClass = 'font-display text-3xl font-light text-cream tracking-wide'
                const onClick =
                  link.type === 'route'
                    ? (e) => handleRouteClick(e, link.to)
                    : (e) => handleAnchorClick(e, link.href)
                const href = link.type === 'route' ? link.to : link.href
                return (
                  <MotionLink
                    key={link.label}
                    href={href}
                    onClick={onClick}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    className={sharedClass}
                  >
                    {link.label}
                  </MotionLink>
                )
              })}

              <MotionLink
                href={isWholesale ? '/' : '/wholesale'}
                onClick={(e) => handleRouteClick(e, isWholesale ? '/' : '/wholesale')}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: sectionLinks.length * 0.08, duration: 0.3 }}
                className="mt-4 text-sm uppercase tracking-[0.3em] text-forest-400"
              >
                {isWholesale ? 'For Patients' : 'Partners'}
              </MotionLink>
            </nav>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  )
}
