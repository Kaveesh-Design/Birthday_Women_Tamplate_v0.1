import * as THREE from 'three'

/**
 * Creates a sculpted, curved 3D rose petal geometry with organic cupping
 * and a softly rolled outer edge.
 */
function buildPetalGeometry(width = 0.22, height = 0.26, curl = 0.08) {
  const geo = new THREE.PlaneGeometry(width, height, 7, 8)
  const pos = geo.attributes.position

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const ny = (y + height / 2) / height
    const nx = x / (width / 2)

    const widthProfile = Math.sin(Math.pow(ny, 0.62) * Math.PI) * 0.9 + 0.12
    const shapedX = x * widthProfile

    const cupZ = (1 - nx * nx) * 0.045 * Math.sin(ny * Math.PI)
    const tipCurl = Math.pow(ny, 2.4) * curl * (1 + Math.abs(nx) * 0.45)
    const edgeDrop = ny > 0.85 ? -Math.abs(nx) * 0.012 : 0

    pos.setXYZ(i, shapedX, y + height / 2 + edgeDrop, cupZ - tipCurl)
  }

  geo.computeVertexNormals()
  return geo
}

/**
 * Creates a curved natural rose leaf geometry.
 */
function buildLeafGeometry(width = 0.2, height = 0.42) {
  const geo = new THREE.PlaneGeometry(width, height, 5, 7)
  const pos = geo.attributes.position

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const ny = (y + height / 2) / height
    const nx = x / (width / 2)

    const taper = Math.sin(Math.pow(ny, 0.72) * Math.PI)
    const sx = x * taper
    const vein = Math.abs(nx) * 0.022
    const droop = -Math.pow(ny, 1.8) * 0.11

    pos.setXYZ(i, sx, y + height / 2, vein + droop)
  }

  geo.computeVertexNormals()
  return geo
}

/**
 * Builds a single multi-layered realistic 3D garden rose.
 */
export function createRose({
  palette = 'blush',
  scale = 1,
  sharedPetalGeo,
  sharedLeafGeo,
} = {}) {
  const roseGroup = new THREE.Group()

  const colorMap = {
    ivory: { inner: '#fff3e6', mid: '#fdfaf6', outer: '#ffffff' },
    blush: { inner: '#f3adc2', mid: '#f8cedc', outer: '#fde6ee' },
    softPink: { inner: '#eb90ae', mid: '#f4bacd', outer: '#fbdbe5' },
  }
  const tones = colorMap[palette] || colorMap.blush

  const innerMat = new THREE.MeshPhysicalMaterial({
    color: tones.inner,
    roughness: 0.62,
    metalness: 0.0,
    sheen: 0.65,
    sheenRoughness: 0.72,
    sheenColor: new THREE.Color('#fff5f7'),
    side: THREE.DoubleSide,
  })
  const midMat = new THREE.MeshPhysicalMaterial({
    color: tones.mid,
    roughness: 0.66,
    metalness: 0.0,
    sheen: 0.55,
    sheenRoughness: 0.75,
    sheenColor: new THREE.Color('#ffffff'),
    side: THREE.DoubleSide,
  })
  const outerMat = new THREE.MeshPhysicalMaterial({
    color: tones.outer,
    roughness: 0.7,
    metalness: 0.0,
    sheen: 0.48,
    sheenRoughness: 0.8,
    sheenColor: new THREE.Color('#fffafd'),
    side: THREE.DoubleSide,
  })

  const petalGeo = sharedPetalGeo || buildPetalGeometry(0.22, 0.25, 0.09)

  // Tightly spiraled inner bud core
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2 + 0.15
    const p = new THREE.Mesh(petalGeo, innerMat)
    p.scale.set(0.58, 0.68, 0.68)
    p.position.set(Math.cos(angle) * 0.032, 0.01, Math.sin(angle) * 0.032)
    p.rotation.order = 'YXZ'
    p.rotation.y = -angle + Math.PI / 2
    p.rotation.x = 0.26
    p.castShadow = true
    roseGroup.add(p)
  }

  // Mid layer cupped petals
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + 0.55
    const p = new THREE.Mesh(petalGeo, midMat)
    p.scale.set(0.84, 0.88, 0.88)
    p.position.set(Math.cos(angle) * 0.068, -0.005, Math.sin(angle) * 0.068)
    p.rotation.order = 'YXZ'
    p.rotation.y = -angle + Math.PI / 2
    p.rotation.x = 0.62
    p.castShadow = true
    roseGroup.add(p)
  }

  // Outer lush open petals
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + 0.2
    const p = new THREE.Mesh(petalGeo, outerMat)
    p.scale.set(1.06, 1.0, 1.0)
    p.position.set(Math.cos(angle) * 0.105, -0.018, Math.sin(angle) * 0.105)
    p.rotation.order = 'YXZ'
    p.rotation.y = -angle + Math.PI / 2
    p.rotation.x = 1.04 + (i % 2) * 0.08
    p.castShadow = true
    roseGroup.add(p)
  }

  // Delicate green leaf pair tucked underneath
  if (sharedLeafGeo) {
    const leafMat = new THREE.MeshStandardMaterial({
      color: '#5f7a58',
      roughness: 0.56,
      metalness: 0.02,
      side: THREE.DoubleSide,
    })
    for (let i = 0; i < 2; i++) {
      const la = i * Math.PI + 0.7
      const leaf = new THREE.Mesh(sharedLeafGeo, leafMat)
      leaf.scale.setScalar(0.85)
      leaf.position.set(Math.cos(la) * 0.1, -0.04, Math.sin(la) * 0.1)
      leaf.rotation.order = 'YXZ'
      leaf.rotation.y = -la + Math.PI / 2
      leaf.rotation.x = 1.38
      leaf.castShadow = true
      roseGroup.add(leaf)
    }
  }

  roseGroup.scale.setScalar(scale)
  return roseGroup
}

/**
 * Builds lush floral arrangements of white & blush-pink roses with
 * natural green leaves cascading across the tiers and marble base.
 */
export function buildCakeFloralDecorations() {
  const floralGroup = new THREE.Group()
  const sharedPetalGeo = buildPetalGeometry(0.22, 0.25, 0.09)
  const sharedLeafGeo = buildLeafGeometry(0.18, 0.42)
  const animatedRoses = []

  const placeRose = (x, y, z, rx, ry, rz, palette, scale, includeLeaves = true) => {
    const rose = createRose({
      palette,
      scale,
      sharedPetalGeo,
      sharedLeafGeo: includeLeaves ? sharedLeafGeo : null,
    })
    rose.position.set(x, y, z)
    rose.rotation.set(rx, ry, rz)
    rose.userData.baseRotX = rx
    rose.userData.baseRotZ = rz
    rose.userData.phase = Math.random() * Math.PI * 2
    floralGroup.add(rose)
    animatedRoses.push(rose)
  }

  // Front-right cascade on top & middle tier
  placeRose(0.58, 1.56, 0.62, 0.85, 0.55, -0.2, 'blush', 0.92)
  placeRose(0.32, 1.62, 0.72, 0.78, 0.25, 0.12, 'ivory', 0.84)
  placeRose(0.76, 1.48, 0.34, 0.92, 0.92, -0.1, 'softPink', 0.76)

  // Front-left cascade on middle & bottom tier
  placeRose(-0.88, 0.68, 0.86, 0.95, -0.68, 0.2, 'ivory', 1.05)
  placeRose(-0.6, 0.78, 1.06, 0.86, -0.34, -0.12, 'blush', 0.95)
  placeRose(-1.08, 0.56, 0.54, 1.02, -1.04, 0.18, 'softPink', 0.82)

  // Back balance roses
  placeRose(-0.34, 1.6, -0.74, -0.82, 2.7, 0.1, 'ivory', 0.88)
  placeRose(-0.62, 1.52, -0.58, -0.9, 2.3, -0.15, 'blush', 0.82)
  placeRose(0.95, 0.7, -0.78, -0.95, 0.85, 0.1, 'blush', 0.96)
  placeRose(0.72, 0.78, -0.98, -0.85, 0.5, -0.15, 'ivory', 0.86)

  // Wreath around marble pedestal base
  const basePalettes = ['ivory', 'blush', 'softPink', 'ivory', 'blush', 'ivory', 'softPink', 'blush']
  for (let i = 0; i < basePalettes.length; i++) {
    const a = (i / basePalettes.length) * Math.PI * 2 + 0.32
    const r = 1.62 + (i % 2) * 0.12
    placeRose(
      Math.cos(a) * r,
      -0.28,
      Math.sin(a) * r,
      0.22 * Math.sin(a),
      -a,
      -0.22 * Math.cos(a),
      basePalettes[i],
      0.86 + (i % 3) * 0.08,
      true
    )
  }

  return { group: floralGroup, animatedRoses }
}

/**
 * Creates gently floating 3D blush & ivory rose petals orbiting the cake.
 */
export function createFloatingPetals(count = 26) {
  const petalGroup = new THREE.Group()
  const geo = buildPetalGeometry(0.14, 0.17, 0.05)

  const blushMat = new THREE.MeshStandardMaterial({
    color: '#f8cedc',
    roughness: 0.7,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
  })
  const ivoryMat = new THREE.MeshStandardMaterial({
    color: '#fff8f4',
    roughness: 0.72,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.85,
  })

  const petals = []
  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(geo, i % 3 === 0 ? ivoryMat : blushMat)
    const radius = 2.0 + Math.random() * 2.1
    const angle = Math.random() * Math.PI * 2
    const baseY = -0.3 + Math.random() * 3.8

    mesh.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius)
    mesh.scale.setScalar(0.75 + Math.random() * 0.65)
    mesh.userData = {
      radius,
      angle,
      speed: 0.08 + Math.random() * 0.12,
      fallSpeed: 0.14 + Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
      baseY,
      rotSpeedX: (Math.random() - 0.5) * 0.8,
      rotSpeedY: (Math.random() - 0.5) * 0.9,
    }
    petalGroup.add(mesh)
    petals.push(mesh)
  }

  return { group: petalGroup, petals }
}
