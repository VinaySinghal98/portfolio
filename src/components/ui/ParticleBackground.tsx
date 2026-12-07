"use client"

import { useEffect, useRef } from "react"

interface RGB { r: number; g: number; b: number; glow?: boolean }

const GREEN:  RGB = { r: 74,  g: 222, b: 128, glow: true  }
const GREEN2: RGB = { r: 34,  g: 197, b: 94,  glow: true  }
const TEAL:   RGB = { r: 20,  g: 184, b: 166, glow: false }
const RED:    RGB = { r: 220, g: 38,  b: 38,  glow: false }
const AMBIENT: RGB[] = [GREEN, GREEN2, TEAL, GREEN, GREEN2]

const rnd  = (a: number, b: number) => a + Math.random() * (b - a)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

class AmbientParticle {
  x=0; y=0; size=0; vy=0; vx=0; wA=0; wF=0; ph=0
  col: RGB = GREEN; maxOp=0; op=0; life=0; maxL=0; glow=false
  constructor(private W: number, private H: number, scatter: boolean) { this.init(scatter) }
  init(scatter: boolean) {
    this.x = rnd(0, this.W); this.y = scatter ? rnd(0, this.H) : this.H + rnd(0, 60)
    this.size = rnd(0.4, 2.2); this.vy = -rnd(0.15, 0.55); this.vx = rnd(-0.2, 0.2)
    this.wA = rnd(0, 0.5); this.wF = rnd(0.008, 0.025); this.ph = rnd(0, Math.PI * 2)
    this.col = AMBIENT[Math.floor(rnd(0, AMBIENT.length))]
    this.maxOp = rnd(0.08, 0.5); this.op = scatter ? rnd(0, this.maxOp) : 0
    this.life = scatter ? Math.floor(rnd(0, 250)) : 0; this.maxL = Math.floor(rnd(200, 420))
    this.glow = Math.random() > 0.55
  }
  update() {
    this.life++; this.x += this.vx + Math.sin(this.life * this.wF + this.ph) * this.wA; this.y += this.vy
    const f = 50
    if (this.life < f) this.op = (this.life / f) * this.maxOp
    else if (this.life > this.maxL - f) this.op = Math.max(0, ((this.maxL - this.life) / f) * this.maxOp)
    if (this.life >= this.maxL || this.y < -20) this.init(false)
  }
  draw(ctx: CanvasRenderingContext2D) {
    const { r, g, b } = this.col
    if (this.glow) { ctx.shadowBlur = 8; ctx.shadowColor = `rgba(${r},${g},${b},.9)` }
    ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${r},${g},${b},${this.op})`; ctx.fill(); ctx.shadowBlur = 0
  }
}

class Orb {
  x=0; y=0; r=0; col: RGB = GREEN; baseOp=0; sp=0; ph=0
  constructor(private W: number, private H: number) {
    this.x = rnd(0, W); this.y = rnd(0, H); this.r = rnd(80, 200)
    this.col = AMBIENT[Math.floor(rnd(0, AMBIENT.length))]
    this.baseOp = rnd(0.006, 0.022); this.sp = rnd(0.001, 0.004); this.ph = rnd(0, Math.PI * 2)
  }
  draw(ctx: CanvasRenderingContext2D, t: number) {
    const p = 0.75 + 0.25 * Math.sin(t * this.sp + this.ph)
    const { r, g, b } = this.col
    const gr = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * p)
    gr.addColorStop(0, `rgba(${r},${g},${b},${this.baseOp * 2.5})`)
    gr.addColorStop(0.5, `rgba(${r},${g},${b},${this.baseOp})`)
    gr.addColorStop(1, `rgba(${r},${g},${b},0)`)
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r * p, 0, Math.PI * 2)
    ctx.fillStyle = gr; ctx.fill()
  }
}

class Streak {
  x=0; y=0; vy=0; vx=0; len=0; op=0; life=0; maxL=0; delay=0; waiting=true; timer=0
  constructor(private W: number, private H: number) { this.reset() }
  reset() {
    this.x = rnd(0, this.W); this.y = this.H + 20
    this.vy = -rnd(2, 5); this.vx = rnd(-0.4, 0.4)
    this.len = rnd(15, 35); this.op = 0; this.life = 0
    this.maxL = Math.floor(this.H / Math.abs(this.vy)) + 30
    this.delay = Math.floor(rnd(0, 500)); this.waiting = true; this.timer = 0
  }
  update() {
    if (this.waiting) { this.timer++; if (this.timer >= this.delay) this.waiting = false; return }
    this.life++; this.x += this.vx; this.y += this.vy
    const f = 25
    if (this.life < f) this.op = (this.life / f) * 0.5
    else if (this.life > this.maxL - f) this.op = Math.max(0, ((this.maxL - this.life) / f) * 0.5)
    else this.op = 0.5
    if (this.life >= this.maxL || this.y < -50) this.reset()
  }
  draw(ctx: CanvasRenderingContext2D) {
    if (this.waiting || this.op <= 0) return
    const { r, g, b } = GREEN
    const tx = this.x - this.vx * this.len, ty = this.y - this.vy * this.len
    const gr = ctx.createLinearGradient(tx, ty, this.x, this.y)
    gr.addColorStop(0, `rgba(${r},${g},${b},0)`); gr.addColorStop(1, `rgba(${r},${g},${b},${this.op})`)
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(this.x, this.y)
    ctx.strokeStyle = gr; ctx.lineWidth = 0.9
    ctx.shadowBlur = 4; ctx.shadowColor = `rgba(${r},${g},${b},.8)`
    ctx.stroke(); ctx.shadowBlur = 0
  }
}

interface BlastParticle {
  x: number; y: number; vx: number; vy: number
  life: number; maxLife: number; size: number; col: RGB; glow: boolean
  trail: { x: number; y: number }[]
}
interface Ring { x: number; y: number; r: number; maxR: number; life: number; maxLife: number; col: RGB }

type BlastSize = "large" | "medium" | "small"

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!
    let W = 0, H = 0, animId = 0

    function resize() {
      W = canvas!.width  = window.innerWidth
      H = canvas!.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const ambient = Array.from({ length: 180 }, () => new AmbientParticle(W, H, true))
    const orbs    = Array.from({ length: 7 },   () => new Orb(W, H))
    const streaks = Array.from({ length: 10 },  () => new Streak(W, H))
    const blasts: BlastParticle[] = []
    const rings:  Ring[] = []

    function createBlast(x: number, y: number, blastSize: BlastSize = "large") {
      const cfg = {
        large:  { radial: 120, beam: 30,  speedMax: 11, pSizeMax: 3,   lifeMax: 80, rings: [[280, 50], [180, 38]] as [number,number][] },
        medium: { radial: 70,  beam: 0,   speedMax: 8,  pSizeMax: 2.5, lifeMax: 70, rings: [[200, 44]] as [number,number][] },
        small:  { radial: 30,  beam: 0,   speedMax: 4,  pSizeMax: 2,   lifeMax: 45, rings: [] as [number,number][] },
      }[blastSize]

      // radial burst
      for (let i = 0; i < cfg.radial; i++) {
        const angle = (Math.PI * 2 * i) / cfg.radial + rnd(0, 0.4)
        const speed = rnd(1.5, cfg.speedMax)
        blasts.push({
          x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          life: 0, maxLife: Math.floor(rnd(25, cfg.lifeMax)),
          size: rnd(0.6, cfg.pSizeMax),
          col: Math.random() > 0.35 ? GREEN : RED, glow: Math.random() > 0.4, trail: [],
        })
      }

      // upward energy beam (large only)
      for (let i = 0; i < cfg.beam; i++) {
        const angle = -Math.PI / 2 + rnd(-0.4, 0.4)
        blasts.push({
          x, y, vx: Math.cos(angle) * rnd(5, 16), vy: Math.sin(angle) * rnd(5, 16),
          life: 0, maxLife: Math.floor(rnd(50, 90)),
          size: rnd(1, 3), col: GREEN, glow: true, trail: [],
        })
      }

      // expanding rings
      for (const [maxR, maxLife] of cfg.rings) {
        rings.push({ x, y, r: 0, maxR, life: 0, maxLife, col: maxR > 200 ? GREEN : GREEN2 })
      }
    }

    // background click → small blast (skip if clicking interactive element)
    function handleWindowClick(e: MouseEvent) {
      const target = e.target as HTMLElement
      if (target.closest("button, a, input, textarea, select, label, [role='button']")) return
      createBlast(e.clientX, e.clientY, "small")
    }
    window.addEventListener("click", handleWindowClick)

    // custom event from buttons
    function handleBlastEvent(e: Event) {
      const ce = e as CustomEvent<{ x: number; y: number; size?: BlastSize }>
      createBlast(ce.detail.x, ce.detail.y, ce.detail.size ?? "large")
    }
    window.addEventListener("particle-blast", handleBlastEvent)

    let t = 0
    function loop() {
      ctx.fillStyle = "rgba(4,9,10,.18)"
      ctx.fillRect(0, 0, W, H)

      orbs.forEach(o => o.draw(ctx, t))
      streaks.forEach(s => { s.update(); s.draw(ctx) })
      ambient.forEach(p => { p.update(); p.draw(ctx) })

      for (let i = blasts.length - 1; i >= 0; i--) {
        const p = blasts[i]
        p.trail.push({ x: p.x, y: p.y })
        if (p.trail.length > 8) p.trail.shift()
        p.x += p.vx; p.y += p.vy; p.vx *= 0.94; p.vy *= 0.94; p.life++
        const tFrac = 1 - p.life / p.maxLife
        const op = tFrac * tFrac
        const { r, g, b } = p.col
        for (let j = 0; j < p.trail.length - 1; j++) {
          const to = ((j + 1) / p.trail.length) * op * 0.6
          ctx.beginPath(); ctx.moveTo(p.trail[j].x, p.trail[j].y); ctx.lineTo(p.trail[j+1].x, p.trail[j+1].y)
          ctx.strokeStyle = `rgba(${r},${g},${b},${to})`; ctx.lineWidth = p.size * 0.5; ctx.stroke()
        }
        if (p.glow) { ctx.shadowBlur = 14; ctx.shadowColor = `rgba(${r},${g},${b},.9)` }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r},${g},${b},${op})`; ctx.fill(); ctx.shadowBlur = 0
        if (p.life >= p.maxLife) blasts.splice(i, 1)
      }

      for (let i = rings.length - 1; i >= 0; i--) {
        const rr = rings[i]; rr.life++
        rr.r = lerp(0, rr.maxR, rr.life / rr.maxLife)
        const frac = 1 - rr.life / rr.maxLife
        const { r, g, b } = rr.col
        ctx.beginPath(); ctx.arc(rr.x, rr.y, rr.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${r},${g},${b},${frac * 0.7})`; ctx.lineWidth = 2
        ctx.shadowBlur = 16; ctx.shadowColor = `rgba(${r},${g},${b},.8)`
        ctx.stroke(); ctx.shadowBlur = 0
        if (rr.life >= rr.maxLife) rings.splice(i, 1)
      }

      t++
      animId = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("click", handleWindowClick)
      window.removeEventListener("particle-blast", handleBlastEvent)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed", inset: 0, width: "100%", height: "100%",
        zIndex: 0, pointerEvents: "none",
      }}
    />
  )
}
