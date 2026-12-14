import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { experience } from '../data.js'
import { SectionHead } from './Reveal.jsx'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section className="sec exp" id="experience">
      <div className="wrap">
        <SectionHead tag="Experience" title="Where I've been building." />
        <div className="tl" ref={ref}>
          <div className="tl-line"><motion.span style={{ scaleY: fill }} /></div>
          {experience.map((e, i) => (
            <motion.article
              key={e.company}
              className="tl-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={'tl-dot' + (e.current ? ' is-live' : '')} />
              <div className="tl-meta">
                <span className="tl-period">{e.period}</span>
                {e.current && <span className="badge">Current role</span>}
              </div>
              <div className="tl-body">
                <h3>{e.role}</h3>
                <p className="tl-co">{e.company}</p>
                <ul>
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
