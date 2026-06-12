import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from './useReducedMotion'

export function useScrollTrigger(callback, deps = []) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!ref.current) return

    const ctx = gsap.context(() => {
      callback(ref.current, { gsap, ScrollTrigger, reducedMotion })
    }, ref)

    return () => ctx.revert()
  }, [reducedMotion, ...deps])

  return ref
}
