/**
 * Lightweight CSS fallback flame used if WebGL is unavailable on a device.
 * The 3D GLSL flame shader lives in ./three/flameBuilder.js.
 */
export default function CandleFlame({ isLit = false }) {
  return (
    <span className={`fallback-flame-wrap ${isLit ? 'is-lit' : ''}`} aria-hidden="true">
      <span className="fallback-flame-outer" />
      <span className="fallback-flame-core" />
    </span>
  )
}
