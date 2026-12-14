import { useEffect, useRef } from 'react'

// A living blueprint: a dot grid that drifts in a slow wave and is pushed
// away from the pointer, with dots lighting up coral near it.
export default function GridField({ gap = 30, color = '255,255,255', accent = '255,90,54' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, raf = 0, t = 0, visible = true
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

    const size = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(2, window.devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const ro = new ResizeObserver(size)
    ro.observe(canvas)
    size()

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.tx = e.clientX - r.left
      mouse.ty = e.clientY - r.top
    }
    const onLeave = () => { mouse.tx = -9999; mouse.ty = -9999 }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)

    const R = 170 // influence radius
    const draw = () => {
      raf = requestAnimationFrame(draw)
      if (!visible) return
      t += calm ? 0 : 0.012
      mouse.x += (mouse.tx - mouse.x) * 0.12
      mouse.y += (mouse.ty - mouse.y) * 0.12
      ctx.clearRect(0, 0, w, h)
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const wave = Math.sin(x * 0.012 + t) * Math.cos(y * 0.014 + t * 0.8)
          const dx = x - mouse.x, dy = y - mouse.y
          const d = Math.sqrt(dx * dx + dy * dy)
          const k = d < R ? 1 - d / R : 0
          const push = k * k * 22
          const px = x + (d ? (dx / d) * push : 0)
          const py = y + (d ? (dy / d) * push : 0) + wave * 2
          const r = 1 + wave * 0.35 + k * 2.6
          ctx.fillStyle = k > 0.05
            ? `rgba(${accent},${0.35 + k * 0.65})`
            : `rgba(${color},${0.16 + (wave + 1) * 0.07})`
          ctx.beginPath()
          ctx.arc(px, py, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      // crosshair lines through the pointer, like a drafting table
      if (mouse.x > 0 && mouse.x < w) {
        ctx.strokeStyle = `rgba(${color},0.12)`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(mouse.x, 0); ctx.lineTo(mouse.x, h)
        ctx.moveTo(0, mouse.y); ctx.lineTo(w, mouse.y)
        ctx.stroke()
      }
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [gap, color, accent])

  return <canvas ref={ref} className="gridfield" aria-hidden />
}
