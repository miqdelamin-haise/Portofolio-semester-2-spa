// SunParticles.jsx — Subtle golden sunlight dust particles
// Canvas-based, pointer-events none, very low opacity — purely atmospheric

import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 38

function createParticle(w, h) {
  return {
    x:       Math.random() * w,
    y:       Math.random() * h,
    r:       1.2 + Math.random() * 2.8,         // radius 1.2–4px
    speedX:  (Math.random() - 0.5) * 0.25,      // gentle horizontal drift
    speedY:  -0.08 - Math.random() * 0.18,      // float upward slowly
    opacity: 0.04 + Math.random() * 0.18,       // very subtle
    pulse:   Math.random() * Math.PI * 2,       // phase offset for opacity pulse
    pulseSpd:0.004 + Math.random() * 0.008,
  }
}

const SunParticles = () => {
  const canvasRef = useRef(null)
  const pRef      = useRef([])
  const rafRef    = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let w = window.innerWidth
    let h = window.innerHeight

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width  = w
      canvas.height = h
    }
    resize()
    window.addEventListener('resize', resize)

    // Scatter particles across viewport
    pRef.current = Array.from({ length: PARTICLE_COUNT }, () => createParticle(w, h))

    const tick = () => {
      ctx.clearRect(0, 0, w, h)

      pRef.current.forEach((p) => {
        // Pulse opacity
        p.pulse += p.pulseSpd
        const alpha = p.opacity * (0.6 + 0.4 * Math.sin(p.pulse))

        // Move
        p.x += p.speedX
        p.y += p.speedY

        // Wrap around edges
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10

        // Draw golden glow dot
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3)
        grad.addColorStop(0,   `rgba(255, 210, 80, ${alpha})`)
        grad.addColorStop(0.5, `rgba(255, 180, 40, ${alpha * 0.5})`)
        grad.addColorStop(1,   `rgba(255, 150, 20, 0)`)

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,           // same layer as leaves — above overlay, below content
      }}
      aria-hidden="true"
    />
  )
}

export default SunParticles
