import { motion } from 'framer-motion'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import AnimatedCard from '../components/AnimatedCard'
import StatsSection from '../components/StatsSection'
import CTAButton from '../components/CTAButton'

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
    {children}
  </motion.div>
)

const values = [
  { icon: 'shield-check', title: 'Integrity', desc: 'We operate with full transparency and honesty in every business relationship.' },
  { icon: 'graph-up-arrow', title: 'Excellence', desc: 'Continuous improvement drives our manufacturing processes and service delivery.' },
  { icon: 'lightbulb', title: 'Innovation', desc: 'We invest in modern engineering techniques and R&D to stay ahead of industry needs.' },
  { icon: 'people', title: 'Collaboration', desc: 'We treat every client challenge as our own and work as a unified team.' },
  { icon: 'globe2', title: 'Global Reach', desc: 'Serving industries across Asia, the Middle East, Europe, and beyond.' },
  { icon: 'recycle', title: 'Sustainability', desc: 'Designing energy-efficient systems that reduce environmental impact.' },
]

const timeline = [
  { year: '1999', event: 'Company founded in Ernakulam, Kerala, with a small fabrication workshop.' },
  { year: '2004', event: 'Expanded into full-scale heat exchanger manufacturing; first export order fulfilled.' },
  { year: '2009', event: 'Received ISO certification; opened dedicated R&D and testing facility.' },
  { year: '2014', event: 'Entered marine and offshore sector; secured contracts across Middle East.' },
  { year: '2019', event: 'Celebrated 20 years; launched advanced fiberglass composite product line.' },
  { year: '2024', event: 'Serving 200+ clients globally with a full-service engineering team.' },
]

const team = [
  { name: 'Managing Director', title: 'Engineering Leadership', initial: 'MD' },
  { name: 'Chief Engineer', title: 'Heat Transfer & Design', initial: 'CE' },
  { name: 'Quality Manager', title: 'ISO & Process Control', initial: 'QM' },
  { name: 'Projects Lead', title: 'Client & Field Operations', initial: 'PL' },
]

export default function About() {
  return (
    <PageMotion>
      <PageBanner
        title="About QuickServices"
        breadcrumb="About"
        bgImage="https://images.unsplash.com/photo-1565689513867-3c5c5e5e5a4c?w=1400&q=80"
      />

      {/* ── Introduction ── */}
      <section className="section-dark">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <SectionHeading
                label="Our Identity"
                title="Who We Are"
                subtitle="QuickServices Industrial Engineering & Services is a premier manufacturer and solution provider in the heat transfer and industrial cooling industry."
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <p style={{ color: 'var(--gray-soft)', lineHeight: 1.85, marginTop: '1rem', marginBottom: '1rem' }}>
                  Founded in 1999 in Ernakulam, Kerala, we have grown into a trusted name serving petrochemical, power generation, refrigeration, food processing, marine, and offshore industries across the globe.
                </p>
                <p style={{ color: 'var(--gray-soft)', lineHeight: 1.85 }}>
                  Our manufacturing facility combines state-of-the-art CNC machinery with skilled engineering talent and strict quality protocols — ensuring every product meets or exceeds international standards.
                </p>
                <div className="mt-4">
                  <CTAButton to="/contact" label="Work With Us" variant="gold" icon="arrow-right" />
                </div>
              </motion.div>
            </div>
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                style={{ position: 'relative' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&q=80"
                  alt="Our facility"
                  style={{ width: '100%', display: 'block', filter: 'brightness(0.85)' }}
                />
                <div style={{
                  position: 'absolute', top: -16, left: -16,
                  width: '40%', height: '40%',
                  border: '2px solid rgba(245,166,35,0.3)',
                  zIndex: -1
                }} />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="section-darker">
        <div className="container">
          <div className="row g-4">
            {[
              {
                icon: 'bullseye',
                title: 'Our Mission',
                text: 'To design, manufacture, and deliver industrial heat transfer equipment and services of the highest quality — empowering our clients with solutions that maximize performance, efficiency, and reliability.'
              },
              {
                icon: 'eye',
                title: 'Our Vision',
                text: 'To be the most trusted engineering partner in the heat exchange industry globally — recognized for innovation, precision, and the integrity we bring to every project and partnership.'
              },
            ].map((item, i) => (
              <AnimatedCard key={item.title} index={i} className="col-md-6">
                <div className="qs-card h-100 p-4 p-lg-5">
                  <div className="service-icon-bg mb-4">
                    <i className={`bi bi-${item.icon}`} />
                  </div>
                  <h3 style={{ fontFamily: 'Bebas Neue', fontSize: '2rem', color: 'var(--white)', marginBottom: '1rem', letterSpacing: '0.04em' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--gray-soft)', lineHeight: 1.85, margin: 0 }}>{item.text}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <StatsSection />

      {/* ── Values ── */}
      <section className="section-dark industrial-pattern">
        <div className="container">
          <div className="text-center mb-5">
            <SectionHeading
              label="What Drives Us"
              title="Our Core Values"
              subtitle="The principles that define how we work, build, and serve — every single day."
              center
            />
          </div>
          <div className="row g-4">
            {values.map((v, i) => (
              <AnimatedCard key={v.title} index={i} className="col-sm-6 col-lg-4">
                <div className="qs-card h-100 p-4 text-center">
                  <div style={{
                    width: 60, height: 60, background: 'rgba(245,166,35,0.08)',
                    border: '1px solid rgba(245,166,35,0.2)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.6rem', color: 'var(--gold)', margin: '0 auto 1.2rem'
                  }}>
                    <i className={`bi bi-${v.icon}`} />
                  </div>
                  <h6 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.04em', color: 'var(--white)', marginBottom: '0.6rem' }}>
                    {v.title}
                  </h6>
                  <p style={{ color: 'var(--gray-soft)', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="section-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mb-5 mb-lg-0">
              <SectionHeading
                label="Our Journey"
                title="25 Years of Progress"
                subtitle="From a small workshop to a global industrial brand — our story is built on passion and precision."
                light
              />
            </div>
            <div className="col-lg-7 offset-lg-1">
              {timeline.map(({ year, event }, i) => (
                <motion.div
                  key={year}
                  className="timeline-item mb-5"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{ '--charcoal': '#333' }}
                >
                  <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.4rem', color: 'var(--gold)', letterSpacing: '0.04em' }}>{year}</span>
                  <p style={{ color: '#444', fontSize: '0.95rem', lineHeight: 1.75, marginTop: '0.3rem' }}>{event}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section-darker">
        <div className="container">
          <div className="text-center mb-5">
            <SectionHeading
              label="The People"
              title="Leadership Team"
              subtitle="Experienced engineers and managers dedicated to delivering excellence."
              center
            />
          </div>
          <div className="row g-4 justify-content-center">
            {team.map((member, i) => (
              <AnimatedCard key={member.name} index={i} className="col-sm-6 col-lg-3">
                <div className="qs-card p-4 text-center">
                  <div style={{
                    width: 80, height: 80, background: 'linear-gradient(135deg, var(--gold), var(--gold-dark))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Bebas Neue', fontSize: '1.6rem', color: 'var(--charcoal)',
                    margin: '0 auto 1rem', letterSpacing: '0.05em'
                  }}>
                    {member.initial}
                  </div>
                  <h6 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, color: 'var(--white)', fontSize: '1rem', letterSpacing: '0.03em' }}>
                    {member.name}
                  </h6>
                  <p style={{ color: 'var(--gold)', fontSize: '0.8rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
                    {member.title}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)', padding: '70px 0' }}>
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="section-title mb-3" style={{ color: 'var(--charcoal)' }}>Partner with QuickServices</h2>
            <p style={{ color: 'rgba(15,15,15,0.7)', maxWidth: 480, margin: '0 auto 2rem', fontSize: '1rem' }}>
              Ready to work with a team that treats your project as a mission?
            </p>
            <CTAButton to="/contact" label="Contact Our Team" variant="outline-white" />
          </motion.div>
        </div>
      </section>
    </PageMotion>
  )
}
