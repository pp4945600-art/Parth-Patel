import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Blueprint cursor: a dot, a trailing ring and a live x/y readout.
export default function Cursor() {
  const [on, setOn] = useState(false)
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 26 })
  const ry = useSpring(y, { stiffness: 260, damping: 26 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return
    setOn(true)
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setPos({ x: Math.round(e.clientX), y: Math.round(e.clientY) })
      const lab = e.target.closest('[data-cursor]')
      setLabel(lab ? lab.dataset.cursor : '')
      setHover(!!e.target.closest('a, button, [data-hover]'))
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [x, y])

  if (!on) return null
  return (
    <>
      <motion.div className="cur-dot" style={{ x, y }} />
      <motion.div className={'cur-ring' + (hover ? ' is-hover' : '') + (label ? ' has-label' : '')} style={{ x: rx, y: ry }}>
        {label && <span className="cur-label">{label}</span>}
        <span className="cur-xy">
          x{pos.x} · y{pos.y}
        </span>
      </motion.div>
    </>
  )
}
