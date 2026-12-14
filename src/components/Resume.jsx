import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHead } from './Reveal.jsx'
import Magnetic from './Magnetic.jsx'

// Files live in /public/resume — replace them to update your CV.
const base = import.meta.env.BASE_URL
const PDF = base + 'resume/Parth-Patel-Resume.pdf'
const FILE_NAME = 'Parth-Patel-Resume.pdf'
const pages = [
  { src: base + 'resume/page-1.webp', label: 'Profile & experience' },
  { src: base + 'resume/page-2.webp', label: 'Project portfolio' },
]

const facts = [
  ['Pages', '2'],
  ['Format', 'PDF'],
  ['Updated', '2026'],
]

// A normal link download; inside a Claude artifact preview it uses the
// preview's download feature instead, because plain downloads are blocked there.
async function downloadResume(e) {
  const use = typeof window !== 'undefined' && window.claude && window.claude.use
  if (!use) return // let the <a download> do its job
  e.preventDefault()
  try {
    const dl = await window.claude.use('downloads')
    if (!dl) return window.open(PDF, '_blank')
    const data = await (await fetch(PDF)).blob()
    await dl.save({ filename: FILE_NAME, data })
  } catch { /* viewer declined */ }
}

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
    <path d="M8 1.5v9m0 0L4.5 7M8 10.5 11.5 7M2 13.5h12" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function Viewer({ start, onClose }) {
  const [i, setI] = useState(start)
  const [zoom, setZoom] = useState(false)
  const go = useCallback((d) => setI((v) => Math.min(pages.length - 1, Math.max(0, v + d))), [])

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
    }
  }, [go, onClose])

  return (
    <motion.div
      className="rv"
      role="dialog"
      aria-modal="true"
      aria-label="Resume viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="rv-bar" onClick={(e) => e.stopPropagation()}>
        <div className="rv-tabs">
          {pages.map((p, k) => (
            <button key={k} className={'rv-tab' + (k === i ? ' is-on' : '')} onClick={() => setI(k)}>
              Page {k + 1}<span>{p.label}</span>
            </button>
          ))}
        </div>
        <div className="rv-actions">
          <button className="rv-btn" onClick={() => setZoom(!zoom)} aria-pressed={zoom}>
            {zoom ? 'Fit to screen' : 'Zoom in'}
          </button>
          <a className="rv-btn rv-dl" href={PDF} download={FILE_NAME} onClick={downloadResume}>
            <DownloadIcon /> Download
          </a>
          <button className="rv-close" onClick={onClose} aria-label="Close viewer">✕</button>
        </div>
      </div>

      <div className={'rv-stage' + (zoom ? ' is-zoom' : '')} onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.img
            key={i}
            src={pages[i].src}
            alt={`Resume page ${i + 1} — ${pages[i].label}`}
            className="rv-page"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setZoom(!zoom)}
          />
        </AnimatePresence>
      </div>

      <button className="rv-nav rv-prev" onClick={(e) => { e.stopPropagation(); go(-1) }} disabled={i === 0} aria-label="Previous page">←</button>
      <button className="rv-nav rv-next" onClick={(e) => { e.stopPropagation(); go(1) }} disabled={i === pages.length - 1} aria-label="Next page">→</button>
    </motion.div>
  )
}

export default function Resume() {
  const [open, setOpen] = useState(null)

  return (
    <section className="sec resume" id="resume">
      <div className="wrap resume-grid">
        <div className="resume-copy">
          <SectionHead
            tag="Resume"
            title="The whole story, on two pages."
            note="Skills, experience, education and every project — preview it right here or download the PDF."
          />
          <dl className="resume-facts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <div className="resume-ctas">
            <Magnetic>
              <a className="btn btn-coral" href={PDF} download={FILE_NAME} onClick={downloadResume} data-resume-download data-cursor="Download">
                <DownloadIcon /> Download PDF
              </a>
            </Magnetic>
            <Magnetic>
              <button className="btn btn-outline" onClick={() => setOpen(0)}>Preview resume</button>
            </Magnetic>
          </div>
        </div>

        <div className="papers">
          {pages.map((p, k) => (
            <motion.button
              key={k}
              className={'paper paper-' + (k + 1)}
              data-cursor="Preview"
              onClick={() => setOpen(k)}
              aria-label={`Preview resume page ${k + 1}`}
              initial={{ opacity: 0, y: 80, rotate: k ? 8 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: k ? 5 : -3 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 1, delay: k * 0.15, ease: [0.22, 1, 0.36, 1] }}
              data-hover
            >
              <img src={p.src} alt="" loading="lazy" />
              <span className="paper-tag">Page {k + 1} · {p.label}</span>
            </motion.button>
          ))}
          <span className="papers-hint">Click a page to open it</span>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Viewer start={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  )
}
