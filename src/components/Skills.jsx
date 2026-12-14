import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skills } from '../data.js'
import { SectionHead } from './Reveal.jsx'

export default function Skills() {
  const [tab, setTab] = useState('All')
  const area = useRef(null)
  const groups = ['All', ...skills.map((s) => s.group)]
  const shown = tab === 'All' ? skills : skills.filter((s) => s.group === tab)

  return (
    <section className="sec skills" id="skills" ref={area}>
      <div className="wrap">
        <SectionHead
          tag="Skills"
          title="A full-stack toolbox, used with a designer's eye."
          note="Frontend first — with the backend, database and CMS skills to ship complete, working websites."
        />

        <p className="drag-hint">Psst — every skill below is draggable. Throw one around.</p>
        <div className="tabs" role="tablist">
          {groups.map((g) => (
            <button key={g} role="tab" aria-selected={tab === g} className={'tab' + (tab === g ? ' is-on' : '')} onClick={() => setTab(g)}>
              {tab === g && <motion.span layoutId="tabpill" className="tab-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="tab-t">{g}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="skill-grid">
          <AnimatePresence mode="popLayout">
            {shown.map((s, gi) => (
              <motion.article
                layout
                key={s.group}
                className="skill-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: gi * 0.05, ease: [0.22, 1, 0.36, 1] }}
                data-hover
              >
                <h3>{s.group}</h3>
                <ul>
                  {s.items.map((it, i) => (
                    <motion.li
                      key={it}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.04 }}
                      drag
                      dragConstraints={area}
                      dragSnapToOrigin
                      dragElastic={0.6}
                      dragTransition={{ bounceStiffness: 300, bounceDamping: 14 }}
                      whileDrag={{ scale: 1.25, rotate: i % 2 ? 8 : -8, zIndex: 20 }}
                      whileHover={{ y: -3 }}
                      data-cursor="Drag me"
                    >
                      {it}
                    </motion.li>
                  ))}
                </ul>
                <span className="skill-count">{s.items.length}</span>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
