import { motion } from 'framer-motion'
import Scramble from './Scramble.jsx'

const ease = [0.22, 1, 0.36, 1]

// Fades + lifts its children into view once, when scrolled to.
export default function Reveal({ children, delay = 0, y = 40, as = 'div', className, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

// Section heading with a blueprint-style annotation line
export function SectionHead({ tag, title, note }) {
  return (
    <header className="shead">
      <Reveal as="p" className="shead-tag" y={16}>
        <span className="shead-tick" />
        <Scramble text={tag} />
      </Reveal>
      <Reveal as="h2" className="shead-title" delay={0.08}>
        {title}
      </Reveal>
      {note && (
        <Reveal as="p" className="shead-note" delay={0.16}>
          {note}
        </Reveal>
      )}
    </header>
  )
}

export { ease }
