import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import {
  createButtercreamTextures,
  createMarbleTexture,
  createGlowSpriteTexture,
} from './three/textures'
import {
  buildCakeFloralDecorations,
  createFloatingPetals,
} from './three/roseBuilders'
import { createCandleFlame } from './three/flameBuilder'
import CandleFlame from './CandleFlame'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

/**
 * Adds a delicate ring of piped buttercream pearls around the base of a cake tier.
 */
function createPearlBorder(radius, y, count, material) {
  const group = new THREE.Group()
  const geo = new THREE.SphereGeometry(0.052, 10, 8)
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2
    const pearl = new THREE.Mesh(geo, material)
    pearl.position.set(Math.cos(a) * radius, y, Math.sin(a) * radius)
    pearl.scale.set(1.08, 0.82, 1.08)
    pearl.castShadow = true
    group.add(pearl)
  }
  return group
}

/**
 * Interactive 3D Animated Floral Birthday Cake (Three.js PBR Scene)
 * Renders a realistic white buttercream 3-tier cake with blush-pink piping,
 * sculpted white & blush-pink 3D roses, natural green leaves, marble pedestal,
 * floating rose petals, and 5 unlit candles that ignite sequentially on tap.
 */
export default function AnimatedCake({ litCount = 0, stage = 'idle', onCakeClick }) {
  const mountRef = useRef(null)
  const [webglSupported] = useState(() => hasWebGL())
  const stateRef = useRef({ litCount, stage, clickPulse: 0 })

  useEffect(() => {
    const prevStage = stateRef.current.stage
    stateRef.current.litCount = litCount
    stateRef.current.stage = stage
    if (prevStage === 'idle' && stage !== 'idle') {
      stateRef.current.clickPulse = 1.0
    }
  }, [litCount, stage])

  useEffect(() => {
    if (!webglSupported) return
    const container = mountRef.current
    if (!container) return

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const width = container.clientWidth || 360
    const height = container.clientHeight || 420
    const isMobile = width < 520

    // Scene & Camera
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40)
    camera.position.set(0, 2.25, isMobile ? 7.25 : 6.45)
    camera.lookAt(0, 0.92, 0)

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2))
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    // Luxury Studio Photography Lighting
    const hemiLight = new THREE.HemisphereLight('#fffaf7', '#f1dbe4', 1.15)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight('#fff6eb', 1.55)
    keyLight.position.set(4.5, 6.2, 5.2)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = isMobile ? 512 : 1024
    keyLight.shadow.mapSize.height = isMobile ? 512 : 1024
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 16
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    // Soft blush fill light
    const blushFill = new THREE.DirectionalLight('#ffd8e6', 0.65)
    blushFill.position.set(-4.2, 3.0, 3.2)
    scene.add(blushFill)

    // Warm ivory rim light for depth & silk sheen
    const rimLight = new THREE.DirectionalLight('#fff0d6', 0.85)
    rimLight.position.set(-1.5, 4.2, -5.0)
    scene.add(rimLight)

    // Soft ambient warm candlelight boost when candles are lit
    const warmBoostLight = new THREE.PointLight('#ffcb7d', 0, 7.5, 1.4)
    warmBoostLight.position.set(0, 2.8, 1.1)
    scene.add(warmBoostLight)

    // Procedural PBR Textures
    const { map: frostingMap, bumpMap: frostingBump } = createButtercreamTextures()
    const marbleMap = createMarbleTexture()
    const glowTex = createGlowSpriteTexture()

    // Shared Materials
    const ivoryFrostingMat = new THREE.MeshStandardMaterial({
      color: '#fffcf8',
      map: frostingMap,
      bumpMap: frostingBump,
      bumpScale: 0.018,
      roughness: 0.72,
      metalness: 0.0,
    })

    const blushPipingMat = new THREE.MeshStandardMaterial({
      color: '#f8d2df',
      roughness: 0.56,
      metalness: 0.02,
    })

    const champagneGoldMat = new THREE.MeshStandardMaterial({
      color: '#dfc085',
      roughness: 0.28,
      metalness: 0.82,
    })

    const marbleMat = new THREE.MeshPhysicalMaterial({
      color: '#fcfaf8',
      map: marbleMap,
      roughness: 0.18,
      metalness: 0.04,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
    })

    // Main Cake Assembly Root (floats & gently rotates)
    const cakeRoot = new THREE.Group()
    cakeRoot.position.y = -0.18
    scene.add(cakeRoot)

    // Subtle soft shadow catcher disc underneath pedestal
    const shadowPlane = new THREE.Mesh(
      new THREE.CircleGeometry(2.85, 48),
      new THREE.ShadowMaterial({ opacity: 0.16, color: '#9e687e' })
    )
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -0.68
    shadowPlane.receiveShadow = true
    cakeRoot.add(shadowPlane)

    // 1. Polished White Marble & Champagne Gold Pedestal Stand
    const standGroup = new THREE.Group()
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.92, 1.88, 0.11, 56),
      marbleMat
    )
    plate.position.y = -0.34
    plate.receiveShadow = true
    plate.castShadow = true
    standGroup.add(plate)

    const plateRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.028, 12, 64),
      champagneGoldMat
    )
    plateRim.rotation.x = Math.PI / 2
    plateRim.position.y = -0.34
    standGroup.add(plateRim)

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.54, 0.34, 40),
      champagneGoldMat
    )
    stem.position.y = -0.52
    stem.castShadow = true
    standGroup.add(stem)

    const foot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.82, 0.92, 0.08, 44),
      marbleMat
    )
    foot.position.y = -0.66
    foot.receiveShadow = true
    foot.castShadow = true
    standGroup.add(foot)

    cakeRoot.add(standGroup)

    // 2. Three-Tier White Buttercream Cake
    const tierSegs = isMobile ? 42 : 56

    // Bottom Tier
    const bottomTier = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.44, 0.96, tierSegs),
      ivoryFrostingMat
    )
    bottomTier.position.y = 0.19
    bottomTier.castShadow = true
    bottomTier.receiveShadow = true
    cakeRoot.add(bottomTier)

    // Blush-pink satin ribbon band on bottom tier
    const bottomRibbon = new THREE.Mesh(
      new THREE.CylinderGeometry(1.445, 1.445, 0.1, tierSegs, 1, true),
      blushPipingMat
    )
    bottomRibbon.position.y = -0.14
    cakeRoot.add(bottomRibbon)

    // Piped pearl border — bottom tier
    cakeRoot.add(createPearlBorder(1.45, -0.25, 44, blushPipingMat))

    // Delicate champagne gold trim ring
    const midGoldTrim = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.018, 10, 56),
      champagneGoldMat
    )
    midGoldTrim.rotation.x = Math.PI / 2
    midGoldTrim.position.y = 0.68
    cakeRoot.add(midGoldTrim)

    // Middle Tier
    const midTier = new THREE.Mesh(
      new THREE.CylinderGeometry(1.04, 1.05, 0.86, tierSegs),
      ivoryFrostingMat
    )
    midTier.position.y = 1.1
    midTier.castShadow = true
    midTier.receiveShadow = true
    cakeRoot.add(midTier)

    // Light-pink piped pearl border — middle tier
    cakeRoot.add(createPearlBorder(1.07, 0.7, 36, blushPipingMat))

    // Delicate champagne gold trim ring above middle tier
    const topGoldTrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.73, 0.016, 10, 48),
      champagneGoldMat
    )
    topGoldTrim.rotation.x = Math.PI / 2
    topGoldTrim.position.y = 1.54
    cakeRoot.add(topGoldTrim)

    // Top Tier
    const topTier = new THREE.Mesh(
      new THREE.CylinderGeometry(0.71, 0.72, 0.76, tierSegs),
      ivoryFrostingMat
    )
    topTier.position.y = 1.91
    topTier.castShadow = true
    topTier.receiveShadow = true
    cakeRoot.add(topTier)

    // Light-pink piped pearl border — top tier
    cakeRoot.add(createPearlBorder(0.74, 1.56, 26, blushPipingMat))

    // Soft buttercream rosette crown around top edge
    const crownSwirlGeo = new THREE.TorusGeometry(0.055, 0.032, 8, 16)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      const swirl = new THREE.Mesh(
        crownSwirlGeo,
        i % 2 === 0 ? blushPipingMat : ivoryFrostingMat
      )
      swirl.position.set(Math.cos(a) * 0.62, 2.295, Math.sin(a) * 0.62)
      swirl.rotation.x = Math.PI / 2
      swirl.castShadow = true
      cakeRoot.add(swirl)
    }

    // 3. Sculpted 3D White & Blush-Pink Roses + Green Leaves
    const { group: floralGroup, animatedRoses } = buildCakeFloralDecorations()
    cakeRoot.add(floralGroup)

    // 4. Five Slender Ivory & Champagne-Gold Taper Candles (unlit initially)
    const candlePositions = [
      { x: -0.34, z: 0.08, h: 0.56, seed: 1.1 },
      { x: -0.17, z: -0.1, h: 0.64, seed: 2.3 },
      { x: 0.0, z: 0.02, h: 0.72, seed: 3.7 },
      { x: 0.17, z: -0.1, h: 0.64, seed: 4.9 },
      { x: 0.34, z: 0.08, h: 0.56, seed: 6.2 },
    ]

    const waxMat = new THREE.MeshStandardMaterial({
      color: '#fbf3e8',
      roughness: 0.42,
      metalness: 0.04,
    })
    const wickMat = new THREE.MeshStandardMaterial({
      color: '#2c1d18',
      roughness: 0.9,
    })

    const flames = []
    candlePositions.forEach((c) => {
      const cGroup = new THREE.Group()
      cGroup.position.set(c.x, 2.29, c.z)

      // Gold candle holder cup
      const holder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.056, 0.042, 0.055, 16),
        champagneGoldMat
      )
      holder.position.y = 0.026
      cGroup.add(holder)

      // Slender wax shaft
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.036, c.h, 16),
        waxMat
      )
      shaft.position.y = 0.04 + c.h / 2
      shaft.castShadow = true
      cGroup.add(shaft)

      // Tiny dark wick
      const wick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.007, 0.075, 8),
        wickMat
      )
      wick.position.y = 0.04 + c.h + 0.032
      cGroup.add(wick)

      // GLSL flickering flame + warm dynamic PointLight
      const flame = createCandleFlame(glowTex, c.seed)
      flame.group.position.y = 0.04 + c.h + 0.06
      cGroup.add(flame.group)
      flames.push(flame)

      cakeRoot.add(cGroup)
    })

    // 5. Floating 3D Blush & Ivory Rose Petals
    const { group: petalsGroup, petals } = createFloatingPetals(isMobile ? 16 : 26)
    scene.add(petalsGroup)

    // 6. Subtle Glowing Golden Sparkle Particles (intensify when lit)
    const particleCount = isMobile ? 28 : 48
    const pPositions = new Float32Array(particleCount * 3)
    const pPhases = new Float32Array(particleCount)
    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 2.4
      const a = Math.random() * Math.PI * 2
      pPositions[i * 3] = Math.cos(a) * r
      pPositions[i * 3 + 1] = Math.random() * 3.8 - 0.2
      pPositions[i * 3 + 2] = Math.sin(a) * r
      pPhases[i] = Math.random() * Math.PI * 2
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
    const pMat = new THREE.PointsMaterial({
      map: glowTex,
      size: 0.22,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const sparklePoints = new THREE.Points(pGeo, pMat)
    scene.add(sparklePoints)

    // Pointer parallax tracking
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Resize observer
    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.position.z = w < 520 ? 7.25 : 6.45
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    // Animation Loop
    const clock = new THREE.Clock()
    let rafId
    let smoothLitRatio = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      const { litCount: currentLit, clickPulse } = stateRef.current

      // Decay gentle click response impulse
      if (stateRef.current.clickPulse > 0.001) {
        stateRef.current.clickPulse *= 0.9
      }

      // Smooth pointer parallax
      pointer.x += (pointer.targetX - pointer.x) * 0.045
      pointer.y += (pointer.targetY - pointer.y) * 0.045

      if (!prefersReduced) {
        // Gentle luxury floating & slow 3D rotation
        const pulseScale = 1 + Math.sin(clickPulse * Math.PI) * 0.035
        cakeRoot.position.y = -0.18 + Math.sin(t * 0.95) * 0.07 + clickPulse * 0.08
        cakeRoot.rotation.y = t * 0.14 + pointer.x * 0.24
        cakeRoot.rotation.x = pointer.y * 0.06
        cakeRoot.scale.setScalar(pulseScale)

        // Subtle organic breathing on sculpted roses
        animatedRoses.forEach((rose) => {
          rose.rotation.x =
            rose.userData.baseRotX + Math.sin(t * 1.15 + rose.userData.phase) * 0.025
          rose.rotation.z =
            rose.userData.baseRotZ + Math.cos(t * 0.95 + rose.userData.phase) * 0.02
        })

        // Gently drifting 3D rose petals
        petals.forEach((petal) => {
          const d = petal.userData
          const a = d.angle + t * d.speed
          petal.position.x = Math.cos(a) * d.radius
          petal.position.z = Math.sin(a) * d.radius
          let y = d.baseY - ((t * d.fallSpeed + d.phase) % 4.2) + 2.0
          if (y < -0.75) y += 4.2
          petal.position.y = y
          petal.rotation.x = t * d.rotSpeedX + d.phase
          petal.rotation.y = t * d.rotSpeedY
        })

        // Sparkle particles gently rise & shimmer
        sparklePoints.rotation.y = -t * 0.05
      }

      // Sequential candle flame illumination
      flames.forEach((flame, idx) => {
        flame.update(t, idx < currentLit ? 1 : 0)
      })

      const targetLitRatio = currentLit / candlePositions.length
      smoothLitRatio += (targetLitRatio - smoothLitRatio) * 0.08
      warmBoostLight.intensity = smoothLitRatio * 1.45
      pMat.opacity = 0.28 + smoothLitRatio * 0.58

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      frostingMap.dispose()
      frostingBump.dispose()
      marbleMap.dispose()
      glowTex.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [webglSupported])

  // Graceful lightweight CSS fallback if WebGL is unavailable
  if (!webglSupported) {
    return (
      <button
        type="button"
        className="cake-webgl-fallback"
        onClick={onCakeClick}
        aria-label="Tap the birthday cake to light the candles"
      >
        <div className="fallback-candles">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="fallback-candle">
              <CandleFlame isLit={i < litCount} />
              <span className="fallback-stick" />
            </div>
          ))}
        </div>
        <div className="fallback-tier fallback-top" />
        <div className="fallback-tier fallback-mid" />
        <div className="fallback-tier fallback-bottom" />
        <div className="fallback-stand" />
      </button>
    )
  }

  return (
    <div
      className={`animated-cake-shell ${stage === 'idle' ? 'is-interactive' : ''}`}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D floral birthday cake — tap to light the candles and make a wish"
      onClick={onCakeClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          if (onCakeClick) onCakeClick()
        }
      }}
    >
      <div ref={mountRef} className="animated-cake-canvas" />
      {litCount > 0 && (
        <div
          className="cake-ambient-radiance"
          style={{ opacity: Math.min(0.85, (litCount / 5) * 0.85) }}
          aria-hidden="true"
        />
      )}
    </div>
  )
}
