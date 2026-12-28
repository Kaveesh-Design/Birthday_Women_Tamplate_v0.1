import * as THREE from 'three'

const FLAME_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float sway = sin(uTime * 6.5 + uSeed) * 0.022 + sin(uTime * 11.3 + uSeed * 2.1) * 0.011;
    float stretch = 1.0 + sin(uTime * 8.2 + uSeed * 1.3) * 0.06;

    pos.y *= stretch;
    pos.x += sway * pow(uv.y, 1.8);
    pos.z += cos(uTime * 5.7 + uSeed * 1.7) * 0.014 * pow(uv.y, 1.8);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const FLAME_FRAGMENT = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec2 centered = vec2((vUv.x - 0.5) * 2.0, vUv.y);
    float shape = 1.0 - smoothstep(0.0, sin(pow(vUv.y, 0.55) * 3.14159) + 0.02, abs(centered.x));
    float tipFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
    float alpha = shape * tipFade * uOpacity;

    vec3 blueBase = vec3(0.42, 0.64, 1.0);
    vec3 amberMid = vec3(1.0, 0.56, 0.14);
    vec3 warmYellow = vec3(1.0, 0.88, 0.42);
    vec3 whiteCore = vec3(1.0, 0.99, 0.92);

    vec3 col = mix(blueBase, amberMid, smoothstep(0.05, 0.28, vUv.y));
    col = mix(col, warmYellow, smoothstep(0.24, 0.62, vUv.y));
    float coreMask = (1.0 - smoothstep(0.0, 0.45, abs(centered.x))) * smoothstep(0.18, 0.42, vUv.y) * (1.0 - smoothstep(0.65, 0.9, vUv.y));
    col = mix(col, whiteCore, coreMask * 0.92);

    gl_FragColor = vec4(col, alpha);
  }
`

/**
 * Creates a realistic 3D animated candle flame using a crossed GLSL shader
 * billboard pair, an additive warm halo sprite, and a dynamic PointLight.
 */
export function createCandleFlame(glowTexture, seed = 0) {
  const group = new THREE.Group()

  const uniforms = {
    uTime: { value: 0 },
    uSeed: { value: seed },
    uOpacity: { value: 0 },
  }

  const mat = new THREE.ShaderMaterial({
    vertexShader: FLAME_VERTEX,
    fragmentShader: FLAME_FRAGMENT,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  })

  const geo = new THREE.PlaneGeometry(0.13, 0.3, 6, 10)
  geo.translate(0, 0.15, 0)

  const planeA = new THREE.Mesh(geo, mat)
  const planeB = new THREE.Mesh(geo, mat)
  planeB.rotation.y = Math.PI / 2
  group.add(planeA, planeB)

  const spriteMat = new THREE.SpriteMaterial({
    map: glowTexture,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const halo = new THREE.Sprite(spriteMat)
  halo.position.y = 0.14
  halo.scale.set(0.68, 0.68, 1)
  group.add(halo)

  const light = new THREE.PointLight('#ffbe66', 0, 4.2, 1.8)
  light.position.set(0, 0.22, 0)
  group.add(light)

  group.scale.setScalar(0.01)

  return {
    group,
    update(time, litTarget) {
      const current = uniforms.uOpacity.value
      const next = THREE.MathUtils.lerp(current, litTarget, 0.12)
      uniforms.uTime.value = time
      uniforms.uOpacity.value = next

      const s = THREE.MathUtils.clamp(next * 1.04, 0.01, 1.15)
      group.scale.setScalar(s)

      const flicker =
        0.92 +
        Math.sin(time * 7.4 + seed) * 0.06 +
        Math.cos(time * 13.1 + seed * 1.9) * 0.03

      spriteMat.opacity = next * 0.56 * flicker
      light.intensity = next * 1.15 * flicker
      halo.scale.setScalar(0.62 + 0.08 * flicker)
    },
  }
}
