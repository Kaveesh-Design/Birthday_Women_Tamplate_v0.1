import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import AnimatedCake from './AnimatedCake'
import ConfettiEffect from './ConfettiEffect'
import BirthdayTransition from './BirthdayTransition'
import { invitationData } from '../data/invitationData'

const TOTAL_CANDLES = 5

/**
 * Plays a soft, delicate chime when the guest taps the 3D cake.
 */
function playSoftChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})

    const notes = [587.33, 739.99, 880.0, 1174.66]
    notes.forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.1
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 1.15)
    })

    window.setTimeout(() => ctx.close().catch(() => {}), 2200)
  } catch {
    // Gracefully skip if Web Audio is unavailable
  }
}

export default function BirthdayIntro({ onOpenComplete, onFirstInteract }) {
  // 'idle' | 'lighting' | 'celebrating' | 'transitioning'
  const [stage, setStage] = useState('idle')
  const [litCount, setLitCount] = useState(0)
  const timersRef = useRef([])
  const hasStartedRef = useRef(false)

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const handleCakeInteract = () => {
    if (hasStartedRef.current || stage !== 'idle') return
    hasStartedRef.current = true

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    playSoftChime()
    setStage('lighting')

    if (prefersReduced) {
      setLitCount(TOTAL_CANDLES)
      setStage('celebrating')
      if (onFirstInteract) onFirstInteract()
      timersRef.current.push(
        window.setTimeout(() => {
          if (onOpenComplete) onOpenComplete()
        }, 700)
      )
      return
    }

    // Light the 5 3D candles sequentially one by one
    for (let i = 1; i <= TOTAL_CANDLES; i++) {
      timersRef.current.push(
        window.setTimeout(() => {
          setLitCount(i)
        }, 280 + (i - 1) * 350)
      )
    }

    // Magical celebration: golden confetti, rose petals & Happy Birthday song
    const celebrateAt = 280 + TOTAL_CANDLES * 350 + 320
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('celebrating')
        if (onFirstInteract) onFirstInteract()
      }, celebrateAt)
    )

    // Smooth cinematic light fade into the existing invitation
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('transitioning')
      }, celebrateAt + 1700)
    )

    timersRef.current.push(
      window.setTimeout(() => {
        if (onOpenComplete) onOpenComplete()
      }, celebrateAt + 2550)
    )
  }

  return (
    <motion.div
      className="bloom-intro-screen cake-3d-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      {/* Beautiful light pink & white floral background image */}
      <div className="bloom-backdrop" aria-hidden="true">
        <motion.div
          className="bloom-bg-image"
          style={{ backgroundImage: `url('/images/gallery-floral.jpg')` }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 12, ease: 'easeOut' }}
        />
        <div className="bloom-bg-veil" />
        <div className="bloom-wash bloom-wash-blush" />
        <div className="bloom-wash bloom-wash-cream" />
        <div className="bloom-marble-surface" />
      </div>

      {/* Golden confetti celebration once all candles are lit */}
      <ConfettiEffect
        active={stage === 'celebrating' || stage === 'transitioning'}
        originY={0.48}
        intensity="burst"
      />

      {/* Centered 3D Cake Experience */}
      <motion.div
        className="cake-3d-layout"
        animate={
          stage === 'transitioning'
            ? { opacity: 0, scale: 1.03 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="bloom-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="bloom-hairline" />
          {invitationData.brandName}
          <span className="bloom-hairline" />
        </motion.p>

        <motion.h1
          className="bloom-title cake-3d-title"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          Something Beautiful Is Waiting For You
        </motion.h1>

        {/* Interactive 3D Three.js Floral Birthday Cake */}
        <div className="cake-3d-viewport">
          <AnimatedCake
            litCount={litCount}
            stage={stage}
            onCakeClick={handleCakeInteract}
          />
        </div>

        {/* Dynamic Status / Prompt */}
        <div className="bloom-caption-area">
          <AnimatePresence mode="wait">
            {stage === 'idle' && (
              <motion.button
                key="idle-prompt"
                type="button"
                className="bloom-tap-prompt"
                onClick={handleCakeInteract}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45 }}
              >
                <span className="bloom-prompt-main">Tap the cake and make a wish...</span>
                <span className="bloom-prompt-sub">Light the candles to begin</span>
              </motion.button>
            )}

            {stage === 'lighting' && (
              <motion.div
                key="lighting-msg"
                className="bloom-status-msg"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
              >
                <Sparkles size={14} strokeWidth={1.6} />
                <span>Make a Wish!</span>
              </motion.div>
            )}

            {(stage === 'celebrating' || stage === 'transitioning') && (
              <motion.div
                key="celebrate-msg"
                className="bloom-celebrate-msg"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <strong>Let the Celebration Begin!</strong>
                <span>Opening your birthday invitation...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Smooth Cinematic Light Transition */}
      <BirthdayTransition active={stage === 'transitioning'} />
    </motion.div>
  )
}
