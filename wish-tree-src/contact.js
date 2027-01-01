import * as T from 'three'

const SPAN = 11

// Attach a live contactMap uniform once at material creation so baking later causes zero shader recompilation.
export function initGroundContact(material) {
  const white = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1)
  white.needsUpdate = true
  const uniform = { value: white }
  const previous = material.onBeforeCompile
  const program = material.customProgramCacheKey ? material.customProgramCacheKey() : 'meadow'
  material.customProgramCacheKey = () => program + '-contact'
  material.onBeforeCompile = function (shader, renderer) {
    if (previous) previous.call(this, shader, renderer)
    shader.uniforms.contactMap = uniform
    shader.vertexShader = 'varying vec2 shadowCoord;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      `shadowCoord=(modelMatrix*vec4(transformed,1.)).xz/${SPAN}.0+.5;\n#include <project_vertex>`
    )
    shader.fragmentShader = 'varying vec2 shadowCoord;uniform sampler2D contactMap;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>\ndiffuseColor.rgb*=texture2D(contactMap,shadowCoord).rgb;`
    )
  }
  material.userData.contactUniform = uniform
  return uniform
}

// Bake the diffuse contact term once in garden coordinates. Fur and moving
// extremities don't need to redraw a shadow map every animation frame.
export function groundContact(material, occupants, timber, stones, floor) {
  const size = 512, span = SPAN
  const map = document.createElement('canvas'); map.width = map.height = size
  const c = map.getContext('2d')
  c.fillStyle = 'white'; c.fillRect(0, 0, size, size)
  c.translate(size / 2, size / 2); c.scale(size / span, size / span)
  const shade = c.createRadialGradient(0, 0, 0, 0, 0, 1)
  shade.addColorStop(0, '#181b20'); shade.addColorStop(.35, '#35352bcd'); shade.addColorStop(.68, '#55483a55'); shade.addColorStop(1, '#53453700')
  c.fillStyle = shade
  function dab(x, z, w, h, angle, strength) {
    c.save(); c.translate(x, z); c.rotate(angle); c.scale(w, h)
    c.globalAlpha = strength; c.fillRect(-1, -1, 2, 2); c.restore()
  }
  const v = new T.Vector3()
  function imprint(mesh, cutoff, radius, weight) {
    const points = mesh.geometry.attributes.position, cells = new Set()
    for (let i = 0; i < points.count; i++) {
      v.fromBufferAttribute(points, i).applyMatrix4(mesh.matrixWorld)
      const gap = v.y - floor(v.x, v.z)
      if (gap > cutoff || gap < -.1) continue
      const key = Math.round(v.x / radius) * 2048 + Math.round(v.z / radius)
      if (cells.has(key)) continue
      cells.add(key)
      dab(v.x, v.z, radius * 1.9, radius * 1.9, 0, weight * (1 - Math.max(0, gap) / cutoff))
    }
  }
  dab(-.54, 0, 1.58, 1.26, 0, .57)
  imprint(timber, .29, .098, .27)
  for (const { point: p, h, root, kind } of occupants) {
    if (!root || kind === '锦鲤' || kind === '树上知了') continue
    dab(p.x, p.z, h * .83, h * .63, -root.rotation.y, .28)
    dab(p.x, p.z, h * .53, h * .39, -root.rotation.y, .36)
    root.updateMatrixWorld(true)
    root.traverse(m => { if (m.isMesh && !m.userData.fuzz) imprint(m, h * .105, h * .053, .31) })
  }
  for (const { x, z, w, d, angle } of stones) dab(x, z, w * 1.64, d * 1.62, angle, .56)
  const tex = new T.CanvasTexture(map); tex.flipY = false
  const uniform = material.userData.contactUniform || initGroundContact(material)
  const old = uniform.value
  uniform.value = tex
  if (old && old.dispose) old.dispose()
}
