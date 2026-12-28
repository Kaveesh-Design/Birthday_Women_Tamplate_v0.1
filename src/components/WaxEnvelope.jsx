import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import './WaxEnvelope.css'

/**
 * Modern luxury 3D Wax-Sealed Invitation Envelope
 * Stage flow:
 * - 'idle'     : Envelope gently floats with glowing rose-gold wax seal
 * - 'breaking' : Seal pops with golden light ring, flap begins 3D unfold
 * - 'rising'   : Inner invitation card glides smoothly upward out of the pocket
 */
export default function WaxEnvelope({ stage = 'idle', onOpen }) {
  const isOpening = stage !== 'idle'
  const isFlapOpen = stage === 'breaking' || stage === 'rising'
  const isCardRising = stage === 'rising'

  return (
    <motion.button
      type="button"
      className={`envelope-stage ${isOpening ? 'is-opening' : ''}`}
      onClick={onOpen}
      disabled={isOpening}
      aria-label="Open your sealed birthday invitation"
      whileHover={isOpening ? undefined : { scale: 1.03, rotateX: 2 }}
      whileTap={isOpening ? undefined : { scale: 0.98 }}
      animate={
        isOpening
          ? { y: 12, scale: 1.02 }
          : { y: [0, -8, 0] }
      }
      transition={
        isOpening
          ? { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          : { duration: 4.6, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      {/* Ambient blush & golden halo */}
      <div className={`envelope-halo ${isOpening ? 'is-bright' : ''}`} aria-hidden="true" />

      <div className="envelope-3d" aria-hidden="true">
        {/* Back wall of the envelope */}
        <div className="env-back">
          <div className="env-liner" />
        </div>

        {/* Inner Invitation Card that slides gracefully upward */}
        <motion.div
          className="env-inner-card"
          initial={false}
          animate={
            isCardRising
              ? { y: -118, scale: 1.06, rotateZ: 0 }
              : isFlapOpen
                ? { y: -22, scale: 0.99 }
                : { y: 0, scale: 0.96 }
          }
          transition={{ duration: 0.95, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="inner-card-border">
            <span className="inner-card-script">You&rsquo;re Invited</span>
            <strong className="inner-card-name">{invitationData.celebrant.shortName}</strong>
            <span className="inner-card-age">{invitationData.celebrant.ageLabel} Birthday</span>
            <span className="inner-card-line" />
            <span className="inner-card-date">{invitationData.displayDate}</span>
          </div>
          <span className="inner-card-sheen" />
        </motion.div>

        {/* Left & Right folded pocket flaps */}
        <div className="env-flap-left" />
        <div className="env-flap-right" />

        {/* Bottom front pocket flap */}
        <div className="env-flap-bottom">
          <span className="env-gold-trim" />
        </div>

        {/* Top 3D Animated Flap */}
        <motion.div
          className="env-flap-top-wrap"
          initial={false}
          animate={{
            rotateX: isFlapOpen ? -172 : 0,
            zIndex: isFlapOpen ? 1 : 6,
          }}
          transition={{ duration: 0.78, ease: [0.55, 0.06, 0.24, 1] }}
        >
          <div className="env-flap-top-front" />
          <div className="env-flap-top-back" />
        </motion.div>

        {/* Sculpted 3D Rose-Gold Wax Seal */}
        <motion.div
          className="env-wax-seal"
          initial={false}
          animate={
            isOpening
              ? { scale: [1, 1.24, 0], opacity: [1, 0.95, 0], y: [0, -6, -14] }
              : { scale: [1, 1.045, 1] }
          }
          transition={
            isOpening
              ? { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
              : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <span className="seal-ring-pulse" />
          <div className="seal-wax-outer">
            <div className="seal-wax-inner">
              <span className="seal-number">{invitationData.celebrant.age}</span>
              <Sparkles size={11} strokeWidth={1.8} className="seal-sparkle" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Soft grounded shadow */}
      <div className="envelope-shadow" aria-hidden="true" />
    </motion.button>
  )
}
