import { motion } from 'framer-motion'

// A small, hand-drawn (CSS) preview of a site, in each project's own colours.
// `build` animates the blocks from dashed outlines into the finished design.
export default function ProjectMock({ theme, name, build = false }) {
  const { bg, ink, accent, layout } = theme
  const box = (i) => ({
    initial: build ? { opacity: 0, scale: 0.96 } : false,
    animate: { opacity: 1, scale: 1 },
    transition: { delay: build ? 0.15 + i * 0.09 : 0, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  })
  const B = ({ i = 0, className = '', style, children }) => (
    <motion.div className={'pm-b ' + className} style={style} {...box(i)}>{children}</motion.div>
  )

  return (
    <div className="pm" style={{ '--pm-bg': bg, '--pm-ink': ink, '--pm-ac': accent }}>
      <B i={0} className="pm-nav">
        <span className="pm-logo">{name}</span>
        <span className="pm-links"><i /><i /><i /><i /></span>
      </B>

      {layout === 'product' && (
        <div className="pm-split">
          <div>
            <B i={1} className="pm-h">Breathe clean air</B>
            <B i={2} className="pm-p" />
            <B i={3} className="pm-cta">Shop now</B>
          </div>
          <B i={4} className="pm-device"><span /><span /><span /></B>
        </div>
      )}

      {layout === 'corporate' && (
        <>
          <B i={1} className="pm-hero-dark">
            <span className="pm-h">Built for global trade</span>
            <span className="pm-line" />
          </B>
          <div className="pm-cols3">
            {[0, 1, 2].map((k) => <B key={k} i={2 + k} className="pm-card"><b /><span /></B>)}
          </div>
        </>
      )}

      {layout === 'crm' && (
        <div className="pm-crm">
          <B i={1} className="pm-side"><i /><i /><i /><i /><i /></B>
          <div className="pm-crm-main">
            <div className="pm-kpis">
              {[0, 1, 2].map((k) => <B key={k} i={2 + k} className="pm-kpi"><b /><span /></B>)}
            </div>
            <B i={5} className="pm-chart">
              {[40, 65, 50, 80, 60, 92, 74].map((h, k) => <span key={k} style={{ height: h + '%' }} />)}
            </B>
          </div>
        </div>
      )}

      {layout === 'catalog' && (
        <>
          <B i={1} className="pm-h pm-h-sm">Cables & wires</B>
          <div className="pm-grid4">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
              <B key={k} i={2 + k * 0.5} className="pm-prod"><span className="pm-coil" /><b /></B>
            ))}
          </div>
        </>
      )}

      {layout === 'form' && (
        <div className="pm-split">
          <div>
            <B i={1} className="pm-h">Win the right tenders</B>
            <B i={2} className="pm-p" />
            <B i={3} className="pm-wa">WhatsApp us</B>
          </div>
          <B i={4} className="pm-form"><i /><i /><i /><em>Send enquiry</em></B>
        </div>
      )}
    </div>
  )
}
