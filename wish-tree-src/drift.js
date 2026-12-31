import * as T from 'three'

// Lightweight 1-draw-call seasonal ambient drift (spring petals, autumn leaves, winter snow).
export function seasonalDrift({ scene, reduced }) {
  const count = 64
  const geo = new T.PlaneGeometry(1, 1)
  const mat = new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, opacity: .82, depthWrite: false })
  const mesh = new T.InstancedMesh(geo, mat, count)
  mesh.frustumCulled = false
  mesh.visible = false
  scene.add(mesh)

  let seed = 61907
  const R = (lo = 0, hi = 1) => lo + (hi - lo) * ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const specs = Array.from({ length: count }, () => ({
    a: R(0, Math.PI * 2),
    r: R(1.1, 4.9),
    y0: R(1.0, 7.6),
    vy: R(.18, .42),
    sway: R(.35, .95),
    phase: R(0, Math.PI * 2),
    size: R(.048, .092),
    spin: R(.7, 2.1) * (R() > .5 ? 1 : -1),
  }))

  const dummy = new T.Object3D()
  const col = new T.Color()
  const palettes = [
    [0xffe6eb, 0xffd1dc, 0xfff5e9, 0xf8c3cf], // Spring petals
    [],                                        // Summer uses fireflies
    [0xdba048, 0xc76c34, 0xe8bc5b, 0xb85828], // Autumn golden leaves
    [0xffffff, 0xeef5fa, 0xe3eef7, 0xf9fcff], // Winter snowflakes
  ]

  let currentSeason = 0

  function setSeason(s) {
    currentSeason = s
    const pal = palettes[s] || []
    mesh.visible = !reduced && pal.length > 0
    if (!mesh.visible) return
    for (let i = 0; i < count; i++) {
      col.setHex(pal[i % pal.length])
      mesh.setColorAt(i, col)
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mat.opacity = s === 3 ? .88 : .80
    tick(performance.now())
  }

  function tick(ms) {
    if (!mesh.visible || reduced) return
    const t = ms * .001
    const isSnow = currentSeason === 3
    const speedScale = isSnow ? .72 : currentSeason === 2 ? .95 : .68
    for (let i = 0; i < count; i++) {
      const p = specs[i]
      const span = 6.9
      const y = 7.6 - (((7.6 - p.y0) + t * p.vy * speedScale) % span)
      const angle = p.a + t * .08 * (i % 2 ? 1 : -1)
      const driftR = p.r + Math.sin(t * p.sway + p.phase) * .38
      dummy.position.set(
        driftR * Math.sin(angle),
        y,
        driftR * Math.cos(angle)
      )
      if (isSnow) {
        dummy.rotation.set(t * .4 + p.phase, t * .6, p.phase)
        dummy.scale.set(p.size * .72, p.size * .72, 1)
      } else if (currentSeason === 2) {
        dummy.rotation.set(t * p.spin, t * p.spin * .7 + p.phase, Math.sin(t * 2 + p.phase) * .8)
        dummy.scale.set(p.size * 1.15, p.size * .62, 1)
      } else {
        dummy.rotation.set(t * p.spin * .6 + p.phase, t * .5, Math.cos(t * 1.7 + p.phase) * .9)
        dummy.scale.set(p.size * .85, p.size * .58, 1)
      }
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }

  return { setSeason, tick }
}
