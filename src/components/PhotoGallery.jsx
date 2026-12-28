import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { invitationData } from '../data/invitationData'

export default function PhotoGallery() {
  const images = invitationData.gallery
  const [activeIndex, setActiveIndex] = useState(null)

  const closeLightbox = useCallback(() => setActiveIndex(null), [])

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length))
  }, [images.length])

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length))
  }, [images.length])

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, closeLightbox, showPrev, showNext])

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">Cherished Atmosphere</span>
          <h2 className="section-title">Captured Moments</h2>
          <p className="section-lead">
            A glimpse into the glow, blooms, and sweet memories awaiting us.
          </p>
        </motion.div>

        <div className="gallery-editorial-grid">
          {images.map((item, idx) => (
            <motion.button
              type="button"
              key={item.id}
              className={`gallery-item gallery-item-${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-label={`View photo: ${item.caption}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-caption">{item.caption}</span>
                <span className="gallery-expand-icon" aria-hidden="true">
                  <Expand size={15} strokeWidth={1.7} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={images[activeIndex].caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
            >
              <X size={22} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={(e) => {
                e.stopPropagation()
                showPrev()
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={26} />
            </button>

            <motion.div
              key={images[activeIndex].id}
              className="lightbox-frame"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={images[activeIndex].src} alt={images[activeIndex].alt} />
              <div className="lightbox-meta">
                <span>{images[activeIndex].caption}</span>
                <span className="lightbox-count">
                  {activeIndex + 1} / {images.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={(e) => {
                e.stopPropagation()
                showNext()
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
