import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { featured } from '../data.js'
import ProjectMock from './ProjectMock.jsx'
import Scramble from './Scramble.jsx'

function useWide() {
  const q = '(min-width: 861px) and (prefers-reduced-motion: no-preference)'
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

function Browser({ p }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 })
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noreferrer"
      className="proj-visual"
      aria-label={`Open ${p.name} website`}
      data-cursor="Open site ↗"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => { mx.set(0); my.set(0) }}
    >
      <motion.div className="browser" style={{ rotateX: rx, rotateY: ry, '--glow': p.theme.accent }}>
        <div className="browser-bar">
          <span className="dots"><i /><i /><i /></span>
          <span className="url">{p.domain}</span>
        </div>
        <div className="browser-body"><ProjectMock theme={p.theme} name={p.name} /></div>
      </motion.div>
    </a>
  )
}

function Panel({ p, i }) {
  return (
    <article className="hpanel">
      <div className="proj-text">
        <p className="proj-kind">
          <span className="hp-num">{i + 1} / {featured.length}</span>
          {p.kind}
          {p.status && <span className="badge badge-warm">{p.status}</span>}
        </p>
        <h3 className="proj-name">{p.name}</h3>
        <p className="proj-desc">{p.desc}</p>
        <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <a className="link-arrow" href={p.url} target="_blank" rel="noreferrer">Visit {p.domain} <span>↗</span></a>
      </div>
      <Browser p={p} />
    </article>
  )
}

// Wide screens: the section pins and the projects travel sideways as you
// scroll down, while the whole band changes to each project's colours.
function HorizontalWork() {
  const pin = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const measure = () => setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [])

  const { scrollYProgress } = useScroll({ target: pin, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })
  const x = useTransform(smooth, (v) => -v * dist)

  // each screen-wide panel has its own colours; the band switches as you arrive
  const n = featured.length + 2
  const bgs = ['#ffffff', ...featured.map((f) => f.theme.bg), '#ffffff']
  const inks = ['#0f1115', ...featured.map((f) => f.theme.ink), '#0f1115']
  const accents = ['#ff5a36', ...featured.map((f) => f.theme.accent), '#ff5a36']

  useMotionValueEvent(smooth, 'change', (v) => setActive(Math.min(n - 1, Math.max(0, Math.round(v * (n - 1))))))

  return (
    <section className="work-h" id="work" ref={pin} style={{ height: `calc(${dist}px + 100vh)`, backgroundColor: bgs[active], color: inks[active], '--hp-ac': accents[active] }}>
      <div className="work-sticky">
        <motion.div className="work-track" ref={track} style={{ x }}>
          <div className="hpanel hp-intro"><div className="hp-inner">
            <p className="shead-tag"><span className="shead-tick" /><Scramble text="Featured work" /></p>
            <h2 className="hp-title">Websites with an <em>engine room.</em></h2>
            <p className="shead-note">Each pairs a front-end I designed with a working back-end — admin panels, CRMs and enquiry flows.</p>
            <p className="hp-hint">Keep scrolling <span>→</span></p>
          </div></div>
          {featured.map((p, i) => <Panel key={p.name} p={p} i={i} />)}
          <div className="hpanel hp-outro"><div className="hp-inner">
            <h2 className="hp-title">Plus fourteen more client sites.</h2>
            <a href="#clients" className="btn btn-small">See them all ↓</a>
            <p className="fine">Previews are illustrations of each site's style, not screenshots.</p>
          </div></div>
        </motion.div>

        <div className="work-hud">
          <div className="hud-dots">
            {Array.from({ length: n }, (_, k) => (
              <span key={k} className={k === active ? 'is-on' : ''} />
            ))}
          </div>
          <div className="hud-bar"><motion.span style={{ scaleX: smooth }} /></div>
        </div>
      </div>
    </section>
  )
}

function StackedWork() {
  return (
    <section className="sec work" id="work">
      <div className="wrap">
        <header className="shead">
          <p className="shead-tag"><span className="shead-tick" /><Scramble text="Featured work" /></p>
          <h2 className="shead-title">Websites with an engine room.</h2>
          <p className="shead-note">Each pairs a front-end I designed with a working back-end — admin panels, CRMs and enquiry flows.</p>
        </header>
        <div className="projs">
          {featured.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Panel p={p} i={i} />
            </motion.div>
          ))}
        </div>
        <p className="fine">Previews are illustrations of each site's style, not screenshots.</p>
      </div>
    </section>
  )
}

export default function Work() {
  return useWide() ? <HorizontalWork /> : <StackedWork />
}
