export function initStarfield(canvas) {
  const ctx = canvas.getContext('2d')
  let width = 0
  let height = 0
  let dpr = Math.min(window.devicePixelRatio || 1, 2)
  let rafId = null
  const stars = []
  const meteors = []

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function createStars(count = 200) {
    stars.length = 0
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 1.2,
        base: 0.3 + Math.random() * 0.5,
        speed: 0.5 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random() < 0.25 ? 'rgba(174,230,255,1)' : 'rgba(255,255,255,1)'
      })
    }
  }

  function spawnMeteor(ts) {
    const fromLeft = Math.random() < 0.5
    const startX = fromLeft ? -40 : width + 40
    const startY = Math.random() * height * 0.6
    const angle = fromLeft ? (-0.4 + Math.random() * 0.3) : (Math.PI - 0.3 + Math.random() * 0.3)
    const speed = 260 + Math.random() * 120
    const vx = Math.cos(angle) * speed
    const vy = Math.sin(angle) * speed
    const life = 800 + Math.random() * 500
    meteors.push({ x: startX, y: startY, vx, vy, born: ts, life })
  }

  let nextSpawn = 0

  function draw(ts) {
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, width, height)

    // Stars
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i]
      const a = s.base + Math.sin((ts / 1000) * s.speed + s.phase) * 0.3
      ctx.globalAlpha = Math.max(0.3, Math.min(1, a))
      ctx.fillStyle = s.tint
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1

    // Meteors
    if (ts > nextSpawn && meteors.length < 3) {
      spawnMeteor(ts)
      nextSpawn = ts + 2000 + Math.random() * 2000
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i]
      const age = ts - m.born
      const lifeLeft = Math.max(0, m.life - age)
      const alpha = Math.min(1, lifeLeft / m.life) * 0.9
      m.x += m.vx / 60
      m.y += m.vy / 60

      const len = 180
      const mag = Math.hypot(m.vx, m.vy) || 1
      const tx = (m.vx / mag) * len
      const ty = (m.vy / mag) * len

      ctx.globalCompositeOperation = 'screen'
      const grad = ctx.createLinearGradient(m.x, m.y, m.x - tx, m.y - ty)
      grad.addColorStop(0, `rgba(174,230,255,${0.9 * alpha})`)
      grad.addColorStop(1, 'rgba(174,230,255,0)')
      ctx.strokeStyle = grad
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(m.x - tx, m.y - ty)
      ctx.lineTo(m.x, m.y)
      ctx.stroke()

      const head = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 6)
      head.addColorStop(0, `rgba(255,255,255,${0.9 * alpha})`)
      head.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = head
      ctx.beginPath()
      ctx.arc(m.x, m.y, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalCompositeOperation = 'source-over'

      if (lifeLeft <= 0 || m.x < -120 || m.x > width + 120 || m.y < -120 || m.y > height + 120) {
        meteors.splice(i, 1)
      }
    }

    rafId = requestAnimationFrame(draw)
  }

  function onResize() {
    resize()
    createStars(200)
  }

  resize()
  createStars(200)
  rafId = requestAnimationFrame(draw)
  window.addEventListener('resize', onResize)

  return () => {
    if (rafId) cancelAnimationFrame(rafId)
    window.removeEventListener('resize', onResize)
  }
}


