import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1800
    const step = 16
    const increment = target / (duration / step)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, step)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref} className="stat-number">{count.toLocaleString()}{suffix}</span>
}

const stats = [
  { value: 25, suffix: '+', label: 'Years of Excellence', icon: 'award' },
  { value: 500, suffix: '+', label: 'Projects Delivered', icon: 'gear' },
  { value: 200, suffix: '+', label: 'Satisfied Clients', icon: 'people' },
  { value: 15, suffix: '+', label: 'Countries Served', icon: 'globe2' },
]

export default function StatsSection() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #111 0%, #1a1a1a 100%)',
      borderTop: '1px solid rgba(245,166,35,0.12)',
      borderBottom: '1px solid rgba(245,166,35,0.12)',
      padding: '70px 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(245,166,35,0.04) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container">
        <div className="row g-4 g-lg-0">
          {stats.map(({ value, suffix, label, icon }, i) => (
            <motion.div
              key={label}
              className="col-6 col-lg-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            >
              <div className={`text-center px-3 ${i < 3 ? 'border-end-lg' : ''}`}
                style={{ borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                <i className={`bi bi-${icon} text-gold d-block mb-2`} style={{ fontSize: '1.6rem' }} />
                <Counter target={value} suffix={suffix} />
                <p className="font-condensed text-uppercase mt-2 mb-0"
                  style={{ color: 'var(--gray-soft)', letterSpacing: '0.1em', fontSize: '0.82rem', fontWeight: 600 }}>
                  {label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
