import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'

export function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    if (!barRef.current) return

    gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars?.trigger === document.documentElement) st.kill()
      })
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[60]">
      <div
        ref={barRef}
        className="h-full bg-forest-500 origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}
