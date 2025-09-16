import { useEffect, useRef } from 'react'

const AuroraLightBackground = () => {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const stateRef = useRef({ width: 0, height: 0, starsNear: [], starsFar: [], auroras: [], meteors: [], start: 0, prev: 0, nextSpawn: 0 })

  const createStars = (width, height) => {
    const rand = (min, max) => Math.random() * (max - min) + min
    const starsNear = Array.from({ length: 100 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: rand(0.6, 1.4),
      baseAlpha: rand(0.25, 0.6),
      twinkleSpeed: rand(0.6, 1.4),
      phase: Math.random() * Math.PI * 2,
      vx: rand(0.006, 0.012),
      vy: rand(-0.004, 0.004),
      glow: Math.random() < 0.18
    }))
    const starsFar = Array.from({ length: 80 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: rand(0.4, 1.0),
      baseAlpha: rand(0.15, 0.45),
      twinkleSpeed: rand(0.4, 1.0),
      phase: Math.random() * Math.PI * 2,
      vx: rand(-0.006, 0.006),
      vy: rand(-0.003, 0.003),
      glow: Math.random() < 0.1
    }))
    return { starsNear, starsFar }
  }

  const createAuroras = (width, height) => {
    // soft elliptical blobs that overlap to mimic veils (no hard edges)
    const blobs = 6
    const auroras = []
    for (let i = 0; i < blobs; i++) {
      const x = Math.random() * width
      const y = height * (0.15 + Math.random() * 0.45)
      const rx = width * (0.08 + Math.random() * 0.12) // horizontal radius
      const ry = height * (0.18 + Math.random() * 0.22) // vertical radius
      const speed = 0.00005 + Math.random() * 0.00006
      const driftX = (Math.random() * 2 - 1) * 15
      const hue = [170, 195, 150, 210, 240, 265][i % 6] // green/blue/purple hues
      auroras.push({ x, y, rx, ry, speed, driftX, hue, phase: Math.random() * Math.PI * 2 })
    }
    return auroras
  }

  const draw = (ts) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const { width, height, starsNear, starsFar, auroras, meteors, start } = stateRef.current
    const t = (ts - start) || 0
    const prev = stateRef.current.prev || ts
    const dt = Math.min(50, ts - prev) // clamp to avoid jumps
    stateRef.current.prev = ts

    ctx.clearRect(0, 0, width, height)

    // Background gradient to hint at night sky depth
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height)
    bgGrad.addColorStop(0, 'rgba(2, 6, 23, 1)')
    bgGrad.addColorStop(1, 'rgba(3, 7, 18, 1)')
    ctx.fillStyle = bgGrad
    ctx.fillRect(0, 0, width, height)

    // Aurora veils as overlapping feathered ellipses with screen blend
    auroras.forEach((a, idx) => {
      const pulse = 0.85 + Math.sin(t * a.speed + a.phase) * 0.15
      const x = a.x + Math.sin(t * (a.speed * 0.7) + idx) * a.driftX
      const y = a.y + Math.cos(t * (a.speed * 0.5) + idx) * 12
      const rx = a.rx * pulse
      const ry = a.ry * pulse

      ctx.save()
      ctx.translate(x, y)
      ctx.scale(1, ry / rx) // make radial gradient elliptical
      const r = rx
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
      grad.addColorStop(0, `hsla(${a.hue}, 70%, 65%, 0.10)`) // core
      grad.addColorStop(0.5, `hsla(${(a.hue + 25) % 360}, 70%, 60%, 0.08)`)
      grad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.globalCompositeOperation = 'screen'
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(0, 0, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
      ctx.globalCompositeOperation = 'source-over'
    })

    // helper to draw a single star
    const drawStar = (s, layer = 1) => {
      // update drift
      s.x += s.vx * layer
      s.y += s.vy * layer
      if (s.x < 0) s.x += width
      if (s.x > width) s.x -= width
      if (s.y < 0) s.y += height
      if (s.y > height) s.y -= height

      // twinkle
      const alpha = s.baseAlpha + Math.sin(t * 0.002 * s.twinkleSpeed + s.phase) * 0.15

      if (s.glow) {
        const glowGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 18)
        glowGrad.addColorStop(0, 'rgba(56, 189, 248, 0.18)')
        glowGrad.addColorStop(1, 'rgba(56, 189, 248, 0)')
        ctx.fillStyle = glowGrad
        ctx.beginPath()
        ctx.arc(s.x, s.y, 18, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = `rgba(255,255,255,${Math.max(0, Math.min(1, alpha))})`
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fill()
    }

    // far layer first
    starsFar.forEach((s) => drawStar(s, 0.6))
    // near layer
    starsNear.forEach((s) => drawStar(s, 1.0))

    // Subtle shimmering constellations
    const drawConstellation = (points, color, alpha) => {
      ctx.strokeStyle = color
      ctx.lineWidth = 0.6
      ctx.globalAlpha = alpha
      ctx.beginPath()
      for (let i = 0; i < points.length - 1; i++) {
        const [x1, y1] = points[i]
        const [x2, y2] = points[i + 1]
        ctx.moveTo(x1 * width, y1 * height)
        ctx.lineTo(x2 * width, y2 * height)
      }
      ctx.stroke()
      ctx.globalAlpha = 1
    }

    const shimmer = 0.18 + Math.abs(Math.sin(t * 0.0006)) * 0.12
    const color = `rgba(173,216,230,${shimmer})`

    // Orion-like diagonal
    drawConstellation([
      [0.58, 0.28],
      [0.62, 0.35],
      [0.66, 0.31],
      [0.70, 0.36]
    ], color, 1)

    // Cassiopeia W
    drawConstellation([
      [0.18, 0.18],
      [0.22, 0.22],
      [0.26, 0.19],
      [0.30, 0.24],
      [0.34, 0.21]
    ], color, 1)

    // Shooting stars (meteors) — rare and subtle
    const rand = (min, max) => Math.random() * (max - min) + min
    if (!stateRef.current.nextSpawn) stateRef.current.nextSpawn = ts + rand(1000, 2000)
    if (ts >= stateRef.current.nextSpawn && meteors.length < 4) {
      // spawn from a random edge with diagonal trajectory
      const fromEdge = Math.random()
      const fromLeft = fromEdge < 0.5
      const startX = fromLeft ? -40 : width + 40
      const startY = rand(height * 0.02, height * 0.5)
      const angle = fromLeft ? rand(-0.35, 0.25) : rand(Math.PI - 0.25, Math.PI + 0.35)
      const speed = rand(260, 340) // px/s for ~200–400px distance within 0.8–1.2s
      const vx = Math.cos(angle) * speed
      const vy = Math.sin(angle) * speed
      const life = rand(800, 1100) // ms ~0.8–1.1s
      meteors.push({ x: startX, y: startY, vx, vy, life, born: ts })
      stateRef.current.nextSpawn = ts + rand(1000, 2000)
    }

    // update and draw meteors
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i]
      const lifeLeft = Math.max(0, m.born + m.life - ts)
      const alpha = Math.min(1, lifeLeft / m.life) * 0.9
      // integrate
      m.x += (m.vx * dt) / 1000
      m.y += (m.vy * dt) / 1000

      // tail vector
      // trail target 180–250 px
      const tailLen = 180 + Math.min(70, speedMag * 0.2)
      const speedMag = Math.hypot(m.vx, m.vy) || 1
      const tx = (m.vx / speedMag) * tailLen
      const ty = (m.vy / speedMag) * tailLen

      ctx.globalCompositeOperation = 'screen'
      // tail
      const lg = ctx.createLinearGradient(m.x, m.y, m.x - tx, m.y - ty)
      lg.addColorStop(0, `rgba(174, 230, 255, ${0.9 * alpha})`)
      lg.addColorStop(1, 'rgba(203, 241, 255, 0)')
      ctx.strokeStyle = lg
      ctx.lineWidth = 3
      ctx.shadowBlur = 12
      ctx.shadowColor = 'rgba(174, 230, 255, 0.8)'
      ctx.beginPath()
      ctx.moveTo(m.x - tx, m.y - ty)
      ctx.lineTo(m.x, m.y)
      ctx.stroke()

      // head glow
      // head radius ~4–6px (use 5.5 avg) with bright core
      const headGrad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 6.5)
      headGrad.addColorStop(0, `rgba(255,255,255, ${0.92 * alpha})`)
      headGrad.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = headGrad
      ctx.beginPath()
      ctx.arc(m.x, m.y, 5.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
      ctx.globalCompositeOperation = 'source-over'

      // cull when offscreen or expired
      if (lifeLeft <= 0 || m.x < -120 || m.x > width + 120 || m.y < -120 || m.y > height + 120) {
        meteors.splice(i, 1)
      }
    }

    animationRef.current = requestAnimationFrame(draw)
  }

  const resize = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    const ctx = canvas.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const { starsNear, starsFar } = createStars(width, height)
    const auroras = createAuroras(width, height)
    stateRef.current = { width, height, starsNear, starsFar, auroras, meteors: [], start: performance.now(), prev: 0, nextSpawn: 0 }
  }

  useEffect(() => {
    resize()
    const onResize = () => resize()
    window.addEventListener('resize', onResize)
    animationRef.current = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener('resize', onResize)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full"/>
  )
}

export default AuroraLightBackground


