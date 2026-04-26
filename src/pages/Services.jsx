import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import AnimatedCard from '../components/AnimatedCard'
import CTAButton from '../components/CTAButton'

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
    {children}
  </motion.div>
)

const categories = ['All', 'Manufacturing', 'Services', 'Specialty']

const services = [
  {
    icon: 'thermometer-half',
    title: 'Shell & Tube Heat Exchangers',
    category: 'Manufacturing',
    desc: 'Custom-designed shell and tube heat exchangers for a wide range of industrial fluids, temperatures, and pressures. Available in carbon steel, stainless steel, and exotic alloys.',
    features: ['TEMA standards compliant', 'Single/multi-pass designs', 'Floating head & fixed tube sheet', 'Pressure rating up to 250 bar'],
  },
  {
    icon: 'droplet-half',
    title: 'Oil Coolers & Plant Radiators',
    category: 'Manufacturing',
    desc: 'Precision engineered oil coolers and plant radiators for hydraulic systems, compressors, gearboxes, and industrial machinery across heavy industries.',
    features: ['Compact plate-fin designs', 'High thermal efficiency', 'Custom pressure ratings', 'Marine-grade options'],
  },
  {
    icon: 'arrow-repeat',
    title: 'U-Bundle Heat Exchangers',
    category: 'Manufacturing',
    desc: 'U-tube bundle heat exchangers offering thermal flexibility and ease of cleaning — ideal for dirty fluids, high differential pressure, and thermal expansion applications.',
    features: ['Easy bundle removal', 'Differential expansion tolerance', 'Suitable for high-temperature service', 'Various tube materials'],
  },
  {
    icon: 'filter',
    title: 'Air Dryer Systems',
    category: 'Manufacturing',
    desc: 'Refrigeration-based and desiccant air dryers for compressed air systems — eliminating moisture from pneumatic processes and protecting downstream equipment.',
    features: ['Refrigerant & desiccant types', 'Pressure dew point to -40°C', 'Low pressure drop', 'Automated drain valves'],
  },
  {
    icon: 'wind',
    title: 'Air Coolers & Gas Coolers (CO₂)',
    category: 'Manufacturing',
    desc: 'Finned tube air-cooled heat exchangers and CO₂ gas coolers for refrigeration transcritical systems and industrial process gas cooling applications.',
    features: ['Transcritical CO₂ compatible', 'Aluminium fin / copper tube', 'Variable fan speed control', 'Custom fin spacing'],
  },
  {
    icon: 'droplet',
    title: 'Evaporative Condensers',
    category: 'Manufacturing',
    desc: 'Counter-flow evaporative condensers for industrial ammonia and Freon refrigeration systems — combining water and air cooling for maximum efficiency.',
    features: ['High condensing capacity', 'Low water consumption', 'Galvanized or SS construction', 'Drift eliminator included'],
  },
  {
    icon: 'snow',
    title: 'Air Cooled & Water Cooled Condensers',
    category: 'Manufacturing',
    desc: 'Purpose-built condensers for refrigeration systems — both air-cooled (finned coil) and water-cooled (shell & tube / plate) configurations.',
    features: ['R404A, R134a, R22 compatible', 'Copper or SS tube options', 'Pre-charged units available', 'Compact & modular designs'],
  },
  {
    icon: 'box',
    title: 'Shell & Tube Evaporators & Condensers',
    category: 'Manufacturing',
    desc: 'Shell and tube type evaporators and condensers for refrigeration and process cooling — designed for flooded or dry expansion operation.',
    features: ['Flooded & DX configurations', 'Ammonia & Freon compatible', 'ASME / PED compliant', 'Anti-freeze protection'],
  },
  {
    icon: 'anchor',
    title: 'Marine Coolers & Heat Exchangers',
    category: 'Specialty',
    desc: 'Corrosion-resistant marine coolers for engine cooling, lube oil cooling, and seawater applications aboard ships and offshore platforms.',
    features: ['Naval Brass / Titanium options', 'DNV / BV classification', 'Seawater-resistant coatings', 'Compact marine footprint'],
  },
  {
    icon: 'funnel',
    title: 'Drift Eliminators & Splash Fills',
    category: 'Specialty',
    desc: 'High-efficiency drift eliminators and PVC splash fill media for cooling towers — reducing water loss and improving thermal performance.',
    features: ['PVC & FRP materials', 'Low pressure drop design', 'Easy installation & replacement', 'All cooling tower types'],
  },
  {
    icon: 'cloud-fog',
    title: 'Steam Condensers',
    category: 'Manufacturing',
    desc: 'Surface steam condensers for turbine exhaust and process steam recovery — engineered for power plants, distilleries, and chemical process industries.',
    features: ['High vacuum operation', 'Deaeration built-in', 'Copper / titanium tubes', 'Turbine direct connection'],
  },
  {
    icon: 'layers',
    title: 'Fiberglass Coating & Moldings',
    category: 'Specialty',
    desc: 'Protective fiberglass lining, coating, and custom FRP moldings for heat exchangers, tanks, ducting, and corrosive environments.',
    features: ['ISO graded resins', 'Chemical resistance', 'Custom mold fabrication', 'Repair & refurbishment'],
  },
  {
    icon: 'pipe',
    title: 'Stainless & Mild Steel Pipe Welding',
    category: 'Services',
    desc: 'Expert TIG and MIG welding for SS, MS, and duplex steel piping — fabrication, repair, and installation for process industries.',
    features: ['Certified welders', 'SS 304 / 316 / Duplex', 'RT & UT tested joints', 'Flange & fitting fabrication'],
  },
  {
    icon: 'wrench-adjustable',
    title: 'Installation & Commissioning',
    category: 'Services',
    desc: 'End-to-end project execution from site survey and layout to mechanical installation, piping, and full system commissioning.',
    features: ['Site supervision', 'Alignment & pressure testing', 'System startup & handover', 'As-built documentation'],
  },
  {
    icon: 'tools',
    title: 'Troubleshooting & Repair',
    category: 'Services',
    desc: 'Fast-response field service for heat exchanger failures, leaks, fouling, vibration, and performance degradation — minimizing your downtime.',
    features: ['Emergency response team', 'Tube plugging & replacement', 'Bundle extraction & cleaning', 'Performance analysis'],
  },
  {
    icon: 'clipboard-check',
    title: 'Maintenance & Support',
    category: 'Services',
    desc: 'Planned preventive maintenance programs, Annual Maintenance Contracts (AMC), and 24/7 technical support to maximize equipment lifespan.',
    features: ['AMC contracts', 'Predictive maintenance', 'Spare parts supply', 'Training for plant operators'],
  },
]

export default function Services() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? services : services.filter(s => s.category === active)

  return (
    <PageMotion>
      <PageBanner
        title="Our Services"
        breadcrumb="Services"
        bgImage="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1400&q=80"
      />

      <section className="section-dark industrial-pattern">
        <div className="container">
          {/* Header */}
          <div className="text-center mb-5">
            <SectionHeading
              label="What We Offer"
              title="Full-Spectrum Industrial Engineering"
              subtitle="From precision heat exchanger manufacturing to expert field services — QuickServices delivers complete solutions."
              center
            />
          </div>

          {/* Filter tabs */}
          <div className="d-flex flex-wrap gap-2 justify-content-center mb-5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={active === cat ? 'btn-gold' : 'btn-outline-gold'}
                style={{ fontSize: '0.82rem', padding: '10px 24px' }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="row g-4"
            >
              {filtered.map((svc, i) => (
                <AnimatedCard key={svc.title} index={i} className="col-sm-6 col-lg-4">
                  <div className="qs-card h-100 p-4">
                    <div className="d-flex align-items-start gap-3 mb-3">
                      <div className="service-icon-bg flex-shrink-0" style={{ marginBottom: 0 }}>
                        <i className={`bi bi-${svc.icon}`} />
                      </div>
                      <span className="font-condensed text-uppercase" style={{ color: 'var(--gold)', fontSize: '0.72rem', letterSpacing: '0.12em', fontWeight: 700, paddingTop: '0.3rem' }}>
                        {svc.category}
                      </span>
                    </div>
                    <h5 style={{ color: 'var(--white)', fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.02em', marginBottom: '0.75rem' }}>
                      {svc.title}
                    </h5>
                    <p style={{ color: 'var(--gray-soft)', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1rem' }}>
                      {svc.desc}
                    </p>
                    {/* Features list */}
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem' }}>
                      {svc.features.map(f => (
                        <li key={f} style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', paddingBottom: '0.3rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <i className="bi bi-check2 text-gold" style={{ fontSize: '0.9rem', flexShrink: 0 }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <CTAButton to="/contact" label="Enquire" variant="outline-gold" className="mt-auto" />
                  </div>
                </AnimatedCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Process section */}
      <section className="section-light">
        <div className="container">
          <div className="text-center mb-5">
            <SectionHeading label="How We Work" title="Our Process" center light />
          </div>
          <div className="row g-4">
            {[
              { step: '01', icon: 'chat-dots', title: 'Consultation', desc: 'We start with understanding your process requirements, operating conditions, and project constraints.' },
              { step: '02', icon: 'pencil-square', title: 'Engineering Design', desc: 'Our team develops thermal and mechanical designs, material selection, and fabrication drawings.' },
              { step: '03', icon: 'gear-wide', title: 'Precision Fabrication', desc: 'Manufacturing in our ISO-certified facility with quality checks at every production stage.' },
              { step: '04', icon: 'truck', title: 'Delivery & Installation', desc: 'Safe packaging, timely delivery, and expert commissioning at your site.' },
            ].map((item, i) => (
              <AnimatedCard key={item.step} index={i} className="col-sm-6 col-lg-3">
                <div className="value-card">
                  <div style={{ fontFamily: 'Bebas Neue', fontSize: '3.5rem', color: 'rgba(245,166,35,0.15)', lineHeight: 1, marginBottom: '-0.5rem' }}>
                    {item.step}
                  </div>
                  <div style={{
                    width: 52, height: 52, background: 'rgba(245,166,35,0.08)',
                    border: '1px solid rgba(245,166,35,0.2)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.3rem', color: 'var(--gold)', margin: '0 auto 1rem'
                  }}>
                    <i className={`bi bi-${item.icon}`} />
                  </div>
                  <h6 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.05rem', color: 'var(--charcoal)', marginBottom: '0.5rem' }}>{item.title}</h6>
                  <p style={{ color: '#555', fontSize: '0.87rem', lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--charcoal-2)', padding: '80px 0', borderTop: '1px solid rgba(245,166,35,0.1)' }}>
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="section-title mb-3 text-white">Need a Custom Solution?</h2>
            <p style={{ color: 'var(--gray-soft)', maxWidth: 500, margin: '0 auto 2rem' }}>
              Every project is unique. Contact our engineering team for a tailored design and quote.
            </p>
            <CTAButton to="/contact" label="Request a Quote" variant="gold" icon="envelope" />
          </motion.div>
        </div>
      </section>
    </PageMotion>
  )
}
