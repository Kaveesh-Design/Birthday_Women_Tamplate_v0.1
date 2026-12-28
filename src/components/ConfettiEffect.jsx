import { useEffect, useRef } from 'react'

const PALETTE = [
  '#f6e2b3', // light champagne
  '#d4af63', // champagne gold
  '#b98e40', // antique gold
  '#f5cfd6', // soft blush
  '#e4a8b6', // rose blush
  '#fffaf2', // warm ivory
  '#dcd0ee', // pale lavender
]

export default function ConfettiEffect({ active, originY = 0.45, intensity = 'burst', onComplete }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      if (onComplete) onComplete()
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const count = intensity === 'burst' ? (width < 640 ? 95 : 155) : 70
    const cx = width * 0.5
    const cy = height * originY

    const particles = Array.from({ length: count }, (_, i) => {
      const isSparkle = i % 3 === 0
      const angle = (Math.random() * Math.PI * 2)
      const speed = isSparkle
        ? 3.2 + Math.random() * 9.5
        : 4.5 + Math.random() * 12

      return {
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed * (width < 640 ? 0.72 : 1),
        vy: Math.sin(angle) * speed * 0.75 - (3.5 + Math.random() * 5),
        size: isSparkle ? 3 + Math.random() * 4.5 : 5 + Math.random() * 7,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        shape: isSparkle ? 'star' : i % 2 === 0 ? 'ribbon' : 'petal',
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.16,
        tilt: Math.random() * Math.PI,
        tiltSpeed: 0.04 + Math.random() * 0.08,
        gravity: isSparkle ? 0.085 : 0.14,
        drag: 0.985,
        opacity: 1,
        decay: isSparkle ? 0.009 + Math.random() * 0.007 : 0.0065 + Math.random() * 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
      }
    })

    const drawStar = (c, r) => {
      c.beginPath()
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2
        c.lineTo(Math.cos(a) * r, Math.sin(a) * r)
        const ia = a + Math.PI / 4
        c.lineTo(Math.cos(ia) * (r * 0.32), Math.sin(ia) * (r * 0.32))
      }
      c.closePath()
      c.fill()
    }

    let frameId
    let finished = false

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      let alive = 0

      for (const p of particles) {
        p.vx *= p.drag
        p.vy = p.vy * p.drag + p.gravity
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotationSpeed
        p.tilt += p.tiltSpeed
        p.opacity -= p.decay

        if (p.opacity <= 0 || p.y > height + 40) continue
        alive++

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)

        const twinkle =
          p.shape === 'star' ? 0.65 + 0.35 * Math.sin(p.twinklePhase + p.tilt * 2.5) : 1
        ctx.globalAlpha = Math.max(0, p.opacity * twinkle)
        ctx.fillStyle = p.color

        if (p.shape === 'star') {
          ctx.shadowColor = p.color
          ctx.shadowBlur = 10
          drawStar(ctx, p.size)
        } else if (p.shape === 'ribbon') {
          ctx.scale(1, Math.cos(p.tilt))
          ctx.fillRect(-p.size * 0.6, -p.size * 0.25, p.size * 1.2, p.size * 0.5)
        } else {
          ctx.scale(Math.cos(p.tilt) * 0.5 + 0.6, 1)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size * 0.55, p.size * 0.34, 0, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      }

      if (alive > 0) {
        frameId = requestAnimationFrame(render)
      } else if (!finished) {
        finished = true
        ctx.clearRect(0, 0, width, height)
        if (onComplete) onComplete()
      }
    }

    frameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
    }
  }, [active, originY, intensity, onComplete])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      className="confetti-canvas"
      aria-hidden="true"
    />
  )
}
