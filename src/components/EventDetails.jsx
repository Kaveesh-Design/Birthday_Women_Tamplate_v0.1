import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Sparkles, Navigation } from 'lucide-react'
import { invitationData } from '../data/invitationData'

const ICONS = {
  calendar: Calendar,
  clock: Clock,
  mapPin: MapPin,
  sparkles: Sparkles,
}

export default function EventDetails() {
  return (
    <section className="section details-section" id="details">
      <div className="container">
        {/* Sunlit Pink & White Editorial Poster Header */}
        <motion.div
          className="details-poster-card"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="poster-bg-image" aria-hidden="true" />
          <div className="poster-bg-veil" aria-hidden="true" />
          <div className="poster-sparkle poster-sparkle-1" aria-hidden="true">✦</div>
          <div className="poster-sparkle poster-sparkle-2" aria-hidden="true">✧</div>

          <div className="poster-content">
            <span className="poster-script-top">The</span>
            <h2 className="poster-heading">DETAILS</h2>

            <div className="poster-band-group">
              <div className="poster-band">
                <span className="poster-band-script">Location</span>
                <p className="poster-band-text">
                  <strong>{invitationData.venue.name}</strong>
                  <br />
                  {invitationData.venue.addressLine1}
                  <br />
                  {invitationData.venue.addressLine2}
                </p>
                <a
                  href={invitationData.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="poster-map-link"
                >
                  <Navigation size={13} />
                  <span>Get Directions</span>
                </a>
              </div>

              <div className="poster-band">
                <span className="poster-band-script">Date &amp; Time</span>
                <p className="poster-band-text">
                  <strong>{invitationData.displayDate}</strong>
                  <br />
                  {invitationData.displayTime}
                </p>
              </div>

              <div className="poster-band">
                <span className="poster-band-script">Outfit Vibes</span>
                <p className="poster-band-text poster-outfit">
                  <strong>{invitationData.dressCode.title.toUpperCase()}</strong>
                  <br />
                  <span>{invitationData.dressCode.description}</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Compact Detail Highlights Grid */}
        <div className="details-grid">
          {invitationData.details.map((item, idx) => {
            const Icon = ICONS[item.icon] || Sparkles
            return (
              <motion.article
                key={item.id}
                className="detail-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="detail-icon-wrap">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <span className="detail-label">{item.label}</span>
                <h3 className="detail-value">{item.value}</h3>
                <p className="detail-subtext">{item.subtext}</p>
              </motion.article>
            )
          })}
        </div>

        {/* Evening Itinerary Strip */}
        <motion.div
          className="timeline-strip"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="timeline-header">
            <span className="section-eyebrow">Order Of The Evening</span>
          </div>
          <div className="timeline-grid">
            {invitationData.timeline.map((step, i) => (
              <div key={step.time} className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                {i < invitationData.timeline.length - 1 && (
                  <span className="timeline-line" aria-hidden="true" />
                )}
                <span className="timeline-time">{step.time}</span>
                <strong className="timeline-title">{step.title}</strong>
                <span className="timeline-detail">{step.detail}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
