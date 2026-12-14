import { motion } from 'framer-motion'
import { academic, education } from '../data.js'
import { SectionHead } from './Reveal.jsx'

const up = (i) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
})

export default function Learning() {
  return (
    <section className="sec learn" id="education">
      <div className="wrap">
        <SectionHead tag="Education & academic work" title="Still learning — on purpose." />
        <div className="learn-grid">
          <div>
            <h3 className="col-h">Education</h3>
            <ol className="edu">
              {education.map((e, i) => (
                <motion.li key={e.school} {...up(i)} data-hover>
                  <span className="edu-year">{e.period}</span>
                  <div>
                    <h4>{e.school}</h4>
                    <p>{e.course}</p>
                  </div>
                  {e.score && <span className="edu-score">{e.score}</span>}
                </motion.li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="col-h">Academic projects</h3>
            <div className="acad">
              {academic.map((a, i) => (
                <motion.article key={a.name} className="acad-card" {...up(i)} data-hover>
                  <h4>{a.name}</h4>
                  <p>{a.desc}</p>
                  <ul className="chips">{a.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  <span className="badge">Completed</span>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
