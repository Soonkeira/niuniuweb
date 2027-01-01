import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function readRepo(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function makeClassList(initial = []) {
  const set = new Set(initial);
  return {
    add: (...cls) => cls.filter(Boolean).forEach((c) => set.add(c)),
    remove: (...cls) => cls.filter(Boolean).forEach((c) => set.delete(c)),
    contains: (c) => set.has(c),
    toggle: (c, force) => {
      const next = force === undefined ? !set.has(c) : !!force;
      if (next) set.add(c);
      else set.delete(c);
      return next;
    },
    _reset: (clsList) => {
      set.clear();
      for (const c of clsList) {
        if (c) set.add(c);
      }
    },
    toArray: () => Array.from(set),
  };
}

function makeStyle() {
  const props = new Map();
  return {
    _props: props,
    setProperty: (k, v) => props.set(k, String(v)),
    removeProperty: (k) => props.delete(k),
    getPropertyValue: (k) => props.get(k) || '',
  };
}

function makeElement(overrides = {}) {
  const {
    style: overrideStyle,
    classList: overrideClassList,
    className: overrideClassName,
    textContent: overrideTextContent,
    innerHTML: overrideInnerHTML,
    ...rest
  } = overrides;
  const attrs = new Map();
  const listeners = new Map();
  const style = overrideStyle || makeStyle();
  const initialClasses = typeof overrideClassName === 'string'
    ? overrideClassName.split(/\s+/).filter(Boolean)
    : [];
  const classList = overrideClassList || makeClassList(initialClasses);
  if (overrideClassList && initialClasses.length) {
    classList.add(...initialClasses);
  }
  let textVal = overrideTextContent !== undefined ? String(overrideTextContent) : '';
  let htmlVal = overrideInnerHTML !== undefined ? String(overrideInnerHTML) : '';

  return {
    tagName: 'DIV',
    id: '',
    hidden: false,
    title: '',
    disabled: false,
    dataset: {},
    style,
    classList,
    onclick: null,
    get className() {
      return classList.toArray().join(' ');
    },
    set className(val) {
      const next = String(val || '').split(/\s+/).filter(Boolean);
      if (typeof classList._reset === 'function') {
        classList._reset(next);
      } else {
        for (const existing of classList.toArray()) classList.remove(existing);
        classList.add(...next);
      }
    },
    get textContent() {
      return textVal;
    },
    set textContent(val) {
      textVal = String(val == null ? '' : val);
    },
    get innerHTML() {
      return htmlVal;
    },
    set innerHTML(val) {
      htmlVal = String(val == null ? '' : val);
    },
    setAttribute(k, v) {
      const str = String(v);
      attrs.set(k, str);
      if (k === 'placeholder') this.placeholder = str;
      else if (k === 'title') this.title = str;
      else if (k === 'hidden') this.hidden = true;
      else if (k === 'class') this.className = str;
    },
    getAttribute(k) {
      if (attrs.has(k)) return attrs.get(k);
      if (k === 'placeholder' && typeof this.placeholder === 'string') return this.placeholder;
      if (k === 'title' && typeof this.title === 'string') return this.title;
      if (k === 'class') return this.className;
      return null;
    },
    removeAttribute(k) {
      attrs.delete(k);
      if (k === 'hidden') this.hidden = false;
    },
    hasAttribute(k) {
      return attrs.has(k);
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = listeners.get(type);
      if (!list) return;
      const idx = list.indexOf(fn);
      if (idx >= 0) list.splice(idx, 1);
    },
    dispatchEvent(evt) {
      const event = typeof evt === 'string' ? { type: evt } : evt;
      event.target = event.target || this;
      event.currentTarget = this;
      event.preventDefault = event.preventDefault || (() => {});
      event.stopPropagation = event.stopPropagation || (() => {});
      const handler = this[`on${event.type}`];
      if (typeof handler === 'function') handler.call(this, event);
      for (const fn of (listeners.get(event.type) || []).slice()) {
        fn.call(this, event);
      }
      return true;
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    closest: () => null,
    getBoundingClientRect: () => ({ left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }),
    ...rest,
  };
}

function fireClick(el) {
  el.dispatchEvent({ type: 'click', button: 0 });
}

function makeFakeDateClass(fixedMs) {
  const RealDate = Date;
  class FakeDate extends RealDate {
    constructor(...args) {
      if (args.length === 0) super(fixedMs);
      else super(...args);
    }
    static now() {
      return fixedMs;
    }
  }
  return FakeDate;
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function splitTopLevelCommas(str) {
  const parts = [];
  let parenDepth = 0;
  let bracketDepth = 0;
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') parenDepth += 1;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth += 1;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);
    else if (ch === ',' && parenDepth === 0 && bracketDepth === 0) {
      parts.push(str.slice(start, i).trim());
      start = i + 1;
    }
  }
  const tail = str.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

function extractCssRuleBlocks(css) {
  const rules = [];
  const stack = [];
  let buf = '';
  let quote = '';

  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (quote) {
      buf += ch;
      if (ch === '\\' && i + 1 < css.length) {
        buf += css[++i];
      } else if (ch === quote) {
        quote = '';
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      buf += ch;
      continue;
    }
    if (ch === '/' && css[i + 1] === '*') {
      i += 2;
      while (i < css.length && !(css[i] === '*' && css[i + 1] === '/')) i++;
      i += 1;
      continue;
    }
    const top = stack[stack.length - 1];
    const inDecl = top && top.type === 'decl';
    const inSkip = top && (top.type === 'keyframes' || top.type === 'ignore');
    if (ch === ';' && !inDecl && !inSkip) {
      buf = '';
      continue;
    }
    if (ch === '{') {
      const header = buf.trim();
      buf = '';
      if (inDecl || inSkip) {
        stack.push({ type: 'ignore' });
      } else if (/^@media\b/i.test(header) || /^@supports\b/i.test(header)) {
        stack.push({ type: 'at', header });
      } else if (/^@(?:-webkit-)?keyframes\b/i.test(header)) {
        stack.push({ type: 'keyframes' });
      } else if (header.startsWith('@')) {
        stack.push({ type: 'ignore' });
      } else {
        stack.push({ type: 'decl', selectors: splitTopLevelCommas(header) });
      }
      continue;
    }
    if (ch === '}') {
      const popped = stack.pop();
      if (popped && popped.type === 'decl') {
        const body = buf.trim();
        for (const selector of popped.selectors) {
          rules.push({ selector, body });
        }
      }
      buf = '';
      continue;
    }
    buf += ch;
  }
  return rules;
}

function bootCosmosVm({
  nowMs = Date.parse('2026-05-15T04:00:00Z'),
  stageWidth = 1440,
  stageHeight = 900,
  locationSearch = '',
  initialStorage = {},
  prefersReducedMotion = false,
} = {}) {
  const src = readRepo('public/assets/cosmos.js');
  const rootStyle = makeStyle();
  const rootEl = {
    dataset: {},
    classList: makeClassList(),
    style: rootStyle,
  };

  const festivalChip = makeElement({ id: 'stageFestivalChip', hidden: true, textContent: '' });
  const stageH1 = makeElement({
    tagName: 'H1',
    className: 'stage-h1',
    textContent: '牛牛宇宙',
  });
  const tbBrand = makeElement({
    tagName: 'A',
    className: 'tb-brand',
    textContent: '',
  });
  const hubEyebrow = makeElement({
    tagName: 'DIV',
    className: 'pb-eyebrow',
    textContent: '01今日脉搏LIVE PULSE',
  });
  const scrollPhotoBtn = makeElement({
    tagName: 'BUTTON',
    id: 'scrollPhotoBtn',
    className: 'scroll-photo',
  });
  const wqfTitle = makeElement({
    tagName: 'DIV',
    className: 'wqf-title',
    textContent: '写一张应援卡',
  });
  const stageLead = makeElement({
    tagName: 'P',
    className: 'stage-lead',
    textContent: '点击星球，探索主播世界或直达直播间。',
  });
  const wishTreeLabel = makeElement({ tagName: 'SPAN', textContent: '四时祈愿树' });
  const wishTreeArrow = makeElement({
    tagName: 'SPAN',
    className: 'stage-livewall-arrow',
    classList: makeClassList(['stage-livewall-arrow']),
    textContent: '↗',
  });
  const wishTreeCta = makeElement({
    tagName: 'A',
    className: 'stage-wishtree-cta',
    classList: makeClassList(['stage-wishtree-cta']),
    querySelector(sel) {
      if (sel === '.stage-livewall-arrow') return wishTreeArrow;
      if (sel && sel.includes('span')) return wishTreeLabel;
      return null;
    },
    querySelectorAll(sel) {
      if (sel === 'span:not(.stage-livewall-arrow)' || sel === 'span:not([aria-hidden])') return [wishTreeLabel];
      if (sel && sel.includes('span')) return [wishTreeLabel, wishTreeArrow];
      return [];
    },
  });
  const wqfContent = makeElement({
    tagName: 'INPUT',
    id: 'wqfContent',
    placeholder: '写下想对主播说的话…',
  });
  const motionToggle = makeElement({ tagName: 'BUTTON', id: 'motionToggle' });
  const motionIcon = makeElement({ tagName: 'SPAN', id: 'motionIcon' });
  const motionLabel = makeElement({ tagName: 'SPAN', id: 'motionLabel', textContent: '暂停动效' });

  const drawnArcs = [];
  const canvasCtx = {
    setTransform() {},
    clearRect() {},
    save() {},
    restore() {},
    translate() {},
    rotate() {},
    fillRect() {},
    beginPath() {},
    arc(x, y, r) {
      drawnArcs.push({ x, y, r, fillStyle: this.fillStyle, alpha: this.globalAlpha });
    },
    fill() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    createLinearGradient() {
      return { addColorStop() {} };
    },
    createRadialGradient() {
      return { addColorStop() {} };
    },
    globalAlpha: 1,
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'round',
  };

  const canvasEl = {
    width: 0,
    height: 0,
    getContext: (type) => (type === '2d' ? canvasCtx : null),
  };

  const stageEl = makeElement({
    id: 'cosmosStage',
    clientWidth: stageWidth,
    clientHeight: stageHeight,
    getBoundingClientRect: () => ({
      left: 0,
      top: 0,
      right: stageWidth,
      bottom: stageHeight,
      width: stageWidth,
      height: stageHeight,
    }),
  });

  const elements = new Map([
    ['cosmosStage', stageEl],
    ['cosmosCanvas', canvasEl],
    ['stageFestivalChip', festivalChip],
    ['scrollPhotoBtn', scrollPhotoBtn],
    ['wqfContent', wqfContent],
    ['motionToggle', motionToggle],
    ['motionIcon', motionIcon],
    ['motionLabel', motionLabel],
  ]);

  const storage = new Map(Object.entries(initialStorage));
  const localStorage = {
    getItem: (k) => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: (k) => storage.delete(k),
    clear: () => storage.clear(),
  };

  const dispatchedEvents = [];
  const winListeners = new Map();
  const docListeners = new Map();

  function addListener(map, type, fn) {
    if (!map.has(type)) map.set(type, []);
    map.get(type).push(fn);
  }
  function emitEvent(map, evt) {
    dispatchedEvents.push(evt);
    for (const fn of (map.get(evt.type) || []).slice()) {
      fn(evt);
    }
    return true;
  }

  let perfNow = 1000;
  let rafCb = null;
  let nextRaf = 1;
  const intervals = [];

  const doc = {
    hidden: false,
    documentElement: rootEl,
    body: { appendChild() {}, classList: makeClassList() },
    getElementById: (id) => elements.get(id) || null,
    querySelector(sel) {
      if (sel === '.stage-wishtree-cta') return wishTreeCta;
      if (sel && sel.startsWith('.stage-wishtree-cta') && sel.includes('span')) return wishTreeLabel;
      if (sel === '#stageFestivalChip') return festivalChip;
      if (sel === '.stage-h1') return stageH1;
      if (sel === '.tb-brand') return tbBrand;
      if (sel === '#hub .pb-eyebrow') return hubEyebrow;
      if (sel === '#scrollPhotoBtn') return scrollPhotoBtn;
      if (sel === '.wqf-title') return wqfTitle;
      if (sel === '.stage-lead') return stageLead;
      if (sel === '#wqfContent') return wqfContent;
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '.stage-wishtree-cta') return [wishTreeCta];
      if (sel && sel.startsWith('.stage-wishtree-cta') && sel.includes('span')) return [wishTreeLabel];
      if (sel === '.stage-h1') return [stageH1];
      if (sel === '.tb-brand') return [tbBrand];
      if (sel === '#hub .pb-eyebrow') return [hubEyebrow];
      if (sel === '#scrollPhotoBtn') return [scrollPhotoBtn];
      if (sel === '.wqf-title') return [wqfTitle];
      if (sel === '.stage-lead') return [stageLead];
      return [];
    },
    addEventListener: (type, fn) => addListener(docListeners, type, fn),
    dispatchEvent: (evt) => emitEvent(docListeners, evt),
    createElement: (tag) => makeElement({ tagName: String(tag || 'DIV').toUpperCase() }),
  };

  class CustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init?.detail;
    }
  }
  class Event {
    constructor(type) {
      this.type = type;
    }
  }

  const sandbox = {
    Date: makeFakeDateClass(nowMs),
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    JSON,
    RegExp,
    Error,
    Promise,
    URL,
    URLSearchParams,
    parseInt,
    parseFloat,
    isNaN,
    encodeURIComponent,
    decodeURIComponent,
    console,
    performance: { now: () => perfNow },
    history: { state: null, replaceState() {} },
    location: {
      hash: '',
      search: locationSearch,
      pathname: '/',
      href: `https://niuniu.example/${locationSearch}`,
    },
    localStorage,
    matchMedia: (query) => ({
      matches: prefersReducedMotion && /prefers-reduced-motion/.test(String(query)),
      addEventListener() {},
    }),
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve({ stars: [] }) }),
    requestAnimationFrame: (fn) => {
      rafCb = fn;
      return nextRaf++;
    },
    cancelAnimationFrame() {
      rafCb = null;
    },
    setTimeout: () => 1,
    clearTimeout() {},
    setInterval: (fn, ms) => {
      intervals.push({ fn, ms });
      return intervals.length;
    },
    clearInterval() {},
    CustomEvent,
    Event,
    document: doc,
    innerWidth: stageWidth,
    innerHeight: stageHeight,
    devicePixelRatio: 1,
    addEventListener: (type, fn) => addListener(winListeners, type, fn),
    dispatchEvent: (evt) => emitEvent(winListeners, evt),
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  vm.runInNewContext(src, sandbox, { filename: 'public/assets/cosmos.js' });

  return {
    NNHomeSky: sandbox.window.NNHomeSky,
    rootEl,
    styleProps: rootStyle._props,
    festivalChip,
    stageH1,
    tbBrand,
    hubEyebrow,
    scrollPhotoBtn,
    wqfTitle,
    stageLead,
    wishTreeCta,
    wishTreeLabel,
    wqfContent,
    motionToggle,
    storage,
    localStorage,
    dispatchedEvents,
    drawnArcs,
    intervals,
    stepFrame(now) {
      perfNow = now;
      if (rafCb) {
        const fn = rafCb;
        rafCb = null;
        fn(now);
      }
    },
  };
}

function bootHomeProVm({
  initialFestival = 'newyear',
  nowMs = Date.parse('2027-01-01T04:00:00Z'),
} = {}) {
  const { NNHomeSky } = bootCosmosVm({ nowMs });
  const homeProSrc = readRepo('public/assets/home-pro.js');

  const rootEl = {
    dataset: initialFestival
      ? { homeTheme: 'auto', skyPhase: 'day', festival: initialFestival }
      : { homeTheme: 'auto', skyPhase: 'day' },
    classList: makeClassList(),
    scrollTop: 0,
    scrollHeight: 1800,
  };
  const scrollStampLabel = makeElement({ tagName: 'SPAN', textContent: '星光纪念章' });
  const scrollStamp = makeElement({
    tagName: 'BUTTON',
    id: 'scrollStamp',
    title: '点击打卡盖章',
    offsetWidth: 120,
    querySelector(sel) {
      if (sel && sel.includes('span')) return scrollStampLabel;
      return null;
    },
    querySelectorAll(sel) {
      if (sel && sel.includes('span')) return [scrollStampLabel];
      return [];
    },
  });
  const scrollStampNote = makeElement({ tagName: 'SPAN', id: 'scrollStampNote', textContent: '' });

  const elements = new Map([
    ['scrollStamp', scrollStamp],
    ['scrollStampNote', scrollStampNote],
  ]);

  const winListeners = new Map();
  const docListeners = new Map();
  function addListener(map, type, fn) {
    if (!map.has(type)) map.set(type, []);
    map.get(type).push(fn);
  }
  function emit(map, evt) {
    for (const fn of (map.get(evt.type) || []).slice()) {
      fn(evt);
    }
  }

  let intervalCalls = 0;
  const storage = new Map();
  const doc = {
    hidden: false,
    documentElement: rootEl,
    body: { appendChild() {}, classList: makeClassList() },
    getElementById: (id) => elements.get(id) || null,
    querySelector(sel) {
      if (sel === '#scrollStamp span' || sel === '.scroll-stamp span') return scrollStampLabel;
      if (sel === '#scrollStamp') return scrollStamp;
      if (sel === '#scrollStampNote') return scrollStampNote;
      return null;
    },
    querySelectorAll: () => [],
    addEventListener: (type, fn) => addListener(docListeners, type, fn),
    dispatchEvent: (evt) => { emit(docListeners, evt); return true; },
    createElement: () => makeElement(),
  };

  class CustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init?.detail;
    }
  }

  const sandbox = {
    Date: makeFakeDateClass(nowMs),
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    JSON,
    RegExp,
    Promise,
    URL,
    console,
    NNHomeSky,
    CustomEvent,
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k),
    },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    fetch: () => Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ stamped: false, date: '2027-01-01', bound: false }),
    }),
    requestAnimationFrame: () => 1,
    setTimeout: () => 1,
    clearTimeout() {},
    setInterval: () => {
      intervalCalls += 1;
      return intervalCalls;
    },
    clearInterval() {},
    document: doc,
    innerHeight: 900,
    pageYOffset: 0,
    location: { href: 'https://niuniu.example/' },
    addEventListener: (type, fn) => addListener(winListeners, type, fn),
    dispatchEvent: (evt) => { emit(winListeners, evt); return true; },
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  vm.runInNewContext(homeProSrc, sandbox, { filename: 'public/assets/home-pro.js' });

  return {
    rootEl,
    scrollStamp,
    scrollStampLabel,
    scrollStampNote,
    getIntervalCalls: () => intervalCalls,
    dispatchFestivalEvent(detail) {
      const evt = new CustomEvent('cosmos:festival', { detail });
      emit(winListeners, evt);
      emit(docListeners, evt);
    },
  };
}

test('New Year art-directed sky WebP assets, CSS wiring, and clean cosmos.html baseline', () => {
  const MAX_SKY_BYTES = 102400;
  for (const relPath of [
    'public/assets/newyear-night-1a67300c.webp',
    'public/assets/orbit-day-970d4d55.webp',
  ]) {
    const stat = fs.statSync(path.join(ROOT, relPath));
    assert.ok(
      stat.isFile() && stat.size > 0 && stat.size <= MAX_SKY_BYTES,
      `${relPath} must exist and be <= ${MAX_SKY_BYTES} bytes (got ${stat.size})`,
    );
  }

  const css = readRepo('public/assets/home-pro.css');
  const rules = extractCssRuleBlocks(css);

  assert.ok(
    rules.some((rule) => (
      /html(?:\.night\[data-festival=["']newyear["']\]|\[data-festival=["']newyear["']\]\.night)[^,]*\.cosmos-bg-img(?![a-zA-Z0-9_-])/.test(rule.selector)
      && rule.body.includes('/assets/newyear-night-1a67300c.webp')
    )),
    'home-pro.css must wire /assets/newyear-night-1a67300c.webp under html.night[data-festival="newyear"] .cosmos-bg-img',
  );
  assert.doesNotMatch(css, /newyear-day-ea1409b8|#orbitTools/);
  assert.ok(rules.some(rule => rule.selector.includes('.cosmos-bg-img') && rule.body.includes('/assets/orbit-day-970d4d55.webp')));
  assert.ok(
    rules.some((rule) => /\.stage-festival-chip\.is-opted-out(?![a-zA-Z0-9_-])/.test(rule.selector)),
    'home-pro.css must define .stage-festival-chip.is-opted-out',
  );
  for (const { label, re } of [
    { label: '.stage-h1[data-ny-stamp]::after', re: /\.stage-h1\[data-ny-stamp\]::after(?![a-zA-Z0-9_-])/ },
    { label: '.tb-brand[data-ny-year]::after', re: /\.tb-brand\[data-ny-year\]::after(?![a-zA-Z0-9_-])/ },
    { label: '#hub .pb-eyebrow[data-ny-edition]::after', re: /#hub\s+\.pb-eyebrow\[data-ny-edition\]::after(?![a-zA-Z0-9_-])/ },
    { label: '#scrollPhotoBtn[data-ny-caption]::after', re: /#scrollPhotoBtn\[data-ny-caption\]::after(?![a-zA-Z0-9_-])/ },
    { label: '#scrollStamp.is-stamped', re: /#scrollStamp\.is-stamped(?![a-zA-Z0-9_-])/ },
  ]) {
    assert.ok(
      rules.some((rule) => re.test(rule.selector)),
      `home-pro.css must define ${label}`,
    );
  }

  const cleanCss = stripCssComments(css);
  for (const legacySelector of ['.ny-title-badge', '.ny-year-giant', '.ny-firework-btn', '.ny-blessing-pill']) {
    const escaped = legacySelector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    assert.doesNotMatch(
      cleanCss,
      new RegExp(`${escaped}(?![a-zA-Z0-9_-])`),
      `home-pro.css must not contain legacy selector ${legacySelector}`,
    );
  }

  const html = readRepo('public/cosmos.html');
  const stage = html.match(/<section[^>]*id="cosmosStage"[\s\S]*?<\/section>/)?.[0] || '';
  assert.match(stage, /class="stage-wishtree-cta" href="\/wish-tree"/);
  assert.match(stage, /id="feedToggle"[^>]*aria-controls="feedHistory"[\s\S]*?弹幕记录/);
  assert.doesNotMatch(html, /id="(?:orbitTools|pulseDockTrack)"/);
  assert.doesNotMatch(html, /\bny-title-badge\b/, 'public/cosmos.html must not contain .ny-title-badge');
  assert.doesNotMatch(html, /\bid=["']nyBackdrop["']/, 'public/cosmos.html must not contain #nyBackdrop');
  assert.doesNotMatch(html, /\bid=["']nyFireworkBtn["']/, 'public/cosmos.html must not contain #nyFireworkBtn');
  assert.doesNotMatch(html, /\bid=["']nyBlessingLayer["']/, 'public/cosmos.html must not contain #nyBlessingLayer');
});

test('resolveNewYearNumber and ?festival=newyear preview override update year copy and ignore invalid values', () => {
  const ordinaryDay = Date.parse('2026-05-15T04:00:00Z');
  const preview = bootCosmosVm({ nowMs: ordinaryDay, locationSearch: '?festival=newyear' });

  assert.equal(preview.NNHomeSky.resolveNewYearNumber(Date.parse('2026-12-31T12:00:00Z')), 2027);
  assert.equal(preview.NNHomeSky.resolveNewYearNumber(Date.parse('2027-01-01T04:00:00Z')), 2027);
  assert.equal(preview.NNHomeSky.resolveNewYearNumber(Date.parse('2027-12-31T12:00:00Z')), 2028);

  assert.equal(preview.rootEl.dataset.festival, 'newyear');
  assert.equal(preview.rootEl.dataset.festivalYear, '2026');
  assert.equal(preview.stageH1.dataset.nyStamp, '2026 · 01.01');
  assert.equal(preview.tbBrand.dataset.nyYear, '2026');
  assert.equal(preview.hubEyebrow.dataset.nyEdition, '2026 元旦特辑');
  assert.equal(preview.scrollPhotoBtn.dataset.nyCaption, '2026.01.01 · 牛牛宇宙元旦纪念');
  assert.equal(preview.wqfTitle.textContent, '写一张 2026 新年应援卡');
  assert.equal(preview.festivalChip.hidden, false);
  assert.equal(preview.festivalChip.textContent, '2026 元旦');
  assert.equal(preview.festivalChip.getAttribute('aria-pressed'), 'true');
  assert.equal(preview.stageLead.textContent, '你好 2026，十颗星与你一起跨入新一年。');
  assert.equal(preview.wishTreeLabel.textContent, '新年祈愿树');
  assert.equal(preview.wqfContent.placeholder, '写下新年想对主播说的话…');

  const bogus = bootCosmosVm({ nowMs: ordinaryDay, locationSearch: '?festival=bogus' });
  assert.equal(bogus.rootEl.dataset.festival, undefined);
  assert.equal(bogus.rootEl.dataset.festivalYear, undefined);
  assert.equal(bogus.stageH1.dataset.nyStamp, undefined);
  assert.equal(bogus.tbBrand.dataset.nyYear, undefined);
  assert.equal(bogus.hubEyebrow.dataset.nyEdition, undefined);
  assert.equal(bogus.scrollPhotoBtn.dataset.nyCaption, undefined);
  assert.equal(bogus.wqfTitle.textContent, '写一张应援卡');
  assert.equal(bogus.festivalChip.hidden, true);
  assert.equal(bogus.festivalChip.textContent, '');
  assert.equal(bogus.stageLead.textContent, '点击星球，探索主播世界或直达直播间。');
  assert.equal(bogus.wishTreeLabel.textContent, '四时祈愿树');
  assert.equal(bogus.wqfContent.placeholder, '写下想对主播说的话…');
});

test('#stageFestivalChip toggles opt-out state, persists nn-festival-optout, restores copy, and yields to ?festival=newyear', () => {
  const newYearsDay = Date.parse('2027-01-01T04:00:00Z');
  const defaultLead = '点击星球，探索主播世界或直达直播间。';

  const run = bootCosmosVm({ nowMs: newYearsDay });
  assert.equal(run.rootEl.dataset.festival, 'newyear');
  assert.equal(run.rootEl.dataset.festivalYear, '2027');
  assert.equal(run.stageH1.dataset.nyStamp, '2027 · 01.01');
  assert.equal(run.tbBrand.dataset.nyYear, '2027');
  assert.equal(run.hubEyebrow.dataset.nyEdition, '2027 元旦特辑');
  assert.equal(run.scrollPhotoBtn.dataset.nyCaption, '2027.01.01 · 牛牛宇宙元旦纪念');
  assert.equal(run.wqfTitle.textContent, '写一张 2027 新年应援卡');
  assert.equal(run.festivalChip.hidden, false);
  assert.equal(run.festivalChip.textContent, '2027 元旦');
  assert.equal(run.festivalChip.getAttribute('aria-pressed'), 'true');
  assert.equal(run.stageLead.textContent, '你好 2027，十颗星与你一起跨入新一年。');
  assert.equal(run.wishTreeLabel.textContent, '新年祈愿树');
  assert.equal(run.wqfContent.placeholder, '写下新年想对主播说的话…');

  const eventsBeforeOptOut = run.dispatchedEvents.filter((e) => e.type === 'cosmos:festival').length;
  fireClick(run.festivalChip);

  assert.equal(run.rootEl.dataset.festival, undefined);
  assert.equal(run.rootEl.dataset.festivalYear, undefined);
  assert.equal(run.stageH1.dataset.nyStamp, undefined);
  assert.equal(run.tbBrand.dataset.nyYear, undefined);
  assert.equal(run.hubEyebrow.dataset.nyEdition, undefined);
  assert.equal(run.scrollPhotoBtn.dataset.nyCaption, undefined);
  assert.equal(run.wqfTitle.textContent, '写一张应援卡');
  assert.equal(run.localStorage.getItem('nn-festival-optout'), '1');
  assert.equal(run.festivalChip.hidden, false);
  assert.equal(run.festivalChip.classList.contains('is-opted-out'), true);
  assert.equal(run.festivalChip.getAttribute('aria-pressed'), 'false');
  assert.equal(run.festivalChip.textContent, '开启 2027 元旦');
  assert.equal(run.stageLead.textContent, defaultLead);
  assert.equal(run.wishTreeLabel.textContent, '四时祈愿树');
  assert.equal(run.wqfContent.placeholder, '写下想对主播说的话…');
  assert.ok(
    run.dispatchedEvents.filter((e) => e.type === 'cosmos:festival').length > eventsBeforeOptOut,
    'toggling festival opt-out should dispatch cosmos:festival',
  );

  // Clicking again restores New Year theme and clears persisted opt-out
  fireClick(run.festivalChip);
  assert.equal(run.rootEl.dataset.festival, 'newyear');
  assert.equal(run.rootEl.dataset.festivalYear, '2027');
  assert.equal(run.stageH1.dataset.nyStamp, '2027 · 01.01');
  assert.equal(run.tbBrand.dataset.nyYear, '2027');
  assert.equal(run.hubEyebrow.dataset.nyEdition, '2027 元旦特辑');
  assert.equal(run.scrollPhotoBtn.dataset.nyCaption, '2027.01.01 · 牛牛宇宙元旦纪念');
  assert.equal(run.wqfTitle.textContent, '写一张 2027 新年应援卡');
  assert.ok(!run.localStorage.getItem('nn-festival-optout'), 'nn-festival-optout should be cleared on re-enable');
  assert.equal(run.festivalChip.hidden, false);
  assert.equal(run.festivalChip.classList.contains('is-opted-out'), false);
  assert.equal(run.festivalChip.getAttribute('aria-pressed'), 'true');
  assert.equal(run.festivalChip.textContent, '2027 元旦');
  assert.equal(run.stageLead.textContent, '你好 2027，十颗星与你一起跨入新一年。');
  assert.equal(run.wishTreeLabel.textContent, '新年祈愿树');
  assert.equal(run.wqfContent.placeholder, '写下新年想对主播说的话…');

  // Fresh reload with nn-festival-optout=1 stays opted out
  const reloaded = bootCosmosVm({
    nowMs: newYearsDay,
    initialStorage: { 'nn-festival-optout': '1' },
  });
  assert.equal(reloaded.rootEl.dataset.festival, undefined);
  assert.equal(reloaded.rootEl.dataset.festivalYear, undefined);
  assert.equal(reloaded.stageH1.dataset.nyStamp, undefined);
  assert.equal(reloaded.tbBrand.dataset.nyYear, undefined);
  assert.equal(reloaded.hubEyebrow.dataset.nyEdition, undefined);
  assert.equal(reloaded.scrollPhotoBtn.dataset.nyCaption, undefined);
  assert.equal(reloaded.wqfTitle.textContent, '写一张应援卡');
  assert.equal(reloaded.festivalChip.hidden, false);
  assert.equal(reloaded.festivalChip.classList.contains('is-opted-out'), true);
  assert.equal(reloaded.festivalChip.getAttribute('aria-pressed'), 'false');
  assert.equal(reloaded.festivalChip.textContent, '开启 2027 元旦');
  assert.equal(reloaded.stageLead.textContent, defaultLead);
  assert.equal(reloaded.wishTreeLabel.textContent, '四时祈愿树');
  assert.equal(reloaded.wqfContent.placeholder, '写下想对主播说的话…');

  // Explicit ?festival=newyear preview overrides persisted opt-out
  const previewOverOptOut = bootCosmosVm({
    nowMs: newYearsDay,
    locationSearch: '?festival=newyear',
    initialStorage: { 'nn-festival-optout': '1' },
  });
  assert.equal(previewOverOptOut.rootEl.dataset.festival, 'newyear');
  assert.equal(previewOverOptOut.rootEl.dataset.festivalYear, '2027');
  assert.equal(previewOverOptOut.stageH1.dataset.nyStamp, '2027 · 01.01');
  assert.equal(previewOverOptOut.tbBrand.dataset.nyYear, '2027');
  assert.equal(previewOverOptOut.hubEyebrow.dataset.nyEdition, '2027 元旦特辑');
  assert.equal(previewOverOptOut.scrollPhotoBtn.dataset.nyCaption, '2027.01.01 · 牛牛宇宙元旦纪念');
  assert.equal(previewOverOptOut.wqfTitle.textContent, '写一张 2027 新年应援卡');
  assert.equal(previewOverOptOut.festivalChip.hidden, false);
  assert.equal(previewOverOptOut.festivalChip.classList.contains('is-opted-out'), false);
  assert.equal(previewOverOptOut.festivalChip.getAttribute('aria-pressed'), 'true');
  assert.equal(previewOverOptOut.festivalChip.textContent, '2027 元旦');
  assert.equal(previewOverOptOut.stageLead.textContent, '你好 2027，十颗星与你一起跨入新一年。');
});

test('New Year theme preserves desktop/mobile canvas particle caps with zero extra setInterval timers', () => {
  const ordinaryDay = Date.parse('2026-05-15T04:00:00Z');
  const newYearsDay = Date.parse('2027-01-01T04:00:00Z');

  const ordinary = bootCosmosVm({ nowMs: ordinaryDay, stageWidth: 1440, stageHeight: 900 });
  const baselineIntervals = ordinary.intervals.length;

  const desktop = bootCosmosVm({ nowMs: newYearsDay, stageWidth: 1440, stageHeight: 900 });
  desktop.stepFrame(1040);
  assert.equal(desktop.drawnArcs.length, 110, 'desktop New Year canvas must keep base arc cap at 110');
  assert.equal(desktop.intervals.length, baselineIntervals, 'New Year desktop boot must add zero extra setInterval timers');

  fireClick(desktop.festivalChip);
  fireClick(desktop.festivalChip);
  assert.equal(desktop.intervals.length, baselineIntervals, 'toggling New Year theme must add zero extra setInterval timers');

  const mobile = bootCosmosVm({ nowMs: newYearsDay, stageWidth: 390, stageHeight: 700 });
  mobile.stepFrame(1040);
  assert.equal(mobile.drawnArcs.length, 48, 'mobile New Year canvas must keep base arc cap at 48');
  assert.equal(mobile.intervals.length, baselineIntervals, 'New Year mobile boot must add zero extra setInterval timers');
});

test('home-pro.js syncs #scrollStamp label with New Year festival state without polling intervals', () => {
  const vmRun = bootHomeProVm({ initialFestival: 'newyear' });

  assert.equal(vmRun.scrollStampLabel.textContent, '元旦星光纪念章');
  assert.equal(vmRun.getIntervalCalls(), 0, 'home-pro.js must keep zero setInterval calls');

  delete vmRun.rootEl.dataset.festival;
  vmRun.dispatchFestivalEvent({ id: 'default' });
  assert.equal(vmRun.scrollStampLabel.textContent, '星光纪念章');

  vmRun.rootEl.dataset.festival = 'newyear';
  vmRun.dispatchFestivalEvent({ id: 'newyear' });
  assert.equal(vmRun.scrollStampLabel.textContent, '元旦星光纪念章');
  assert.equal(vmRun.getIntervalCalls(), 0);
});

test('cosmos.html inline head script preloads the active orbit sky pre-paint on New Year dates or ?festival=newyear and respects opt-out', () => {
  const html = readRepo('public/cosmos.html');
  const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
  assert.ok(headMatch, 'cosmos.html should have a <head>');
  const scriptMatch = headMatch[1].match(/<script>([\s\S]*?)<\/script>/i);
  assert.ok(scriptMatch, 'cosmos.html <head> should have an inline bootstrap <script>');
  const scriptSrc = scriptMatch[1];

  const runHead = ({ nowIso, localHour, locationSearch = '', initialStorage = {} }) => {
    const fixedMs = Date.parse(nowIso);
    const RealDate = Date;
    class FakeHeadDate extends RealDate {
      constructor(...args) {
        if (args.length === 0) super(fixedMs);
        else super(...args);
      }
      static now() {
        return fixedMs;
      }
      getHours() {
        if (this.getTime() === fixedMs) return localHour;
        return super.getHours();
      }
    }

    const rootEl = { dataset: {}, classList: makeClassList() };
    const themeMeta = { content: '#F5F5F7' };
    const appended = [];
    const sandbox = {
      Date: FakeHeadDate,
      localStorage: {
        getItem: (k) => (Object.prototype.hasOwnProperty.call(initialStorage, k) ? initialStorage[k] : null),
      },
      matchMedia: () => ({ matches: false }),
      location: { search: locationSearch, hash: '', replace() {} },
      fetch: () => Promise.resolve({ ok: true }),
      document: {
        documentElement: rootEl,
        head: { appendChild: (el) => appended.push(el) },
        createElement: (tag) => ({ tagName: tag.toUpperCase() }),
        querySelector: (sel) => (sel === 'meta[name="theme-color"]' ? themeMeta : null),
      },
    };
    sandbox.window = sandbox;

    vm.runInNewContext(scriptSrc, sandbox, { filename: 'cosmos.html#head-script' });

    const preloads = appended
      .filter((el) => el.tagName === 'LINK' && el.rel === 'preload' && el.as === 'image')
      .map((el) => el.href);
    return { rootEl, preloads };
  };

  const nyNight = runHead({ nowIso: '2027-01-01T14:00:00Z', localHour: 22 });
  assert.equal(nyNight.rootEl.dataset.festival, 'newyear');
  assert.deepEqual(nyNight.preloads, ['/assets/newyear-night-1a67300c.webp']);

  const nyDay = runHead({ nowIso: '2027-01-01T04:00:00Z', localHour: 12 });
  assert.equal(nyDay.rootEl.dataset.festival, 'newyear');
  assert.deepEqual(nyDay.preloads, ['/assets/orbit-day-970d4d55.webp']);

  const previewDay = runHead({
    nowIso: '2026-06-15T04:00:00Z',
    localHour: 12,
    locationSearch: '?festival=newyear',
  });
  assert.equal(previewDay.rootEl.dataset.festival, 'newyear');
  assert.deepEqual(previewDay.preloads, ['/assets/orbit-day-970d4d55.webp']);

  const optedOutDay = runHead({
    nowIso: '2027-01-01T04:00:00Z',
    localHour: 12,
    locationSearch: '',
    initialStorage: { 'nn-festival-optout': '1' },
  });
  assert.equal(optedOutDay.rootEl.dataset.festival, undefined);
  assert.deepEqual(optedOutDay.preloads, ['/assets/orbit-day-970d4d55.webp']);

  const previewOverOptOut = runHead({
    nowIso: '2027-01-01T04:00:00Z',
    localHour: 12,
    locationSearch: '?festival=newyear',
    initialStorage: { 'nn-festival-optout': '1' },
  });
  assert.equal(previewOverOptOut.rootEl.dataset.festival, 'newyear');
  assert.deepEqual(previewOverOptOut.preloads, ['/assets/orbit-day-970d4d55.webp']);
});

function findOpeningTagById(html, id) {
  const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = html.match(new RegExp(`<([a-zA-Z0-9-]+)[^>]*\\bid="${escaped}"[^>]*>`));
  return match ? match[0] : null;
}

function bootHomeProSplashVm({
  festivalId = 'newyear',
  optedOut = false,
  nowMs = Date.parse('2027-01-01T04:00:00Z'),
  locationSearch = '',
  locationHash = '',
  initialStorage = {},
  prefersReducedMotion = false,
  innerWidth = 1440,
  innerHeight = 900,
  initialHidden = false,
  deferTimeouts = false,
  hasGetAnimations = true,
  dialogAnimations = [],
} = {}) {
  const homeProSrc = readRepo('public/assets/home-pro.js');
  const rootEl = {
    dataset: festivalId && festivalId !== 'default'
      ? { homeTheme: 'auto', skyPhase: 'night', festival: festivalId }
      : { homeTheme: 'auto', skyPhase: 'day' },
    classList: makeClassList(festivalId === 'newyear' ? ['night'] : []),
    scrollTop: 0,
    scrollHeight: 1800,
  };

  let showModalCalls = 0;
  let closeCalls = 0;
  let ctaFocusCalls = 0;
  const burstCalls = [];

  const drawStats = {
    clearRect: 0,
    stroke: 0,
    fill: 0,
    fillRect: 0,
    arc: 0,
    frameStroke: 0,
    frameArc: 0,
    frameFillRect: 0,
    frameFill: 0,
    frameStrokes: [],
    frameRects: [],
  };
  const transformStack = [];
  let curTx = 0;
  let curTy = 0;
  const canvasCtx = {
    fillStyle: '',
    strokeStyle: '',
    globalAlpha: 1,
    lineWidth: 1,
    lineCap: 'butt',
    setTransform() { curTx = 0; curTy = 0; },
    save() { transformStack.push({ x: curTx, y: curTy }); },
    restore() {
      const prev = transformStack.pop();
      if (prev) {
        curTx = prev.x;
        curTy = prev.y;
      }
    },
    translate(x, y) {
      curTx += Number(x) || 0;
      curTy += Number(y) || 0;
    },
    rotate() {},
    scale() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    clearRect() { drawStats.clearRect += 1; },
    stroke() {
      drawStats.stroke += 1;
      drawStats.frameStroke += 1;
      drawStats.frameStrokes.push({
        x: curTx,
        y: curTy,
        lineWidth: this.lineWidth,
        strokeStyle: this.strokeStyle,
      });
    },
    fill() {
      drawStats.fill += 1;
      drawStats.frameFill += 1;
    },
    fillRect(x, y, w, h) {
      drawStats.fillRect += 1;
      drawStats.frameFillRect += 1;
      drawStats.frameRects.push({
        x: curTx + (Number(x) || 0),
        y: curTy + (Number(y) || 0),
        w: Number(w) || 0,
        h: Number(h) || 0,
        fillStyle: this.fillStyle,
      });
    },
    arc() {
      drawStats.arc += 1;
      drawStats.frameArc += 1;
    },
  };
  const splashCanvas = makeElement({
    tagName: 'CANVAS',
    id: 'ny2027SplashCanvas',
    className: 'ny2027-canvas',
    width: 0,
    height: 0,
    getContext(kind) {
      return kind === '2d' ? canvasCtx : null;
    },
  });

  const splashPhoto = makeElement({
    tagName: 'IMG',
    id: 'ny2027SplashPhoto',
    dataset: { src: '/assets/newyear-2027-group-be815c36.jpg' },
    src: '',
  });
  splashPhoto.setAttribute('data-src', '/assets/newyear-2027-group-be815c36.jpg');
  const splashPhotoFrame = makeElement({
    tagName: 'DIV',
    id: 'ny2027PhotoFrame',
    className: 'ny2027-photo-frame',
  });
  const printRect = innerWidth < 720
    ? { left: 18, top: 190, right: 372, bottom: 420, width: 354, height: 230 }
    : { left: 230, top: 240, right: 710, bottom: 540, width: 480, height: 300 };
  const splashPrint = makeElement({
    tagName: 'FIGURE',
    className: 'ny2027-figure ny2027-print',
    getBoundingClientRect: () => ({ ...printRect }),
  });
  const ctaRect = innerWidth < 720
    ? { left: 18, top: 680, right: 220, bottom: 724, width: 202, height: 44 }
    : { left: 780, top: 610, right: 940, bottom: 654, width: 160, height: 44 };
  const splashCta = makeElement({
    tagName: 'BUTTON',
    id: 'ny2027SplashCta',
    className: 'ny2027-cta',
    focus() { ctaFocusCalls += 1; },
    getBoundingClientRect: () => ({ ...ctaRect }),
  });
  const splashFwBtn = makeElement({
    tagName: 'BUTTON',
    id: 'ny2027SplashFwBtn',
    className: 'ny2027-fw-trigger',
  });
  const splashCloseBtn = makeElement({
    tagName: 'BUTTON',
    id: 'ny2027SplashClose',
    className: 'ny2027-close',
    contains(target) { return target === this; },
  });
  const splashSpread = makeElement({
    tagName: 'DIV',
    className: 'ny2027-spread',
    contains(target) { return target === this || target === splashCta || target === splashFwBtn; },
    getBoundingClientRect: () => ({ left: 230, top: 140, right: 1210, bottom: 720, width: 980, height: 580 }),
  });
  const splashDialog = makeElement({
    tagName: 'DIALOG',
    id: 'ny2027SplashDialog',
    className: 'ny2027-splash',
    returnValue: '',
    open: false,
    querySelector(sel) {
      if (sel === '.ny2027-spread') return splashSpread;
      if (sel === '.ny2027-print') return splashPrint;
      return null;
    },
    showModal() {
      showModalCalls += 1;
      this.open = true;
      this.setAttribute('open', '');
    },
    close() {
      closeCalls += 1;
      this.open = false;
      this.removeAttribute('open');
      this.dispatchEvent({ type: 'close' });
    },
  });
  if (hasGetAnimations) {
    splashDialog.getAnimations = () => dialogAnimations;
  }

  const replayBtn = makeElement({
    tagName: 'BUTTON',
    id: 'nySplashReplayBtn',
    className: 'stage-splash-replay',
    hidden: true,
  });
  const stageEl = makeElement({
    id: 'cosmosStage',
    clientWidth: innerWidth,
    clientHeight: innerHeight,
  });

  const elements = new Map([
    ['cosmosStage', stageEl],
    ['ny2027SplashDialog', splashDialog],
    ['ny2027SplashCanvas', splashCanvas],
    ['ny2027SplashPhoto', splashPhoto],
    ['ny2027PhotoFrame', splashPhotoFrame],
    ['ny2027SplashCta', splashCta],
    ['ny2027SplashFwBtn', splashFwBtn],
    ['ny2027SplashClose', splashCloseBtn],
    ['nySplashReplayBtn', replayBtn],
  ]);

  const winListeners = new Map();
  const docListeners = new Map();
  function addListener(map, type, fn) {
    if (!map.has(type)) map.set(type, []);
    map.get(type).push(fn);
  }
  function emit(map, evt) {
    for (const fn of (map.get(evt.type) || []).slice()) fn(evt);
  }

  let intervalCalls = 0;
  let rafSeq = 0;
  let rafCalls = 0;
  let cancelRafCalls = 0;
  let timerSeq = 0;
  let perfNow = 1000;
  const pendingRafs = new Map();
  const pendingTimeouts = new Map();
  const storage = new Map(Object.entries(initialStorage));
  const doc = {
    hidden: initialHidden,
    documentElement: rootEl,
    body: { appendChild() {}, classList: makeClassList() },
    getElementById: (id) => elements.get(id) || null,
    querySelector(sel) {
      if (sel === '.ny2027-print') return splashPrint;
      return null;
    },
    querySelectorAll: () => [],
    addEventListener: (type, fn) => addListener(docListeners, type, fn),
    dispatchEvent: (evt) => { emit(docListeners, evt); return true; },
    createElement: () => makeElement(),
  };

  class CustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init?.detail;
    }
  }

  const festivalState = { id: festivalId, optedOut };
  const NNHomeSky = {
    getFestivalState: () => ({ ...festivalState }),
    triggerFestivalBurst: (x, y) => {
      burstCalls.push({ x, y });
      return true;
    },
  };

  const sandbox = {
    Date: makeFakeDateClass(nowMs),
    performance: { now: () => perfNow },
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    JSON,
    RegExp,
    Promise,
    URL,
    console,
    NNHomeSky,
    CustomEvent,
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k),
    },
    matchMedia: (q) => ({
      matches: prefersReducedMotion && /prefers-reduced-motion/.test(String(q)),
      addEventListener() {},
    }),
    fetch: () => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({}) }),
    requestAnimationFrame: (fn) => {
      rafSeq += 1;
      rafCalls += 1;
      pendingRafs.set(rafSeq, fn);
      return rafSeq;
    },
    cancelAnimationFrame: (id) => {
      cancelRafCalls += 1;
      pendingRafs.delete(id);
    },
    setTimeout: (fn, ms) => {
      if (deferTimeouts) {
        timerSeq += 1;
        pendingTimeouts.set(timerSeq, { fn, ms: Number(ms) || 0 });
        return timerSeq;
      }
      if (hasGetAnimations) fn();
      return 1;
    },
    clearTimeout: (id) => {
      pendingTimeouts.delete(id);
    },
    setInterval: () => {
      intervalCalls += 1;
      return intervalCalls;
    },
    clearInterval() {},
    document: doc,
    devicePixelRatio: 2,
    innerWidth,
    innerHeight,
    pageYOffset: 0,
    location: {
      search: locationSearch,
      hash: locationHash,
      href: `https://niuniu.example/${locationSearch}${locationHash}`,
    },
    addEventListener: (type, fn) => addListener(winListeners, type, fn),
    dispatchEvent: (evt) => { emit(winListeners, evt); return true; },
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  vm.runInNewContext(homeProSrc, sandbox, { filename: 'public/assets/home-pro.js' });

  return {
    splash: sandbox.window.NNNewYearSplash,
    splashDialog,
    splashCanvas,
    splashPhoto,
    splashCta,
    splashFwBtn,
    splashCloseBtn,
    replayBtn,
    storage,
    burstCalls,
    drawStats,
    doc,
    getShowModalCalls: () => showModalCalls,
    getCloseCalls: () => closeCalls,
    getCtaFocusCalls: () => ctaFocusCalls,
    getIntervalCalls: () => intervalCalls,
    getRafCalls: () => rafCalls,
    getCancelRafCalls: () => cancelRafCalls,
    getPendingRafCount: () => pendingRafs.size,
    getPendingTimeouts: () => Array.from(pendingTimeouts.entries()).map(([id, t]) => ({ id, ms: t.ms })),
    flushTimeouts(maxMs = Infinity) {
      let ran = 0;
      for (const [id, t] of Array.from(pendingTimeouts.entries())) {
        if (t.ms <= maxMs) {
          pendingTimeouts.delete(id);
          t.fn();
          ran += 1;
        }
      }
      return ran;
    },
    printRect,
    ctaRect,
    stepFrame(deltaMs = 16.67) {
      perfNow += deltaMs;
      drawStats.frameStroke = 0;
      drawStats.frameArc = 0;
      drawStats.frameFillRect = 0;
      drawStats.frameFill = 0;
      drawStats.frameStrokes = [];
      drawStats.frameRects = [];
      const entries = Array.from(pendingRafs.entries());
      pendingRafs.clear();
      for (const [, fn] of entries) {
        fn(perfNow);
      }
      return {
        stroke: drawStats.frameStroke,
        arc: drawStats.frameArc,
        fillRect: drawStats.frameFillRect,
        fill: drawStats.frameFill,
        strokes: drawStats.frameStrokes,
        rects: drawStats.frameRects,
      };
    },
    emitVisibility(hidden) {
      doc.hidden = !!hidden;
      emit(docListeners, { type: 'visibilitychange' });
    },
    dispatchFestivalEvent(detail) {
      if (detail && typeof detail.id === 'string') festivalState.id = detail.id;
      if (detail && typeof detail.optedOut === 'boolean') festivalState.optedOut = detail.optedOut;
      const evt = new CustomEvent('cosmos:festival', { detail });
      emit(winListeners, evt);
      emit(docListeners, evt);
    },
  };
}

test('NNNewYearSplash.resolveSplashPolicy covers New Year, seen, opt-out, ordinary date, hash, and ?splash=2027 matrix', () => {
  const vmRun = bootHomeProSplashVm({ festivalId: 'default' });
  const { resolveSplashPolicy, SEEN_KEY } = vmRun.splash;
  assert.equal(SEEN_KEY, 'nn-ny2027-splash-seen');

  assert.deepEqual(
    { ...resolveSplashPolicy({ festivalId: 'newyear', optedOut: false, seen: false, search: '', hash: '' }) },
    { shouldAutoOpen: false, showReplay: true, reason: 'none' },
  );
  assert.deepEqual(
    { ...resolveSplashPolicy({ festivalId: 'newyear', optedOut: false, seen: true, search: '', hash: '' }) },
    { shouldAutoOpen: false, showReplay: true, reason: 'none' },
  );
  assert.deepEqual(
    { ...resolveSplashPolicy({ festivalId: 'newyear', optedOut: true, seen: false, search: '', hash: '' }) },
    { shouldAutoOpen: false, showReplay: false, reason: 'inactive' },
  );
  assert.deepEqual(
    { ...resolveSplashPolicy({ festivalId: 'default', optedOut: false, seen: false, search: '', hash: '' }) },
    { shouldAutoOpen: false, showReplay: false, reason: 'inactive' },
  );
  assert.deepEqual(
    { ...resolveSplashPolicy({ festivalId: 'newyear', optedOut: false, seen: false, search: '', hash: '#worlds' }) },
    { shouldAutoOpen: false, showReplay: true, reason: 'none' },
  );
  assert.deepEqual(
    { ...resolveSplashPolicy({ festivalId: 'default', optedOut: true, seen: true, search: '?splash=2027', hash: '#cinema' }) },
    { shouldAutoOpen: true, showReplay: true, reason: 'query' },
  );
  assert.deepEqual(
    { ...resolveSplashPolicy({ festivalId: 'default', optedOut: false, seen: true, search: '?splash=1', hash: '' }) },
    { shouldAutoOpen: true, showReplay: true, reason: 'query' },
  );
});

test('home-pro.js 2027 splash leaves the map visible until requested, runs Canvas 2D fireworks with interactive click/button launch, visibility pause, and bounded caps', () => {
  const firstVisit = bootHomeProSplashVm({ festivalId: 'newyear', innerWidth: 1440, innerHeight: 900 });
  assert.equal(firstVisit.getIntervalCalls(), 0, 'splash controller must keep zero setInterval calls');
  assert.equal(firstVisit.splash.getState(), 'closed');
  firstVisit.stepFrame(16.67);
  assert.equal(firstVisit.getPendingRafCount(), 0);
  assert.equal(firstVisit.splashPhoto.getAttribute('src'), null);
  fireClick(firstVisit.replayBtn);
  assert.equal(firstVisit.splash.getState(), 'open');
  assert.equal(firstVisit.getShowModalCalls(), 1);
  assert.equal(firstVisit.getCtaFocusCalls(), 1);
  assert.equal(firstVisit.replayBtn.hidden, false);
  assert.equal(firstVisit.splashPhoto.getAttribute('src'), '/assets/newyear-2027-group-be815c36.jpg');
  assert.equal(firstVisit.splashDialog.dataset.splashState, 'open');
  assert.ok(firstVisit.getPendingRafCount() >= 1, 'opening splash must start Canvas rAF loop');

  // Step opening salvo frames: confetti, rockets, and burst sparks/glints draw on canvas
  firstVisit.stepFrame(16.67);
  assert.equal(firstVisit.getPendingRafCount(), 1, 'steady-state open splash must keep exactly 1 active Canvas rAF loop');
  assert.ok(firstVisit.drawStats.clearRect >= 1, 'canvas frame must clear before drawing');
  assert.ok(firstVisit.drawStats.fillRect + firstVisit.drawStats.fill > 0, 'canvas must draw paper confetti and glints');
  for (let i = 0; i < 34; i++) firstVisit.stepFrame(16.67);
  assert.ok(firstVisit.drawStats.stroke > 0 && firstVisit.drawStats.arc > 0, 'opening salvo must draw rocket trails and firework burst rays');

  // Clicking #ny2027SplashFwBtn launches a firework without closing the dialog
  fireClick(firstVisit.splashFwBtn);
  assert.equal(firstVisit.splash.getState(), 'open');

  // Clicking open white sky outside .ny2027-spread pops an immediate firework without closing dialog
  firstVisit.splashDialog.dispatchEvent({ type: 'click', clientX: 80, clientY: 160, target: firstVisit.splashDialog });
  assert.equal(firstVisit.splash.getState(), 'open', 'clicking white sky margin must keep dialog open');
  const afterClickFrame = firstVisit.stepFrame(16.67);
  assert.ok(afterClickFrame.stroke >= 20 && afterClickFrame.arc >= 20, 'white-sky click must immediately draw burst rays');

  // Clicking inside .ny2027-spread must not dismiss the dialog
  firstVisit.splashDialog.dispatchEvent({ type: 'click', clientX: 500, clientY: 400, target: firstVisit.splashDialog });
  assert.equal(firstVisit.splash.getState(), 'open');

  // Spamming interactive bursts stays bounded by desktop spark cap (<= 220 sparks + small rocket/flash overhead)
  for (let i = 0; i < 14; i++) {
    assert.equal(firstVisit.splash.launchFirework(120 + i * 10, 180, true), true);
  }
  const desktopCapped = firstVisit.stepFrame(16.67);
  assert.ok(desktopCapped.arc <= 240, `desktop canvas arcs must stay within bounded spark cap (got ${desktopCapped.arc})`);

  // Tab hidden pauses rAF via cancelAnimationFrame; returning visible resumes cleanly
  firstVisit.emitVisibility(true);
  assert.equal(firstVisit.getPendingRafCount(), 0, 'document.hidden must cancel active splash rAF');
  assert.ok(firstVisit.getCancelRafCalls() >= 1);
  firstVisit.emitVisibility(false);
  assert.equal(firstVisit.getPendingRafCount(), 1, 'returning visible while splash open must resume rAF');

  // CTA close stops rAF, persists seen key, triggers 2 celebratory bursts, closes dialog
  fireClick(firstVisit.splashCta);
  assert.equal(firstVisit.storage.get('nn-ny2027-splash-seen'), '1');
  assert.equal(firstVisit.burstCalls.length, 2, 'CTA close should trigger 2 celebratory bursts');
  assert.equal(firstVisit.getCloseCalls(), 1);
  assert.equal(firstVisit.splash.getState(), 'closed');
  assert.equal(firstVisit.splashDialog.dataset.splashState, 'closed');
  assert.equal(firstVisit.getPendingRafCount(), 0, 'closing splash must stop Canvas rAF loop');
  assert.equal(firstVisit.splash.launchFirework(100, 100, true), false, 'launchFirework must no-op when closed');

  // Clicking replay button re-opens the splash and restarts rAF; close button dismisses and stops rAF
  fireClick(firstVisit.replayBtn);
  assert.equal(firstVisit.splash.getState(), 'open');
  assert.equal(firstVisit.getShowModalCalls(), 2);
  assert.equal(firstVisit.getPendingRafCount(), 1);
  fireClick(firstVisit.splashCloseBtn);
  assert.equal(firstVisit.splash.getState(), 'closed');
  assert.equal(firstVisit.getPendingRafCount(), 0);
  assert.equal(firstVisit.burstCalls.length, 2, 'close button should not trigger CTA firework bursts');

  // cosmos:festival opt-out hides replay button; re-enable restores it
  firstVisit.dispatchFestivalEvent({ id: 'default', optedOut: true });
  assert.equal(firstVisit.replayBtn.hidden, true);
  firstVisit.dispatchFestivalEvent({ id: 'newyear', optedOut: false });
  assert.equal(firstVisit.replayBtn.hidden, false);
  assert.equal(firstVisit.getIntervalCalls(), 0);

  // Mobile viewport enforces tighter mobile spark cap (<= 110 sparks + small overhead)
  const mobile = bootHomeProSplashVm({ festivalId: 'newyear', innerWidth: 390, innerHeight: 844 });
  fireClick(mobile.replayBtn);
  for (let i = 0; i < 12; i++) {
    assert.equal(mobile.splash.launchFirework(80 + i * 8, 90, true), true);
  }
  const mobileCapped = mobile.stepFrame(16.67);
  assert.ok(mobileCapped.arc <= 130, `mobile canvas arcs must stay within tighter mobile cap (got ${mobileCapped.arc})`);
  assert.equal(mobile.getIntervalCalls(), 0);

  // Reduced motion skips splash Canvas rAF completely
  const reduced = bootHomeProSplashVm({ festivalId: 'newyear', prefersReducedMotion: true });
  fireClick(reduced.replayBtn);
  assert.equal(reduced.splash.getState(), 'open');
  reduced.stepFrame(16.67);
  assert.equal(reduced.getPendingRafCount(), 0, 'prefers-reduced-motion must not schedule splash Canvas rAF');
  assert.equal(reduced.drawStats.clearRect, 0, 'prefers-reduced-motion must not draw on splash canvas');
  assert.equal(reduced.splash.launchFirework(100, 100, true), false);

  // Ordinary date does not auto-open and downloads 0 extra bytes
  const ordinary = bootHomeProSplashVm({ festivalId: 'default' });
  assert.equal(ordinary.splash.getState(), 'closed');
  assert.equal(ordinary.getShowModalCalls(), 0);
  ordinary.stepFrame(16.67);
  assert.equal(ordinary.getPendingRafCount(), 0, 'closed ordinary splash must not schedule Canvas rAF');
  assert.equal(ordinary.drawStats.clearRect, 0);
  assert.equal(ordinary.replayBtn.hidden, true);
  assert.equal(ordinary.splashPhoto.getAttribute('src'), null);
  assert.equal(ordinary.splashPhoto.src, '');
});

test('cosmos.html, photo asset, and home-pro.css satisfy 2027 New Year splash copy, accessibility, anti-slop, and motion contracts', () => {
  const html = readRepo('public/cosmos.html');

  const dialogTag = findOpeningTagById(html, 'ny2027SplashDialog');
  assert.ok(dialogTag, 'cosmos.html must include <dialog id="ny2027SplashDialog">');
  assert.match(dialogTag, /^<dialog\b/i);
  assert.match(dialogTag, /\baria-labelledby="ny2027SplashTitle"/);
  assert.match(dialogTag, /\bclosedby="closerequest"/);
  assert.doesNotMatch(dialogTag, /\brole="dialog"/, 'native <dialog> must not set role="dialog"');
  assert.doesNotMatch(dialogTag, /\baria-modal=/, 'native <dialog> must not set aria-modal');

  const canvasTag = findOpeningTagById(html, 'ny2027SplashCanvas');
  assert.ok(canvasTag, 'cosmos.html must include <canvas id="ny2027SplashCanvas">');
  assert.match(canvasTag, /^<canvas\b/i);
  assert.match(canvasTag, /\baria-hidden="true"/);

  const fwBtnTag = findOpeningTagById(html, 'ny2027SplashFwBtn');
  assert.ok(fwBtnTag, 'cosmos.html must include #ny2027SplashFwBtn');
  assert.match(html, /id="ny2027SplashFwBtn"[\s\S]*?<svg\b[\s\S]*?放一朵烟花/);

  const replayTag = findOpeningTagById(html, 'nySplashReplayBtn');
  assert.ok(replayTag, 'cosmos.html must include #nySplashReplayBtn');
  assert.match(replayTag, /\bhidden(?:\s*=|[\s/>])/i, '#nySplashReplayBtn must be hidden by default');
  assert.match(
    html,
    /<div class="stage-festival-chip" id="stageFestivalChip" hidden><\/div>\s*<button[^>]*id="nySplashReplayBtn"/,
    '#nySplashReplayBtn must follow #stageFestivalChip directly inside .stage-chips-row',
  );

  const photoTag = findOpeningTagById(html, 'ny2027SplashPhoto');
  assert.ok(photoTag, 'cosmos.html must include #ny2027SplashPhoto');
  assert.match(photoTag, /\bdata-src="\/assets\/newyear-2027-group-be815c36\.jpg"/);
  assert.doesNotMatch(photoTag, /\ssrc="/, '#ny2027SplashPhoto must hydrate src lazily from data-src');
  assert.match(photoTag, /\bwidth="1604"/);
  assert.match(photoTag, /\bheight="980"/);

  const photoStat = fs.statSync(path.join(ROOT, 'public/assets/newyear-2027-group-be815c36.jpg'));
  assert.ok(photoStat.isFile() && photoStat.size > 0 && photoStat.size <= 250 * 1024, `group photo must exist and be <= 250KB (got ${photoStat.size})`);

  const requiredCopy = [
    '2027.01.01 · 牛牛传媒跨年合影',
    '元旦快乐',
    '2027，幸好我们又见面了。',
    '这一年，我们因十颗星星相遇，',
    '在无数个平凡的夜晚，一起笑、一起闹，',
    '也在不经意间，成为了彼此生活里的一点陪伴。',
    '新的一年，愿直播间里有笑不完的梗，',
    '屏幕外的你，也有说不完的好消息。',
    '愿我们喜欢的人越来越好，',
    '也愿我们自己，慢慢成为想成为的人。',
    '宇宙很大，能遇见你们，真好。',
    '元旦快乐，各位水友！',
    '—— 牛牛宇宙 · 2027.01.01',
    '一起开启 2027',
    '放一朵烟花',
  ];
  for (const snippet of requiredCopy) {
    assert.ok(html.includes(snippet), `cosmos.html must contain verbatim 2027 splash copy: ${snippet}`);
  }
  assert.ok(!html.includes('牛牛宇宙跨年合影'), 'caption must use 牛牛传媒跨年合影 instead of 牛牛宇宙跨年合影');
  assert.match(html, /<div class="ny2027-spread">/, 'cosmos.html must use frameless .ny2027-spread layout');
  assert.match(html, /<figure class="ny2027-figure ny2027-print">\s*<span class="ny2027-tape" aria-hidden="true"><\/span>\s*<div class="ny2027-photo-frame" id="ny2027PhotoFrame">/, 'cosmos.html must place matte .ny2027-tape directly before #ny2027PhotoFrame inside .ny2027-print');
  assert.doesNotMatch(html, /ny2027-card|ny2027-orbits|ny2027-photo-sheen|ny2027-tick|ny2027-fireworks|ny2027-fw-1/, 'cosmos.html must not keep removed card, orbit, sheen, corner-tick, or old CSS-dot firework chrome');
  assert.match(html, /<svg class="ny2027-heart"[^>]*aria-label="爱心"/, 'heart icon must be an inline SVG');

  const css = readRepo('public/assets/home-pro.css');
  const splashCssStart = css.indexOf('/* ---------- 2027 元旦开屏纪念寄语与重播入口 ---------- */');
  assert.ok(splashCssStart >= 0, 'home-pro.css must contain 2027 splash section');
  const splashCss = css.slice(splashCssStart);

  assert.match(splashCss, /\.ny2027-splash\s*\{[^}]*background:\s*#ffffff/i, '.ny2027-splash must use pure solid #ffffff canvas');
  assert.match(splashCss, /\.ny2027-splash::backdrop\s*\{[^}]*background:\s*#ffffff/i, '.ny2027-splash::backdrop must use pure solid #ffffff canvas');
  assert.doesNotMatch(splashCss, /backdrop-filter\s*:/i, 'splash CSS must not apply backdrop-filter blur');
  assert.match(splashCss, /\.ny2027-spread\s*\{/, 'splash CSS must define .ny2027-spread');
  assert.match(splashCss, /\.ny2027-canvas\s*\{/, 'splash CSS must define .ny2027-canvas');
  assert.match(splashCss, /\.ny2027-print\s*\{[^}]*position:\s*relative/i, '.ny2027-print must be position: relative for top tape');
  const tapeRuleMatch = splashCss.match(/\.ny2027-tape\s*\{([^}]*)\}/);
  assert.ok(tapeRuleMatch, 'splash CSS must define .ny2027-tape');
  assert.match(tapeRuleMatch[1], /background:\s*rgba\(\s*207,\s*54,\s*40,\s*\.18\s*\)/i, '.ny2027-tape must use flat translucent warm-vermilion wash');
  assert.doesNotMatch(tapeRuleMatch[1], /box-shadow|gradient|\bborder\s*:|\bborder-(?:top|right|bottom|left|width|style|color)\b/i, '.ny2027-tape must be flat matte with zero shadow, gradient, or border');
  assert.match(splashCss, /@media\s*\(\s*max-width:\s*860px\s*\)[\s\S]*\.ny2027-print\s*\{[^}]*margin-top:\s*4px/i, 'mobile .ny2027-print must add margin-top: 4px so top tape never clips');
  assert.match(splashCss, /@media\s*\(\s*max-width:\s*860px\s*\)[\s\S]*\.ny2027-tape\s*\{[^}]*width:\s*48px[^}]*height:\s*13px/is, 'mobile .ny2027-tape must scale down cleanly');
  assert.match(splashCss, /\.ny2027-year-row\s*\{/, 'splash CSS must define .ny2027-year-row');
  assert.match(splashCss, /\.ny2027-fw-trigger\s*\{/, 'splash CSS must define .ny2027-fw-trigger');
  assert.match(splashCss, /\.ny2027-digit\s*\{[^}]*color:\s*#cf3628/i, '.ny2027-digit must use solid #cf3628 ink');
  assert.doesNotMatch(splashCss, /background-clip\s*:\s*text/i, 'splash CSS must not use gradient text background-clip');
  assert.doesNotMatch(splashCss, /ny2027-photo-sheen|ny2027-tick|ny2027-orbits|ny2027-fireworks|ny2027FwBurst/, 'splash CSS must not define removed sheen, corner ticks, orbits, or old CSS dot fireworks');
  assert.match(splashCss, /\.ny2027-splash\[open\]\s*\{[^}]*display:\s*grid/, 'display: grid must be scoped to .ny2027-splash[open]');
  assert.match(splashCss, /\.ny2027-splash:modal\s*\{[^}]*overscroll-behavior:\s*contain/);
  assert.match(splashCss, /\.ny2027-splash::backdrop\s*\{[^}]*overflow:\s*hidden[^}]*overscroll-behavior:\s*contain/s);
  assert.match(splashCss, /@starting-style\s*\{/);
  assert.match(splashCss, /transition-behavior:\s*allow-discrete/);
  assert.match(splashCss, /transition-property:[^;]*\boverlay\b/);
  assert.match(splashCss, /\.ny2027-splash\[data-closing\]/);
  assert.match(splashCss, /aspect-ratio:\s*1604\s*\/\s*980/);
  assert.match(splashCss, /\.ny2027-digit\b/);
  assert.match(splashCss, /@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)\s*\{[\s\S]*\.ny2027-canvas/);
});

test('2027 splash renders photo-top curling ribbons within caps and fires CTA confetti fan burst before smooth fade-out', async () => {
  // Desktop: verify photo-top streamers spawn above photo, never cover mid-photo, and stay capped <= 10
  const desktop = bootHomeProSplashVm({
    locationSearch: '?splash=2027',
    festivalId: 'newyear',
    innerWidth: 1440,
    innerHeight: 900,
    deferTimeouts: true,
  });
  const firstFrame = desktop.stepFrame(16.67);
  const initialStreamers = firstFrame.strokes.filter((s) => s.lineWidth === 2);
  assert.ok(initialStreamers.length >= 1 && initialStreamers.length <= 10, `desktop photo-top streamers must stay within cap <= 10 (got ${initialStreamers.length})`);
  for (const st of initialStreamers) {
    assert.ok(
      st.x >= desktop.printRect.left - 30 && st.x <= desktop.printRect.right + 30,
      `streamer x=${st.x} must anchor near photo horizontal span [${desktop.printRect.left}, ${desktop.printRect.right}]`,
    );
    assert.ok(
      st.y <= desktop.printRect.top + 36,
      `streamer y=${st.y} must stay above mid-photo cutoff ${desktop.printRect.top + 36}`,
    );
  }

  // Mobile: streamers stay within tighter mobile cap <= 6
  const mobile = bootHomeProSplashVm({
    locationSearch: '?splash=2027',
    festivalId: 'newyear',
    innerWidth: 390,
    innerHeight: 844,
    deferTimeouts: true,
  });
  const mobileFrame = mobile.stepFrame(16.67);
  const mobileStreamers = mobileFrame.strokes.filter((s) => s.lineWidth === 2);
  assert.ok(mobileStreamers.length >= 1 && mobileStreamers.length <= 6, `mobile photo-top streamers must stay within cap <= 6 (got ${mobileStreamers.length})`);

  // CTA click in full animation env: fires confetti fan at CTA center, stays live ~320ms before [data-closing], then closes cleanly
  let resolveFade;
  const fadePromise = new Promise((r) => { resolveFade = r; });
  const animated = bootHomeProSplashVm({
    locationSearch: '?splash=2027',
    festivalId: 'newyear',
    innerWidth: 1440,
    innerHeight: 900,
    deferTimeouts: true,
    dialogAnimations: [{ finished: fadePromise }],
  });
  const beforeCtaFrame = animated.stepFrame(16.67);
  const baselineRects = beforeCtaFrame.rects.length;
  fireClick(animated.splashCta);

  assert.equal(animated.splash.getState(), 'closing', 'CTA click must enter closing state');
  assert.equal(animated.splashDialog.hasAttribute('data-closing'), false, 'CTA burst showcase must delay [data-closing] by ~320ms');
  assert.equal(animated.getPendingRafCount(), 1, 'Canvas rAF must stay live during 320ms CTA confetti showcase');
  assert.equal(animated.burstCalls.length, 2, 'CTA click must also trigger 2 underlying cosmos stage bursts');
  const pendingDelay = animated.getPendingTimeouts().find((t) => t.ms === 320);
  assert.ok(pendingDelay, 'CTA click must schedule ~320ms showcase delay before fade-out');

  const ctaCenterX = animated.ctaRect.left + animated.ctaRect.width / 2;
  const ctaCenterY = animated.ctaRect.top + animated.ctaRect.height / 2;
  const burstFrame = animated.stepFrame(16.67);
  const nearCtaRects = burstFrame.rects.filter(
    (r) => Math.abs(r.x - ctaCenterX) < 120 && Math.abs(r.y - ctaCenterY) < 120,
  );
  assert.ok(
    nearCtaRects.length >= 20,
    `CTA click must burst crisp confetti pieces around CTA center (${ctaCenterX}, ${ctaCenterY}), got ${nearCtaRects.length}`,
  );
  assert.ok(
    burstFrame.rects.length - baselineRects <= 48,
    `CTA confetti burst must stay within desktop cap <= 48 (delta=${burstFrame.rects.length - baselineRects})`,
  );

  // Calling exposed NNNewYearSplash.burstConfetti repeatedly remains capped <= 48
  assert.equal(animated.splash.burstConfetti(ctaCenterX, ctaCenterY), true);
  assert.equal(animated.splash.burstConfetti(ctaCenterX, ctaCenterY), true);
  const spamFrame = animated.stepFrame(16.67);
  assert.ok(
    spamFrame.rects.length <= 24 + 48,
    `repeated burstConfetti must stay bounded by ambient + burst caps (got ${spamFrame.rects.length})`,
  );

  // Tab hidden during CTA showcase pauses rAF immediately
  animated.emitVisibility(true);
  assert.equal(animated.getPendingRafCount(), 0, 'document.hidden during CTA burst must cancel rAF immediately');
  animated.emitVisibility(false);
  assert.equal(animated.getPendingRafCount(), 1, 'returning visible during CTA burst must resume rAF');

  // Flush the 320ms timer -> applies [data-closing] while keeping Canvas alive during fade-out
  animated.flushTimeouts(320);
  assert.equal(animated.splashDialog.hasAttribute('data-closing'), true, 'after 320ms delay, [data-closing] must be applied');
  assert.equal(animated.splash.getState(), 'closing');
  assert.equal(animated.getPendingRafCount(), 1, 'Canvas rAF stays live through fade-out until finishClose');

  // Resolve dialog fade animation -> finishClose closes dialog and stops rAF cleanly
  resolveFade();
  await new Promise((r) => setImmediate(r));
  assert.equal(animated.splash.getState(), 'closed');
  assert.equal(animated.getCloseCalls(), 1);
  assert.equal(animated.getPendingRafCount(), 0, 'finishClose must cancel Canvas rAF completely');
  assert.equal(animated.splash.burstConfetti(ctaCenterX, ctaCenterY), false, 'burstConfetti must no-op once closed');
  assert.equal(animated.getIntervalCalls(), 0, 'zero setInterval timers permitted');

  // Minimal VM stub without getAnimations and no-op setTimeout must still burst and close synchronously without hanging
  const stub = bootHomeProSplashVm({
    locationSearch: '?splash=2027',
    festivalId: 'newyear',
    hasGetAnimations: false,
    deferTimeouts: false,
  });
  stub.stepFrame(16.67);
  assert.equal(stub.getPendingRafCount(), 1, 'open splash holds 1 active Canvas rAF before CTA click');
  fireClick(stub.splashCta);
  assert.equal(stub.splash.getState(), 'closed', 'minimal VM stub without getAnimations must close synchronously');
  assert.equal(stub.getPendingRafCount(), 0);

  // Reduced motion skips CTA confetti burst and delay, closing immediately
  const reduced = bootHomeProSplashVm({
    locationSearch: '?splash=2027',
    festivalId: 'newyear',
    prefersReducedMotion: true,
    deferTimeouts: true,
    dialogAnimations: [{ finished: new Promise(() => {}) }],
  });
  reduced.stepFrame(16.67);
  assert.equal(reduced.getPendingRafCount(), 0, 'prefers-reduced-motion must hold 0 Canvas rAFs');
  fireClick(reduced.splashCta);
  assert.equal(reduced.splash.getState(), 'closed', 'prefers-reduced-motion must close immediately on CTA click');
  assert.equal(reduced.getCloseCalls(), 1);
  assert.equal(reduced.getPendingRafCount(), 0);
  assert.equal(reduced.burstCalls.length, 0, 'prefers-reduced-motion must skip stage bursts');
  assert.equal(reduced.drawStats.fillRect, 0, 'prefers-reduced-motion must skip CTA confetti canvas burst');
  assert.equal(reduced.getPendingTimeouts().filter((t) => t.ms === 320).length, 0, 'prefers-reduced-motion must skip 320ms CTA delay');
  assert.equal(reduced.getIntervalCalls(), 0);
});
