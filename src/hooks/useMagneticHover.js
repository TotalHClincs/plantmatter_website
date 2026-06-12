import { useRef, useEffect } from 'react'
import { gsap } from '@/utils/gsap-config'
import { useReducedMotion } from './useReducedMotion'

export function useMagneticHover(strength = 0.3) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!ref.current || reducedMotion) return

    const el = ref.current
    let cachedRect = null

    const handleEnter = () => {
      cachedRect = el.getBoundingClientRect()
    }

    const handleMove = (e) => {
      if (!cachedRect) cachedRect = el.getBoundingClientRect()
      const x = e.clientX - cachedRect.left - cachedRect.width / 2
      const y = e.clientY - cachedRect.top - cachedRect.height / 2

      gsap.to(el, {
        x: x * strength,
        y: y * strength,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    const handleLeave = () => {
      cachedRect = null
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)'
      })
    }

    el.addEventListener('mouseenter', handleEnter)
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)

    return () => {
      el.removeEventListener('mouseenter', handleEnter)
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [strength, reducedMotion])

  return ref
}
