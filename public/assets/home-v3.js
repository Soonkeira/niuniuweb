/* 牛牛宇宙 V3.0 · Dawn Glass 首页体验控制器
   Wave 1: theme / prism dock / expanding search / bottom sheet / reveal / ambient pause
   Wave 2: star map augment / live island / odometer
   Wave 3: worlds dual-mode / family loupe+stamp / cinema / wall / builders
   自主实现，不包含第三方源码。 */
(function () {
  'use strict';
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var finePointer = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var isMobile = function () { return window.innerWidth <= 860; };
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rafThrottle(fn) {
    var pending = false, lastArgs = null;
    return function () {
      lastArgs = arguments;
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; fn.apply(null, lastArgs); });
    };
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function safeStore(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function cleanName(n) { return String(n || '').replace(/【牛牛】/g, ''); }
  var HV3 = {
    reduceMotion: reduceMotion,
    finePointer: finePointer,
    isMobile: isMobile,
    $: $, $$: $$, esc: esc, clamp: clamp, rafThrottle: rafThrottle, wait: wait,
    safeStore: safeStore, cleanName: cleanName
  };
  window.HV3 = HV3;
  window.__NNV3__ = true;
  HV3.ready = function (fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };

  /* ================= 1. Theme: Day / Night ================= */
  (function themeModule() {
    var root = document.documentElement;
    var btn = document.getElementById('themeToggle');
    var meta = document.getElementById('metaThemeColor');
    var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    function syncUi() {
      var dark = root.getAttribute('data-theme') === 'dark';
      if (btn) {
        btn.setAttribute('aria-label', dark ? '切换到日间模式' : '切换到夜间模式');
        btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
        btn.title = dark ? '切换到日间模式' : '切换到夜间模式';
      }
      if (meta) meta.setAttribute('content', dark ? '#070A16' : '#F5F5F7');
    }
    function setTheme(t, persist) {
      root.setAttribute('data-theme', t);
      if (persist) safeStore('nn-theme', t);
      syncUi();
    }
    syncUi();
    if (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(next, true);
      });
    }
    // 未手动选择时跟随系统主题变化（仅当用户没有显式存储时）
    if (media && media.addEventListener) {
      media.addEventListener('change', function (e) {
        if (safeStore('nn-theme')) return;
        setTheme(e.matches ? 'dark' : 'light', false);
      });
    }
  })();

  /* ================= 2. Prism Dock: liquid-glass lens + elastic tabs ================= */
  (function dockModule() {
    var nav = document.getElementById('hpNav');
    var pill = document.getElementById('hpNavPill');
    if (!nav) return;
    var links = $$('.hp-link', nav);
    var lens = document.createElement('span');
    lens.className = 'v3-nav-lens';
    lens.setAttribute('aria-hidden', 'true');
    nav.insertBefore(lens, pill || nav.firstChild);
    var activeLink = function () { return links.filter(function (l) { return l.classList.contains('is-on'); })[0] || links[0]; };
    var moveLens = rafThrottle(function (clientX) {
      var nr = nav.getBoundingClientRect();
      var rel = clamp(clientX - nr.left, 0, nr.width);
      lens.style.width = '44px';
      lens.style.transform = 'translateX(' + (rel - 22).toFixed(1) + 'px)';
    });
    if (finePointer && !reduceMotion) {
      nav.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        nav.classList.add('is-prism');
        moveLens(e.clientX);
        var nr = nav.getBoundingClientRect();
        links.forEach(function (l) {
          var r = l.getBoundingClientRect();
          var dist = Math.abs(e.clientX - (r.left + r.width / 2));
          var k = clamp(1 - dist / 96, 0, 1);
          l.style.transform = 'scale(' + (1 + k * 0.07).toFixed(3) + ') translateY(' + (-k * 1.1).toFixed(2) + 'px)';
        });
      });
      nav.addEventListener('pointerleave', function () {
        nav.classList.remove('is-prism');
        links.forEach(function (l) { l.style.transform = ''; });
      });
    }
    // Elastic tabs: patch home-pro.js movePill if present by overriding transition timing via WAAPI on pill changes
    HV3.elasticPill = function (from, to) {
      if (!pill || reduceMotion || !to) return;
      var vw = to.width, vx = to.x;
      if (from && (Math.abs(from.x - vx) > 1 || Math.abs(from.width - vw) > 1)) {
        pill.animate([
          { transform: 'translateX(' + from.x + 'px)', width: from.width + 'px' },
          { transform: 'translateX(' + ((from.x + vx) / 2) + 'px)', width: ((from.width + vw) / 2 + Math.min(14, Math.abs(vx - from.x) * 0.18 + 4)) + 'px', offset: 0.55 },
          { transform: 'translateX(' + vx + 'px)', width: vw + 'px' }
        ], { duration: 320, easing: 'cubic-bezier(.22,.9,.24,1)' });
      }
    };
  })();

  /* ================= 3. Expanding Search ================= */
  (function searchModule() {
    var dlg = document.getElementById('cmdDialog');
    var list = document.getElementById('cmdList');
    if (!dlg) return;
    function originRect(trigger) {
      var el = trigger || document.getElementById('cmdOpenBtn') || document.getElementById('mobCmdBtn');
      if (!el || !el.getBoundingClientRect) return null;
      var r = el.getBoundingClientRect();
      return r.width ? r : null;
    }
    function animateOpen(trigger) {
      if (reduceMotion || !dlg.animate) return;
      dlg.animate([
        { opacity: 0, transform: 'translateX(-50%) translateY(-8px) scale(.84)' },
        { opacity: 1, transform: 'translateX(-50%) translateY(0) scale(1.015)', offset: .7 },
        { opacity: 1, transform: 'translateX(-50%) translateY(0) scale(1)' }
      ], { duration: 320, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      var r = originRect(trigger);
      if (r) {
        var lx = (r.left + r.width / 2) / window.innerWidth * 100;
        dlg.style.transformOrigin = lx.toFixed(1) + '% 0%';
      }
    }
    ['cmdOpenBtn', 'mobCmdBtn'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      var prev = btn.onclick;
      btn.onclick = function (e) {
        if (typeof prev === 'function') prev.call(this, e);
        animateOpen(btn);
      };
    });
    // Command results drop-in stagger
    if (list && 'MutationObserver' in window) {
      var mo = new MutationObserver(function () {
        $$('.cmd-item', list).forEach(function (it, i) { it.style.setProperty('--ci', String(Math.min(i, 9))); });
      });
      mo.observe(list, { childList: true });
    }
    // Closing animation for Esc/outside handled by cosmos.js native dialog close; add class hooks not required.
  })();

  /* ================= 4. Mobile bottom sheet drag-to-close ================= */
  (function bottomSheetModule() {
    var drawer = document.getElementById('hpDrawer');
    if (!drawer) return;
    var handle = drawer.querySelector('.v3-sheet-handle');
    var head = drawer.querySelector('.hp-drawer-head');
    if (!handle && !head) return;
    var startY = 0, lastY = 0, startT = 0, curDy = 0, dragging = false, moved = false;
    function down(e) {
      if (e.pointerType === 'mouse' && window.innerWidth > 860) return;
      dragging = true; moved = false; startY = lastY = e.clientY; curDy = 0; startT = performance.now();
      drawer.classList.add('is-dragging');
      try { (e.currentTarget).setPointerCapture(e.pointerId); } catch (err) {}
    }
    function move(e) {
      if (!dragging) return;
      lastY = e.clientY;
      curDy = Math.max(0, lastY - startY);
      if (curDy > 4) moved = true;
      drawer.style.transform = 'translateY(' + curDy + 'px)';
      if (curDy > 0) {
        var veil = document.getElementById('hpVeil');
        if (veil) veil.style.opacity = String(clamp(1 - curDy / 420, 0.12, 1));
      }
    }
    function up() {
      if (!dragging) return;
      dragging = false;
      drawer.classList.remove('is-dragging');
      drawer.style.transform = '';
      var veil = document.getElementById('hpVeil');
      if (veil) veil.style.opacity = '';
      var dt = Math.max(1, performance.now() - startT);
      var vy = curDy / dt;
      if (moved && (curDy > 96 || vy > 0.55)) {
        var closeBtn = document.getElementById('hpDrawerClose');
        if (closeBtn) closeBtn.click();
      }
    }
    [handle, head].forEach(function (el) {
      if (!el) return;
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('touchmove', function (e) { if (dragging && e.cancelable) e.preventDefault(); }, { passive: false });
    });
  })();

  /* ================= 5. Reveal: progressive enhancement only ================= */
  (function revealModule() {
    if (!('IntersectionObserver' in window) || reduceMotion) return;
    var SELECTOR = [
      '[data-rv]', '.pulse-band', '.poster-card', '.scroll-stage', '.v3-cinema-bento',
      '.bili-card', '.v3-wall-section', '.star-note', '.architect-card', '.claim-bento'
    ].join(',');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        if (el.dataset.v3Revealed) return;
        el.dataset.v3Revealed = '1';
        if (el.getAnimations && el.getAnimations().length) return;
        var isNote = el.classList.contains('star-note');
        var delay = Number(el.dataset.vrDelay || 0);
        if (el.classList.contains('poster-card') || el.classList.contains('architect-card') || el.classList.contains('bili-card') || el.classList.contains('star-note')) {
          var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          delay = Math.min(sibs, 6) * 26;
        }
        try {
          el.animate(isNote
            ? [{ opacity: .55 }, { opacity: 1 }]
            : [{ opacity: .62, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: isNote ? 260 : 340, delay: delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
        } catch (e) {}
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
    function observe(root) {
      $$(SELECTOR, root || document).forEach(function (el) {
        if (el.dataset.v3RevealObs) return;
        // 已在视口内：不隐藏、不延迟，直接标记（避免首屏内容闪动）
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.96 && r.bottom > 0) {
          el.dataset.v3RevealObs = '1';
          return;
        }
        el.dataset.v3RevealObs = '1';
        io.observe(el);
      });
    }
    observe(document);
    HV3.revealObserve = observe;
    if ('MutationObserver' in window) {
      var mo = new MutationObserver(rafThrottle(function () { observe(document); }));
      var main = document.getElementById('mainStart') || document.body;
      mo.observe(main, { childList: true, subtree: true });
    }
  })();

  /* ================= 6. Ambient pause when stage offscreen ================= */
  (function ambientModule() {
    var stage = document.getElementById('cosmosStage');
    if (!stage || !('IntersectionObserver' in window)) return;
    stage.classList.add('is-onscreen');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        stage.classList.toggle('is-onscreen', en.isIntersecting);
      });
    }, { threshold: 0.01 });
    io.observe(stage);
    document.addEventListener('visibilitychange', function () {
      stage.classList.toggle('is-doc-hidden', document.hidden);
    });
    // Pause decorative CSS animations in offscreen sections
    if ('IntersectionObserver' in window) {
      var secIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { en.target.classList.toggle('v3-paused', !en.isIntersecting); });
      }, { rootMargin: '120px 0px' });
      $$('.main-canvas .sec, .ed-foot').forEach(function (el) { secIo.observe(el); });
    }
  })();

  /* ================= 7. Odometer: 真实数值变化时滚轮（Wave 2） ================= */
  HV3.setOdometer = function (el, text) {
    if (!el) return;
    text = String(text);
    var prev = el._odoText;
    el._odoText = text;
    if (prev === undefined) { el.textContent = text; return; }
    if (prev === text) return;
    if (reduceMotion || document.hidden || !el.animate) { el.textContent = text; return; }
    if (el._odoTimer) { clearTimeout(el._odoTimer); el._odoTimer = null; }
    if (el._odoAnims) { el._odoAnims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); el._odoAnims = null; }
    var canRoll = prev.length === text.length;
    if (canRoll) {
      for (var i = 0; i < prev.length; i++) {
        if (/[0-9]/.test(prev[i]) !== /[0-9]/.test(text[i])) { canRoll = false; break; }
      }
    }
    if (!canRoll) {
      el.textContent = text;
      el.animate([
        { opacity: 0.35, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 280, easing: 'cubic-bezier(.16,1,.3,1)' });
      return;
    }
    var html = '', strips = [];
    for (var j = 0; j < text.length; j++) {
      if (/[0-9]/.test(text[j]) && prev[j] !== text[j]) {
        html += '<span class="v3-odo-col"><span class="v3-odo-strip"><i>' + prev[j] + '</i><i>' + text[j] + '</i></span></span>';
        strips.push(text[j]);
      } else {
        html += esc(text[j]);
      }
    }
    el.innerHTML = html;
    var cols = $$('.v3-odo-strip', el);
    var anims = [];
    cols.forEach(function (st, idx) {
      try {
        var an = st.animate([
          { transform: 'translateY(0)' },
          { transform: 'translateY(-50%)' }
        ], { duration: 420, delay: idx * 38, easing: 'cubic-bezier(.22,.9,.24,1)', fill: 'forwards' });
        anims.push(an);
      } catch (e) {}
    });
    el._odoAnims = anims;
    el._odoTimer = setTimeout(function () {
      el._odoTimer = null;
      el.textContent = text;
      el._odoAnims = null;
    }, 480 + cols.length * 38);
  };

  /* ================= 8. Live Event Dynamic Island（Wave 2） ================= */
  (function liveIslandModule() {
    var dock = document.getElementById('stagePulseDock');
    var track = document.getElementById('pulseDockTrack');
    var tagEl = document.getElementById('islandTag');
    var moreBtn = document.getElementById('islandMore');
    var stage = document.getElementById('cosmosStage');
    if (!dock || !track) return;
    var queue = [], history = [], seen = {}, seenOrder = [];
    var currentKey = '', currentEv = null, lastData = null, hovered = false;
    var rotateTimer = null, swapTimer = null, lastSwapAt = 0;
    var MAX_HISTORY = 16;

    function remember(key) {
      if (seen[key]) return false;
      seen[key] = 1; seenOrder.push(key);
      if (seenOrder.length > 200) { var old = seenOrder.shift(); delete seen[old]; }
      return true;
    }
    function hashStr(str) { var h = 0; for (var i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0; return String(h); }
    function fmtClock(ts) {
      try { var d = new Date(Number(ts)); if (!isFinite(d.getTime())) return ''; return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); } catch (e) { return ''; }
    }
    function buildEvents(d, prev) {
      var list = [], now = Date.now();
      var notice = d.site_notice;
      if (notice && notice.enabled && notice.text && !document.getElementById('siteNoticeBar')) {
        list.push({
          key: 'notice:' + (notice.updated_at || 0) + ':' + hashStr(notice.text),
          kind: 'notice', tag: notice.tag || '全站公告', priority: 96, ts: notice.updated_at || now, ttl: 0, pinned: true,
          html: '<span class="v3-ev-notice">' + esc(notice.text) + '</span>' + (notice.link ? '<a class="v3-island-detail-link" href="' + esc(notice.link) + '">' + esc(notice.link_text || '查看详情') + '</a>' : ''),
          text: notice.text
        });
      }
      var pulse = d.pulse || {};
      (pulse.gifts || []).forEach(function (g) {
        var high = (Number(g.amount_fen) || 0) >= 5000 || (Number(g.count) || 0) >= 10;
        var gts = Number(g.ts) || now;
        var nick = g.nick || '神秘水友';
        var cnt = Number(g.count) || 1;
        list.push({
          key: 'gift:' + (g.room_id || '') + ':' + gts + ':' + nick + ':' + (g.item_name || '') + ':' + cnt,
          kind: high ? 'highlight' : 'gift', tag: high ? '高光时刻' : '礼物事件', priority: high ? 88 : 78, ts: gts, ttl: 120000,
          html: '<span class="pd-room">' + esc(g.star_name || '直播间') + '</span><span><b>' + esc(nick) + '</b> 送出 <b>' + esc(g.item_name || '礼物') + (cnt > 1 ? ' ×' + esc(cnt) : '') + '</b></span><span class="v3-ev-time mono">' + fmtClock(gts) + '</span>',
          text: nick + ' 送出 ' + (g.item_name || '礼物'), gift: true, roomId: g.room_id, slug: g.star_slug
        });
      });
      (pulse.chats || []).forEach(function (c) {
        var cts = Number(c.ts) || now;
        list.push({
          key: 'chat:' + (c.room_id || '') + ':' + cts + ':' + (c.nick || '') + ':' + (c.content || ''),
          kind: 'chat', tag: '实时弹幕', priority: 50, ts: cts, ttl: 180000,
          html: '<span class="pd-room">' + esc(c.star_name || '直播间') + '</span><span><b>' + esc(c.nick || '水友') + '：</b>' + esc(c.content || '') + '</span><span class="v3-ev-time mono">' + fmtClock(cts) + '</span>',
          text: (c.nick || '') + '：' + (c.content || ''), roomId: c.room_id, slug: c.star_slug
        });
      });
      if (prev) {
        var prevStars = {}; (prev.stars || []).forEach(function (s) { prevStars[s.slug] = s; });
        (d.stars || []).forEach(function (s) {
          var ps = prevStars[s.slug]; if (!ps) return;
          var was = !!(ps.live && ps.live.live_status === 'ON');
          var nowOn = !!(s.live && s.live.live_status === 'ON');
          if (was !== nowOn) {
            var nm = cleanName(s.name);
            list.push({
              key: 'live:' + s.slug + ':' + (nowOn ? 'on' : 'off') + ':' + Math.round(now / 30000),
              kind: 'live', tag: nowOn ? '主播开播' : '主播下播', priority: 92, ts: now, ttl: 300000, liveChange: true, slug: s.slug,
              html: '<span class="pd-room">' + esc(nm) + '</span><span>' + esc(nowOn ? '开播了 · 点击星体或此处前往现场' : '下播了 · 星球进入休眠状态') + '</span>',
              text: nm
            });
          }
        });
        var prevClips = {}; (((prev.highlights && prev.highlights.clips) || [])).forEach(function (c) { prevClips[c.id] = 1; });
        ((d.highlights && d.highlights.clips) || []).forEach(function (c) {
          if (!c.id || prevClips[c.id]) return;
          list.push({
            key: 'clip:' + c.id, kind: 'clip', tag: '新切片上线', priority: 72, ts: c.created_at || now, ttl: 180000, slug: c.star_slug, href: c.url || '',
            html: '<span class="pd-room">' + esc(c.star ? cleanName(c.star.name) : (c.star_slug || '')) + '</span><span><b>' + esc(c.title || '') + '</b></span>',
            text: c.title || ''
          });
        });
        var prevNotes = {}; (((prev.highlights && prev.highlights.notes) || [])).forEach(function (n) { prevNotes[n.id] = 1; });
        ((d.highlights && d.highlights.notes) || []).forEach(function (n) {
          if (!n.id || prevNotes[n.id]) return;
          list.push({
            key: 'note:' + n.id, kind: 'note', tag: '新应援上墙', priority: 58, ts: n.created_at || now, ttl: 180000, slug: n.star_slug, href: '#wall',
            html: '<span class="pd-room">' + esc(n.star ? cleanName(n.star.name) : (n.star_slug || '')) + '</span><span><b>' + esc(n.nick || '水友') + '：</b>' + esc(n.content || '') + '</span>',
            text: n.content || ''
          });
        });
      }
      return list;
    }
    function updateMore() {
      if (!moreBtn) return;
      var n = queue.length;
      if (n > 0) { moreBtn.hidden = false; moreBtn.textContent = '接下来 ' + n + ' 条'; }
      else { moreBtn.hidden = true; }
    }
    function eventHref(ev) {
      if (ev.href) return ev.href;
      if (ev.roomId) return '/data#/room/' + encodeURIComponent(ev.roomId);
      if (ev.slug) return ev.kind === 'live' ? '/star/' + encodeURIComponent(ev.slug) : '#wall';
      return '';
    }
    function flyGiftToStar(slug) {
      if (reduceMotion || !stage || !slug || !window.__NN_STARMAP__) return;
      var orb = window.__NN_STARMAP__.getOrbRect(slug);
      if (!orb) return;
      var dockRect = dock.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      var sx = dockRect.left + 34 - sr.left, sy = dockRect.top + dockRect.height / 2 - sr.top;
      var tx = orb.x - sr.left, ty = orb.y - sr.top;
      for (var i = 0; i < 9; i++) {
        var s = document.createElement('span');
        s.className = 'v3-gift-spark';
        s.style.left = sx + 'px'; s.style.top = sy + 'px';
        s.style.background = i % 2 ? '#ffe3a3' : (i % 3 ? '#ffb36b' : '#fff');
        stage.appendChild(s);
        var jx = (Math.random() - 0.5) * 90, jy = (Math.random() - 0.5) * 70;
        var midX = (sx + tx) / 2 + jx, midY = Math.min(sy, ty) - 60 - Math.random() * 60;
        try {
          var an = s.animate([
            { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 },
            { transform: 'translate(' + (midX - sx) + 'px,' + (midY - sy) + 'px) translate(-50%,-50%) scale(' + (0.9 + Math.random() * 0.5) + ')', opacity: 1, offset: 0.45 },
            { transform: 'translate(' + (tx - sx) + 'px,' + (ty - sy) + 'px) translate(-50%,-50%) scale(.25)', opacity: 0 }
          ], { duration: 760 + Math.random() * 240, delay: i * 26, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'forwards' });
          an.onfinish = function () { if (s.parentNode) s.parentNode.removeChild(s); };
        } catch (e) { if (s.parentNode) s.parentNode.removeChild(s); }
      }
    }
    function renderEvent(ev, animate) {
      if (!ev) return;
      var now = Date.now();
      var link = eventHref(ev);
      var body = link ? '<a class="v3-island-link" href="' + esc(link) + '"' + (ev.href && /^https?:/.test(ev.href) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + ev.html + '</a>' : ev.html;
      var tagTxt = ev.tag || '此刻现场';
      if (ev.kind === 'chat' && ev.ts && (now - ev.ts > 5 * 60 * 1000)) tagTxt = '最近动态 · ' + fmtClock(ev.ts);
      if (ev.kind === 'chat' && dock.dataset.liveRooms === '0' && !(ev.ts && now - ev.ts > 5 * 60 * 1000)) tagTxt = '此刻现场';
      function apply() {
        dock.setAttribute('data-kind', ev.kind || 'idle');
        if (tagEl) tagEl.textContent = tagTxt;
        track.innerHTML = body;
        dock.setAttribute('aria-live', (ev.priority || 0) >= 70 ? 'polite' : 'off');
        track.classList.remove('is-swap');
        updateMore();
        lastSwapAt = Date.now();
        if (ev.liveChange && ev.slug && window.__NN_STARMAP__) window.__NN_STARMAP__.pulse(ev.slug);
        if (ev.gift && ev.slug) setTimeout(function () { flyGiftToStar(ev.slug); }, 120);
      }
      if (animate && !reduceMotion) {
        track.classList.add('is-swap');
        setTimeout(apply, 150);
      } else apply();
    }
    function pickNext(force) {
      if (hovered && !force) return;
      if (Date.now() - lastSwapAt < 1300 && !force) return;
      var now = Date.now();
      while (queue.length) {
        var ev = queue.shift();
        if (ev.ttl && ev.ts && now - ev.ts > ev.ttl) continue;
        if (ev.key === currentKey) continue;
        currentEv = ev; currentKey = ev.key;
        renderEvent(ev, !!currentKey);
        return;
      }
      // fallback: 最近动态轮播（明确标注时间，不冒充实时）
      var recent = history.filter(function (e) { return e.key !== currentKey; });
      if (recent.length) {
        var pick = recent[Math.floor(Math.random() * recent.length)];
        currentEv = pick; currentKey = pick.key;
        renderEvent(pick, true);
        return;
      }
      var idle = { key: 'idle', kind: 'idle', tag: dock.dataset.liveRooms === '0' ? '直播休眠中' : '宇宙同步中', priority: 10, html: '<span>' + (dock.dataset.liveRooms === '0' ? '当前 0 位主播直播 · 暂无实时事件，等待下一次同步' : '正在接收牛牛宇宙实时动态…') + '</span>' };
      currentEv = idle; currentKey = idle.key;
      renderEvent(idle, true);
    }
    function startRotate() {
      if (rotateTimer) return;
      rotateTimer = setInterval(function () {
        if (document.hidden || hovered) return;
        pickNext(false);
      }, 4600);
    }
    function ingest(d) {
      if (!d || !Array.isArray(d.stars)) return;
      var first = !lastData;
      var evs = buildEvents(d, lastData);
      dock.dataset.liveRooms = String((d.telemetry && d.telemetry.live_rooms) || 0);
      if (first) {
        evs.forEach(function (ev) { remember(ev.key); history.unshift(ev); });
        history = history.slice(0, MAX_HISTORY);
        var seed = evs.slice().sort(function (a, b) { return (b.priority - a.priority) || ((b.ts || 0) - (a.ts || 0)); });
        queue = seed.slice(1, 10);
        lastData = d;
        if (seed[0]) { currentKey = seed[0].key; currentEv = seed[0]; renderEvent(seed[0], false); }
        else pickNext(true);
        startRotate();
      } else {
        var fresh = [];
        evs.forEach(function (ev) { if (remember(ev.key)) { fresh.push(ev); history.unshift(ev); } });
        history = history.slice(0, MAX_HISTORY);
        fresh.sort(function (a, b) { return (b.priority - a.priority) || ((b.ts || 0) - (a.ts || 0)); });
        fresh.forEach(function (ev) { if (ev.priority >= 80) queue.unshift(ev); else queue.push(ev); });
        queue = queue.slice(0, 12);
        lastData = d;
        updateMore();
        if (fresh.length && !rotateTimer) startRotate();
        if (fresh.some(function (ev) { return ev.priority >= 90; }) && !hovered) {
          setTimeout(function () { if (!hovered) pickNext(true); }, 1400);
        }
      }
    }
    dock.addEventListener('pointerenter', function () { hovered = true; });
    dock.addEventListener('pointerleave', function () { hovered = false; });
    dock.addEventListener('focusin', function () { hovered = true; });
    dock.addEventListener('focusout', function () { hovered = false; });
    if (moreBtn) moreBtn.addEventListener('click', function (e) { e.preventDefault(); pickNext(true); });
    window.addEventListener('cosmos:data', function (e) { ingest(e.detail); });
    if (window.__COSMOS_LAST_DATA) ingest(window.__COSMOS_LAST_DATA);
    HV3.island = { ingest: ingest, next: function () { pickNext(true); }, queueCount: function () { return queue.length; } };
  })();

  /* ================= 9. Toast ================= */
  var toastBox = null;
  HV3.toast = function (msg, opts) {
    opts = opts || {};
    if (!toastBox) {
      toastBox = document.createElement('div');
      toastBox.className = 'v3-toast-box';
      toastBox.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastBox);
    }
    var t = document.createElement('div');
    t.className = 'v3-toast';
    var sp = document.createElement('span');
    sp.textContent = msg;
    t.appendChild(sp);
    if (opts.actionText) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'v3-toast-act'; b.textContent = opts.actionText;
      b.onclick = function () { if (t.parentNode) t.remove(); if (opts.onAction) opts.onAction(); };
      t.appendChild(b);
    }
    toastBox.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('is-in'); });
    setTimeout(function () {
      t.classList.remove('is-in');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 240);
    }, opts.duration || 3200);
  };

  /* ================= 10. Worlds: Poster wall ↔ Orbit ring（Wave 3） ================= */
  (function worldsModule() {
    var box = document.getElementById('worldsShowcase');
    var switchEl = document.getElementById('worldModeSwitch');
    var hintEl = document.getElementById('worldModeHint');
    if (!box || !switchEl) return;
    var mode = 'poster';
    var slugs = [];
    var ringPos = 0, ringActive = 0, frontSlug = '';
    var dragging = false, dragStartX = 0, dragStartPos = 0, dragMoved = false, lastX = 0, lastT = 0, vel = 0, suppressClick = false;
    function visibleCards() { return $$('.poster-card', box).filter(function (c) { return !c.hidden; }); }
    function mod(n, m) { return ((n % m) + m) % m; }
    function setHint() {
      if (!hintEl) return;
      hintEl.textContent = mode === 'orbit' ? '拖动旋转 · ← → 切换 · 点击正面卡片进入星球' : '四列海报墙 · 点击进入主播星球';
    }
    function layoutOrbit(pos) {
      var list = visibleCards(), n = list.length;
      if (!n) return;
      var w = box.clientWidth || 1200;
      var mob = window.innerWidth <= 720;
      var R = Math.min(mob ? 190 : 330, w * (mob ? 0.46 : 0.30));
      var step = (Math.PI * 2) / n;
      list.forEach(function (card, i) {
        var rel = ((i - pos) % n + n) % n;
        if (rel > n / 2) rel -= n;
        var theta = rel * step;
        var depth = Math.cos(theta);
        var x = Math.sin(theta) * R;
        var z = depth * R * 0.48;
        var sc = (mob ? 0.7 : 0.76) + (depth + 1) * 0.12;
        var rot = Math.sin(theta) * (mob ? 18 : 26);
        var op = depth < -0.5 ? 0.3 : Math.min(1, 0.5 + (depth + 1) * 0.25);
        var ty = (1 - depth) * 12;
        card.style.zIndex = String(Math.round((depth + 1) * 100) + 10);
        card.style.opacity = op.toFixed(2);
        card.style.filter = depth < -0.2 ? 'saturate(.82) brightness(.9)' : '';
        card.style.pointerEvents = 'auto';
        var isFront = i === ringActive;
        card.classList.toggle('is-front', isFront);
        card.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (ty + 14).toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + (-rot).toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
      });
      frontSlug = list[ringActive] ? list[ringActive].dataset.slug : '';
    }
    function goTo(index) {
      var list = visibleCards(), n = list.length;
      if (!n) return;
      ringActive = mod(index, n);
      var target = ringActive;
      while (target - ringPos > n / 2) target -= n;
      while (target - ringPos < -n / 2) target += n;
      ringPos = target;
      layoutOrbit(ringPos);
    }
    function setMode(next) {
      if (next === mode) return;
      var list = visibleCards();
      var oldRects = {};
      list.forEach(function (c) { var r = c.getBoundingClientRect(); oldRects[c.dataset.slug] = { x: r.left, y: r.top, w: r.width, h: r.height }; });
      mode = next;
      box.classList.toggle('is-orbit', mode === 'orbit');
      box.classList.toggle('is-poster', mode === 'poster');
      switchEl.querySelectorAll('[data-mode]').forEach(function (b) {
        var on = b.getAttribute('data-mode') === mode;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (mode === 'orbit') {
        var idx = frontSlug ? slugs.indexOf(frontSlug) : 0;
        ringActive = idx >= 0 ? idx : 0;
        ringPos = ringActive;
        layoutOrbit(ringPos);
      } else {
        list.forEach(function (c) {
          c.style.transform = ''; c.style.opacity = ''; c.style.zIndex = ''; c.style.filter = ''; c.style.pointerEvents = '';
          c.classList.remove('is-front');
        });
      }
      if (!reduceMotion) {
        list.forEach(function (c) {
          var o = oldRects[c.dataset.slug]; if (!o) return;
          var r = c.getBoundingClientRect(); if (!r.width) return;
          var dx = o.x - r.left, dy = o.y - r.top, sx = o.w / r.width, sy = o.h / r.height;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1 || Math.abs(sx - 1) > 0.02) {
            try { c.animate([{ transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')' }, { transform: 'none' }], { duration: 440, easing: 'cubic-bezier(.16,1,.3,1)' }); } catch (e) {}
          }
        });
      }
      setHint();
      box.setAttribute('data-mode', mode);
    }
    switchEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mode]');
      if (b) setMode(b.getAttribute('data-mode'));
    });
    box.classList.add('is-poster');
    box.setAttribute('data-mode', 'poster');

    box.addEventListener('click', function (e) {
      if (mode !== 'orbit') return;
      var card = e.target.closest('.poster-card');
      if (!card) return;
      if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; return; }
      var list = visibleCards();
      var idx = list.indexOf(card);
      if (idx >= 0 && idx !== ringActive) {
        e.preventDefault(); e.stopPropagation();
        goTo(idx);
      }
    }, true);
    box.addEventListener('pointerdown', function (e) {
      if (mode !== 'orbit' || e.button !== 0) return;
      if (e.target.closest('.poster-sub a')) return;
      dragging = true; dragMoved = false; dragStartX = e.clientX; dragStartPos = ringPos;
      lastX = e.clientX; lastT = performance.now(); vel = 0;
      box.classList.add('is-dragging');
      try { box.setPointerCapture(e.pointerId); } catch (err) {}
    });
    box.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) dragMoved = true;
      var denom = window.innerWidth <= 720 ? 92 : 118;
      ringPos = dragStartPos - dx / denom;
      layoutOrbit(ringPos);
      var now = performance.now(), dt = Math.max(8, now - lastT);
      vel = -((e.clientX - lastX) / dt) * denom;
      lastX = e.clientX; lastT = now;
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      box.classList.remove('is-dragging');
      if (dragMoved) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 90);
        var list = visibleCards(), n = list.length;
        if (n) {
          var projected = ringPos + clamp(vel * 140, -3, 3);
          var target = Math.round(projected);
          ringActive = mod(target, n);
          ringPos = target;
          layoutOrbit(ringPos);
        }
      }
    }
    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);
    box.addEventListener('keydown', function (e) {
      if (mode !== 'orbit') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(ringActive + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(ringActive - 1); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); goTo(visibleCards().length - 1); }
    });
    window.addEventListener('resize', function () {
      if (mode === 'orbit') layoutOrbit(ringPos);
    });
    HV3.worldsUpdated = function (newSlugs, planets) {
      slugs = newSlugs || [];
      if (mode === 'orbit') {
        var idx = frontSlug ? slugs.indexOf(frontSlug) : 0;
        ringActive = idx >= 0 ? idx : 0;
        ringPos = ringActive;
        layoutOrbit(ringPos);
      } else {
        visibleCards().forEach(function (c) { c.classList.remove('is-front'); });
      }
    };
    HV3.worldsSetMode = setMode;
  })();

  /* ================= 11. Family: loupe + fold + local stamp（Wave 3） ================= */
  (function familyModule() {
    var stage = document.getElementById('scrollStage');
    var photo = document.getElementById('scrollPhotoBtn');
    if (!stage) return;
    stage.classList.add('v3-album');
    // Fold-open ambience: progressive enhancement, never hides content
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var folded = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting || folded) return;
          folded = true; io.disconnect();
          var paper = stage.querySelector('.scroll-paper');
          if (paper && paper.animate) {
            try { paper.animate([{ transform: 'perspective(1500px) rotateX(-5deg) translateY(16px)' }, { transform: 'perspective(1500px) rotateX(0) translateY(0)' }], { duration: 680, easing: 'cubic-bezier(.16,1,.3,1)' }); } catch (e) {}
          }
        });
      }, { threshold: 0.25 });
      io.observe(stage);
    }
    // subtle 3D tilt on pointer (desktop only)
    if (finePointer && !reduceMotion) {
      var paperEl = stage.querySelector('.scroll-paper');
      stage.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || !paperEl) return;
        var r = stage.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        paperEl.style.setProperty('--alg-ry', (px * 2.4).toFixed(2) + 'deg');
        paperEl.style.setProperty('--alg-rx', (-py * 1.8).toFixed(2) + 'deg');
      });
      stage.addEventListener('pointerleave', function () {
        if (!paperEl) return;
        paperEl.style.setProperty('--alg-ry', '0deg');
        paperEl.style.setProperty('--alg-rx', '0deg');
      });
    }
    // Loupe Preview on central photo (pointer fine only)
    if (photo) {
      var loupe = photo.querySelector('.v3-loupe');
      if (!loupe) {
        loupe = document.createElement('span');
        loupe.className = 'v3-loupe';
        loupe.setAttribute('aria-hidden', 'true');
        photo.appendChild(loupe);
      }
      var lens = 132;
      loupe.style.backgroundImage = 'url(/assets/niuniu-family.jpg)';
      photo.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || reduceMotion) return;
        var r = photo.getBoundingClientRect();
        if (!r.width) return;
        var x = clamp(e.clientX - r.left, 0, r.width), y = clamp(e.clientY - r.top, 0, r.height);
        var zoom = 2.6;
        loupe.style.width = lens + 'px'; loupe.style.height = lens + 'px';
        loupe.style.left = (x - lens / 2) + 'px';
        loupe.style.top = (y - lens / 2) + 'px';
        loupe.style.backgroundSize = (r.width * zoom) + 'px ' + (r.height * zoom) + 'px';
        loupe.style.backgroundPosition = (-(x * zoom - lens / 2)).toFixed(1) + 'px ' + (-(y * zoom - lens / 2)).toFixed(1) + 'px';
        loupe.classList.add('is-on');
      });
      photo.addEventListener('pointerleave', function () { loupe.classList.remove('is-on'); });
    }
    // Local commemorative stamp
    var foot = stage.querySelector('.scroll-foot');
    if (foot) {
      var today = new Date();
      var todayKey = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
      var stored = {};
      try { stored = JSON.parse(safeStore('nn-family-stamps-v1') || '{}') || {}; } catch (e) { stored = {}; }
      var dates = Object.keys(stored).filter(function (k) { return stored[k]; }).sort();
      var stampMark = document.createElement('div');
      stampMark.className = 'v3-stamp-mark';
      stampMark.setAttribute('aria-hidden', 'true');
      stampMark.innerHTML = '<b>星友打卡</b><span>' + todayKey.replace(/-/g, '.') + '</span><i>牛牛宇宙 · 本机纪念章</i>';
      foot.appendChild(stampMark);
      var stampBtn = document.createElement('button');
      stampBtn.type = 'button';
      stampBtn.className = 'v3-stamp-btn';
      stampBtn.title = '本机纪念章：仅保存在当前浏览器，不上传账号';
      function syncStampUi() {
        var done = !!stored[todayKey];
        stampMark.classList.toggle('is-on', done);
        stampBtn.classList.toggle('is-done', done);
        stampBtn.textContent = done
          ? ('今日已打卡 · 本机已藏 ' + dates.length + ' 枚星印')
          : '纪念打卡 · 盖下今日星印';
        stampBtn.setAttribute('aria-pressed', done ? 'true' : 'false');
      }
      foot.appendChild(stampBtn);
      stampBtn.addEventListener('click', function () {
        if (stored[todayKey]) {
          stampMark.classList.remove('is-bounce');
          void stampMark.offsetWidth;
          stampMark.classList.add('is-bounce');
          HV3.toast('今日已盖下星印 · 本机共收藏 ' + dates.length + ' 枚纪念章');
          return;
        }
        stored[todayKey] = 1;
        dates = Object.keys(stored).filter(function (k) { return stored[k]; }).sort();
        try { safeStore('nn-family-stamps-v1', JSON.stringify(stored)); } catch (e) {}
        syncStampUi();
        if (!reduceMotion) {
          stampMark.classList.remove('is-stamping');
          void stampMark.offsetWidth;
          stampMark.classList.add('is-stamping');
          setTimeout(function () { stampMark.classList.remove('is-stamping'); }, 560);
        }
        HV3.toast('星印已盖下 · 本机纪念章（仅保存在此浏览器）');
      });
      syncStampUi();
    }
  })();

  /* ================= 12. Cinema: gallery fan-out / card-stack / save（Wave 3） ================= */
  (function cinemaModule() {
    var stage = document.getElementById('v3GalStage');
    var strip = document.getElementById('cinemaGalStrip');
    var modeSwitch = document.getElementById('galModeSwitch');
    var ctrl = document.getElementById('galCtrl');
    var posEl = document.getElementById('galPos');
    var hintEl = document.getElementById('galHint');
    var prevBtn = document.getElementById('galPrev');
    var nextBtn = document.getElementById('galNext');
    if (!stage || !strip) return;
    var active = 0, stackDrag = null, suppressClick = false;
    function items() { return $$('.cg-item', strip); }
    function syncModeBtns() {
      if (!modeSwitch) return;
      modeSwitch.querySelectorAll('[data-gal-mode]').forEach(function (b) {
        var on = b.getAttribute('data-gal-mode') === stage.dataset.mode;
        b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    function layoutGal() {
      var list = items(), n = list.length;
      if (!n) return;
      var mode = stage.dataset.mode || 'fan';
      var mob = window.innerWidth <= 720;
      active = ((active % n) + n) % n;
      list.forEach(function (item, i) {
        var rel = (i - active + n) % n;
        var x = 0, y = 0, rot = 0, sc = 1, z = 1, op = 1, filter = '';
        if (mode === 'fan') {
          var mid = (n - 1) / 2, off = i - mid;
          x = off * (mob ? 30 : 54);
          y = Math.abs(off) * 7 + 2;
          rot = off * (mob ? 5 : 8);
          sc = 1 - Math.abs(off) * 0.025;
          z = Math.round(20 - Math.abs(off));
        } else {
          var depth = rel;
          x = 0; y = depth * 8; rot = depth === 0 ? 0 : (depth % 2 ? 2.2 : -2.2);
          sc = 1 - Math.min(depth, 5) * 0.045;
          z = 30 - depth;
          if (depth > 3) op = Math.max(.25, 1 - (depth - 3) * 0.2);
          if (depth > 1) filter = 'brightness(.88) saturate(.88)';
        }
        item.style.zIndex = String(z);
        item.style.opacity = op.toFixed(2);
        item.style.filter = filter;
        item.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        item.classList.toggle('is-top', mode === 'stack' && rel === 0);
        item.dataset.rel = String(rel);
      });
      if (ctrl) ctrl.hidden = mode !== 'stack';
      if (posEl) posEl.textContent = (active + 1) + ' / ' + n;
      if (hintEl) hintEl.textContent = mode === 'stack' ? '拖动顶卡或 ← → 切换 · 点击封面查看' : '点击封面放大 · 右上角保存原图';
    }
    function setGalMode(mode) {
      stage.dataset.mode = mode;
      syncModeBtns();
      layoutGal();
    }
    if (modeSwitch) {
      modeSwitch.addEventListener('click', function (e) {
        var b = e.target.closest('[data-gal-mode]');
        if (b) setGalMode(b.getAttribute('data-gal-mode'));
      });
    }
    function step(d) { active = ((active + d) % items().length + items().length) % items().length; layoutGal(); }
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });
    strip.addEventListener('keydown', function (e) {
      if ((stage.dataset.mode || 'fan') !== 'stack') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
    // Drag top card in stack mode
    strip.addEventListener('pointerdown', function (e) {
      if ((stage.dataset.mode || 'fan') !== 'stack' || e.button !== 0) return;
      var item = e.target.closest('.cg-item.is-top');
      if (!item || e.target.closest('.v3-gal-save')) return;
      stackDrag = { item: item, startX: e.clientX, startY: e.clientY, x: 0, dx: 0, moved: false, id: e.pointerId };
      strip.classList.add('is-dragging');
      try { strip.setPointerCapture(e.pointerId); } catch (err) {}
    });
    strip.addEventListener('pointermove', function (e) {
      if (!stackDrag) return;
      var dx = e.clientX - stackDrag.startX, dy = e.clientY - stackDrag.startY;
      if (Math.abs(dx) > 6) stackDrag.moved = true;
      stackDrag.dx = dx;
      stackDrag.item.style.transform = 'translate(-50%,-50%) translate3d(' + dx.toFixed(1) + 'px,' + (dy * 0.35).toFixed(1) + 'px,0) rotate(' + (dx * 0.045).toFixed(2) + 'deg) scale(1.03)';
      stackDrag.item.style.transition = 'none';
      e.preventDefault();
    });
    function endStackDrag() {
      if (!stackDrag) return;
      var d = stackDrag; stackDrag = null;
      strip.classList.remove('is-dragging');
      d.item.style.transition = '';
      if (d.moved) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 90);
      }
      if (Math.abs(d.dx) > 64) {
        var dir = d.dx > 0 ? 1 : -1;
        if (d.item.animate && !reduceMotion) {
          try {
            var out = d.item.animate([
              { transform: d.item.style.transform, opacity: 1 },
              { transform: 'translate(-50%,-50%) translate3d(' + (dir * 420) + 'px,' + (-20) + 'px,0) rotate(' + (dir * 16) + 'deg) scale(.94)', opacity: 0 }
            ], { duration: 280, easing: 'cubic-bezier(.3,.1,.7,1)', fill: 'forwards' });
            out.onfinish = function () { active = (active + 1) % items().length; d.item.style.opacity = ''; layoutGal(); out.cancel(); };
            return;
          } catch (e) {}
        }
        active = (active + 1) % items().length;
      }
      layoutGal();
    }
    strip.addEventListener('pointerup', endStackDrag);
    strip.addEventListener('pointercancel', endStackDrag);
    strip.addEventListener('click', function (e) {
      if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; return; }
      var top = e.target.closest('.cg-item.is-top .cg-thumb');
      if (top && (stage.dataset.mode || 'fan') === 'stack') {
        // 点击顶卡等同于打开灯箱，交由 cosmos.js 的 onclick 处理
      }
    }, true);

    // Save original (genie-save): capture before cosmos.js onclick
    strip.addEventListener('click', function (e) {
      var saveBtn = e.target.closest('.v3-gal-save');
      if (!saveBtn) return;
      e.preventDefault(); e.stopPropagation();
      var item = saveBtn.closest('.cg-item');
      var idx = Number(saveBtn.getAttribute('data-save-idx') || 0);
      if (!item) return;
      var full = item.getAttribute('data-full') || '';
      if (!full) return;
      var gid = item.getAttribute('data-gid') || '';
      var title = item.getAttribute('data-gtitle') || 'niuniu-photo';
      function triggerDownload() {
        var a = document.createElement('a');
        a.href = full; a.download = (title.replace(/[\\/:*?"<>|]/g, '_') || 'niuniu-photo') + '.jpg';
        a.style.display = 'none';
        document.body.appendChild(a); a.click();
        setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 200);
        if (gid && /^\d+$/.test(gid)) {
          fetch('/api/cosmos/gallery/' + encodeURIComponent(gid) + '/download', { method: 'POST' }).catch(function () {});
        }
        HV3.toast('已开始保存原图' + (gid ? '' : ''));
      }
      if (reduceMotion || !saveBtn.animate) { triggerDownload(); return; }
      var img = item.querySelector('img');
      var sr = img ? img.getBoundingClientRect() : item.getBoundingClientRect();
      var br = saveBtn.getBoundingClientRect();
      var clone = null;
      if (img) {
        clone = img.cloneNode(true);
        clone.className = 'v3-genie-clone';
        clone.style.left = sr.left + 'px'; clone.style.top = sr.top + 'px';
        clone.style.width = sr.width + 'px'; clone.style.height = sr.height + 'px';
        document.body.appendChild(clone);
        var dx = (br.left + br.width / 2) - (sr.left + sr.width / 2);
        var dy = (br.top + br.height / 2) - (sr.top + sr.height / 2);
        try {
          var an = clone.animate([
            { transform: 'translate(0,0) scale(1) rotate(0deg)', borderRadius: '16px', opacity: 1 },
            { transform: 'translate(' + (dx * 0.35).toFixed(1) + 'px,' + (dy * 0.35 - 26).toFixed(1) + 'px) scale(.82, .56) rotate(-7deg)', borderRadius: '30px', opacity: .96, offset: .5 },
            { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(.12)', borderRadius: '50%', opacity: .1 }
          ], { duration: 480, easing: 'cubic-bezier(.4,0,.2,1)' });
          an.onfinish = function () { if (clone && clone.parentNode) clone.parentNode.removeChild(clone); };
        } catch (err) { if (clone.parentNode) clone.parentNode.removeChild(clone); }
      }
      saveBtn.classList.remove('is-saved'); void saveBtn.offsetWidth; saveBtn.classList.add('is-saved');
      setTimeout(function () { saveBtn.classList.remove('is-saved'); }, 700);
      setTimeout(triggerDownload, 300);
    }, true);

    // Observe re-render of gallery strip
    if ('MutationObserver' in window) {
      var mo = new MutationObserver(function () {
        $$('.cg-thumb img', strip).forEach(function (img) {
          if (img.complete && img.naturalWidth) img.classList.add('is-loaded');
          else img.addEventListener('load', function () { img.classList.add('is-loaded'); }, { once: true });
        });
        layoutGal();
      });
      mo.observe(strip, { childList: true });
    }
    stage.dataset.mode = 'fan';
    syncModeBtns();
    window.addEventListener('resize', rafThrottle(layoutGal));
    HV3.galMode = setGalMode;
    HV3.galRelayout = layoutGal;
    HV3.ready(layoutGal);
  })();

  /* ================= 13. Wall: count ring / emoji / submit / like（Wave 3） ================= */
  (function wallModule() {
    var form = document.getElementById('quickWallForm');
    var content = document.getElementById('wqfContent');
    var countEl = document.getElementById('wqfCount');
    var ringEl = document.getElementById('wqfCountRing');
    var fg = document.getElementById('wqfCountFg');
    var retryWrap = document.getElementById('wqfRetryWrap');
    var retryBtn = document.getElementById('wqfRetryBtn');
    var emojiRow = document.getElementById('wqfEmojiRow');
    var wallFeed = document.getElementById('wallFeed');
    var wallStat = document.getElementById('wallStatChip');
    var wallConst = document.getElementById('wallConstellation');
    var MAXLEN = 140;
    var CIRC = 2 * Math.PI * 13;
    if (fg) fg.style.strokeDasharray = CIRC.toFixed(2);
    function updateCount() {
      if (!content) return;
      var n = content.value.length;
      if (countEl) countEl.textContent = n + '/' + MAXLEN;
      if (fg) fg.style.strokeDashoffset = (CIRC * (1 - Math.min(1, n / MAXLEN))).toFixed(2);
      if (ringEl) ringEl.classList.toggle('is-warn', n >= MAXLEN - 20);
    }
    if (content) {
      content.addEventListener('input', updateCount);
      updateCount();
    }
    if (emojiRow && content) {
      emojiRow.addEventListener('click', function (e) {
        var b = e.target.closest('[data-emoji]');
        if (!b) return;
        var em = b.getAttribute('data-emoji') || '';
        var start = content.selectionStart == null ? content.value.length : content.selectionStart;
        var end = content.selectionEnd == null ? content.value.length : content.selectionEnd;
        if (content.value.length + em.length > MAXLEN) { HV3.toast('已到 ' + MAXLEN + ' 字上限啦'); return; }
        content.value = content.value.slice(0, start) + em + content.value.slice(end);
        content.selectionStart = content.selectionEnd = start + em.length;
        content.focus();
        content.dispatchEvent(new Event('input', { bubbles: true }));
      });
    }
    if (retryBtn && form) retryBtn.addEventListener('click', function () { if (retryWrap) retryWrap.hidden = true; form.requestSubmit(); });

    function flyPaperPlane(slug, btn) {
      if (reduceMotion || !document.body.animate) return;
      if (window.__NN_STARMAP__ && slug) window.__NN_STARMAP__.pulse(slug);
      var target = window.__NN_STARMAP__ && slug ? window.__NN_STARMAP__.getOrbRect(slug) : null;
      var startEl = btn || document.getElementById('wqfSubmitBtn');
      if (!startEl) return;
      var r = startEl.getBoundingClientRect();
      var sx = r.left + r.width / 2, sy = r.top + r.height / 2;
      var tx = target ? target.x : window.innerWidth / 2;
      var ty = target ? target.y : Math.max(80, sy - 320);
      var plane = document.createElement('span');
      plane.className = 'v3-plane';
      plane.setAttribute('aria-hidden', 'true');
      plane.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M21 3L3 10.4l6.2 2.2L12 20l3-8 6-9z"/><path d="M9.2 12.6L21 3"/></svg>';
      plane.style.left = sx + 'px'; plane.style.top = sy + 'px';
      document.body.appendChild(plane);
      var mx = sx + (tx - sx) * 0.55 + 60, my = Math.min(sy, ty) - 90;
      try {
        var an = plane.animate([
          { transform: 'translate(-50%,-50%) translate(0,0) rotate(0deg) scale(.6)', opacity: 0 },
          { transform: 'translate(-50%,-50%) translate(' + (mx - sx) + 'px,' + (my - sy) + 'px) rotate(-12deg) scale(1.1)', opacity: 1, offset: .45 },
          { transform: 'translate(-50%,-50%) translate(' + (tx - sx) + 'px,' + (ty - sy) + 'px) rotate(8deg) scale(.35)', opacity: 0 }
        ], { duration: 760, easing: 'cubic-bezier(.3,.05,.3,1)', fill: 'forwards' });
        an.onfinish = function () { if (plane.parentNode) plane.parentNode.removeChild(plane); };
      } catch (e) { if (plane.parentNode) plane.parentNode.removeChild(plane); }
    }
    if (retryWrap) retryWrap.hidden = true;
    HV3.wallSubmitSuccess = function (slug, j, btn) {
      if (retryWrap) retryWrap.hidden = true;
      flyPaperPlane(slug, btn);
    };
    HV3.wallSubmitFail = function (msg, j) {
      if (retryWrap) retryWrap.hidden = false;
    };

    // Likes: real POST /api/cosmos/wall/<id>/like, local display state for already-lit
    var liked = [];
    try { liked = JSON.parse(safeStore('nn-wall-liked-v1') || '[]'); } catch (e) { liked = []; }
    if (!Array.isArray(liked)) liked = [];
    function isLiked(id) { return liked.indexOf(String(id)) >= 0; }
    function saveLiked() { try { safeStore('nn-wall-liked-v1', JSON.stringify(liked.slice(-200))); } catch (e) {} }
    function syncLike(btn) {
      if (!btn) return;
      var id = btn.getAttribute('data-like-id') || '';
      var on = id && isLiked(id);
      btn.classList.toggle('is-liked', !!on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.title = on ? '已点亮' : '点亮这条应援';
    }
    function heartBurst(btn) {
      if (reduceMotion || !btn.animate) return;
      var r = btn.getBoundingClientRect();
      for (var i = 0; i < 6; i++) {
        var h = document.createElement('span');
        h.className = 'v3-heart-p';
        h.textContent = i % 2 ? '♥' : '✦';
        h.style.left = (r.left + r.width / 2) + 'px';
        h.style.top = (r.top + r.height / 2) + 'px';
        h.style.color = getComputedStyle(btn).getPropertyValue('--wn-col') || '#e85d5a';
        document.body.appendChild(h);
        var ang = (-150 + Math.random() * 120) * Math.PI / 180;
        var dist = 26 + Math.random() * 34;
        try {
          var an = h.animate([
            { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 },
            { transform: 'translate(-50%,-50%) translate(' + (Math.cos(ang) * dist * 0.5).toFixed(1) + 'px,' + (Math.sin(ang) * dist * 0.5).toFixed(1) + 'px) scale(1.15)', opacity: 1, offset: .35 },
            { transform: 'translate(-50%,-50%) translate(' + (Math.cos(ang) * dist).toFixed(1) + 'px,' + (Math.sin(ang) * dist - 18).toFixed(1) + 'px) scale(.3)', opacity: 0 }
          ], { duration: 620 + Math.random() * 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
          an.onfinish = function () { if (h.parentNode) h.parentNode.removeChild(h); };
        } catch (e) { if (h.parentNode) h.parentNode.removeChild(h); }
      }
    }
    function clickLike(btn) {
      if (!btn || btn.getAttribute('data-sending') === '1') return;
      var id = btn.getAttribute('data-like-id') || '';
      if (!id) { HV3.toast('这条应援暂时无法点亮'); return; }
      if (isLiked(id)) { HV3.toast('这颗星已经被你点亮过啦'); return; }
      var countElBtn = btn.querySelector('b');
      var before = countElBtn ? countElBtn.textContent : '';
      btn.setAttribute('data-sending', '1');
      btn.setAttribute('aria-busy', 'true');
      btn.classList.remove('is-failed');
      fetch('/api/cosmos/wall/' + encodeURIComponent(id) + '/like', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'
      }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
        .then(function (res) {
          btn.removeAttribute('data-sending'); btn.removeAttribute('aria-busy');
          if (!res.ok || !res.j || !res.j.ok) {
            var em = (res.j && res.j.error === 'too many likes') ? '点亮太频繁啦，稍后再试' : ((res.j && res.j.error) || '点亮失败，请重试');
            throw new Error(em);
          }
          if (countElBtn) countElBtn.textContent = String(res.j.likes);
          btn.setAttribute('data-likes', String(res.j.likes));
          if (liked.indexOf(String(id)) < 0) liked.push(String(id));
          saveLiked();
          syncLike(btn);
          btn.classList.remove('is-failed');
          heartBurst(btn);
          var noteCol = btn.closest('.star-note');
          if (noteCol) noteCol.classList.add('is-lit');
        })
        .catch(function (err) {
          btn.removeAttribute('data-sending'); btn.removeAttribute('aria-busy');
          if (countElBtn) countElBtn.textContent = before;
          btn.classList.add('is-failed');
          var msg = (err && err.message) || '';
          if (!msg || /^server$/i.test(msg) || /fail/i.test(msg)) msg = '点亮失败，请稍后重试';
          HV3.toast(msg, { actionText: '重试', onAction: function () { clickLike(btn); } });
        });
    }
    if (wallFeed) {
      wallFeed.addEventListener('click', function (e) {
        var btn = e.target.closest('.wn-like');
        if (!btn) return;
        e.preventDefault(); e.stopPropagation();
        clickLike(btn);
      });
      wallFeed.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var link = e.target.closest('.wn-link');
        if (link) { e.preventDefault(); link.click(); }
      });
    }
    HV3.wallRendered = function (notes) {
      $$('.wn-like', wallFeed).forEach(syncLike);
      if (wallStat) {
        var distinctStars = {};
        (notes || []).forEach(function (n) { distinctStars[n.star_slug] = 1; });
        wallStat.textContent = '实时收录 ' + (notes ? notes.length : 0) + ' 条 · ' + Object.keys(distinctStars).length + ' 颗星球';
      }
      if (wallConst) {
        var counts = {};
        (notes || []).forEach(function (n) { counts[n.star_slug] = (counts[n.star_slug] || 0) + 1; });
        $$('.wc-star', wallConst).forEach(function (b) {
          var n = b.querySelector('.wc-n');
          if (n) n.textContent = String(counts[b.getAttribute('data-slug')] || 0);
        });
      }
    };
    if (wallConst && 'MutationObserver' in window) {
      var moC = new MutationObserver(function () {
        $$('.wn-like', wallFeed).forEach(syncLike);
      });
      moC.observe(wallFeed, { childList: true });
    }
  })();

  /* ================= 14. Builders: claim roster expand（Wave 3） ================= */
  (function buildersModule() {
    var roster = document.getElementById('claimRoster');
    if (!roster) return;
    roster.addEventListener('click', function (e) {
      var btn = e.target.closest('.cl-toggle');
      if (!btn) return;
      e.preventDefault(); e.stopPropagation();
      var item = btn.closest('.claim-item');
      if (!item) return;
      var panel = item.querySelector('.cl-builders');
      var open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (panel) panel.hidden = !open;
      var label = btn.querySelector('span');
      if (label) label.textContent = open ? '收起共建者' : '展开共建者';
    });
  })();

  HV3.ready = function (fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };
})();
