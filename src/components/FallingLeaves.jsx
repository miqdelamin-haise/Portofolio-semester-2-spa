// FallingLeaves.jsx — Cinematic falling leaves, z-index 9999
// Leaves drift ABOVE ALL CONTENT including navbar, cards, text.
// Natural wind motion: zig-zag, left↔right, varying speeds & angles.

import { useEffect, useRef } from 'react'

// ── Leaf colour palette — natural greens and autumn golds ──
const LEAF_COLORS = [
  { fill: 'rgba(120, 185, 70,  0.72)', vein: 'rgba(255,255,255,0.20)' }, // bright green
  { fill: 'rgba(88,  155, 48,  0.68)', vein: 'rgba(255,255,255,0.16)' }, // deep green
  { fill: 'rgba(168, 210, 90,  0.65)', vein: 'rgba(255,255,255,0.18)' }, // lime green
  { fill: 'rgba(210, 175, 50,  0.70)', vein: 'rgba(255,255,220,0.22)' }, // golden
  { fill: 'rgba(188, 130, 45,  0.68)', vein: 'rgba(255,240,180,0.20)' }, // amber
  { fill: 'rgba(148, 198, 78,  0.66)', vein: 'rgba(255,255,255,0.18)' }, // sage
  { fill: 'rgba(236, 195, 60,  0.65)', vein: 'rgba(255,255,200,0.20)' }, // yellow-gold
]

// More leaves for a lush, immersive feel
const LEAF_COUNT = 36

// ── Wind state — shifts slowly over time ──
let windPhase = 0

function createLeaf(w, h, stagger = false) {
  const col = LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)]
  return {
    x:          Math.random() * (w + 200) - 100,
    y:          stagger ? -60 - Math.random() * h * 1.4 : -60 - Math.random() * 120,
    size:       10 + Math.random() * 22,          // 10–32px
    speedY:     0.55 + Math.random() * 1.15,      // fall speed
    driftX:     (Math.random() - 0.5) * 0.9,      // base horizontal drift
    rot:        Math.random() * Math.PI * 2,
    rotSpeed:   (Math.random() - 0.5) * 0.032,
    swayPhase:  Math.random() * Math.PI * 2,
    swayAmp:    0.6 + Math.random() * 1.4,        // zig-zag width
    swayFreq:   0.006 + Math.random() * 0.014,
    windSens:   0.3 + Math.random() * 0.8,        // how much global wind affects it
    fillColor:  col.fill,
    veinColor:  col.vein,
    // Leaf shape variety
    aspect:     0.45 + Math.random() * 0.30,      // width-to-height ratio
  }
}

// ── Draw one organic leaf ──
function drawLeaf(ctx, leaf) {
  const { x, y, size, rot, fillColor, veinColor, aspect } = leaf
  const hw = size * aspect   // half width
  const hl = size * 0.52     // half length

  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)

  // Leaf body
  ctx.beginPath()
  ctx.moveTo(0, -hl)
  ctx.bezierCurveTo( hw,  -hl * 0.3,  hw,   hl * 0.35,  0,  hl)
  ctx.bezierCurveTo(-hw,   hl * 0.35, -hw,  -hl * 0.3,   0, -hl)
  ctx.closePath()
  ctx.fillStyle = fillColor
  ctx.fill()

  // Central vein
  ctx.beginPath()
  ctx.moveTo(0, -hl * 0.88)
  ctx.lineTo(0,  hl * 0.88)
  ctx.strokeStyle = veinColor
  ctx.lineWidth   = 0.9
  ctx.stroke()

  // Two lateral veins
  ctx.beginPath()
  ctx.moveTo(0, -hl * 0.2)
  ctx.lineTo(hw * 0.72, hl * 0.15)
  ctx.moveTo(0, -hl * 0.2)
  ctx.lineTo(-hw * 0.72, hl * 0.15)
  ctx.strokeStyle = veinColor
  ctx.lineWidth   = 0.55
  ctx.stroke()

  ctx.restore()
}

const FallingLeaves = () => {
  const canvasRef = useRef(null)
  const leavesRef = useRef([])
  const rafRef    = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let w = window.innerWidth
    let h = window.innerHeight

    const resize = () => {
      w = canvas.width  = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Stagger initial positions vertically across the full viewport height
    leavesRef.current = Array.from({ length: LEAF_COUNT }, (_, i) => {
      const leaf = createLeaf(w, h, false)
      leaf.y = -60 + (i / LEAF_COUNT) * (h + 120)
      return leaf
    })

    const tick = () => {
      ctx.clearRect(0, 0, w, h)

      // Global wind oscillates slowly
      windPhase += 0.003
      const wind = Math.sin(windPhase) * 0.9

      leavesRef.current.forEach((leaf) => {
        leaf.swayPhase += leaf.swayFreq
        leaf.rot       += leaf.rotSpeed

        // Horizontal position: base drift + zig-zag sway + wind
        leaf.x += leaf.driftX
             + Math.sin(leaf.swayPhase) * leaf.swayAmp
             + wind * leaf.windSens

        leaf.y += leaf.speedY

        // Recycle when below viewport
        if (leaf.y > h + 80) {
          Object.assign(leaf, createLeaf(w, h, false))
        }
        // Wrap horizontal softly
        if (leaf.x > w + 80)  leaf.x = -80
        if (leaf.x < -80)     leaf.x = w + 80

        drawLeaf(ctx, leaf)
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
        width:  '100%',
        height: '100%',
        pointerEvents: 'none',    // NEVER block any click/touch
        zIndex: 9999,             // Above EVERYTHING — navbar, cards, text
      }}
      aria-hidden="true"
    />
  )
}

export default FallingLeaves
