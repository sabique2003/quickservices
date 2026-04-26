import { useState } from 'react'
import { motion } from 'framer-motion'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import AnimatedCard from '../components/AnimatedCard'

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
    {children}
  </motion.div>
)

const contactInfo = [
  {
    icon: 'geo-alt-fill',
    title: 'Our Location',
    lines: ['QuickServices Industrial Engineering & Services', 'Ernakulam, Kerala, India — 683 104'],
  },
  {
    icon: 'telephone-fill',
    title: 'Phone Numbers',
    lines: ['+91 484 2340 000', '+91 94 4620 4444', '+91 94 4620 5555'],
  },
  {
    icon: 'envelope-fill',
    title: 'Email Address',
    lines: ['info@quickservicesindia.com', 'sales@quickservicesindia.com'],
  },
  {
    icon: 'clock-fill',
    title: 'Business Hours',
    lines: ['Mon – Sat: 9:00 AM – 6:00 PM', 'Sunday: Closed', 'Emergency support available'],
  },
]

const serviceOptions = [
  'Shell & Tube Heat Exchangers',
  'Oil Coolers & Radiators',
  'Air Coolers / Gas Coolers',
  'Evaporative Condensers',
  'Marine Coolers',
  'Maintenance / Repair Services',
  'Fiberglass / FRP Products',
  'Other / General Enquiry',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '', service: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required'
    if (!form.message.trim()) e.message = 'Please describe your requirement'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(err => ({ ...err, [name]: '' }))
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    // Simulate submission
    setTimeout(() => setSubmitted(true), 400)
  }

  return (
    <PageMotion>
      <PageBanner
        title="Contact Us"
        breadcrumb="Contact"
        bgImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=80"
      />

      {/* ── Contact Info Cards ── */}
      <section className="section-darker">
        <div className="container">
          <div className="text-center mb-5">
            <SectionHeading
              label="Reach Us"
              title="Let's Talk Engineering"
              subtitle="Whether you need a custom heat exchanger, technical support, or project consultation — our team is ready."
              center
            />
          </div>
          <div className="row g-4">
            {contactInfo.map((info, i) => (
              <AnimatedCard key={info.title} index={i} className="col-sm-6 col-lg-3">
                <div className="qs-card h-100 p-4">
                  <div className="service-icon-bg mb-3">
                    <i className={`bi bi-${info.icon}`} />
                  </div>
                  <h6 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em', color: 'var(--white)', marginBottom: '0.75rem' }}>
                    {info.title}
                  </h6>
                  {info.lines.map(line => (
                    <p key={line} style={{ color: 'var(--gray-soft)', fontSize: '0.88rem', margin: '0 0 0.3rem', lineHeight: 1.6 }}>
                      {line}
                    </p>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form + Map ── */}
      <section className="section-dark">
        <div className="container">
          <div className="row g-5">
            {/* Form */}
            <div className="col-lg-7">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <SectionHeading
                  label="Send Enquiry"
                  title="Request a Quote"
                  subtitle="Fill out the form and our team will respond within 24 hours with a detailed technical proposal."
                />

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      marginTop: '2rem',
                      padding: '2.5rem',
                      background: 'rgba(245,166,35,0.06)',
                      border: '1px solid rgba(245,166,35,0.25)',
                      textAlign: 'center'
                    }}
                  >
                    <i className="bi bi-check-circle-fill text-gold d-block mb-3" style={{ fontSize: '3rem' }} />
                    <h4 style={{ fontFamily: 'Bebas Neue', fontSize: '1.8rem', color: 'var(--white)', letterSpacing: '0.04em', marginBottom: '0.75rem' }}>
                      Enquiry Received!
                    </h4>
                    <p style={{ color: 'var(--gray-soft)', fontSize: '0.95rem', margin: '0 0 1.5rem' }}>
                      Thank you, {form.name}. Our engineering team will be in touch within 24 hours.
                    </p>
                    <button className="btn-outline-gold" onClick={() => { setSubmitted(false); setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' }) }}>
                      Send Another Enquiry
                    </button>
                  </motion.div>
                ) : (
                  <div style={{ marginTop: '2rem' }}>
                    <div className="row g-3">
                      {/* Name */}
                      <div className="col-sm-6">
                        <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block' }}>
                          Full Name *
                        </label>
                        <input
                          className="qs-input form-control"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                        />
                        {errors.name && <small style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>{errors.name}</small>}
                      </div>
                      {/* Company */}
                      <div className="col-sm-6">
                        <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block' }}>
                          Company Name
                        </label>
                        <input
                          className="qs-input form-control"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Your Company Ltd."
                        />
                      </div>
                      {/* Email */}
                      <div className="col-sm-6">
                        <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block' }}>
                          Email Address *
                        </label>
                        <input
                          className="qs-input form-control"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                        />
                        {errors.email && <small style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>{errors.email}</small>}
                      </div>
                      {/* Phone */}
                      <div className="col-sm-6">
                        <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block' }}>
                          Phone Number
                        </label>
                        <input
                          className="qs-input form-control"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      {/* Service */}
                      <div className="col-12">
                        <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block' }}>
                          Service Required
                        </label>
                        <select
                          className="qs-input form-select"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                        >
                          <option value="">Select a service...</option>
                          {serviceOptions.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      {/* Message */}
                      <div className="col-12">
                        <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block' }}>
                          Your Requirements *
                        </label>
                        <textarea
                          className="qs-input form-control"
                          name="message"
                          rows={5}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Please describe your project, operating conditions, capacity requirements, or any other details..."
                        />
                        {errors.message && <small style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>{errors.message}</small>}
                      </div>
                      {/* Submit */}
                      <div className="col-12 mt-2">
                        <button className="btn-gold" onClick={handleSubmit}>
                          Submit Enquiry <i className="bi bi-send ms-2" />
                        </button>
                        <p style={{ color: 'var(--gray-mid)', fontSize: '0.8rem', marginTop: '0.75rem' }}>
                          <i className="bi bi-shield-lock me-1" />
                          Your information is safe and will never be shared.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Map + contact sidebar */}
            <div className="col-lg-5">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="d-flex flex-column gap-4 h-100"
              >
                {/* Map placeholder */}
                <div className="map-placeholder flex-grow-1" style={{ minHeight: 280 }}>
                  <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <i className="bi bi-geo-alt-fill d-block mb-3" style={{ fontSize: '3rem' }} />
                    <p style={{ fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', color: 'var(--white)', marginBottom: '0.3rem', fontSize: '1.1rem' }}>
                      Ernakulam, Kerala
                    </p>
                    <p style={{ color: 'var(--gray-soft)', fontSize: '0.83rem' }}>India — 683 104</p>
                    <a
                      href="https://maps.google.com/?q=Ernakulam+Kerala+India"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-gold"
                      style={{ fontSize: '0.8rem', marginTop: '1rem', display: 'inline-block' }}
                    >
                      <i className="bi bi-map me-1" /> Get Directions
                    </a>
                  </div>
                </div>

                {/* Quick contact */}
                <div style={{ background: 'var(--charcoal-3)', border: '1px solid rgba(245,166,35,0.1)', padding: '1.5rem' }}>
                  <h6 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', fontSize: '0.88rem' }}>
                    Quick Contact
                  </h6>
                  <a href="tel:+914842340000" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--white)', textDecoration: 'none', marginBottom: '0.85rem', fontSize: '0.92rem' }}>
                    <i className="bi bi-telephone-fill text-gold" />
                    +91 484 2340 000
                  </a>
                  <a href="tel:+919446204444" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--white)', textDecoration: 'none', marginBottom: '0.85rem', fontSize: '0.92rem' }}>
                    <i className="bi bi-phone-fill text-gold" />
                    +91 94 4620 4444
                  </a>
                  <a href="mailto:info@quickservicesindia.com" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--white)', textDecoration: 'none', fontSize: '0.92rem' }}>
                    <i className="bi bi-envelope-fill text-gold" />
                    info@quickservicesindia.com
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)', padding: '70px 0' }}>
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="section-title mb-3" style={{ color: 'var(--charcoal)' }}>
              Trusted by Industry Leaders
            </h2>
            <p style={{ color: 'rgba(15,15,15,0.7)', maxWidth: 500, margin: '0 auto 0.5rem', fontSize: '1rem' }}>
              25+ years of delivering precision-engineered solutions that keep industries running.
            </p>
            <div className="d-flex flex-wrap gap-4 justify-content-center mt-4">
              {['Petrochemical', 'Power Plants', 'Marine', 'Refrigeration', 'Food Processing'].map(ind => (
                <span key={ind} style={{
                  fontFamily: 'Barlow Condensed', fontWeight: 700, textTransform: 'uppercase',
                  letterSpacing: '0.1em', fontSize: '0.82rem', color: 'var(--charcoal)',
                  padding: '6px 16px', border: '1px solid rgba(15,15,15,0.2)', background: 'rgba(255,255,255,0.15)'
                }}>
                  {ind}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageMotion>
  )
}
