import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { clients, featured } from '../data.js'

const names = [...featured.map((f) => f.name), ...clients.map((c) => c.name)]
const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

// A strip of client names whose speed follows your scroll speed,
// and whose direction flips when you scroll back up.
function Row({ base, reverse }) {
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(vel, [-1000, 0, 1000], [-5, 0, 5], { clamp: false })
  const skew = useTransform(vel, [-2000, 0, 2000], [8, 0, -8])
  const dir = useRef(reverse ? 1 : -1)
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    const f = factor.get()
    if (f > 0.05) dir.current = reverse ? 1 : -1 // scrolling down
    else if (f < -0.05) dir.current = reverse ? -1 : 1 // scrolling up: flip
    x.set(x.get() + dir.current * base * (delta / 1000) * (1 + Math.abs(f)))
  })

  const items = (reverse ? [...names].reverse() : names).map((n, i) => (
    <span key={i} className="mq-item">{n}<span className="mq-star" aria-hidden>✦</span></span>
  ))
  return (
    <motion.div className="mq-track" style={{ x: pos, skewX: skew }}>
      <div className="mq-row">{items}</div>
      <div className="mq-row" aria-hidden>{items}</div>
    </motion.div>
  )
}

export default function Marquee() {
  return (
    <div className="mq" aria-label="Clients I have built websites for">
      <Row base={2.2} />
      <Row base={2.2} reverse />
    </div>
  )
}
