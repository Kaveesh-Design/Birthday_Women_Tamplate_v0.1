import { motion } from 'framer-motion'
import './BirthdayCake.css'

/**
 * Coordinates are percentage-locked to the top tier of
 * /images/blooming-cake.jpg (3:2 landscape framing) so the
 * candles remain seated on the real frosting at every screen size.
 */
const CANDLES = [
  { id: 'c1', left: '42%', heightPct: 12.5, tilt: -1.8 },
  { id: 'c2', left: '45.5%', heightPct: 14.5, tilt: -0.7 },
  { id: 'c3', left: '49.2%', heightPct: 16.0, tilt: 0 },
  { id: 'c4', left: '53%', heightPct: 14.2, tilt: 0.7 },
  { id: 'c5', left: '56.5%', heightPct: 12.0, tilt: 1.6 },
]

/**
 * Photorealistic Floral Birthday Cake Stage
 * Displays the real white buttercream rose cake photograph with
 * realistic unlit slender taper candles that ignite sequentially
 * when tapped, casting a natural warm candlelight glow.
 */
export default function BirthdayCake({ litCount = 0, stage = 'idle', onClick }) {
  const isIdle = stage === 'idle'
  const glowRatio = Math.min(1, litCount / CANDLES.length)

  return (
    <motion.button
      type="button"
      className={`bloom-cake-stage ${isIdle ? 'is-idle' : ''} ${litCount > 0 ? 'has-glow' : ''}`}
      onClick={onClick}
      disabled={!isIdle}
      aria-label="Tap the floral birthday cake to light the candles and reveal your surprise"
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Editorial marble & ivory frame matching the 3:2 real photograph */}
      <div className="bloom-photo-frame">
        {/* Photorealistic White Buttercream Cake & Roses */}
        <img
          src="/images/blooming-cake.jpg"
          alt="Three-tier white buttercream birthday cake decorated with fresh white and blush-pink roses on a pearl gold pedestal stand"
          className="bloom-cake-photo"
          draggable="false"
        />

        {/* Soft luminous studio ivory-blush veil for luxury editorial warmth */}
        <div className="bloom-studio-veil" aria-hidden="true" />

        {/* Dynamic warm candlelight illumination as each candle ignites */}
        <div
          className="bloom-candle-glow"
          style={{
            opacity: glowRatio * 0.95,
            transform: `translate(-50%, -50%) scale(${0.75 + glowRatio * 0.35})`,
          }}
          aria-hidden="true"
        />

        {/* Slender realistic candles anchored to the real top tier */}
        <div className="bloom-candles-layer" aria-hidden="true">
          {CANDLES.map((candle, idx) => {
            const isLit = idx < litCount
            return (
              <div
                key={candle.id}
                className={`real-candle ${isLit ? 'is-lit' : 'is-unlit'}`}
                style={{
                  left: candle.left,
                  height: `${candle.heightPct}%`,
                  transform: `translateX(-50%) rotate(${candle.tilt}deg)`,
                }}
              >
                {/* Brief warm ignition flare */}
                {isLit && <span className="real-ignite-flare" />}

                {/* Natural warm yellow-orange flickering flame */}
                <span className={`real-flame-wrap ${isLit ? 'is-lit' : ''}`}>
                  <span className="real-flame-halo" />
                  <span className="real-flame-outer" />
                  <span className="real-flame-core" />
                </span>

                {/* Visible wick */}
                <span className="real-wick" />

                {/* Slender ivory-and-champagne taper candle body */}
                <span className="real-wax-shaft">
                  <span className="real-wax-highlight" />
                  {isLit && <span className="real-wax-subsurface" />}
                </span>

                {/* Tiny recessed base shadow into the buttercream */}
                <span className="real-wax-base" />
              </div>
            )
          })}
        </div>

        {/* Subtle interactive focus ring on the cake surface */}
        {isIdle && <span className="bloom-tap-shimmer" aria-hidden="true" />}

        {/* Natural bottom vignette blending onto the ivory marble surface */}
        <div className="bloom-marble-fade" aria-hidden="true" />
      </div>
    </motion.button>
  )
}
