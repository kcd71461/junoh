import { useRef, useEffect } from 'react'

export function GlassBreak({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const cracks = []
    const cx = canvas.width / 2
    const cy = canvas.height / 2

    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 / 12) * i + Math.random() * 0.3
      const length = 150 + Math.random() * 300
      cracks.push({ x1: cx, y1: cy, x2: cx + Math.cos(angle) * length, y2: cy + Math.sin(angle) * length })
    }

    let progress = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'
      ctx.lineWidth = 2
      cracks.forEach(crack => {
        ctx.beginPath()
        ctx.moveTo(crack.x1, crack.y1)
        ctx.lineTo(crack.x1 + (crack.x2 - crack.x1) * progress, crack.y1 + (crack.y2 - crack.y1) * progress)
        ctx.stroke()
      })
      if (progress < 1) { progress += 0.05; requestAnimationFrame(draw) }
    }
    draw()
    return () => { ctx.clearRect(0, 0, canvas.width, canvas.height) }
  }, [active])

  if (!active) return null

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }} />
}
