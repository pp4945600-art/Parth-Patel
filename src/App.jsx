import { useEffect, useState } from 'react'
import { WireCtx } from './wire.js'
import { motion, useScroll, useSpring } from 'framer-motion'
import Loader from './components/Loader.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Work from './components/Work.jsx'
import Clients from './components/Clients.jsx'
import Learning from './components/Learning.jsx'
import Resume from './components/Resume.jsx'
import CommandPalette from './components/CommandPalette.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [wire, setWire] = useState(true)
  const [cmd, setCmd] = useState(false) // starts as a wireframe, then "renders"
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    if (!loaded) return
    const t = setTimeout(() => setWire(false), 650)
    return () => clearTimeout(t)
  }, [loaded])

  useEffect(() => {
    document.documentElement.classList.toggle('wire', wire)
  }, [wire])

  return (
    <WireCtx.Provider value={{ wire, setWire }}>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Cursor />
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Nav onCommand={() => setCmd(true)} />
      <CommandPalette open={cmd} setOpen={setCmd} />
      <main>
        <Hero ready={loaded} />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Clients />
        <Learning />
        <Resume />
        <Contact />
      </main>
    </WireCtx.Provider>
  )
}
