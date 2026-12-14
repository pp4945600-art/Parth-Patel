import { motion } from 'framer-motion'
import { clients } from '../data.js'
import { SectionHead } from './Reveal.jsx'

export default function Clients() {
  return (
    <section className="sec clients" id="clients">
      <div className="wrap">
        <SectionHead
          tag="More client websites"
          title={<>Fourteen more sites, <em>live</em> and working.</>}
          note="Manufacturers, non-profits, real estate, logistics and more — every one designed and built for a real client."
        />
        <ul className="cl-list">
          {clients.map((c, i) => (
            <motion.li
              key={c.domain}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.06 }}
            >
              <a href={'https://' + c.domain} target="_blank" rel="noreferrer" className="cl-row" data-cursor="Visit ↗">
                <span className="cl-name">{c.name}</span>
                <span className="cl-tag" data-d={c.domain}>{c.tag}</span>
                <span className="cl-arrow" aria-hidden>↗</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
