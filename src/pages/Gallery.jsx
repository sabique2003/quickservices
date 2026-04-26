import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
    {children}
  </motion.div>
)

const galleryItems = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=75',
    caption: 'Shell & Tube Heat Exchanger',
    category: 'Products',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1565689513867-3c5c5e5e5a4c?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1565689513867-3c5c5e5e5a4c?w=500&q=75',
    caption: 'Industrial Fabrication',
    category: 'Facility',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=500&q=75',
    caption: 'Precision Welding Works',
    category: 'Process',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&q=75',
    caption: 'Process Plant Installation',
    category: 'Projects',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1544986581-efac024faf62?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1544986581-efac024faf62?w=500&q=75',
    caption: 'Oil Cooler Assembly',
    category: 'Products',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1631700611307-37dbcb89ef7e?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1631700611307-37dbcb89ef7e?w=500&q=75',
    caption: 'Cooling Tower Systems',
    category: 'Products',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=75',
    caption: 'Industrial Electronics & Control',
    category: 'Process',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&q=75',
    caption: 'Marine Heat Exchanger',
    category: 'Products',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=500&q=75',
    caption: 'Technical Inspection',
    category: 'Process',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&q=75',
    caption: 'Modern Manufacturing Facility',
    category: 'Facility',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=500&q=75',
    caption: 'Project Site Commissioning',
    category: 'Projects',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=75',
    caption: 'Chemical Process Equipment',
    category: 'Projects',
  },
]

const cats = ['All', 'Products', 'Facility', 'Process', 'Projects']

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeFilter === 'All' ? galleryItems : galleryItems.filter(g => g.category === activeFilter)
  const currentIndex = lightbox !== null ? filtered.findIndex(g => g.id === lightbox.id) : -1

  const goNext = () => {
    if (currentIndex < filtered.length - 1) setLightbox(filtered[currentIndex + 1])
  }
  const goPrev = () => {
    if (currentIndex > 0) setLightbox(filtered[currentIndex - 1])
  }

  return (
    <PageMotion>
      <PageBanner
        title="Project Gallery"
        breadcrumb="Gallery"
        bgImage="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1400&q=80"
      />

      <section className="section-dark">
        <div className="container">
          <div className="text-center mb-5">
            <SectionHeading
              label="Our Work"
              title="Products & Projects"
              subtitle="A visual showcase of heat exchangers, installation projects, and manufacturing excellence."
              center
            />
          </div>

          {/* Filter */}
          <div className="d-flex flex-wrap gap-2 justify-content-center mb-5">
            {cats.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={activeFilter === cat ? 'btn-gold' : 'btn-outline-gold'}
                style={{ fontSize: '0.82rem', padding: '10px 22px' }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="row g-3"
            >
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="col-6 col-md-4 col-lg-3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <div
                    className="gallery-item"
                    onClick={() => setLightbox(item)}
                    style={{ border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <img src={item.thumb} alt={item.caption} loading="lazy" />
                    <div className="gallery-overlay">
                      <div>
                        <span className="font-condensed text-uppercase" style={{ color: 'var(--gold)', fontSize: '0.7rem', letterSpacing: '0.12em', fontWeight: 700 }}>
                          {item.category}
                        </span>
                        <p style={{ color: 'var(--white)', fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '0.95rem', margin: '0.25rem 0 0', letterSpacing: '0.02em' }}>
                          {item.caption}
                        </p>
                      </div>
                      <i className="bi bi-zoom-in ms-auto" style={{ color: 'var(--gold)', fontSize: '1.2rem', alignSelf: 'center' }} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={e => { if (e.target === e.currentTarget) setLightbox(null) }}
          >
            {/* Close */}
            <button className="lightbox-close" onClick={() => setLightbox(null)}>
              <i className="bi bi-x-lg" />
            </button>

            {/* Prev */}
            {currentIndex > 0 && (
              <button onClick={goPrev} style={{
                position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                width: 48, height: 48, background: 'rgba(255,255,255,0.1)', border: 'none',
                color: 'white', fontSize: '1.3rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s'
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--gold)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              >
                <i className="bi bi-chevron-left" />
              </button>
            )}

            {/* Image */}
            <motion.div
              key={lightbox.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              style={{ textAlign: 'center' }}
            >
              <img src={lightbox.src} alt={lightbox.caption} className="lightbox-img" />
              <div style={{
                marginTop: '1rem',
                textAlign: 'center',
                color: 'rgba(255,255,255,0.8)',
                fontFamily: 'Barlow Condensed',
                fontSize: '0.95rem',
                letterSpacing: '0.05em'
              }}>
                <span style={{ color: 'var(--gold)', marginRight: '0.5rem', textTransform: 'uppercase', fontSize: '0.78rem' }}>{lightbox.category}</span>
                — {lightbox.caption}
              </div>
            </motion.div>

            {/* Next */}
            {currentIndex < filtered.length - 1 && (
              <button onClick={goNext} style={{
                position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                width: 48, height: 48, background: 'rgba(255,255,255,0.1)', border: 'none',
                color: 'white', fontSize: '1.3rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s'
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--gold)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              >
                <i className="bi bi-chevron-right" />
              </button>
            )}

            {/* Counter */}
            <div style={{
              position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
              color: 'rgba(255,255,255,0.4)', fontFamily: 'Barlow Condensed', fontSize: '0.82rem', letterSpacing: '0.1em'
            }}>
              {currentIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageMotion>
  )
}
