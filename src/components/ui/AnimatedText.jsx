import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function AnimatedText({
  children,
  variant = 'words',
  tag = 'div',
  stagger = 0.08,
  duration = 0.8,
  delay = 0,
  scrollTrigger = true,
  className = '',
  once = true,
  ...props
}) {
  const containerRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || reducedMotion) return

    const el = containerRef.current
    const text = typeof children === 'string' ? children : el.textContent

    if (variant === 'chars') {
      const chars = text.split('')
      el.innerHTML = ''
      el.setAttribute('aria-label', text)
      const frag = document.createDocumentFragment()
      chars.forEach((char) => {
        const span = document.createElement('span')
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        span.setAttribute('aria-hidden', 'true')
        frag.appendChild(span)
      })
      el.appendChild(frag)

      const spans = el.querySelectorAll('span')
      const anim = {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        delay,
        ease: 'power3.out',
      }

      if (scrollTrigger) {
        gsap.fromTo(spans, { opacity: 0, y: 40 }, {
          ...anim,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: once ? 'play none none none' : 'play none none reverse',
          },
        })
      } else {
        gsap.fromTo(spans, { opacity: 0, y: 40 }, anim)
      }
    } else if (variant === 'words') {
      const words = text.split(' ')
      el.innerHTML = ''
      el.setAttribute('aria-label', text)
      const frag = document.createDocumentFragment()

      words.forEach((word, i) => {
        const wrapper = document.createElement('span')
        wrapper.style.display = 'inline-block'
        wrapper.style.overflow = 'hidden'
        wrapper.style.verticalAlign = 'top'

        const inner = document.createElement('span')
        inner.textContent = word
        inner.style.display = 'inline-block'
        inner.style.opacity = '0'
        inner.setAttribute('aria-hidden', 'true')

        wrapper.appendChild(inner)
        frag.appendChild(wrapper)

        if (i < words.length - 1) {
          const space = document.createTextNode('\u00A0')
          frag.appendChild(space)
        }
      })
      el.appendChild(frag)

      const inners = el.querySelectorAll('span > span')
      const anim = {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        delay,
        ease: 'power3.out',
      }

      if (scrollTrigger) {
        gsap.fromTo(inners, { opacity: 0, y: '100%' }, {
          ...anim,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: once ? 'play none none none' : 'play none none reverse',
          },
        })
      } else {
        gsap.fromTo(inners, { opacity: 0, y: '100%' }, anim)
      }
    } else if (variant === 'lines') {
      const lines = text.split('\n').filter(Boolean)
      el.innerHTML = ''
      el.setAttribute('aria-label', text)
      const frag = document.createDocumentFragment()

      lines.forEach((line) => {
        const wrapper = document.createElement('div')
        wrapper.style.overflow = 'hidden'

        const inner = document.createElement('div')
        inner.textContent = line.trim()
        inner.style.opacity = '0'
        inner.setAttribute('aria-hidden', 'true')

        wrapper.appendChild(inner)
        frag.appendChild(wrapper)
      })
      el.appendChild(frag)

      const inners = el.querySelectorAll('div > div')
      const anim = {
        opacity: 1,
        y: 0,
        duration,
        stagger: stagger * 2,
        delay,
        ease: 'power3.out',
      }

      if (scrollTrigger) {
        gsap.fromTo(inners, { opacity: 0, y: '100%' }, {
          ...anim,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: once ? 'play none none none' : 'play none none reverse',
          },
        })
      } else {
        gsap.fromTo(inners, { opacity: 0, y: '100%' }, anim)
      }
    }

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === el) st.kill()
      })
    }
  }, [children, variant, stagger, duration, delay, scrollTrigger, reducedMotion, once])

  const sharedProps = { ref: containerRef, className, ...props }

  if (tag === 'h2') {
    return <h2 {...sharedProps}>{children}</h2>
  }

  if (tag === 'p') {
    return <p {...sharedProps}>{children}</p>
  }

  if (tag === 'span') {
    return <span {...sharedProps}>{children}</span>
  }

  return <div {...sharedProps}>{children}</div>
}
