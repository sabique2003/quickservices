import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import StatsSection from '../components/StatsSection'
import AnimatedCard from '../components/AnimatedCard'
import CTAButton from '../components/CTAButton'

/* ── Page fade transition wrapper ── */
const PageMotion = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
)

/* ── Service highlights for home ── */
const homeServices = [
  { icon: 'thermometer-half', title: 'Shell & Tube Heat Exchangers', desc: 'Custom-fabricated for high-pressure, high-temperature industrial applications.' },
  { icon: 'droplet', title: 'Oil Coolers & Plant Radiators', desc: 'Precision engineered for petrochemical, power, and process industries.' },
  { icon: 'wind', title: 'Air Coolers & Gas Coolers', desc: 'CO₂ and process gas cooling systems built to international standards.' },
  { icon: 'water', title: 'Evaporative Condensers', desc: 'Energy-efficient cooling tower solutions for industrial refrigeration.' },
  { icon: 'anchor', title: 'Marine Coolers', desc: 'Corrosion-resistant heat exchangers designed for maritime environments.' },
  { icon: 'tools', title: 'Maintenance & Support', desc: 'Expert installation, commissioning, troubleshooting, and repair services.' },
]

/* ── Why choose us ── */
const strengths = [
  { icon: 'patch-check', title: '25+ Years Experience', desc: 'Decades of engineering expertise in industrial heat exchange solutions.' },
  { icon: 'award', title: 'Certified Quality', desc: 'ISO-standard manufacturing with rigorous quality control at every step.' },
  { icon: 'lightning-charge', title: 'Fast Turnaround', desc: 'Agile fabrication and delivery to keep your operations running.' },
  { icon: 'headset', title: 'Expert Support', desc: '24/7 technical support and field service teams you can count on.' },
]

export default function Home() {
  return (
    <PageMotion>
      {/* ════ HERO ════ */}
      <section className="hero-bg d-flex align-items-center position-relative" style={{ minHeight: '100vh' }}>
        {/* Animated grid overlay */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: `
            linear-gradient(rgba(245,166,35,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,166,35,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)'
        }} />

        {/* Gold accent bar left */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: '40%' }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            position: 'absolute', left: 0, top: '30%', width: 4,
            background: 'linear-gradient(to bottom, transparent, var(--gold), transparent)',
            zIndex: 1
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row align-items-center">
            <div className="col-lg-8 col-xl-7">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="d-flex align-items-center gap-3 mb-4"
              >
                <div style={{ width: 40, height: 2, background: 'var(--gold)' }} />
                <span className="font-condensed text-uppercase text-gold"
                  style={{ letterSpacing: '0.2em', fontSize: '0.85rem', fontWeight: 700 }}>
                  Industrial Engineering & Services
                </span>
              </motion.div>

              {/* Main headline */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="display-industrial mb-4"
                style={{ color: 'var(--white)' }}
              >
                Engineering
                <br />
                <span className="text-gold gold-glow">Precision.</span>
                <br />
                Industrial
                <br />
                Excellence.
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', maxWidth: 520, lineHeight: 1.8 }}
                className="mb-5"
              >
                QuickServices manufactures and services premium heat exchangers, industrial coolers, and engineered systems trusted by global industries for over 25 years.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="d-flex flex-wrap gap-3"
              >
                <CTAButton to="/services" label="Explore Services" variant="gold" icon="arrow-right-circle" />
                <CTAButton to="/contact" label="Get a Quote" variant="outline-gold" />
              </motion.div>
            </div>

            {/* Right side — floating badges */}
            <div className="col-lg-4 d-none d-lg-flex flex-column gap-3 align-items-end">
              {[
                { num: '25+', label: 'Years' },
                { num: '500+', label: 'Projects' },
                { num: '200+', label: 'Clients' },
              ].map(({ num, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.15, duration: 0.6 }}
                  style={{
                    background: 'rgba(20,20,20,0.8)',
                    border: '1px solid rgba(245,166,35,0.25)',
                    backdropFilter: 'blur(10px)',
                    padding: '1.2rem 1.8rem',
                    textAlign: 'center',
                    minWidth: 130
                  }}
                >
                  <div className="stat-number" style={{ fontSize: '2.4rem' }}>{num}</div>
                  <div className="font-condensed text-uppercase" style={{ color: 'var(--gray-soft)', fontSize: '0.75rem', letterSpacing: '0.12em' }}>{label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', letterSpacing: '0.1em',
            fontFamily: 'Barlow Condensed', textTransform: 'uppercase'
          }}
        >
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(245,166,35,0.6), transparent)' }}
          />
        </motion.div>
      </section>

      {/* ════ ABOUT PREVIEW ════ */}
      <section className="section-darker" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, right: 0, width: '35%', height: '100%',
          background: 'linear-gradient(135deg, transparent 0%, rgba(245,166,35,0.025) 100%)',
          pointerEvents: 'none'
        }} />
        <div className="container">
          <div className="row align-items-center g-5">
            {/* Image side */}
            <div className="col-lg-5">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                style={{ position: 'relative' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1565689513867-3c5c5e5e5a4c?w=700&q=80"
                  alt="Industrial facility"
                  style={{ width: '100%', display: 'block', filter: 'brightness(0.85)' }}
                />
                {/* Gold frame accent */}
                <div style={{
                  position: 'absolute', bottom: -16, right: -16,
                  width: '65%', height: '65%',
                  border: '2px solid rgba(245,166,35,0.35)',
                  zIndex: -1
                }} />
                {/* Badge */}
                <div style={{
                  position: 'absolute', top: 24, left: -24,
                  background: 'var(--gold)',
                  padding: '1.2rem',
                  textAlign: 'center',
                  minWidth: 90
                }}>
                  <div style={{ fontFamily: 'Bebas Neue', fontSize: '2.4rem', color: 'var(--charcoal)', lineHeight: 1 }}>25</div>
                  <div style={{ fontFamily: 'Barlow Condensed', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'var(--charcoal)', textTransform: 'uppercase', fontWeight: 700 }}>Years of<br/>Excellence</div>
                </div>
              </motion.div>
            </div>

            {/* Text side */}
            <div className="col-lg-7">
              <SectionHeading
                label="Who We Are"
                title="Built on Engineering Trust"
                subtitle="QuickServices Industrial Engineering & Services is a leading manufacturer and service provider of heat transfer equipment, industrial cooling systems, and engineering solutions for demanding environments."
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <p style={{ color: 'var(--gray-soft)', lineHeight: 1.85, marginTop: '1rem', marginBottom: '2rem' }}>
                  From our base in Kerala, India, we serve clients across petrochemical, power, refrigeration, marine, and process industries worldwide — delivering precision-engineered products with uncompromising quality.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <CTAButton to="/about" label="Our Story" variant="gold" />
                  <CTAButton to="/contact" label="Contact Us" variant="outline-gold" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ STATS ════ */}
      <StatsSection />

      {/* ════ SERVICES PREVIEW ════ */}
      <section className="section-dark industrial-pattern">
        <div className="container">
          <div className="row mb-5">
            <div className="col-lg-7">
              <SectionHeading
                label="What We Do"
                title="Industrial Engineering Solutions"
                subtitle="World-class heat exchangers and cooling systems designed and fabricated to the highest standards."
              />
            </div>
            <div className="col-lg-5 d-flex align-items-end justify-content-lg-end mt-4 mt-lg-0">
              <CTAButton to="/services" label="View All Services" variant="outline-gold" icon="arrow-right" />
            </div>
          </div>

          <div className="row g-4">
            {homeServices.map((svc, i) => (
              <AnimatedCard key={svc.title} index={i} className="col-sm-6 col-lg-4">
                <div className="qs-card h-100 p-4">
                  <div className="service-icon-bg mb-3">
                    <i className={`bi bi-${svc.icon}`} />
                  </div>
                  <h5 style={{ color: 'var(--white)', fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.15rem', letterSpacing: '0.02em', marginBottom: '0.75rem' }}>
                    {svc.title}
                  </h5>
                  <p style={{ color: 'var(--gray-soft)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.2rem' }}>
                    {svc.desc}
                  </p>
                  <Link to="/services" style={{
                    color: 'var(--gold)', textDecoration: 'none', fontFamily: 'Barlow Condensed',
                    fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase'
                  }}>
                    Learn More <i className="bi bi-arrow-right ms-1" />
                  </Link>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ════ WHY CHOOSE US ════ */}
      <section className="section-light" style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 4,
          background: 'linear-gradient(90deg, transparent, var(--gold), transparent)'
        }} />
        <div className="container">
          <div className="text-center mb-5">
            <SectionHeading
              label="Why QuickServices"
              title="The Standard for Industrial Excellence"
              subtitle="We combine decades of engineering expertise with modern manufacturing capabilities to deliver solutions that outperform."
              light
              center
            />
          </div>
          <div className="row g-4">
            {strengths.map((s, i) => (
              <AnimatedCard key={s.title} index={i} className="col-sm-6 col-lg-3">
                <div className="value-card">
                  <div style={{
                    width: 60, height: 60, background: 'rgba(245,166,35,0.08)',
                    border: '1px solid rgba(245,166,35,0.2)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.6rem', color: 'var(--gold)', margin: '0 auto 1.2rem'
                  }}>
                    <i className={`bi bi-${s.icon}`} />
                  </div>
                  <h6 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '0.04em', color: 'var(--charcoal)', marginBottom: '0.6rem' }}>
                    {s.title}
                  </h6>
                  <p style={{ color: '#555', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ════ CTA BANNER ════ */}
      <section style={{
        background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)',
        padding: '70px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Diagonal pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(0,0,0,0.04) 20px, rgba(0,0,0,0.04) 21px)',
          pointerEvents: 'none'
        }} />
        <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title mb-3" style={{ color: 'var(--charcoal)' }}>
              Ready to Start Your Project?
            </h2>
            <p style={{ color: 'rgba(15,15,15,0.75)', fontSize: '1.05rem', maxWidth: 500, margin: '0 auto 2rem' }}>
              Speak with our engineering team and get a custom quote for your industrial requirements.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <Link to="/contact" className="btn-outline-white" style={{ borderColor: 'var(--charcoal)', color: 'var(--charcoal)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--charcoal)'; e.currentTarget.style.color = 'var(--gold)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--charcoal)' }}
              >
                Get a Quote <i className="bi bi-arrow-right ms-2" />
              </Link>
              <a href="tel:+914842340000" style={{
                fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.95rem',
                letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--charcoal)',
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none'
              }}>
                <i className="bi bi-telephone" /> +91 484 2340 000
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════ CONTACT PREVIEW ════ */}
      <section className="section-darker">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-5">
              <SectionHeading
                label="Find Us"
                title="Get in Touch"
                subtitle="Our team is ready to assist you with custom engineering solutions, spare parts, and technical support."
              />
              <div className="mt-4 d-flex flex-column gap-3">
                {[
                  { icon: 'geo-alt', text: 'Ernakulam, Kerala, India — 683 104' },
                  { icon: 'telephone', text: '+91 484 2340 000' },
                  { icon: 'envelope', text: 'info@quickservicesindia.com' },
                ].map(({ icon, text }) => (
                  <div key={icon} className="contact-info-card">
                    <i className={`bi bi-${icon} text-gold`} style={{ fontSize: '1.2rem', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: 'var(--gray-soft)', fontSize: '0.9rem' }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-7">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="map-placeholder">
                  <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <i className="bi bi-geo-alt-fill d-block mb-3" style={{ fontSize: '3rem' }} />
                    <p className="font-condensed text-uppercase mb-3" style={{ letterSpacing: '0.1em', color: 'var(--gray-soft)', fontSize: '0.85rem' }}>Ernakulam, Kerala</p>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn-outline-gold" style={{ fontSize: '0.8rem' }}>
                      Open in Maps <i className="bi bi-box-arrow-up-right ms-1" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </PageMotion>
  )
}
