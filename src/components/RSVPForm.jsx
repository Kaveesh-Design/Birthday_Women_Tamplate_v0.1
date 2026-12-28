import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Navigation, Check, Users, Heart } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import ConfettiEffect from './ConfettiEffect'

export default function RSVPForm() {
  const [guestName, setGuestName] = useState('')
  const [guestCount, setGuestCount] = useState('1')
  const [attendance, setAttendance] = useState('yes')
  const [wish, setWish] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(null)
  const [celebrate, setCelebrate] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = guestName.trim()
    if (!trimmed) {
      setError('Please enter your name so we can reserve your place.')
      return
    }

    setError('')

    /**
     * Frontend-only RSVP confirmation.
     * Backend Integration Point:
     * Replace or extend this handler with a POST request to your API,
     * Firebase/Supabase table, Google Sheets webhook, or Formspree endpoint.
     */
    const responsePayload = {
      name: trimmed,
      guests: attendance === 'yes' ? Number(guestCount) : 0,
      attendance,
      wish: wish.trim(),
      submittedAt: new Date().toISOString(),
    }

    setSubmitted(responsePayload)
    if (attendance === 'yes') {
      setCelebrate(true)
    }
  }

  const handleReset = () => {
    setSubmitted(null)
    setCelebrate(false)
    setGuestName('')
    setGuestCount('1')
    setAttendance('yes')
    setWish('')
  }

  return (
    <section className="section rsvp-section" id="rsvp">
      <ConfettiEffect
        active={celebrate}
        originY={0.55}
        intensity="gentle"
        onComplete={() => setCelebrate(false)}
      />

      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">Join The Evening</span>
          <h2 className="section-title">Location &amp; RSVP</h2>
          <p className="section-lead">
            Kindly respond by {invitationData.rsvpDeadline}. We can’t wait to celebrate with you.
          </p>
        </motion.div>

        <div className="rsvp-grid">
          {/* Location Card */}
          <motion.div
            className="location-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="location-map-visual" aria-hidden="true">
              <div className="map-grid-lines" />
              <div className="map-pin-halo" />
              <div className="map-pin-badge">
                <MapPin size={22} strokeWidth={1.8} />
              </div>
              <span className="map-label">{invitationData.venue.name}</span>
            </div>

            <div className="location-body">
              <span className="detail-label">The Venue</span>
              <h3>{invitationData.venue.name}</h3>
              <p className="location-address">
                {invitationData.venue.addressLine1}
                <br />
                {invitationData.venue.addressLine2}
              </p>
              <p className="location-note">{invitationData.venue.parkingNote}</p>

              <a
                href={invitationData.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-gold"
              >
                <Navigation size={15} strokeWidth={1.8} />
                <span>Open In Google Maps</span>
              </a>
            </div>
          </motion.div>

          {/* RSVP Form Card */}
          <motion.div
            className="rsvp-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="confirmed"
                  className="rsvp-confirmation"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="confirmation-badge">
                    {submitted.attendance === 'yes' ? (
                      <Check size={24} strokeWidth={2} />
                    ) : (
                      <Heart size={22} strokeWidth={1.8} />
                    )}
                  </div>

                  <h3>
                    {submitted.attendance === 'yes'
                      ? `Thank You, ${submitted.name}!`
                      : `We’ll Miss You, ${submitted.name}`}
                  </h3>

                  <p>
                    {submitted.attendance === 'yes'
                      ? `Your RSVP for ${submitted.guests} ${
                          submitted.guests === 1 ? 'guest' : 'guests'
                        } is confirmed for preview. Get ready for a magical evening!`
                      : 'Thank you for letting us know. Your warm wishes mean so much!'}
                  </p>

                  <span className="rsvp-demo-note">
                    Demo preview mode — responses are not yet saved to a server.
                  </span>

                  <button
                    type="button"
                    className="btn-text-link"
                    onClick={handleReset}
                  >
                    Update RSVP response
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="rsvp-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  noValidate
                >
                  <div className="form-group">
                    <label htmlFor="rsvp-name">Guest Name</label>
                    <input
                      id="rsvp-name"
                      type="text"
                      placeholder="Your full name"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value)
                        if (error) setError('')
                      }}
                      autoComplete="name"
                    />
                    {error && <span className="form-error">{error}</span>}
                  </div>

                  <div className="form-group">
                    <span className="form-label">Will you be celebrating with us?</span>
                    <div className="attendance-toggle" role="radiogroup" aria-label="Attendance">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={attendance === 'yes'}
                        className={`toggle-pill ${attendance === 'yes' ? 'is-active' : ''}`}
                        onClick={() => setAttendance('yes')}
                      >
                        <Check size={15} />
                        <span>Joyfully Accepts</span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={attendance === 'no'}
                        className={`toggle-pill ${attendance === 'no' ? 'is-active' : ''}`}
                        onClick={() => setAttendance('no')}
                      >
                        <Heart size={15} />
                        <span>Regretfully Declines</span>
                      </button>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {attendance === 'yes' && (
                      <motion.div
                        className="form-group"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label htmlFor="rsvp-guests">
                          <Users size={14} className="inline-icon" />
                          Number of Guests
                        </label>
                        <select
                          id="rsvp-guests"
                          value={guestCount}
                          onChange={(e) => setGuestCount(e.target.value)}
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="5">5 Guests</option>
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="form-group">
                    <label htmlFor="rsvp-wish">Birthday Wish or Note (Optional)</label>
                    <textarea
                      id="rsvp-wish"
                      rows={3}
                      placeholder="Leave a sweet note or dietary preference..."
                      value={wish}
                      onChange={(e) => setWish(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn-primary-gold btn-full">
                    Confirm Attendance
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
