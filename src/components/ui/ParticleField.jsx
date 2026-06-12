import { useRef, useEffect } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function ParticleField({
  density = 50,
  className = '',
  color = '160, 210, 175',
  sizeRange = [1, 5],
  speedXRange = [-0.15, 0.15],
  speedYRange = [-0.4, -0.1],
  opacityRange = [0.3, 0.9],
  blurMultiplier = 3,
  maxParticles = 200,
}) {
  const canvasRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!canvasRef.current || reducedMotion) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []
    let w = 0
    let h = 0
    let isVisible = true

    const randomBetween = (min, max) => min + Math.random() * (max - min)

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const createParticles = () => {
      const count = Math.floor((w * h) / (10000 / density * 100))
      const cappedCount = Math.min(count, maxParticles)
      particles = Array.from({ length: cappedCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: randomBetween(sizeRange[0], sizeRange[1]),
        speedX: randomBetween(speedXRange[0], speedXRange[1]),
        speedY: randomBetween(speedYRange[0], speedYRange[1]),
        opacity: randomBetween(opacityRange[0], opacityRange[1]),
        fillStyle: '',
      }))
      // Pre-compute fill styles (avoids string creation every frame)
      particles.forEach((p) => {
        p.fillStyle = `rgba(${color}, ${p.opacity})`
      })
    }

    const draw = () => {
      if (!isVisible) {
        animId = requestAnimationFrame(draw)
        return
      }

      ctx.clearRect(0, 0, w, h)

      // Set shadow once instead of per-particle
      ctx.shadowColor = `rgba(${color}, 0.6)`

      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY

        if (p.y < -10) p.y = h + 10
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.shadowBlur = p.size * blurMultiplier
        ctx.fillStyle = p.fillStyle
        ctx.fill()
      })

      animId = requestAnimationFrame(draw)
    }

    resize()
    createParticles()
    draw()

    // Pause animation when tab is not visible
    const handleVisibility = () => {
      isVisible = !document.hidden
    }
    document.addEventListener('visibilitychange', handleVisibility)

    // Use ResizeObserver instead of window resize for better performance
    const ro = new ResizeObserver(() => {
      resize()
      createParticles()
    })
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(animId)
      document.removeEventListener('visibilitychange', handleVisibility)
      ro.disconnect()
    }
  }, [
    blurMultiplier,
    color,
    density,
    maxParticles,
    opacityRange,
    reducedMotion,
    sizeRange,
    speedXRange,
    speedYRange,
  ])

  if (reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
    />
  )
}
