import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const steps = ['Drawing the grid', 'Placing components', 'Loading styles', 'Rendering']

export default function Loader({ onDone }) {
  const [n, setN] = useState(0)
  const [exit, setExit] = useState(false)

  useEffect(() => {
    let raf
    const start = performance.now()
    const dur = 1700
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setExit(true), 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const step = steps[Math.min(steps.length - 1, Math.floor(n / 26))]

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!exit && (
        <motion.div
          className="loader"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="loader-grid" />
          <div className="loader-box">
            <motion.div className="loader-frame" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
            <div className="loader-name">Parth Patel</div>
            <div className="loader-row">
              <span>{step}…</span>
              <span>{String(n).padStart(3, '0')}%</span>
            </div>
            <div className="loader-bar"><span style={{ width: n + '%' }} /></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
