import { motion, AnimatePresence } from 'framer-motion'

/**
 * Smooth cinematic light & blush-ivory curtain transition into the
 * existing K&D Moments birthday invitation page.
 */
export default function BirthdayTransition({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="birthday-transition-veil"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="transition-light-bloom"
            initial={{ scale: 0.45, opacity: 0.3 }}
            animate={{ scale: 2.4, opacity: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
