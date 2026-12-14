import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { profile, rotatingWords, featured } from '../data.js'
import ProjectMock from './ProjectMock.jsx'
import Magnetic from './Magnetic.jsx'
import GridField from './GridField.jsx'

const ease = [0.22, 1, 0.36, 1]

// The name is set in a variable font: every letter widens and thickens as
// the pointer comes near it. Outlined letters also fill in.
function ReactiveName({ ready }) {
  const letters = useRef([])
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return
    let mx = -9999, my = -9999, raf = 0
    const cur = letters.current.map(() => 0)
    const move = (e) => { mx = e.clientX; my = e.clientY }
    window.addEventListener('pointermove', move, { passive: true })
    const loop = () => {
      raf = requestAnimationFrame(loop)
      letters.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2))
        const target = Math.max(0, 1 - d / 320)
        cur[i] += (target - cur[i]) * 0.14
        const k = cur[i]
        const outline = el.dataset.outline === '1'
        el.style.fontVariationSettings = `"wdth" ${100 + k * 25}, "wght" ${outline ? 500 + k * 400 : 800 + k * 100}`
        if (outline) el.style.color = `rgba(255,255,255,${k * 0.95})`
        el.style.transform = `translateY(${-k * 10}px)`
      })
    }
    loop()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move) }
  }, [])

  let n = 0
  const word = (text, delay, outline) => (
    <span className="split" aria-hidden>
      {text.split('').map((ch, i) => {
        const idx = n++
        return (
          <span className="split-mask" key={i}>
            <motion.span
              className="split-ch"
              initial={{ y: '110%' }}
              animate={ready ? { y: '0%' } : {}}
              transition={{ duration: 1, ease, delay: delay + i * 0.045 }}
            >
              <span className="rn" data-outline={outline ? '1' : '0'} ref={(el) => (letters.current[idx] = el)}>{ch}</span>
            </motion.span>
          </span>
        )
      })}
    </span>
  )
  return (
    <h1 className="hero-name" aria-label={profile.name} data-cursor="Hover me">
      {word(profile.first, 0.25, false)}
      {word(profile.last, 0.5, true)}
    </h1>
  )
}

function Rotator() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % rotatingWords.length), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="rot">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          className="rot-word"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {rotatingWords[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="ltime">{t} IST</span>
}

// Browser window that keeps "building" one featured project after another
function BuildingBrowser() {
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState('')
  const p = featured[i]

  useEffect(() => {
    let k = 0
    setTyped('')
    const type = setInterval(() => {
      k++
      setTyped(p.domain.slice(0, k))
      if (k >= p.domain.length) clearInterval(type)
    }, 45)
    const next = setTimeout(() => setI((v) => (v + 1) % featured.length), 4200)
    return () => { clearInterval(type); clearTimeout(next) }
  }, [i, p.domain])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 })

  return (
    <motion.div
      className="hb-wrap"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => { mx.set(0); my.set(0) }}
    >
      <motion.div className="browser hb" style={{ rotateX: rx, rotateY: ry }} data-cursor="Live build">
        <div className="browser-bar">
          <span className="dots"><i /><i /><i /></span>
          <span className="url">
            <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden><rect x="1" y="5" width="8" height="6" rx="1.5" fill="currentColor" /><path d="M3 5V3.5a2 2 0 0 1 4 0V5" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
            {typed}<span className="caret" />
          </span>
        </div>
        <div className="browser-body">
          <AnimatePresence mode="wait">
            <motion.div
              key={p.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: 'blur(6px)' }}
              transition={{ duration: 0.35 }}
              className="hb-page"
            >
              <ProjectMock theme={p.theme} name={p.name} build />
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="hb-caption">
        <span>Now building</span>
        <b>{p.name}</b>
        <span className="hb-idx">{i + 1} / {featured.length}</span>
      </div>
      <span className="dim dim-w"><i />w: 100%<i /></span>
      <span className="dim dim-h"><i />h: auto<i /></span>
    </motion.div>
  )
}

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])

  return (
    <section className="hero" id="top" ref={ref}>
      <GridField />
      <motion.div className="wrap hero-inner" style={{ y, opacity: fade, scale }}>
        <div className="hero-copy">
          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <span className="pin" /> {profile.location} · <LocalTime />
          </motion.p>

          <ReactiveName ready={ready} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8, ease }}
          >
            <p className="hero-role">{profile.role}</p>
            <p className="hero-line">I design and build <Rotator /></p>
            <div className="hero-ctas">
              <Magnetic><a href="#work" className="btn btn-light">See my work <span className="arr">→</span></a></Magnetic>
              <Magnetic><a href="#contact" className="btn btn-ghost">Get in touch</a></Magnetic>
              <a href="#resume" className="hero-cv">View résumé ↓</a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 60 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.6, duration: 1.1, ease }}
        >
          <BuildingBrowser />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
      >
        <span className="scroll-cue-line" />
        Scroll
      </motion.a>
      <p className="hero-tip">Tip: press <kbd>Ctrl</kbd> <kbd>K</kbd> to jump anywhere</p>
    </section>
  )
}
