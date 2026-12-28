import * as THREE from 'three'

/**
 * Generates procedural white buttercream frosting color & bump textures
 * featuring delicate horizontal palette-knife strokes.
 */
export function createButtercreamTextures() {
  const size = 512
  const colorCanvas = document.createElement('canvas')
  colorCanvas.width = size
  colorCanvas.height = size
  const cCtx = colorCanvas.getContext('2d')

  const bumpCanvas = document.createElement('canvas')
  bumpCanvas.width = size
  bumpCanvas.height = size
  const bCtx = bumpCanvas.getContext('2d')

  // Warm ivory base
  cCtx.fillStyle = '#fcf8f4'
  cCtx.fillRect(0, 0, size, size)

  bCtx.fillStyle = '#808080'
  bCtx.fillRect(0, 0, size, size)

  // Soft horizontal palette-knife ridges
  for (let y = 0; y < size; y += 3) {
    const wave = Math.sin(y * 0.14) * 10 + Math.cos(y * 0.05) * 6
    const lum = Math.floor(128 + wave + (Math.random() - 0.5) * 10)
    bCtx.strokeStyle = `rgb(${lum},${lum},${lum})`
    bCtx.lineWidth = 2.5 + Math.random() * 2.5
    bCtx.beginPath()
    bCtx.moveTo(0, y)
    for (let x = 0; x <= size; x += 48) {
      bCtx.lineTo(x, y + Math.sin((x + y) * 0.02) * 2.2)
    }
    bCtx.stroke()

    const tint = 247 + Math.floor((Math.random() - 0.5) * 7)
    cCtx.strokeStyle = `rgba(${tint}, ${tint - 4}, ${tint - 9}, 0.55)`
    cCtx.lineWidth = 2 + Math.random() * 2
    cCtx.beginPath()
    cCtx.moveTo(0, y)
    cCtx.lineTo(size, y)
    cCtx.stroke()
  }

  // Subtle blush watercolor undertone streaks
  for (let i = 0; i < 16; i++) {
    const grad = cCtx.createRadialGradient(
      Math.random() * size,
      size * 0.65 + Math.random() * size * 0.3,
      8,
      Math.random() * size,
      size * 0.75,
      120
    )
    grad.addColorStop(0, 'rgba(247, 214, 224, 0.18)')
    grad.addColorStop(1, 'rgba(247, 214, 224, 0)')
    cCtx.fillStyle = grad
    cCtx.fillRect(0, 0, size, size)
  }

  const map = new THREE.CanvasTexture(colorCanvas)
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.ClampToEdgeWrapping
  map.repeat.set(2, 1)
  map.colorSpace = THREE.SRGBColorSpace

  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  bumpMap.wrapS = THREE.RepeatWrapping
  bumpMap.wrapT = THREE.ClampToEdgeWrapping
  bumpMap.repeat.set(2, 1)

  return { map, bumpMap }
}

/**
 * Generates a delicate white Calacatta marble texture for the cake pedestal.
 */
export function createMarbleTexture() {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#fbf9f7'
  ctx.fillRect(0, 0, size, size)

  // Soft cloudy warm-grey veins
  for (let i = 0; i < 18; i++) {
    ctx.strokeStyle =
      i % 4 === 0 ? 'rgba(216, 194, 174, 0.24)' : 'rgba(196, 188, 194, 0.18)'
    ctx.lineWidth = 1.2 + Math.random() * 5.5
    ctx.beginPath()
    let x = Math.random() * size
    let y = Math.random() * size
    ctx.moveTo(x, y)
    for (let s = 0; s < 6; s++) {
      x += (Math.random() - 0.3) * 110
      y += (Math.random() - 0.5) * 90
      ctx.quadraticCurveTo(
        x + (Math.random() - 0.5) * 40,
        y + (Math.random() - 0.5) * 40,
        x,
        y
      )
    }
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Generates a soft radial glow sprite texture for candlelight halos.
 */
export function createGlowSpriteTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    2,
    size / 2,
    size / 2,
    size / 2
  )
  grad.addColorStop(0, 'rgba(255, 248, 214, 1)')
  grad.addColorStop(0.22, 'rgba(255, 206, 120, 0.72)')
  grad.addColorStop(0.5, 'rgba(255, 168, 92, 0.24)')
  grad.addColorStop(1, 'rgba(255, 150, 80, 0)')

  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}
