import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'

function getTimeRemaining(targetISO) {
  const target = new Date(targetISO).getTime()
  const now = Date.now()
  const diff = target - now

  if (Number.isNaN(target) || diff <= 0) {
    return { isArrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    isArrived: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function pad(value) {
  return String(value).padStart(2, '0')
}

export default function Countdown({ targetISO, celebrantName }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(targetISO))

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(targetISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [targetISO])

  const units = [
    { key: 'days', label: 'Days', value: pad(timeLeft.days) },
    { key: 'hours', label: 'Hours', value: pad(timeLeft.hours) },
    { key: 'minutes', label: 'Minutes', value: pad(timeLeft.minutes) },
    { key: 'seconds', label: 'Seconds', value: pad(timeLeft.seconds) },
  ]

  return (
    <section className="section countdown-section" id="countdown">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">Counting The Moments</span>
          <h2 className="section-title">Until We Raise A Glass</h2>
        </motion.div>

        {timeLeft.isArrived ? (
          <motion.div
            className="countdown-arrived"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Sparkles size={28} strokeWidth={1.5} className="gold-icon" />
            <h3>Today Is The Day!</h3>
            <p>
              The candles are glowing and the champagne is chilled. Let’s celebrate{' '}
              {celebrantName}&rsquo;s special evening together!
            </p>
          </motion.div>
        ) : (
          <div className="countdown-grid" role="timer" aria-live="off">
            {units.map((unit, index) => (
              <motion.div
                key={unit.key}
                className="countdown-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="countdown-value-wrap">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={unit.value}
                      className="countdown-value"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {unit.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="countdown-label">{unit.label}</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
