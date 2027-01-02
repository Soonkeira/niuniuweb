import { meadow } from './meadow.js'
import { breeze } from './breeze.js'
import { courtyard } from './courtyard.js'
import { grow } from './canopy.js'
import { explore } from './explore.js'
import { growth } from './growth.js'
import { ritual } from './ceremony.js'
import { seasonalDrift } from './drift.js'
import { createWebGallery, paintCharmCutout } from './web-gallery.js'
import * as T from 'three'

const $ = (s) => document.querySelector(s)
const V = (...p) => new T.Vector3(...p)
const C = (c) => new T.Color(c)
const A = 2 * Math.PI
const clamp = T.MathUtils.clamp
const TITLES = ['万事胜意', '平安喜乐', '心想事成', '山海相逢', '所愿皆成', '一切顺利', '岁岁常安', '好事发生']

let seed = 27139
const R = (lo = 0, hi = 1) => lo + (hi - lo) * ((seed = (seed * 16807) % 2147483647) / 2147483647)
const pick = (a) => a[Math.floor(Math.random() * a.length)]
const radial = (a, r, y = 0) => V(r * Math.sin(a), y, r * Math.cos(a))

function getBeijingClock() {
  const d = new Date(Date.now() + 8 * 3600 * 1000)
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    hour: d.getUTCHours(),
  }
}

function defaultSeasonFromMonth(month) {
  if (month >= 3 && month <= 5) return 0
  if (month >= 6 && month <= 8) return 1
  if (month >= 9 && month <= 11) return 2
  return 3
}

function defaultPhaseFromClock(hour) {
  try {
    const pref = localStorage.getItem('nn-home-theme')
    if (pref === 'dark') return 3
    if (pref === 'light') return 1
  } catch {}
  if (hour >= 5 && hour <= 8) return 0
  if (hour >= 9 && hour <= 16) return 1
  if (hour >= 17 && hour <= 19) return 2
  return 3
}

async function create() {
  if (window.NNMemberUI && typeof window.NNMemberUI.init === 'function') {
    window.NNMemberUI.init({ mount: '#memberNavSlot' })
  }

  const chromeTop = $('#wtChromeTop')
  if (typeof ResizeObserver === 'function' && chromeTop) {
    new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect
      const h = Math.ceil(rect ? rect.height : chromeTop.getBoundingClientRect().height)
      document.body.style.setProperty('--wt-top', `${Math.max(44, h)}px`)
    }).observe(chromeTop)
  }

  const isMobile = innerWidth < 760 || matchMedia('(pointer: coarse)').matches
  const atlas = $('#atlas')
  const bgEl = $('#bg')
  const moonEl = $('#moon')
  const stepsEl = $('#steps')
  const levelEl = $('#level')
  const upBtn = $('#up')
  const downBtn = $('#down')
  const tipEl = $('#tip')
  const residentEl = $('#resident')
  const spinBtn = $('#spin')
  const subtitleEl = $('#subtitle')
  const hangBtn = $('#hang')
  const meetBtn = $('#meet')
  const loadingEl = $('#loading')

  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(36, 1, .045, 100)
  const canvas = $('#tree')
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.debug.checkShaderErrors = false
  const hemi = new T.HemisphereLight(0xfffbef, 0xdccbc3, 1.84)
  const sun = new T.DirectionalLight(0xfff1d3, 1.76)
  const back = new T.DirectionalLight(0xfff4d5, .76)
  const lanternGlow = new T.PointLight(0xffb45c, 0, 12.5, 1.45)
  sun.position.set(-6, 10, 6)
  back.position.set(3, 4, -6)
  lanternGlow.position.set(0, 2.35, .55)
  scene.add(hemi, sun, back, lanternGlow)

  renderer.shadowMap.enabled = !isMobile
  if (!isMobile) {
    renderer.shadowMap.type = T.PCFShadowMap
    renderer.shadowMap.autoUpdate = false
    renderer.shadowMap.needsUpdate = true
    sun.castShadow = true
    sun.target.position.set(0, 3.7, 0)
    scene.add(sun.target)
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.bias = -.00024
    sun.shadow.normalBias = .012
    Object.assign(sun.shadow.camera, { left: -6.35, right: 6.35, bottom: -5.65, top: 5.65, near: .1, far: 22 })
    sun.shadow.camera.updateProjectionMatrix()
  }

  const mat = (color, opts = {}) => new T.MeshLambertMaterial({ color, ...opts })
  const ball = new T.DodecahedronGeometry(1, 0)
  const box = new T.BoxGeometry()
  const tmp = new T.Object3D()
  const batches = new Map()
  function put(g, m, p, x, y = x, z = x, ry = 0, rx = 0, rz = 0, col = 0xffffff) {
    if (!batches.has(m)) batches.set(m, new Map())
    const batch = batches.get(m)
    if (!batch.has(g)) batch.set(g, [])
    tmp.position.copy(p)
    tmp.rotation.set(rx, ry, rz, 'YXZ')
    tmp.scale.set(x, y, z)
    tmp.updateMatrix()
    batch.get(g).push([tmp.matrix.clone(), C(col)])
  }
  function connect(a, b, r, m, col) {
    const d = b.clone().sub(a)
    const e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), 'YXZ')
    put(box, m, a.clone().lerp(b, .5), r, d.length(), r, e.y, e.x, e.z, col)
  }

  const gr = document.createElement('canvas')
  gr.width = gr.height = 256
  const ctx = gr.getContext('2d')
  const im = ctx.createImageData(256, 256)
  for (let i = 0; i < im.data.length; i += 4) {
    const c = R(180, 255)
    im.data.set([c, c, c, 255], i)
  }
  ctx.putImageData(im, 0, 0)
  const paper = new T.CanvasTexture(gr)
  paper.wrapS = paper.wrapT = T.RepeatWrapping
  const bark = isMobile
    ? new T.MeshLambertMaterial({ vertexColors: true, map: paper })
    : new T.MeshStandardMaterial({ vertexColors: true, map: paper, roughness: .9 })
  const leafMat = mat(0xffffff, { side: T.DoubleSide, vertexColors: true, map: paper })
  const rock = mat(0xffffff, { flatShading: true, map: paper })
  const moss = mat(0xffffff, { map: paper, side: T.DoubleSide })
  const branches = []
  const buds = []
  const tops = []
  const surfaces = []
  const { timber, leaf, leaves, snow, trunk, setBarkSeason } = grow({
    gr, im, bark, leafMat, branches, buds, tops, surfaces, put, ball, moss, mat, scene, tmp,
  })

  const wind = breeze(leafMat, moss)
  const grass = meadow({ scene, put, green: wind.green, ball, isMobile })
  seed = 30691025
  const yardSlots = []
  for (const [base, len] of [[1.47, 3.05]]) {
    let last
    for (let i = 0; i <= Math.ceil(len * 3.28); i++) {
      const p = radial(base + i * .3, 4.08, .75)
      p.z *= .82
      put(box, rock, p.clone().add(V(0, -.21, 0)), .078, .701, .069, i * .3, 0, R(-.09, .09), 0x694d35)
      if (last) {
        for (const h of [0, -.25]) connect(last.clone().add(V(0, h, 0)), p.clone().add(V(0, h, 0)), .055, rock, 0x795b43)
        for (const k of [.18, .5, .84]) if (R() > .25) yardSlots.push(last.clone().lerp(p, k))
      }
      last = p
    }
  }
  const shadeCtx = document.createElement('canvas')
  shadeCtx.width = shadeCtx.height = 128
  const sctx = shadeCtx.getContext('2d')
  const grad = sctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, '#211810ac')
  grad.addColorStop(.61, '#493a2d66')
  grad.addColorStop(1, '#453d3300')
  sctx.fillStyle = grad
  sctx.fillRect(0, 0, 128, 128)
  const soft = new T.CanvasTexture(shadeCtx)
  const shadow = new T.Mesh(new T.PlaneGeometry(13, 11), new T.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false }))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -.46
  scene.add(shadow)

  const tine = mat(0x904031)
  const lantern = mat(0xc44725, { emissive: 0x651808 })
  const cap = mat(0xbe8846)
  const angle = (p) => Math.atan2(p.x, p.z)
  const radius = (p) => Math.hypot(p.x, p.z)
  const candidates = tops.filter((p) => radius(p) > 1.1).sort((a, b) => radius(b) - radius(a))
  const surfBuckets = new Map()
  for (const b of surfaces) {
    const k = Math.floor(b.y * 2)
    let arr = surfBuckets.get(k)
    if (!arr) { arr = []; surfBuckets.set(k, arr) }
    arr.push(b)
  }
  const seats = []
  for (const p of candidates) {
    const a = angle(p)
    const r = radius(p)
    if (seats.some((v) => Math.abs(v.y - p.y) < .285 && Math.abs(Math.sin((angle(v) - a) * .5)) * r * 2 < .285 && radius(v) > r + .6)) continue
    if (R() < .09 + .08 * Math.cos(p.y * 6 + a * 9)) continue
    const v = p.clone().add(radial(a, .12, -R(.165, .385)))
    const size = R(.202, .389) * (R() < .112 ? 1.32 : 1)
    if (seats.some((q) => q.distanceTo(v) < .42 * (q.size + size) + .014 || Math.hypot(q.y - v.y, Math.sin((angle(q) - a) / 2) * r * 2) < (q.size + size) * .336)) continue
    let ext = 0
    const dx = Math.sin(a)
    const dz = Math.cos(a)
    const yLim = .17 + size * .42
    const xLim = .15 + size * .43
    const bLo = Math.floor((v.y - yLim) * 2)
    const bHi = Math.floor((v.y + yLim) * 2)
    for (let bk = bLo; bk <= bHi; bk++) {
      const bucket = surfBuckets.get(bk)
      if (!bucket) continue
      for (let bi = 0; bi < bucket.length; bi++) {
        const b = bucket[bi]
        if (Math.abs(b.y - v.y) > yLim || Math.abs(b.x * dz - b.z * dx) > xLim) continue
        ext = Math.max(ext, b.x * dx + b.z * dz - r + .085)
      }
    }
    if (ext > .7) continue
    v.add(radial(a, Math.max(0, ext - .066)))
    v.size = size
    v.hook = p
    seats.push(v)
  }
  seats.sort((a, b) => Math.hypot(a.x + .79, a.y - 3.67) - a.z * .85 - (Math.hypot(b.x + .79, b.y - 3.67) - b.z * .85))
  for (const p of yardSlots) {
    const v = p.clone().add(radial(angle(p), .084, -R(.143, .253)))
    v.hook = p
    v.size = R(.205, .319)
    v.yard = true
    seats.push(v)
  }

  const cropX = [
    [11, 228, 430, 624, 827, 1031, 1237],
    [8, 228, 426, 624, 827, 1025, 1240],
    [11, 219, 421, 621, 824, 1034, 1240],
    [12, 214, 434, 614, 829, 1032, 1244],
    [11, 212, 430, 624, 821, 1029, 1242],
    [11, 217, 420, 618, 823, 1035, 1243],
  ]
  const cropY = [10, 222, 435, 637, 842, 1041, 1246]
  const tiles = []
  const sheetCell = isMobile ? 170 : 256
  const sheetPad = Math.round(sheetCell * (9 / 256))
  const sheetInner = sheetCell - sheetPad * 2
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = sheetCell * 6
  const painter = sheet.getContext('2d')
  let atlasPainted = false
  for (let k = 0; k < 36; k++) {
    const i = k % 6
    const j = Math.floor(k / 6)
    const g = new T.PlaneGeometry(1, 1)
    const uv = g.attributes.uv
    for (let m = 0; m < 4; m++) uv.setXY(m, (i + uv.getX(m)) / 6, 1 - (j + 1 - uv.getY(m)) / 6)
    tiles.push(g)
  }
  const sheetTex = new T.CanvasTexture(sheet)
  sheetTex.colorSpace = T.SRGBColorSpace
  sheetTex.anisotropy = isMobile ? 2 : 4
  function paintAtlasSheet() {
    if (atlasPainted || !atlas.complete || !atlas.naturalWidth) return false
    atlasPainted = true
    const sx = atlas.naturalWidth / 1254
    const sy = atlas.naturalHeight / 1254
    painter.clearRect(0, 0, sheet.width, sheet.height)
    for (let k = 0; k < 36; k++) {
      const i = k % 6
      const j = Math.floor(k / 6)
      const x = cropX[j]
      const y = cropY
      painter.drawImage(
        atlas,
        x[i] * sx,
        y[j] * sy,
        (x[i + 1] - x[i]) * sx,
        (y[j + 1] - y[j]) * sy,
        sheetCell * i + sheetPad,
        sheetCell * j + sheetPad,
        sheetInner,
        sheetInner
      )
    }
    sheetTex.needsUpdate = true
    return true
  }
  paintAtlasSheet()
  const ink = new T.MeshBasicMaterial({ map: sheetTex, side: T.DoubleSide, alphaTest: .42, alphaToCoverage: true })

  // Featured branch twig for personal plaque (seats[0]).
  const personal = new T.Group()
  scene.add(personal)
  const place = seats[0]
  const out = angle(place)
  const support = place.hook
  place.add(radial(out, .46, -.04))
  place.size = .343
  place.hook = place.clone().add(V(0, .355, 0))
  const cross = radial(out + Math.PI / 2, 1)
  const twigStart = support.clone().addScaledVector(cross, -.38).add(V(0, .25, 0))
  const pivot = place.hook.clone().addScaledVector(cross, -.18).add(V(0, .028, 0))
  connect(support, twigStart, .069, rock, 0x533d2d)
  connect(twigStart, pivot, .054, rock, 0x6b4a35)
  connect(pivot, place.hook, .048, rock, 0x684533)
  connect(place.hook, place.hook.clone().addScaledVector(cross, .31).add(V(0, .088, 0)), .039, rock, 0x704c36)
  for (let j = 0; j < 7; j++) {
    const q = place.hook.clone().addScaledVector(cross, j % 2 ? .27 : -.31).add(V(0, .07, 0))
    put(leaf, leafMat, q, .276, .24, .31, j * 2.38, -.63, j * .45)
    leaves.push({ lum: 1.13, mix: .48 })
  }
  // Decorative Spring Festival lanterns along branches.
  for (let id = 1; id < seats.length; id++) {
    const v = seats[id]
    if (!v.yard && radius(v) - radius(v.hook) > .24) {
      const a = angle(v)
      const end = v.hook.clone()
      const tip = v.hook.clone().add(radial(a, radius(v) - radius(v.hook) - .084, .02))
      const delta = tip.clone().sub(end)
      const angleY = angle(delta)
      const mid = end.clone().lerp(tip, .54).add(V(0, .097, 0))
      connect(v.hook, mid, .021, rock, 0x614731)
      connect(mid, tip, .016, rock, 0x614731)
      for (const j of [-1, 1]) {
        const length = Math.min(.44, delta.length() * .71 + .094)
        put(leaf, leafMat, mid, length, length, length, angleY + j * .6, -.16, j * .36)
        leaves.push({ lum: .91, mix: .58 })
      }
      v.hook = tip
    }
    if (id % 13 === 3) {
      const pt = v.hook.clone().add(V(.19, .085, .08))
      put(ball, lantern, pt, .108, .127, .108)
      for (const h of [-.12, .12]) put(box, cap, pt.clone().add(V(0, h, 0)), .084, .032, .084)
    }
  }

  const personalTilt = R(-.2, .2)
  const personalYaw = out + R(-.18, .18)
  const personalPin = place.clone().add(V(-Math.sin(personalTilt) * .32 * place.size, .32 * place.size, 0).applyAxisAngle(V(0, 1, 0), personalYaw)).add(radial(personalYaw, .009))
  const personalMesh = new T.Mesh(tiles[0], ink)
  personalMesh.position.copy(place)
  personalMesh.scale.set(place.size, place.size, 1)
  personalMesh.rotation.set(0, personalYaw, personalTilt, 'YXZ')
  personalMesh.castShadow = true
  personal.add(personalMesh)
  const personalRope = new T.Mesh(box, tine)
  const ropeDir = personalPin.clone().sub(place.hook)
  personalRope.position.copy(personalPin).lerp(place.hook, .5)
  personalRope.scale.set(.014, ropeDir.length(), .014)
  personalRope.quaternion.setFromUnitVectors(V(0, 1, 0), ropeDir.normalize())
  personal.add(personalRope)
  personal.visible = false

  const mineAnchor = {
    v: place,
    yaw: personalYaw,
    tilt: personalTilt,
    s: place.size,
    mesh: personalMesh,
    rope: personalRope,
    pin: personalPin,
    end: place.hook,
  }

  const instances = new Map()
  const foliage = []
  function flushBatches() {
    for (const [m, group] of batches) {
      let list = instances.get(m)
      if (!list) {
        list = []
        instances.set(m, list)
      }
      const cast = !isMobile && !m.transparent && !m.userData?.noShadow && m === leafMat
      for (const [g, parts] of group) {
        const o = new T.InstancedMesh(g, m, parts.length)
        parts.forEach(([matrix, col], i) => {
          o.setMatrixAt(i, matrix)
          o.setColorAt(i, col)
        })
        if (cast) o.castShadow = true
        if (!isMobile) o.receiveShadow = true
        scene.add(o)
        list.push(o)
        if (g === leaf) foliage.push(o)
      }
    }
    batches.clear()
  }

  let down = []
  const yardLife = courtyard({
    scene,
    put,
    flushBatches,
    leaf,
    grass,
    timber,
    moss,
    R,
    trunk,
    isMobile,
    onReady: () => {
      down = yardLife.occupants
        .filter((o) => typeof o.ensureFuzz === 'function')
        .map((o) => ({ ensureFuzz: o.ensureFuzz, layers: null, point: o.point, h: o.h }))
      for (const q of instances.get(yardLife.pondBlossom) || []) q.visible = season !== 3
      renderer.shadowMap.needsUpdate = true
      render()
    },
  })
  seed = 1203522287
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
  const garden = growth({ scene, buds, trunk, radial, R, reduced })
  const drift = seasonalDrift({ scene, reduced })
  flushBatches()

  const distant = leaf.clone()
  distant.setIndex([0, 6, 2, 6, 8, 2, 6, 12, 8, 12, 14, 8])

  const cam = { x: 0, z: 0, yaw: 0, pitch: .195, height: 3.14, d: 1 }
  const pointer = new Map()
  let controls
  let mode = 'all'
  let flight
  let frame = 0
  let auto = false
  let last = 0
  let manual = false
  let selected = null
  let step = 2
  const heights = [2.86, 3.82, 4.79, 5.76, 6.67, 7.36]
  const full = () => Math.max(20.05, 19.05 / camera.aspect)
  const pose = (view, level = step) => view === 'all'
    ? { x: 0, z: 0, height: 3.14, pitch: .195, d: full() }
    : view === 'yard'
      ? { x: 0, z: 1.11, height: .71, pitch: .425, d: Math.max(10.72, 13.95 / camera.aspect) }
      : { x: 0, z: 0, height: heights[level], pitch: .055, d: [4.1, 4.32, 4.12, 3.46, 2.85, 2.15][level] + Math.max(4.13, 2.46 / camera.aspect) }

  function render() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw)
  }

  const galleryView = createWebGallery({
    surfaces, seats, scene, sheetTex, sheet, tiles, ink, personal, angle, radial, camera, timber, render,
  })

  const bjClock = getBeijingClock()
  let currentYear = bjClock.year
  let selectedYear = currentYear
  let selectedTree = 1
  let lastAvatarPump = 0
  let serverState = {
    year: currentYear,
    current_year: currentYear,
    years: [currentYear],
    tree_no: 1,
    tree_count: 1,
    tree_capacity: 2000,
    official_count: 0,
    year_real_count: 0,
    year_total_count: 0,
    real_count: 0,
    total_count: 0,
    wishes: [],
    me: null,
    viewer: { logged_in: false, huya_bound: false, has_huya_avatar: false, huya_nick: '', display_name: '', resident_no: '', me_avatar_url: '' },
  }
  let fetchSeq = 0

  const seasonEl = $('#season')
  const timeEl = $('#time')
  const festEl = $('#fest')
  seasonEl.selectedIndex = defaultSeasonFromMonth(bjClock.month)
  timeEl.selectedIndex = defaultPhaseFromClock(bjClock.hour)
  festEl.selectedIndex = 0

  let season = seasonEl.selectedIndex
  let phase = timeEl.selectedIndex
  let fest = festEl.selectedIndex

  function theme() {
    renderer.shadowMap.needsUpdate = true
    season = seasonEl.selectedIndex
    phase = timeEl.selectedIndex
    fest = festEl.selectedIndex
    const night = phase === 3
    garden.set(serverState.total_count || 0, night)
    drift.setSeason(season)
    grass.userData.setSeason?.(season)
    yardLife.setPondSeason?.(season)
    setBarkSeason?.(season)
    moss.color.set([0xffffff, 0xc9e8c2, 0xd8ae68, 0xc7d2d4][season])
    for (const q of instances.get(yardLife.pondBlossom) || []) q.visible = season !== 3
    for (const q of instances.get(grass.userData.blooms) || []) q.visible = season !== 3 || q.geometry.type === 'CylinderGeometry'
    document.body.dataset.phase = String(phase)
    document.documentElement.classList.toggle('night', night)
    const hues = [[0x315941, 0xb4c976], [0x254e39, 0x86a45a], [0x915133, 0xe4ad50], [0x5c6963, 0xb8c1b2]][season]
    const o = instances.get(leafMat)[0]
    leaves.forEach(({ lum, mix }, i) => o.setColorAt(i, C(hues[0]).lerp(C(hues[1]), mix).multiplyScalar(lum)))
    o.instanceColor.needsUpdate = true
    for (const m of [snow, lantern, cap]) {
      for (const q of instances.get(m) || []) q.visible = m === snow ? season === 3 : fest === 1
    }
    moonEl.hidden = fest !== 2
    hemi.intensity = night ? .96 : 1.44
    hemi.color.set([0xfffae7, 0xe1f1ff, 0xffe5d3, 0x8ab2eb][phase])
    sun.color.set([0xffdda4, 0xfff0d2, 0xffc389, 0x9ec0f5][phase])
    sun.intensity = night ? .95 : 2.24
    back.intensity = night ? 2.05 : 1.34
    back.color.set(night ? 0xa4d0ff : 0xffe5ba)
    lanternGlow.intensity = night ? (fest === 1 ? 4.2 : 3.1) : phase === 2 ? .85 : 0
    ink.color.set(night ? 0xffe7bb : 0xfffdf8)
    galleryView.material.color.copy(ink.color)
    galleryView.personalPhotoMat.color.copy(ink.color)
    render()
  }

  function detail() {
    const distance = cam.d
    for (const m of foliage) {
      if (distance > 14.5) m.geometry = distant
      else if (distance < 13.8) m.geometry = leaf
    }
    for (const item of down) {
      const scale = (item.h * innerHeight) / camera.position.distanceTo(item.point)
      if (!item.layers) {
        if (scale <= 115) continue
        item.layers = item.ensureFuzz() || []
      }
      for (const f of item.layers) f.visible = scale > (f.visible ? 105 : 115)
    }
  }

  const ceremony = ritual({
    scene, camera, personal, mine: mineAnchor, cam, angle, radius, radial, renderer,
    done: () => {
      if (galleryView.personalWish) read(galleryView.personalWish)
      render()
    },
  })

  function updateNav() {
    for (const b of document.querySelectorAll('[data-view]')) b.setAttribute('aria-pressed', String(b.dataset.view === mode))
    document.body.dataset.mode = mode
    $('#steps').hidden = mode !== 'branch'
    showHeight()
    $('#tip').textContent = mode === 'yard'
      ? '轻点伙伴或彩蛋靠近看 · 双指移动视野'
      : mode === 'all'
        ? '左右旋转 · 上下俯仰 · 放大后上下浏览'
        : matchMedia('(pointer: fine)').matches
          ? '鼠标下拉看树顶 · 上推看树根'
          : '上划看树顶 · 下划看树根'
  }
  function showHeight() {
    $('#level').textContent = '第 ' + (step + 1) + ' 层'
    $('#up').disabled = step === heights.length - 1
    $('#down').disabled = !step
  }

  const stats = (window.treeStats = { frames: 0 })
  let lastBgYaw = NaN
  let lastBgPitch = NaN
  const idleIntervalMs = isMobile ? 50 : 30
  function draw(time) {
    frame = 0
    const moving = controls?.active
    const modalOpen = card.open || edit.open
    if (modalOpen && !ceremony.busy && !flight) return
    if (!moving && !flight && !ceremony.busy && !auto && !reduced && time - last < idleIntervalMs && !pointer.size) {
      render()
      return
    }
    controls?.tick(time)
    garden.tick(time)
    drift.tick(time)
    const animateFish = !reduced && mode !== 'branch' && cam.d < 16 && cam.height < 3.6
    yardLife.tick(reduced ? 0 : time, phase, animateFish)
    wind.update(time, season, reduced)
    const dt = Math.min(.08, (time - last) / 1000)
    last = time
    if (ceremony.busy) {
      ceremony.before(time)
    } else if (flight) {
      const f = flight
      const t = clamp((time - f.start) / f.duration, 0, 1)
      const k = t * t * (3 - 2 * t)
      for (const key of Object.keys(f.target)) cam[key] = T.MathUtils.lerp(f.from[key], f.target[key], k)
      if (t === 1) {
        flight = null
        if (f.done) f.done()
      }
    } else if (auto && !modalOpen) {
      cam.yaw += dt * .082
    }
    if (mode === 'branch' && !flight && !selected && !ceremony.busy && !stepsEl.hidden) {
      const nearest = heights.reduce((n, h, i) => (Math.abs(h - cam.height) < Math.abs(heights[n] - cam.height) ? i : n), 0)
      if (nearest !== step) {
        step = nearest
        showHeight()
      }
    }
    const pos = radial(cam.yaw, cam.d * Math.cos(cam.pitch), cam.height + cam.d * Math.sin(cam.pitch))
    pos.x += cam.x
    pos.z += cam.z
    pos.y = Math.max(.49, pos.y)
    camera.position.copy(pos)
    camera.lookAt(cam.x, cam.height, cam.z)
    camera.updateMatrixWorld()
    if (Math.abs(cam.yaw - lastBgYaw) > 1e-4 || Math.abs(cam.pitch - lastBgPitch) > 1e-4) {
      lastBgYaw = cam.yaw
      lastBgPitch = cam.pitch
      bgEl.style.transform = `translate3d(${(-18 * Math.sin(cam.yaw)).toFixed(2)}px,${((cam.pitch - .118) * 15).toFixed(2)}px,0)`
    }
    ceremony.after(time)
    detail()
    if (time - lastAvatarPump > 240) {
      lastAvatarPump = time
      galleryView.pumpVisibleAvatars(camera.position, mode, cam.d)
    }
    renderer.render(scene, camera)
    Object.assign(stats, {
      frames: stats.frames + 1,
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      total: serverState.year_total_count ?? serverState.total_count,
      treeNo: selectedTree,
      treeCount: serverState.tree_count || 1,
      atlasUsed: galleryView.atlasUsed,
      drawn: galleryView.drawn,
      courtyardReady: yardLife.ready,
      yaw: cam.yaw,
      pose: { ...cam },
    })
    if (controls?.active || ceremony.busy || flight || ((auto || !reduced) && !(card.open || edit.open))) render()
  }

  function stop() {
    controls?.cancel()
    flight = null
    selected = null
    setAuto(false)
  }
  function setAuto(on) {
    if (on) controls?.cancel()
    auto = on
    spinBtn.setAttribute('aria-pressed', String(on))
    spinBtn.title = on ? '暂停旋转' : '自动旋转'
    render()
  }
  function fly(target, done) {
    controls?.cancel()
    manual = true
    const delta = target.yaw - cam.yaw
    if (Number.isFinite(delta)) target.yaw = cam.yaw + Math.atan2(Math.sin(delta), Math.cos(delta))
    flight = { target, from: { ...cam }, done, start: performance.now(), duration: reduced ? 1 : 520 }
    render()
  }
  function visit(next, level = step, reset = false) {
    if (next === 'yard') yardLife.ensureReady()
    returnPose = null
    stop()
    mode = next
    step = clamp(level, 0, heights.length - 1)
    updateNav()
    fly({ ...pose(mode), yaw: reset || next === 'yard' ? 0 : cam.yaw }, () => { manual = false })
    residentEl.hidden = true
    tipEl.hidden = false
  }
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.35 : 1.75))
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    if (!manual && !flight && !selected && !ceremony.busy) Object.assign(cam, pose(mode))
    render()
  }

  // ---------- Card Viewer & Compose UI ----------
  let returnPose = null
  const card = $('#card')
  const edit = $('#edit')
  const cardBadges = $('#cardBadges')
  const composeIdentity = $('#composeIdentity')
  const composeErr = $('#composeErr')
  const composeHint = $('#composeHint')
  const huyaChoiceWrap = $('#huyaChoiceWrap')
  const huyaChoiceBtn = $('#huyaChoiceBtn')
  const huyaPreviewCanvas = $('#huyaPreviewCanvas')
  const nickInput = $('#nick')
  const msgInput = $('#message')
  const kindSelect = $('#kind')
  const submitBtn = $('#submitWishBtn')
  const yearControl = $('#year')
  const treeControl = $('#treeNo')
  const treeSep = $('#treeSep')

  for (const t of TITLES) kindSelect.add(new Option(t))

  let chosenIcon = 0
  let chosenMode = 'preset'
  let submitting = false
  let pickerBuilt = false

  function updateAvatarChoiceUI() {
    huyaChoiceBtn.setAttribute('aria-pressed', String(chosenMode === 'huya'))
    for (const [j, b] of [...$('#picker').children].entries()) {
      b.setAttribute('aria-pressed', String(chosenMode === 'preset' && chosenIcon === j))
    }
  }

  function ensurePickerBuilt() {
    if (pickerBuilt) return
    if (!atlasPainted && !paintAtlasSheet()) return
    pickerBuilt = true
    const frag = document.createDocumentFragment()
    const cell = sheet.width / 6
    for (let i = 0; i < 36; i++) {
      const b = document.createElement('button')
      b.type = 'button'
      b.title = '手绘纸片 ' + (i + 1)
      const c = document.createElement('canvas')
      c.width = c.height = 64
      c.getContext('2d').drawImage(sheet, (i % 6) * cell, Math.floor(i / 6) * cell, cell, cell, 0, 0, 64, 64)
      b.append(c)
      b.onclick = () => {
        chosenMode = 'preset'
        chosenIcon = i
        updateAvatarChoiceUI()
      }
      frag.append(b)
    }
    $('#picker').append(frag)
    updateAvatarChoiceUI()
  }

  huyaChoiceBtn.onclick = () => {
    if (!serverState.viewer.has_huya_avatar) return
    chosenMode = 'huya'
    updateAvatarChoiceUI()
  }

  function renderBadges(w) {
    cardBadges.textContent = ''
    const addBadge = (text, cls) => {
      const span = document.createElement('span')
      span.className = 'wt-badge ' + cls
      span.textContent = text
      cardBadges.append(span)
    }
    if (w.tier === 'official') {
      addBadge('牛牛宇宙主播祝愿', 'is-gold')
    } else if (w.tier === 'huya') {
      addBadge('虎牙认证水友', 'is-gold')
      if (w.resident_no) addBadge(w.resident_no, 'is-soft')
      if (w.home_star && w.home_star.name) addBadge('主星 · ' + w.home_star.name.replace(/【牛牛】/g, ''), 'is-star')
    } else if (w.tier === 'member') {
      addBadge('牛牛居民' + (w.resident_no ? ' · ' + w.resident_no : ''), 'is-member')
    } else {
      addBadge('路过水友', 'is-soft')
    }
  }

  function read(w) {
    if (!w || edit.open || card.open) return
    const pctx = $('#portrait').getContext('2d')
    galleryView.previewPortrait(w, pctx)
    $('#card h2').textContent = w.title || TITLES[w.title_idx || 0]
    $('#card p').textContent = w.message
    $('#author').textContent = w.nick
    renderBadges(w)
    const isMine = Boolean(serverState.me && w.id === serverState.me.id)
    const treeTag = (serverState.tree_count || 1) > 1 ? ` · 第 ${w.tree_no || selectedTree} 棵树` : ''
    $('#number').textContent = w.code + treeTag + ' · ' + (isMine ? '我的心愿' : w.is_official ? '官方祝愿' : '水友心愿')
    const canEdit = isMine && selectedYear === serverState.current_year
    $('#rewrite').hidden = !canEdit
    $('#replay').hidden = !isMine
    $('#again').hidden = galleryView.allActiveWishes().length <= 1
    card.showModal()
  }

  function find(w) {
    if (!w) return
    if (!returnPose) returnPose = { ...cam }
    stop()
    selected = w
    $('#tip').hidden = true
    const v = w.v
    fly({ x: v.x, z: v.z, height: v.y, pitch: 0, yaw: angle(v), d: Math.max(1.16, .81 / camera.aspect) }, () => {
      if (selected === w) read(w)
    })
  }

  function meet() {
    const list = galleryView.allActiveWishes().filter((w) => w !== selected)
    if (list.length) find(pick(list))
  }

  function resume() {
    selected = null
    $('#tip').hidden = !$('#resident').hidden
    const target = returnPose || pose(mode)
    returnPose = null
    fly(target)
  }

  function exitCard() {
    card.close()
    resume()
  }

  function celebrate(replay = false) {
    stop()
    selected = galleryView.personalWish
    $('#tip').hidden = true
    ceremony.begin(reduced && !replay)
    render()
  }

  $('#skip').onclick = () => ceremony.finish()
  $('#replay').onclick = () => {
    card.close()
    celebrate(true)
  }
  document.addEventListener('keydown', (e) => {
    if (ceremony.busy && e.key === 'Escape') {
      e.preventDefault()
      ceremony.finish()
    }
  })

  function showComposeError(msg) {
    composeErr.textContent = msg || ''
    composeErr.hidden = !msg
  }

  function paintMeHuyaPreview() {
    const url = serverState.viewer.me_avatar_url
    if (!url) return
    const pctx = huyaPreviewCanvas.getContext('2d')
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => paintCharmCutout(pctx, img, { goldRim: true, size: 128 })
    img.src = url
  }

  function renderComposeIdentity(v) {
    composeIdentity.textContent = ''
    composeIdentity.className = 'wt-id-banner ' + (v.huya_bound ? 'is-huya' : v.logged_in ? 'is-member' : 'is-guest')
    const copy = document.createElement('div')
    copy.className = 'wt-id-copy'
    const title = document.createElement('strong')
    const sub = document.createElement('span')
    copy.append(title, sub)
    composeIdentity.append(copy)

    if (v.huya_bound) {
      const nickLabel = v.huya_nick || v.display_name || '虎牙认证水友'
      title.textContent = '虎牙认证水友 · ' + nickLabel + (v.resident_no ? ' · ' + v.resident_no : '')
      sub.textContent = v.has_huya_avatar
        ? '署名已同步虎牙昵称，默认启用真实头像与金边牌，也可改选手绘纸片。'
        : '署名已同步虎牙昵称，已开启认证金边与跨设备云端保存。'
      const tag = document.createElement('span')
      tag.className = 'wt-id-tag'
      tag.textContent = '已认证'
      composeIdentity.append(tag)
    } else if (v.logged_in) {
      title.textContent = '牛牛居民' + (v.resident_no ? ' · ' + v.resident_no : '')
      sub.textContent = '已开启跨设备云端保存，绑定虎牙可解锁真实头像与认证金边。'
      const bindBtn = document.createElement('button')
      bindBtn.type = 'button'
      bindBtn.className = 'wt-id-act'
      bindBtn.textContent = '绑定虎牙'
      bindBtn.onclick = () => {
        edit.close()
        window.NNMemberUI?.openModal?.('bind')
      }
      composeIdentity.append(bindBtn)
    } else {
      title.textContent = '当前未登录 · 游客身份'
      sub.textContent = '游客仅当前浏览器可修改且仅手绘纸片；登录可跨设备保存，绑虎牙解锁真实头像与金边。'
      const loginBtn = document.createElement('button')
      loginBtn.type = 'button'
      loginBtn.className = 'wt-id-act'
      loginBtn.textContent = '去登录'
      loginBtn.onclick = () => {
        edit.close()
        window.NNMemberUI?.openModal?.('login')
      }
      composeIdentity.append(loginBtn)
    }
  }

  function compose() {
    if (selectedYear !== serverState.current_year) {
      selectedYear = serverState.current_year
      yearControl.value = String(selectedYear)
      loadWishTree(selectedYear, 1).then(() => compose())
      return
    }
    if (!returnPose) returnPose = { ...cam }
    stop()
    showComposeError('')
    const me = serverState.me
    const v = serverState.viewer
    renderComposeIdentity(v)
    huyaChoiceWrap.hidden = !v.has_huya_avatar
    if (v.has_huya_avatar) paintMeHuyaPreview()

    chosenIcon = me ? (Number(me.icon_idx) || 0) : 0
    if (me) {
      chosenMode = me.avatar_mode === 'huya' && v.has_huya_avatar ? 'huya' : 'preset'
    } else {
      chosenMode = v.has_huya_avatar ? 'huya' : 'preset'
    }
    updateAvatarChoiceUI()

    kindSelect.selectedIndex = me ? (Number(me.title_idx) || 0) : 0
    msgInput.value = me ? (me.message || '') : ''

    if (v.huya_bound) {
      nickInput.value = v.huya_nick || v.display_name || '虎牙认证水友'
      nickInput.readOnly = true
      nickInput.placeholder = '已锁定虎牙昵称'
      composeHint.textContent = '已锁定虎牙昵称，每年一愿可随时修改。'
    } else if (v.logged_in) {
      nickInput.readOnly = false
      nickInput.value = me ? (me.nick || '') : (v.display_name || '')
      nickInput.placeholder = v.display_name || '署名，留空显示牛牛居民'
      composeHint.textContent = '每年一愿跨设备云端保存，可在顶部点击绑定虎牙升级头像与金边。'
    } else {
      nickInput.readOnly = false
      nickInput.value = me ? (me.nick || '') : ''
      nickInput.placeholder = '署名，留空显示匿名水友'
      composeHint.textContent = '游客也可直接挂愿，如换设备或清缓存将无法修改此心愿。'
    }

    $('#edit h2').textContent = me ? '修改我的心愿' : '挂个心愿'
    submitBtn.textContent = me ? '保存修改' : '系上红绳'
    edit.showModal()
    if (!pickerBuilt) requestAnimationFrame(ensurePickerBuilt)
  }

  function syncUIState() {
    renderer.shadowMap.needsUpdate = true
    const hasMe = Boolean(serverState.me)
    const meOnThisTree = Boolean(hasMe && (Number(serverState.me.tree_no) || 1) === selectedTree)
    if (meOnThisTree) ceremony.ensureBuilt()
    personal.visible = meOnThisTree
    galleryView.setWishes(serverState.wishes, meOnThisTree ? serverState.me : null, personalMesh)
    garden.set(serverState.total_count || 0, phase === 3)
    meetBtn.disabled = galleryView.allActiveWishes().length === 0

    const yearReal = Number(serverState.year_real_count ?? serverState.real_count) || 0
    const treeCount = Math.max(1, Number(serverState.tree_count) || 1)
    if (yearReal > 0) {
      subtitleEl.textContent = treeCount > 1
        ? `${serverState.year} 年 · 共 ${yearReal} 愿 · 第 ${selectedTree}/${treeCount} 棵树`
        : `${serverState.year} 年 · 已汇聚 ${yearReal} 枚水友心愿`
    } else {
      subtitleEl.textContent = `${serverState.year} 年 · 快来挂上今年第一枚心愿`
    }

    const isCurYear = serverState.year === serverState.current_year
    hangBtn.textContent = hasMe && isCurYear ? '修改心愿' : '挂个心愿'
    hangBtn.disabled = false

    // Refresh year dropdown options cleanly.
    const years = Array.isArray(serverState.years) && serverState.years.length ? serverState.years : [serverState.current_year]
    yearControl.textContent = ''
    for (const y of years) yearControl.add(new Option(`${y} 年`, String(y)))
    yearControl.value = String(serverState.year)

    // Show tree selector only once the year grows past 1 tree (>2,000 wishes).
    treeControl.hidden = treeSep.hidden = treeCount <= 1
    if (treeCount > 1) {
      treeControl.textContent = ''
      for (let t = 1; t <= treeCount; t++) treeControl.add(new Option(`第 ${t} 棵树`, String(t)))
      treeControl.value = String(selectedTree)
    }

    lastAvatarPump = 0
    galleryView.pumpVisibleAvatars(camera.position, mode, cam.d)
    render()
  }

  async function loadWishTree(year, tree = 1) {
    const seq = ++fetchSeq
    try {
      const key = `${year}:${tree}`
      let resp
      if (window.__WISH_PREFETCH__ && window.__WISH_PREFETCH_KEY__ === key) {
        const prefetched = window.__WISH_PREFETCH__
        window.__WISH_PREFETCH__ = null
        resp = await prefetched
      } else {
        resp = await fetch(`/api/wish-tree?year=${encodeURIComponent(year)}&tree=${encodeURIComponent(tree)}`, { credentials: 'same-origin' })
      }
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      const data = await resp.json()
      if (seq !== fetchSeq) return
      serverState = data
      selectedYear = data.year
      selectedTree = Number(data.tree_no) || 1
      currentYear = data.current_year
      syncUIState()
    } catch (err) {
      if (seq !== fetchSeq) return
      $('#subtitle').textContent = '心愿数据加载失败，请稍后刷新'
    }
  }

  $('#edit form').onsubmit = async (e) => {
    e.preventDefault()
    if (ceremony.busy || submitting) return
    submitting = true
    submitBtn.disabled = true
    showComposeError('')
    try {
      const payload = {
        year: serverState.current_year,
        title_idx: kindSelect.selectedIndex,
        icon_idx: chosenIcon,
        avatar_mode: chosenMode,
        nick: nickInput.readOnly ? undefined : nickInput.value.trim(),
        message: msgInput.value.trim(),
      }
      const resp = await fetch('/api/wish-tree/wish', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await resp.json().catch(() => ({}))
      if (!resp.ok || !data.ok) {
        showComposeError(data.error || '提交失败，请稍后再试')
        return
      }
      const targetTree = (data.wish && Number(data.wish.tree_no)) || 1
      // Refresh authoritative snapshot on the tree where this wish lives.
      await loadWishTree(serverState.current_year, targetTree)
      edit.close()
      if (galleryView.personalWish) celebrate()
    } catch {
      showComposeError('网络异常，未能提交心愿，草稿已保留')
    } finally {
      submitting = false
      submitBtn.disabled = false
    }
  }

  async function locateWishByCode(rawInput) {
    const raw = String(rawInput || '').trim().toUpperCase().replace(/^QY-?/, '')
    if (!raw) return null
    const fullMatch = raw.match(/^(\d{4})-(\d{1,8})$/)
    const targetYear = fullMatch ? Number(fullMatch[1]) : selectedYear
    const numStr = fullMatch ? fullMatch[2] : raw
    if (/^\d{1,8}$/.test(numStr) && targetYear === selectedYear) {
      const serialClean = String(Number.parseInt(numStr, 10)).padStart(4, '0')
      const localHit = galleryView.allActiveWishes().find((w) => w.serial === serialClean || w.code === `QY-${selectedYear}-${serialClean}`)
      if (localHit) return localHit
    }
    try {
      const resp = await fetch(
        `/api/wish-tree/lookup?year=${encodeURIComponent(targetYear)}&code=${encodeURIComponent(rawInput)}`,
        { credentials: 'same-origin' }
      )
      if (!resp.ok) return null
      const data = await resp.json()
      if (!data.ok || !data.wish) return null
      const w = data.wish
      if (w.year !== selectedYear || (Number(w.tree_no) || 1) !== selectedTree) {
        await loadWishTree(w.year, w.tree_no || 1)
      }
      return galleryView.allActiveWishes().find((item) => item.id === w.id || item.serial === w.serial) || null
    } catch {
      return null
    }
  }

  const codeInput = $('#code')
  codeInput.oninput = () => codeInput.setCustomValidity('')
  $('#lookup').onsubmit = async (e) => {
    e.preventDefault()
    const found = await locateWishByCode(codeInput.value)
    if (!found) {
      codeInput.setCustomValidity('暂时找不到这个心愿编号')
      codeInput.reportValidity()
      return
    }
    codeInput.blur()
    codeInput.setCustomValidity('')
    find(found)
  }

  $('#card .close').onclick = $('.closeCard').onclick = exitCard
  card.oncancel = (e) => { e.preventDefault(); exitCard() }
  $('#again').onclick = () => { card.close(); meet() }
  $('#meet').onclick = meet
  $('#mine').onclick = async () => {
    if (!serverState.me) {
      compose()
      return
    }
    const myTree = Number(serverState.me.tree_no) || 1
    if (myTree !== selectedTree) {
      await loadWishTree(selectedYear, myTree)
    }
    if (galleryView.personalWish) find(galleryView.personalWish)
  }
  $('#hang').onclick = compose
  $('#rewrite').onclick = () => { card.close(); compose() }
  $('#edit .close').onclick = () => edit.close()
  edit.onclose = () => { if (!selected) resume(); else render() }
  card.addEventListener('close', render)

  controls = explore({
    reduced, cam, camera, pointer, canvas, render, visit, fly, full,
    hit: galleryView.lookup, find, yardLife, timber, buds,
    stop: () => { stop(); manual = true; returnPose = null },
    busy: () => ceremony.busy,
  })

  $('#spin').onclick = () => setAuto(!auto)
  for (const b of document.querySelectorAll('[data-view]')) {
    b.onclick = () => { visit(b.dataset.view); $('#tip').hidden = false }
  }
  function stepBy(dir) {
    stop()
    step = clamp(step + dir, 0, heights.length - 1)
    showHeight()
    fly({ height: heights[step] })
  }
  $('#up').onclick = () => stepBy(1)
  $('#down').onclick = () => stepBy(-1)
  for (const sel of [seasonEl, timeEl, festEl]) sel.onchange = theme
  yearControl.onchange = async () => {
    const y = Number(yearControl.value) || currentYear
    await loadWishTree(y, 1)
    visit('all', 2, true)
    codeInput.value = ''
  }
  treeControl.onchange = async () => {
    const t = Number(treeControl.value) || 1
    await loadWishTree(selectedYear, t)
    visit('all', 2, true)
  }

  // Account switch / login / logout clears stale personal state immediately.
  window.addEventListener('nn-member-change', () => {
    if (edit.open) edit.close()
    if (card.open) card.close()
    loadWishTree(selectedYear, selectedTree)
  })
  window.addEventListener('storage', (e) => {
    if (e.key === 'nn-home-theme') {
      timeEl.selectedIndex = defaultPhaseFromClock(getBeijingClock().hour)
      theme()
    }
  })

  addEventListener('resize', resize)
  document.addEventListener('visibilitychange', render)

  // Deep link support: /wish-tree?year=2027&tree=2&code=10006
  const params = new URLSearchParams(location.search)
  const reqYear = Number(params.get('year')) || currentYear
  const reqTree = Math.max(1, Number(params.get('tree')) || 1)
  const reqCode = (params.get('code') || '').trim()

  const onAtlasReady = () => {
    if (paintAtlasSheet()) {
      galleryView.invalidateAlphaMask()
      if (edit.open && !pickerBuilt) ensurePickerBuilt()
      render()
    }
  }
  if (!atlasPainted) {
    if (atlas.complete && atlas.naturalWidth > 0) {
      onAtlasReady()
    } else {
      atlas.addEventListener('load', () => {
        if (atlas.decode) atlas.decode().then(onAtlasReady, onAtlasReady)
        else onAtlasReady()
      }, { once: true })
    }
  }

  resize()
  theme()
  updateNav()
  await loadWishTree(reqYear, reqTree)
  loadingEl.hidden = true

  // Hydrate pond and courtyard companions across idle post-first-paint frames.
  const pumpCourtyard = () => {
    if (yardLife.ready) return
    if (document.hidden || flight || controls?.active || pointer.size || ceremony.busy || card.open || edit.open) {
      setTimeout(() => requestAnimationFrame(pumpCourtyard), 80)
      return
    }
    const more = yardLife.step()
    render()
    if (more) setTimeout(() => requestAnimationFrame(pumpCourtyard), 16)
  }
  requestAnimationFrame(() => setTimeout(pumpCourtyard, 24))

  if (reqCode) {
    const target = await locateWishByCode(reqCode)
    if (target) find(target)
  }
}

create().catch((e) => {
  console.error(e)
  const el = $('#loading')
  if (el) el.textContent = '场景加载失败，请用支持 WebGL 2 的浏览器打开。'
})
