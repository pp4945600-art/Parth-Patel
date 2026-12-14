import { useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data.js'
import Magnetic from './Magnetic.jsx'

const ease = [0.22, 1, 0.36, 1]
const line = (i) => ({
  variants: { hide: { y: '105%' }, show: { y: '0%' } },
  transition: { duration: 1, delay: i * 0.12, ease },
})

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard blocked — the address is shown as text anyway */ }
  }
  const year = new Date().getFullYear()

  return (
    <section className="contact" id="contact">
      <div className="hero-grid" aria-hidden />
      <div className="wrap contact-inner">
        <motion.h2 className="contact-title" initial="hide" whileInView="show" viewport={{ once: true }}>
          <span className="mask"><motion.span {...line(0)}>Have a website</motion.span></span>
          <span className="mask"><motion.span {...line(1)}>in mind? <em>Let's build it.</em></motion.span></span>
        </motion.h2>

        <motion.div
          className="contact-mail"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8, ease }}
        >
          <a href={'mailto:' + profile.email} className="mail-big">{profile.email}</a>
          <Magnetic>
            <button className="btn btn-light" onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</button>
          </Magnetic>
        </motion.div>

        <div className="contact-cards">
          {[
            ['Call', profile.phone, 'tel:' + profile.phoneRaw],
            ['WhatsApp', 'Message me', 'https://wa.me/' + profile.phoneRaw.replace('+', '')],
            ['Location', profile.location, null],
          ].map(([k, v, href], i) => (
            <motion.div
              key={k}
              className="c-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease }}
            >
              <span className="c-k">{k}</span>
              {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{v}</a> : <span>{v}</span>}
            </motion.div>
          ))}
        </div>
      </div>

      <footer className="foot wrap">
        <span>© {year} Parth Patel</span>
        <span>Designed & built in React.js</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  )
}
