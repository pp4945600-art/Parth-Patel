import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, animate } from 'framer-motion'
import { profile, stats } from '../data.js'
import { SectionHead } from './Reveal.jsx'

// Each word lights up as the paragraph scrolls through the screen
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return <motion.span style={{ opacity }} className="sw">{children} </motion.span>
}

function ScrollText({ text }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className="about-big">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  )
}

function Counter({ value, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setV })
    return () => c.stop()
  }, [inView, value])
  return <span ref={ref}>{v.toFixed(decimals)}</span>
}

export default function About() {
  return (
    <section className="sec about" id="about">
      <div className="wrap">
        <SectionHead tag="About" title="Design that works as hard as the business behind it." />
        <div className="about-grid">
          <ScrollText text={profile.summary} />
          <aside className="about-side">
            <div className="about-card" data-hover>
              <div className="avatar" aria-hidden>PP</div>
              <dl>
                <div><dt>Based in</dt><dd>{profile.location}</dd></div>
                <div><dt>Currently</dt><dd>Web Designer at Techno Mantra</dd></div>
                <div><dt>Studying</dt><dd>B.Tech CSE (AI), ITM (SLS) Baroda University</dd></div>
                <div><dt>Speaks</dt><dd>{profile.languages.join(' · ')}</dd></div>
              </dl>
            </div>
          </aside>
        </div>

        <div className="stats">
          {stats.map((s, i) => (
            <motion.div
              className="stat"
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="stat-n"><Counter value={s.value} decimals={s.decimals} />{s.suffix}</span>
              <span className="stat-l">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
