import { useMemo } from 'react'

const Starfield = ({ count = 400 }) => {
  const stars = useMemo(() => {
    const list = []
    for (let i = 0; i < count; i++) {
      const size = Math.random() * 1.2 + 0.8 // 0.8 - 2px
      const left = Math.random() * 100
      const top = Math.random() * 100
      const opacity = 0.35 + Math.random() * 0.55
      const duration = 4 + Math.random() * 5 // 4-9s
      const delay = Math.random() * 6
      const tint = Math.random() < 0.25 ? 'rgba(174,230,255,1)' : 'rgba(255,255,255,1)'
      list.push({ size, left, top, opacity, duration, delay, tint, id: i })
    }
    return list
  }, [count])

  return (
    <div className="starfield absolute inset-0 -z-10">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            backgroundColor: s.tint,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`
          }}
        />
      ))}
    </div>
  )
}

export default Starfield


