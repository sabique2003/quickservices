import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Footer() {
  const services = [
    'Shell & Tube Heat Exchangers',
    'Oil Coolers & Plant Radiators',
    'Air Coolers and Gas Coolers',
    'Evaporative Condensers',
    'Marine Coolers',
    'Drift Eliminators',
  ]

  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/services', label: 'Services' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <footer className="qs-footer">
      <div className="container">
        <div className="row g-5">
          {/* Brand col */}
          <div className="col-lg-4">
            <div className="footer-logo mb-3">
              Quick<span>Services</span>
            </div>
            <p style={{ color: 'var(--gray-soft)', fontSize: '0.9rem', lineHeight: 1.8, maxWidth: 300 }}>
              Premium industrial engineering solutions — heat exchangers, coolers, and complete fabrication services built with precision and trust.
            </p>
            <div className="d-flex gap-3 mt-4">
              {['linkedin', 'facebook-f', 'envelope'].map(icon => (
                <a
                  key={icon}
                  href="#"
                  style={{
                    width: 38, height: 38,
                    background: 'rgba(245,166,35,0.08)',
                    border: '1px solid rgba(245,166,35,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--gold)',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                    fontSize: '0.9rem'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = 'var(--charcoal)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,166,35,0.08)'; e.currentTarget.style.color = 'var(--gold)' }}
                >
                  <i className={`bi bi-${icon}`} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="col-sm-6 col-lg-2">
            <h6 className="font-condensed text-uppercase text-gold mb-3" style={{ letterSpacing: '0.1em', fontWeight: 700 }}>Quick Links</h6>
            {links.map(({ to, label }) => (
              <Link to={to} key={to} className="footer-link">
                <i className="bi bi-chevron-right me-1" style={{ fontSize: '0.7rem' }} />
                {label}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div className="col-sm-6 col-lg-3">
            <h6 className="font-condensed text-uppercase text-gold mb-3" style={{ letterSpacing: '0.1em', fontWeight: 700 }}>Our Services</h6>
            {services.map(s => (
              <Link to="/services" key={s} className="footer-link">
                <i className="bi bi-chevron-right me-1" style={{ fontSize: '0.7rem' }} />
                {s}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="col-lg-3">
            <h6 className="font-condensed text-uppercase text-gold mb-3" style={{ letterSpacing: '0.1em', fontWeight: 700 }}>Contact Us</h6>
            {[
              { icon: 'geo-alt', text: 'Ernakulam, Kerala, India — 683 104' },
              { icon: 'telephone', text: '+91 484 2340 000 / +91 94 4620 4444' },
              { icon: 'envelope', text: 'info@quickservicesindia.com' },
            ].map(({ icon, text }) => (
              <div key={icon} className="d-flex gap-2 mb-3 align-items-start">
                <i className={`bi bi-${icon} text-gold mt-1`} style={{ fontSize: '0.9rem', flexShrink: 0 }} />
                <span style={{ color: 'var(--gray-soft)', fontSize: '0.88rem', lineHeight: 1.6 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
          <p style={{ color: 'var(--gray-mid)', fontSize: '0.82rem', margin: 0 }}>
            © {new Date().getFullYear()} QuickServices Industrial Engineering & Services. All rights reserved.
          </p>
          <p style={{ color: 'var(--gray-mid)', fontSize: '0.82rem', margin: 0 }}>
            Designed for precision. Built for industry.
          </p>
        </div>
      </div>
    </footer>
  )
}
