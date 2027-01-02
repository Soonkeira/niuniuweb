import * as T from 'three'

const V = (...args) => new T.Vector3(...args)
const TAU = 2 * Math.PI
const TREE_CAPACITY = 2000

// Draw a warm hand-cut paper charm with optional golden inner rim for Huya-bound avatars.
export function paintCharmCutout(ctx, img, { goldRim = false, size = 256 } = {}) {
  const half = size / 2
  const rOuter = size * .44
  const rInner = size * .375
  ctx.clearRect(0, 0, size, size)
  // Soft paper backing with organic scallop border.
  ctx.save()
  ctx.fillStyle = goldRim ? '#fff7e2' : '#fcf8ee'
  ctx.beginPath()
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * TAU
    const wobble = 1 + .018 * Math.sin(a * 6 + .4) + .012 * Math.cos(a * 11)
    const x = half + Math.cos(a) * rOuter * wobble
    const y = half + Math.sin(a) * rOuter * wobble
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
  ctx.lineWidth = Math.max(2, size * .014)
  ctx.strokeStyle = goldRim ? '#d6a446' : '#c9b794'
  ctx.stroke()

  // Clip circular avatar portrait inside the paper charm.
  ctx.beginPath()
  ctx.arc(half, half, rInner, 0, TAU)
  ctx.closePath()
  ctx.clip()
  if (img && img.naturalWidth > 0) {
    const sw = img.naturalWidth
    const sh = img.naturalHeight
    const side = Math.min(sw, sh)
    const sx = (sw - side) / 2
    const sy = (sh - side) / 2
    ctx.drawImage(img, sx, sy, side, side, half - rInner, half - rInner, rInner * 2, rInner * 2)
  } else {
    ctx.fillStyle = '#eadfc8'
    ctx.fillRect(0, 0, size, size)
  }
  ctx.restore()

  if (goldRim) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(half, half, rInner + size * .01, 0, TAU)
    ctx.lineWidth = Math.max(2.5, size * .018)
    ctx.strokeStyle = '#dfb152'
    ctx.stroke()
    ctx.restore()
  }
}

export function createWebGallery({
  surfaces,
  seats,
  scene,
  sheetTex,
  sheet,
  tiles,
  ink,
  personal,
  angle,
  radial,
  camera,
  timber,
  render,
}) {
  // Deterministic 2001-slot layout per tree: slot 0 reserved for featured personal plaque,
  // slots 1..2000 hold local_slot 0..1999 for any tree in the year's forest.
  let seed = 310844616
  const R = (lo = 0, hi = 1) => lo + (hi - lo) * ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const up = V(0, 1, 0)
  const temp = new T.Object3D()

  const slotMeta = seats.map((v, idx) => {
    const a = angle(v)
    const tilt = R(-.245, .245)
    const s = v.size
    const yaw = a + R(-.26, .26)
    const pin = v.clone().add(V(-Math.sin(tilt) * .32 * s, .32 * s, 0).applyAxisAngle(V(0, 1, 0), yaw)).add(radial(yaw, .009))
    return { slot: idx, v: v.clone(), yaw, tilt, s, pin, end: v.hook.clone(), yard: Boolean(v.yard) }
  })

  const occupied = new Set()
  const crowded = (p) => [p.x, p.y, p.z].map((x) => Math.round(x * 10)).join('/')
  const hosts = surfaces.filter((p, i) => i % 2 === 0 && Math.hypot(p.x, p.z) > 1.13)
  for (let i = hosts.length - 1; i > 0; i--) {
    const n = Math.floor(R(0, i + 1))
    ;[hosts[i], hosts[n]] = [hosts[n], hosts[i]]
  }
  let cursor = 0
  const LIMIT = TREE_CAPACITY + 1
  for (let idx = slotMeta.length; idx < LIMIT; idx++) {
    let v, hook, a, s
    for (let n = 0; n < 24; n++) {
      hook = hosts[cursor++ % hosts.length]
      a = angle(hook)
      s = R(.11, .195)
      v = hook.clone().add(radial(a, .06, -R(.12, .31)))
      const key = crowded(v)
      if (occupied.has(key) || v.y < 2.22 || v.distanceToSquared(slotMeta[0].v) < .45) continue
      occupied.add(key)
      break
    }
    const yaw = a + R(-.38, .38)
    const tilt = R(-.36, .36)
    slotMeta.push({ slot: idx, v, yaw, tilt, s, pin: v.clone().add(V(0, s * .29, 0)), end: hook.clone(), yard: false })
  }

  // Dynamic 256-slot LRU atlas for Huya-bound avatars (allocated lazily on first Huya avatar load).
  const AVA_GRID = 16
  const AVA_CELL = 128
  const MAX_ATLAS_CELLS = AVA_GRID * AVA_GRID
  const MAX_IMG_CACHE = 256
  const MAX_CONCURRENT_LOADS = 4
  const RETRY_COOLDOWN_MS = 25000

  let customCanvas = null
  let customCtx = null
  let customTex = new T.DataTexture(new Uint8Array(4), 1, 1, T.RGBAFormat)
  customTex.needsUpdate = true
  let shaderRef = null

  let tmpCellCanvas = null
  let tmpCellCtx = null

  function ensureCustomAtlas() {
    if (customCanvas) return
    customCanvas = document.createElement('canvas')
    customCanvas.width = customCanvas.height = AVA_GRID * AVA_CELL
    customCtx = customCanvas.getContext('2d')
    const tex = new T.CanvasTexture(customCanvas)
    tex.colorSpace = T.SRGBColorSpace
    tex.anisotropy = 4
    customTex.dispose()
    customTex = tex
    if (shaderRef) shaderRef.uniforms.customTex.value = customTex
    tmpCellCanvas = document.createElement('canvas')
    tmpCellCanvas.width = tmpCellCanvas.height = AVA_CELL
    tmpCellCtx = tmpCellCanvas.getContext('2d')
  }

  const atlasCells = new Map()      // cellIdx -> { url, lastUsed }
  const urlToCell = new Map()       // url -> cellIdx
  const imgCache = new Map()        // url -> HTMLImageElement (LRU bounded)
  const inflight = new Map()        // url -> Set<callback>
  const failedAt = new Map()        // url -> timestamp
  let urlToInstIndices = new Map()  // url -> number[] on current tree
  let activeLoads = 0

  // Instanced geometry for all public wishes on the active tree.
  const g = new T.PlaneGeometry(1, 1)
  const tileOffset = new T.InstancedBufferAttribute(new Float32Array(LIMIT * 2), 2)
  const customCellAttr = new T.InstancedBufferAttribute(new Float32Array(LIMIT), 1)
  const goldAttr = new T.InstancedBufferAttribute(new Float32Array(LIMIT), 1)
  g.setAttribute('tileOffset', tileOffset)
  g.setAttribute('customCell', customCellAttr)
  g.setAttribute('isGold', goldAttr)

  const mat = new T.MeshBasicMaterial({ map: sheetTex, side: T.DoubleSide, alphaTest: .42, alphaToCoverage: true })
  mat.customProgramCacheKey = () => 'wish-gallery-card'
  mat.onBeforeCompile = (shader) => {
    shaderRef = shader
    shader.uniforms.customTex = { value: customTex }
    shader.vertexShader =
      'attribute vec2 tileOffset; attribute float customCell, isGold; varying vec2 vCustomUv; varying float vHasCustom, vGold, vSize;\n' +
      shader.vertexShader
        .replace(
          '#include <uv_vertex>',
          `#include <uv_vertex>
           vMapUv = (uv + tileOffset) / 6.0;
           vHasCustom = step(-0.5, customCell);
           float cc = max(customCell, 0.0);
           float cx = mod(cc, ${AVA_GRID}.0);
           float cy = ${AVA_GRID - 1}.0 - floor(cc / ${AVA_GRID}.0);
           vCustomUv = (uv + vec2(cx, cy)) / ${AVA_GRID}.0;
           vGold = isGold;`
        )
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
           vSize = length(instanceMatrix[0].xyz) / max(.1, -mvPosition.z);`
        )
    shader.fragmentShader =
      'uniform sampler2D customTex; varying vec2 vCustomUv; varying float vHasCustom, vGold, vSize;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `vec4 inkColor = vHasCustom > 0.5 ? texture2D(customTex, vCustomUv) : texture2D(map, vMapUv);
         float closeUp = smoothstep(.024, .068, vSize);
         float paperRim = closeUp * (1. - smoothstep(.44, .86, inkColor.a));
         vec3 rimCol = vGold > 0.5 ? vec3(.95, .79, .42) : vec3(.96, .90, .78);
         inkColor.rgb = mix(inkColor.rgb, rimCol, paperRim * (vGold > 0.5 ? .72 : .42));
         inkColor.rgb *= mix(.76, 1., smoothstep(.007, .032, vSize));
         diffuseColor *= inkColor;`
      )
  }

  const icons = new T.InstancedMesh(g, mat, LIMIT)
  const cord = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial({ color: 0x8a3426 }), LIMIT)
  const redKnot = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshLambertMaterial({ color: 0xa82e20 }), LIMIT)
  const goldKnot = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshLambertMaterial({ color: 0xd9a441, emissive: 0x4b2f06, emissiveIntensity: .35 }), LIMIT)
  icons.count = cord.count = redKnot.count = goldKnot.count = 0
  scene.add(icons, cord, redKnot, goldKnot)

  // Personal plaque texture (uses dynamic 256x256 canvas for Huya avatar OR preset tile).
  const personalCanvas = document.createElement('canvas')
  personalCanvas.width = personalCanvas.height = 256
  const personalCtx = personalCanvas.getContext('2d')
  const personalTex = new T.CanvasTexture(personalCanvas)
  personalTex.colorSpace = T.SRGBColorSpace
  const personalPhotoMat = new T.MeshBasicMaterial({ map: personalTex, side: T.DoubleSide, alphaTest: .42, alphaToCoverage: true })
  const personalPlaneGeo = new T.PlaneGeometry(1, 1)

  let publicWishes = []
  let huyaPublicWishes = []
  let personalWish = null
  let personalSlotObj = slotMeta[0]
  let dirty = true
  const lastMat = new Float32Array(16)
  let lastW = 0
  let lastH = 0
  const buckets = new Map()
  const vp = new T.Matrix4()
  const clip = V()
  const ray = new T.Raycaster()
  const point = V()
  const plane = new T.Plane()
  const planeNormal = V()

  function touchImgCache(url, img) {
    if (imgCache.has(url)) imgCache.delete(url)
    imgCache.set(url, img)
    if (imgCache.size > MAX_IMG_CACHE) {
      imgCache.delete(imgCache.keys().next().value)
    }
  }

  function allocateAtlasCell(url) {
    const now = performance.now()
    if (urlToCell.has(url)) {
      const existingCell = urlToCell.get(url)
      const meta = atlasCells.get(existingCell)
      if (meta) meta.lastUsed = now
      return existingCell
    }
    if (atlasCells.size < MAX_ATLAS_CELLS) {
      for (let c = 0; c < MAX_ATLAS_CELLS; c++) {
        if (!atlasCells.has(c)) {
          atlasCells.set(c, { url, lastUsed: now })
          urlToCell.set(url, c)
          return c
        }
      }
    }
    // Evict least-recently-used cell (prefer cells not referenced on the active tree).
    let victimCell = -1
    let victimScore = Infinity
    for (const [c, meta] of atlasCells.entries()) {
      const onCurrentTree = urlToInstIndices.has(meta.url)
      const score = meta.lastUsed + (onCurrentTree ? 1e12 : 0)
      if (score < victimScore) {
        victimScore = score
        victimCell = c
      }
    }
    if (victimCell < 0) return -1
    const old = atlasCells.get(victimCell)
    if (old) {
      urlToCell.delete(old.url)
      const oldIndices = urlToInstIndices.get(old.url)
      if (oldIndices) {
        for (const idx of oldIndices) customCellAttr.setX(idx, -1)
        customCellAttr.needsUpdate = true
      }
    }
    atlasCells.set(victimCell, { url, lastUsed: now })
    urlToCell.set(url, victimCell)
    return victimCell
  }

  function paintUrlIntoAtlas(url, img) {
    ensureCustomAtlas()
    const cell = allocateAtlasCell(url)
    if (cell < 0) return -1
    const cx = (cell % AVA_GRID) * AVA_CELL
    const cy = Math.floor(cell / AVA_GRID) * AVA_CELL
    paintCharmCutout(tmpCellCtx, img, { goldRim: true, size: AVA_CELL })
    customCtx.clearRect(cx, cy, AVA_CELL, AVA_CELL)
    customCtx.drawImage(tmpCellCanvas, cx, cy)
    customTex.needsUpdate = true

    const indices = urlToInstIndices.get(url)
    if (indices && indices.length) {
      for (const idx of indices) customCellAttr.setX(idx, cell)
      customCellAttr.needsUpdate = true
      render()
    }
    return cell
  }

  function fetchAvatarImage(url, { priority = false, onReady = null } = {}) {
    if (!url) return false
    const cached = imgCache.get(url)
    if (cached && cached.complete && cached.naturalWidth > 0) {
      touchImgCache(url, cached)
      if (urlToInstIndices.has(url) && !urlToCell.has(url)) {
        paintUrlIntoAtlas(url, cached)
      } else if (urlToCell.has(url)) {
        const meta = atlasCells.get(urlToCell.get(url))
        if (meta) meta.lastUsed = performance.now()
      }
      if (onReady) onReady(cached)
      return true
    }

    const lastFail = failedAt.get(url)
    if (!priority && lastFail && performance.now() - lastFail < RETRY_COOLDOWN_MS) {
      return false
    }

    if (inflight.has(url)) {
      if (onReady) inflight.get(url).add(onReady)
      return true
    }

    if (!priority && activeLoads >= MAX_CONCURRENT_LOADS) {
      return false
    }

    const callbacks = new Set()
    if (onReady) callbacks.add(onReady)
    inflight.set(url, callbacks)
    activeLoads += 1

    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      activeLoads = Math.max(0, activeLoads - 1)
      const cbs = inflight.get(url)
      inflight.delete(url)
      if (img.naturalWidth > 0) {
        failedAt.delete(url)
        touchImgCache(url, img)
        if (urlToInstIndices.has(url)) {
          paintUrlIntoAtlas(url, img)
        }
        if (cbs) for (const fn of cbs) fn(img)
      }
    }
    img.onerror = () => {
      activeLoads = Math.max(0, activeLoads - 1)
      inflight.delete(url)
      failedAt.set(url, performance.now())
    }
    img.src = url
    return true
  }

  // Distance-prioritized lazy avatar loader: keeps network & GPU atlas bounded even with 2,000 Huya cards.
  function pumpVisibleAvatars(cameraPos, mode = 'all', camDist = 20) {
    if (!huyaPublicWishes.length || !cameraPos) return
    const now = performance.now()
    const zoomedIn = mode === 'branch' || camDist <= 14.5
    const maxDistSq = zoomedIn ? 15.5 * 15.5 : 26 * 26
    const maxBudget = zoomedIn ? 160 : 36

    const candidates = []
    for (let i = 0; i < huyaPublicWishes.length; i++) {
      const w = huyaPublicWishes[i]
      const distSq = cameraPos.distanceToSquared(w.v)
      if (distSq <= maxDistSq) {
        candidates.push({ w, distSq })
      }
    }
    if (!candidates.length) return
    candidates.sort((a, b) => a.distSq - b.distSq)
    const limit = Math.min(candidates.length, maxBudget)

    let cellChanged = false
    for (let i = 0; i < limit; i++) {
      const { w } = candidates[i]
      const url = w.avatar_url
      if (!url) continue
      if (urlToCell.has(url)) {
        const cell = urlToCell.get(url)
        const meta = atlasCells.get(cell)
        if (meta) meta.lastUsed = now
        if (customCellAttr.getX(w._instIdx) !== cell) {
          customCellAttr.setX(w._instIdx, cell)
          cellChanged = true
        }
        continue
      }
      const cached = imgCache.get(url)
      if (cached && cached.complete && cached.naturalWidth > 0) {
        paintUrlIntoAtlas(url, cached)
        continue
      }
      if (activeLoads >= MAX_CONCURRENT_LOADS) break
      fetchAvatarImage(url, { priority: false })
    }
    if (cellChanged) {
      customCellAttr.needsUpdate = true
      render()
    }
  }

  function applyPersonalVisual(wish, mesh) {
    if (!wish || !mesh) return
    const iconIdx = Math.max(0, Math.min(35, Number(wish.icon_idx) || 0))
    personal.userData.icon = iconIdx
    personal.userData.avatarUrl = wish.avatar_mode === 'huya' && wish.avatar_url ? wish.avatar_url : ''
    if (wish.avatar_mode === 'huya' && wish.avatar_url) {
      mesh.geometry = tiles[iconIdx]
      mesh.material = ink
      fetchAvatarImage(wish.avatar_url, {
        priority: true,
        onReady: (img) => {
          if (personal.userData.avatarUrl !== wish.avatar_url) return
          paintCharmCutout(personalCtx, img, { goldRim: true, size: 256 })
          personalTex.needsUpdate = true
          mesh.geometry = personalPlaneGeo
          mesh.material = personalPhotoMat
          render()
        },
      })
    } else {
      mesh.geometry = tiles[iconIdx]
      mesh.material = ink
    }
  }

  function setWishes(wishes, me, personalMesh) {
    personalWish = me || null
    const meId = personalWish ? personalWish.id : null
    const others = (wishes || []).filter((w) => w.id !== meId)
    publicWishes = []
    huyaPublicWishes = []
    urlToInstIndices = new Map()

    let redCount = 0
    let goldCount = 0
    const whiteCol = new T.Color(0xffffff)
    const goldTint = new T.Color(0xfff8e6)

    for (let i = 0; i < others.length && i < LIMIT - 1; i++) {
      const w = others[i]
      // Reserve slot 0 for personal plaque; map each tree's local_slot (0..1999) deterministically to slots 1..2000.
      const rawLocal = Number.isFinite(Number(w.local_slot))
        ? Number(w.local_slot)
        : (Number(w.slot_index) || i) % TREE_CAPACITY
      const mappedSlot = Math.max(1, Math.min(slotMeta.length - 1, rawLocal + 1))
      const sm = slotMeta[mappedSlot]
      const entry = {
        ...w,
        v: sm.v,
        yaw: sm.yaw,
        tilt: sm.tilt,
        s: sm.s,
        pin: sm.pin,
        end: sm.end,
        _instIdx: i,
      }
      publicWishes.push(entry)

      temp.position.copy(sm.v)
      temp.rotation.set(0, sm.yaw, sm.tilt, 'YXZ')
      temp.scale.set(sm.s, sm.s, 1)
      temp.updateMatrix()
      icons.setMatrixAt(i, temp.matrix)

      const isGold = w.tier === 'huya' || w.tier === 'official'
      icons.setColorAt(i, isGold ? goldTint : whiteCol)
      const iconIdx = Math.max(0, Math.min(35, Number(w.icon_idx) || 0))
      tileOffset.setXY(i, iconIdx % 6, 5 - Math.floor(iconIdx / 6))
      goldAttr.setX(i, isGold ? 1 : 0)

      let cell = -1
      if (w.avatar_mode === 'huya' && w.avatar_url) {
        huyaPublicWishes.push(entry)
        if (!urlToInstIndices.has(w.avatar_url)) urlToInstIndices.set(w.avatar_url, [])
        urlToInstIndices.get(w.avatar_url).push(i)
        if (urlToCell.has(w.avatar_url)) {
          cell = urlToCell.get(w.avatar_url)
          const meta = atlasCells.get(cell)
          if (meta) meta.lastUsed = performance.now()
        }
      }
      customCellAttr.setX(i, cell)

      const d = sm.pin.clone().sub(sm.end)
      const width = i < 40 ? .011 : .007
      temp.position.copy(sm.pin).lerp(sm.end, .5)
      temp.scale.set(width, d.length(), width)
      temp.quaternion.setFromUnitVectors(up, d.normalize())
      temp.updateMatrix()
      cord.setMatrixAt(i, temp.matrix)

      temp.position.copy(sm.pin)
      temp.rotation.set(0, sm.yaw, sm.tilt, 'YXZ')
      temp.scale.set(.017, .026, .017)
      temp.updateMatrix()
      if (isGold) {
        goldKnot.setMatrixAt(goldCount++, temp.matrix)
      } else {
        redKnot.setMatrixAt(redCount++, temp.matrix)
      }
    }

    icons.count = cord.count = publicWishes.length
    redKnot.count = redCount
    goldKnot.count = goldCount
    icons.instanceMatrix.needsUpdate = true
    if (icons.instanceColor) icons.instanceColor.needsUpdate = true
    cord.instanceMatrix.needsUpdate = true
    redKnot.instanceMatrix.needsUpdate = true
    goldKnot.instanceMatrix.needsUpdate = true
    tileOffset.needsUpdate = true
    customCellAttr.needsUpdate = true
    goldAttr.needsUpdate = true
    for (const m of [icons, cord, redKnot, goldKnot]) {
      if (m.count > 0) m.computeBoundingSphere()
    }

    if (personalWish) {
      personalWish = {
        ...personalWish,
        v: personalSlotObj.v,
        yaw: personalSlotObj.yaw,
        tilt: personalSlotObj.tilt,
        s: personalSlotObj.s,
        pin: personalSlotObj.pin,
        end: personalSlotObj.end,
        isPersonal: true,
      }
      applyPersonalVisual(personalWish, personalMesh)
    }
    dirty = true
  }

  function previewPortrait(wish, ctx) {
    ctx.clearRect(0, 0, 256, 256)
    const iconIdx = Math.max(0, Math.min(35, Number(wish && wish.icon_idx) || 0))
    const cell = sheet.width / 6
    const drawPreset = () => {
      ctx.drawImage(sheet, (iconIdx % 6) * cell, Math.floor(iconIdx / 6) * cell, cell, cell, 0, 0, 256, 256)
    }
    if (wish && wish.avatar_mode === 'huya' && wish.avatar_url) {
      const cached = imgCache.get(wish.avatar_url)
      if (cached && cached.complete && cached.naturalWidth > 0) {
        paintCharmCutout(ctx, cached, { goldRim: true, size: 256 })
        return
      }
      drawPreset()
      fetchAvatarImage(wish.avatar_url, {
        priority: true,
        onReady: (img) => {
          paintCharmCutout(ctx, img, { goldRim: true, size: 256 })
        },
      })
      return
    }
    drawPreset()
  }

  // Lazily build a lightweight 288x288 hit-test alpha mask on first preset-card hit
  // instead of stalling startup with a 9.4 MB 1536x1536 getImageData readback.
  const MASK_TILE = 48
  const MASK_SIDE = MASK_TILE * 6
  let sheetAlphaMask = null
  function invalidateAlphaMask() {
    sheetAlphaMask = null
  }
  function getSheetAlphaMask() {
    if (sheetAlphaMask) return sheetAlphaMask
    const mc = document.createElement('canvas')
    mc.width = mc.height = MASK_SIDE
    const mctx = mc.getContext('2d')
    mctx.drawImage(sheet, 0, 0, sheet.width, sheet.height, 0, 0, MASK_SIDE, MASK_SIDE)
    const rgba = mctx.getImageData(0, 0, MASK_SIDE, MASK_SIDE).data
    const alpha = new Uint8Array(MASK_SIDE * MASK_SIDE)
    for (let i = 0, p = 3; i < alpha.length; i++, p += 4) alpha[i] = rgba[p]
    sheetAlphaMask = alpha
    return alpha
  }

  function allActiveWishes() {
    return personalWish ? [personalWish, ...publicWishes] : publicWishes
  }

  function cameraMoved() {
    if (lastW !== innerWidth || lastH !== innerHeight) return true
    const el = camera.matrixWorld.elements
    for (let i = 0; i < 16; i++) {
      if (Math.abs(el[i] - lastMat[i]) > 1e-5) return true
    }
    return false
  }

  function lookup(e) {
    const listAll = allActiveWishes()
    if (dirty || cameraMoved()) {
      buckets.clear()
      const el = camera.matrixWorld.elements
      for (let i = 0; i < 16; i++) lastMat[i] = el[i]
      lastW = innerWidth
      lastH = innerHeight
      dirty = false
      vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      const coef = innerHeight * camera.projectionMatrix.elements[5] * .5
      for (const w of listAll) {
        const v = w.v
        clip.copy(v).applyMatrix4(vp)
        if (clip.z > 1 || clip.z < 0 || Math.abs(clip.x) > 1.3 || Math.abs(clip.y) > 1.3) continue
        const x = (1 + clip.x) * innerWidth * .5
        const y = (1 - clip.y) * innerHeight * .5
        const depth = camera.position.distanceTo(v)
        const r = Math.min(innerHeight * .66, Math.max(24, (coef * w.s * .88) / depth))
        const entry = { w, x, y, depth, r }
        for (let j = Math.floor((x - r) / 64); j <= Math.floor((x + r) / 64); j++) {
          for (let k = Math.floor((y - r) / 64); k <= Math.floor((y + r) / 64); k++) {
            const id = k * 4096 + j
            if (!buckets.has(id)) buckets.set(id, [])
            buckets.get(id).push(entry)
          }
        }
      }
    }
    const x = e.clientX
    const y = e.clientY
    const list = buckets.get(Math.floor(y / 64) * 4096 + Math.floor(x / 64))
    if (!list) return null
    ray.setFromCamera({ x: (2 * x) / innerWidth - 1, y: 1 - (2 * y) / innerHeight }, camera)
    let result = null
    let best = Infinity
    for (const { w, x: cx, y: cy, depth, r } of list) {
      const dist = Math.hypot(cx - x, cy - y)
      if (dist > r) continue
      const s = Math.sin(w.yaw)
      const c = Math.cos(w.yaw)
      plane.setFromNormalAndCoplanarPoint(planeNormal.set(s, 0, c), w.v)
      if (!ray.ray.intersectPlane(plane, point)) continue
      point.sub(w.v)
      const dx = (point.x * c - point.z * s) / w.s
      const dy = point.y / w.s
      const co = Math.cos(w.tilt)
      const si = Math.sin(w.tilt)
      const u = .5 + dx * co + dy * si
      const vv = .5 + dx * si - dy * co
      const isHuya = w.avatar_mode === 'huya' && w.avatar_url
      let exact = false
      if (isHuya) {
        exact = Math.hypot(u - .5, vv - .5) < .46
      } else if (u >= 0 && vv >= 0 && u < 1 && vv < 1) {
        const iconIdx = Math.max(0, Math.min(35, Number(w.icon_idx) || 0))
        const mask = getSheetAlphaMask()
        const pixel = Math.floor(u * MASK_TILE) + (iconIdx % 6) * MASK_TILE + (Math.floor(vv * MASK_TILE) + Math.floor(iconIdx / 6) * MASK_TILE) * MASK_SIDE
        exact = mask[pixel] > 109
      }
      if (!exact && dist > (e.pointerType === 'touch' ? 24 : 8)) continue
      const score = exact ? depth : 100 + dist + depth * .07
      if (score < best) {
        result = w
        best = score
      }
    }
    if (result && e.type === 'pointerup') {
      const distToPlaque = camera.position.distanceTo(result.v)
      const camCenterDist = Math.hypot(camera.position.x, camera.position.z)
      // Only run full trunk occlusion raycast when the plaque sits past the near canopy shell.
      if (distToPlaque > Math.max(1.5, camCenterDist - 2.6)) {
        ray.set(camera.position, point.subVectors(result.v, camera.position).normalize())
        ray.far = distToPlaque - .14
        if (ray.intersectObject(timber).length) return null
      }
    }
    return result
  }

  return {
    setWishes,
    pumpVisibleAvatars,
    previewPortrait,
    lookup,
    invalidateAlphaMask,
    allActiveWishes,
    get personalWish() { return personalWish },
    material: mat,
    personalPhotoMat,
    get drawn() { return icons.count + (personal.visible ? 1 : 0) },
    get atlasUsed() { return atlasCells.size },
  }
}
