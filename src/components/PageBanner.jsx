import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function PageBanner({ title, breadcrumb, bgImage }) {
  const bgStyle = bgImage
    ? {
        background: `linear-gradient(135deg, rgba(10,10,10,0.93) 0%, rgba(20,20,20,0.87) 100%), url(${bgImage}) center/cover no-repeat`,
      }
    : {
        background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)',
      }

  return (
    <section
      style={{
        ...bgStyle,
        paddingTop: 160,
        paddingBottom: 80,
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(245,166,35,0.12)',
      }}
    >
      {/* Diagonal accent lines */}
      <div style={{
        position: 'absolute', top: 0, right: 0, width: 300, height: '100%',
        background: 'linear-gradient(135deg, transparent 49.9%, rgba(245,166,35,0.04) 50%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: '10%', width: '80%', height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(245,166,35,0.25), transparent)'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Breadcrumb */}
          <div className="mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--gray-soft)', fontSize: '0.85rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            <Link to="/" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Home</Link>
            {breadcrumb && (
              <>
                <i className="bi bi-chevron-right" style={{ fontSize: '0.7rem' }} />
                <span>{breadcrumb}</span>
              </>
            )}
          </div>
          {/* Gold line */}
          <div className="gold-line-left" />
          {/* Title */}
          <h1 className="display-industrial" style={{ color: 'var(--white)', maxWidth: 700 }}>
            {title}
          </h1>
        </motion.div>
      </div>
    </section>
  )
}
