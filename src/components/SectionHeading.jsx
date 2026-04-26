import { motion } from 'framer-motion'

/**
 * SectionHeading — reusable, animated section title block
 * @param {string} label - small eyebrow label
 * @param {string} title - main heading
 * @param {string} subtitle - optional paragraph below
 * @param {boolean} light - if true, use dark text (for light bg)
 * @param {boolean} center - center-align
 */
export default function SectionHeading({ label, title, subtitle, light = false, center = false }) {
  const textColor = light ? 'var(--charcoal)' : 'var(--white)'
  const subColor = light ? '#444' : 'var(--gray-soft)'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className={center ? 'text-center' : ''}
    >
      {label && (
        <span className="font-condensed text-uppercase text-gold d-block mb-2"
          style={{ letterSpacing: '0.15em', fontSize: '0.85rem', fontWeight: 700 }}>
          {label}
        </span>
      )}
      <div className={`gold-line${center ? ' mx-auto' : '-left'}`} />
      <h2 className="section-title mb-3" style={{ color: textColor }}>{title}</h2>
      {subtitle && (
        <p style={{ color: subColor, maxWidth: center ? 620 : 540, fontSize: '1.02rem', lineHeight: 1.75, margin: center ? '0 auto' : 0 }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
