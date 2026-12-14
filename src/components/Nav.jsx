import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWire } from '../wire.js'
import Scramble from './Scramble.jsx'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Work', '#work'],
  ['Resume', '#resume'],
  ['Contact', '#contact'],
]

export function WireSwitch() {
  const { wire, setWire } = useWire()
  return (
    <button
      className={'wswitch' + (wire ? ' on' : '')}
      onClick={() => setWire(!wire)}
      aria-pressed={wire}
      title="See this portfolio as a wireframe"
    >
      <span className="wswitch-track"><span className="wswitch-knob" /></span>
      <span className="wswitch-label">{wire ? 'Wireframe' : 'Rendered'}</span>
    </button>
  )
}

export default function Nav({ onCommand }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    links.forEach(([, h]) => {
      const el = document.querySelector(h)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <motion.nav
        className={'nav' + (scrolled ? ' is-scrolled' : '')}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 2.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#top" className="logo" aria-label="Parth Patel — home">
          <span className="logo-mark">PP</span>
          <span className="logo-text">Parth Patel</span>
        </a>
        <ul className="nav-links">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className={active === href ? 'is-active' : ''}>
                <Scramble text={label} />
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button className="cmdk-btn" onClick={onCommand} aria-label="Open command menu" data-cursor="Search">
            <span>⌘</span>K
          </button>
          <WireSwitch />
          <a href="#contact" className="btn btn-small">Hire me</a>
          <button className={'burger' + (open ? ' is-open' : '')} onClick={() => setOpen(!open)} aria-label="Menu">
            <span /><span />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mmenu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {links.map(([label, href], i) => (
              <motion.a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
              >
                {label}
              </motion.a>
            ))}
            <div className="mmenu-foot"><WireSwitch /><button className="btn btn-small btn-light" onClick={() => { setOpen(false); onCommand() }}>Search ⌕</button></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
