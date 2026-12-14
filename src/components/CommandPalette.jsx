import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile, featured } from '../data.js'
import { useWire } from '../wire.js'

const go = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

// A developer-style command menu: Ctrl/⌘ + K, or the "/" key.
export default function CommandPalette({ open, setOpen }) {
  const { wire, setWire } = useWire()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [toast, setToast] = useState('')
  const input = useRef(null)

  const say = (t) => { setToast(t); setTimeout(() => setToast(''), 1800) }

  const commands = useMemo(() => [
    { group: 'Go to', label: 'About', hint: 'Section', run: () => go('#about') },
    { group: 'Go to', label: 'Skills', hint: 'Section', run: () => go('#skills') },
    { group: 'Go to', label: 'Experience', hint: 'Section', run: () => go('#experience') },
    { group: 'Go to', label: 'Featured work', hint: 'Section', run: () => go('#work') },
    { group: 'Go to', label: 'Client websites', hint: 'Section', run: () => go('#clients') },
    { group: 'Go to', label: 'Education', hint: 'Section', run: () => go('#education') },
    { group: 'Go to', label: 'Resume', hint: 'Section', run: () => go('#resume') },
    { group: 'Go to', label: 'Contact', hint: 'Section', run: () => go('#contact') },
    { group: 'Actions', label: 'Copy email address', hint: profile.email, run: async () => {
      try { await navigator.clipboard.writeText(profile.email); say('Email copied') } catch { say(profile.email) }
    } },
    { group: 'Actions', label: 'Download resume (PDF)', hint: 'PDF', run: () => document.querySelector('[data-resume-download]')?.click() },
    { group: 'Actions', label: 'Message on WhatsApp', hint: profile.phone, run: () => { window.location.href = 'https://wa.me/' + profile.phoneRaw.replace('+', '') } },
    { group: 'Actions', label: wire ? 'Switch to rendered view' : 'Switch to wireframe view', hint: 'View', run: () => setWire(!wire) },
    { group: 'Actions', label: 'Back to top', hint: 'Scroll', run: () => go('#top') },
    ...featured.map((f) => ({ group: 'Open a project', label: f.name, hint: f.domain, href: f.url })),
  ], [wire, setWire])

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? commands.filter((c) => (c.label + ' ' + c.hint + ' ' + c.group).toLowerCase().includes(s)) : commands
  }, [q, commands])

  useEffect(() => {
    const key = (e) => {
      const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName)
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen((o) => !o) }
      else if (e.key === '/' && !typing) { e.preventDefault(); setOpen(true) }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [setOpen])

  useEffect(() => {
    if (open) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 30) }
  }, [open])
  useEffect(() => setSel(0), [q])

  const runAt = (k) => {
    const c = list[k]
    if (!c) return
    setOpen(false)
    if (c.href) { window.open(c.href, '_blank', 'noopener') || (window.location.href = c.href); return }
    setTimeout(c.run, 120)
  }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(list.length - 1, s + 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)) }
    if (e.key === 'Enter') { e.preventDefault(); runAt(sel) }
    if (e.key === 'Escape') setOpen(false)
  }

  let lastGroup = ''
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="cmdk-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              className="cmdk"
              role="dialog"
              aria-label="Command menu"
              initial={{ y: -20, scale: 0.97, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -10, scale: 0.98, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cmdk-in">
                <span aria-hidden>⌕</span>
                <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Type a command or search…" aria-label="Search commands" />
                <kbd>Esc</kbd>
              </div>
              <ul className="cmdk-list" role="listbox">
                {list.length === 0 && <li className="cmdk-empty">No match. Try "email", "resume" or a project name.</li>}
                {list.map((c, k) => {
                  const head = c.group !== lastGroup ? (lastGroup = c.group) : null
                  return (
                    <li key={c.group + c.label}>
                      {head && <p className="cmdk-group">{head}</p>}
                      <button
                        className={'cmdk-item' + (k === sel ? ' is-sel' : '')}
                        onMouseMove={() => setSel(k)}
                        onClick={() => runAt(k)}
                        role="option"
                        aria-selected={k === sel}
                      >
                        <span>{c.label}</span>
                        <small>{c.hint}</small>
                        {k === sel && <motion.i layoutId="cmdk-hl" className="cmdk-hl" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                      </button>
                    </li>
                  )
                })}
              </ul>
              <div className="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> run</span><span><kbd>Ctrl</kbd><kbd>K</kbd> toggle</span></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div className="toast" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>{toast}</motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
