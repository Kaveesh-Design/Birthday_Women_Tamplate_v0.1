import { useState, useRef } from 'react'
import {
  MotionConfig,
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Sparkles, ArrowDown, RotateCcw } from 'lucide-react'
import BirthdayIntro from './components/BirthdayIntro'
import MusicPlayer from './components/MusicPlayer'
import Countdown from './components/Countdown'
import EventDetails from './components/EventDetails'
import { invitationData } from './data/invitationData'
import './App.css'

function HeroSection() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Subtle parallax depth on scroll
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  return (
    <header className="hero-section" ref={heroRef} id="top">
      <div className="hero-ambient" aria-hidden="true">
        <motion.div className="hero-blob hero-blob-blush" style={{ scale: haloScale }} />
        <motion.div className="hero-blob hero-blob-lavender" style={{ scale: haloScale }} />
        <div className="hero-blob hero-blob-gold" />
      </div>

      {/* Subtle top header nav */}
      <nav className="top-nav" aria-label="Invitation sections">
        <a href="#top" className="nav-monogram">
          {invitationData.celebrant.shortName}
          <span className="monogram-dot">&middot;</span>
          {invitationData.celebrant.age}
        </a>
        <div className="nav-links">
          <a href="#message">Message</a>
          <a href="#countdown">Countdown</a>
          <a href="#details" className="nav-rsvp-pill">
            Details
          </a>
        </div>
      </nav>

      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-script-label">{invitationData.celebrant.tagline}</span>

          <div className="hero-age-badge">
            <Sparkles size={13} strokeWidth={1.7} />
            <span>Celebrating {invitationData.celebrant.ageLabel} Birthday</span>
          </div>

          <h1 className="hero-name">{invitationData.celebrant.name}</h1>

          <p className="hero-subtitle">{invitationData.celebrant.subtitle}</p>

          <div className="hero-date-strip">
            <span className="hero-date-line" aria-hidden="true" />
            <div className="hero-date-content">
              <strong>{invitationData.displayDate}</strong>
              <span>{invitationData.displayTime}</span>
            </div>
            <span className="hero-date-line" aria-hidden="true" />
          </div>

          <div className="hero-cta-row">
            <a href="#details" className="btn-primary-gold">
              The Details
            </a>
            <a href="#countdown" className="btn-secondary-gold">
              Countdown
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-portrait-column"
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.95, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-arch-frame">
            <div className="portrait-gold-outline" aria-hidden="true" />
            <div className="portrait-image-wrap">
              <img
                src={invitationData.celebrant.portrait}
                alt={invitationData.celebrant.portraitAlt}
              />
            </div>
            <div className="portrait-age-seal" aria-hidden="true">
              <span className="seal-num">{invitationData.celebrant.age}</span>
              <span className="seal-text">YEARS</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#message"
        className="scroll-cue"
        aria-label="Scroll to birthday message"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <span>Scroll to explore</span>
        <ArrowDown size={15} strokeWidth={1.6} />
      </motion.a>
    </header>
  )
}

export default function App() {
  const [introOpen, setIntroOpen] = useState(true)
  const [musicTrigger, setMusicTrigger] = useState(false)

  const handleFirstInteract = () => {
    setMusicTrigger(true)
  }

  const handleOpenComplete = () => {
    setIntroOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleReplayIntro = () => {
    setIntroOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <AnimatePresence mode="wait">
          {introOpen && (
            <BirthdayIntro
              key="birthday-intro"
              onFirstInteract={handleFirstInteract}
              onOpenComplete={handleOpenComplete}
            />
          )}
        </AnimatePresence>

        {!introOpen && (
          <motion.main
            className="invitation-main"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroSection />

            {/* Birthday Message Section */}
            <section className="section message-section" id="message">
              <div className="container">
                <motion.div
                  className="message-card"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="message-ornament" aria-hidden="true">
                    <span className="ornament-line" />
                    <Sparkles size={16} strokeWidth={1.5} />
                    <span className="ornament-line" />
                  </div>
                  <span className="section-eyebrow">{invitationData.message.eyebrow}</span>
                  <blockquote className="message-quote">
                    &ldquo;{invitationData.message.quote}&rdquo;
                  </blockquote>
                  <p className="message-body">{invitationData.message.body}</p>
                  <p className="message-signature">{invitationData.message.signature}</p>
                </motion.div>
              </div>
            </section>

            {/* Live Countdown */}
            <Countdown
              targetISO={invitationData.eventDateISO}
              celebrantName={invitationData.celebrant.shortName}
            />

            {/* Event Details & Timeline */}
            <EventDetails />

            {/* Subtle Brand Footer */}
            <footer className="site-footer">
              <div className="container footer-inner">
                <button
                  type="button"
                  className="replay-intro-btn"
                  onClick={handleReplayIntro}
                >
                  <RotateCcw size={13} strokeWidth={1.7} />
                  <span>Replay Cake Surprise</span>
                </button>

                <div className="footer-divider" aria-hidden="true" />

                <p className="footer-brand">
                  Crafted with love by <strong>{invitationData.brandName}</strong>
                </p>
                <p className="footer-sub">Bespoke Digital Invitations &amp; Celebrations</p>
              </div>
            </footer>
          </motion.main>
        )}

        {/* Persistent Floating Music Player */}
        <MusicPlayer shouldStart={musicTrigger} visible={!introOpen} />
      </div>
    </MotionConfig>
  )
}
