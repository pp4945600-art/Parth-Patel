import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

const GLYPHS = '!<>-_\\/[]{}=+*^?#ABCDEFGHJKLMNPQRSTUVWXYZ0123456789'

// Text that "decodes" from random characters — on first view and on hover.
export default function Scramble({ text, className, as: Tag = 'span', hover = true, speed = 28 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [out, setOut] = useState(text)
  const timer = useRef(null)

  const run = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    clearInterval(timer.current)
    let frame = 0
    const total = text.length * 2.2
    timer.current = setInterval(() => {
      frame++
      const done = Math.floor((frame / total) * text.length)
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < done ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join('')
      )
      if (done >= text.length) clearInterval(timer.current)
    }, speed)
  }

  useEffect(() => { if (inView) run() }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearInterval(timer.current), [])

  return (
    <Tag ref={ref} className={className} onMouseEnter={hover ? run : undefined} aria-label={text}>
      <span aria-hidden>{out}</span>
    </Tag>
  )
}
