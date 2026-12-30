(function () {
  'use strict';

  if (!window.LyPondScene) document.body.classList.remove('ly-opening');
  var SLUG = 'liyuxuan';
  // The static Pages export supplies a public snapshot and disables mutations.
  const readOnly = !!document.querySelector('meta[name="preview-source"]');
  var view = document.getElementById('kzView');
  var liveEl = document.getElementById('lyLive');
  var lightboxDialog = document.getElementById('lightboxDialog');
  var lbTitle = document.getElementById('lbTitle');
  var lbBody = document.getElementById('lbBody');
  var toastEl = document.getElementById('kzToast');
  var toastTimer = null;
  var ui = { galFilter: null, memeQ: '', memeCat: 'all', openMemeId: 0, submitKind: 'clip', selectedNoteId: 0 };
  var state = { data: null, route: 'home', realLoaded: false };
  var avatarUrl = '/stars/liyuxuan/assets/liyuxuan-avatar.jpg';
  var galleryLabels = { desktop: '横屏壁纸', mobile: '竖屏写真', fanart: '粉丝二创', stickers: '表情包' };
  var PHOTO_TOW_CONFIG_KEY = 'ly-photo-tow-config-v1';
  var PHOTO_TOW_DEFAULTS = { speed: 1, enter: 6, hold: 7, exit: 5.5 };
  var photoTowConfig = loadPhotoTowConfig();

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function fmtDur(sec) { var s = Math.max(0, Math.round(Number(sec) || 0)); if (s <= 0) return '未开播'; if (s < 60) return '1 分钟'; var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return h > 0 ? (m > 0 ? h + '小时' + m + '分' : h + '小时') : (m + ' 分钟'); }
  function fmtInt(n) { return (Number(n) || 0).toLocaleString('zh-CN'); }
  function toast(msg) { if (!toastEl) return; toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.hidden = true; }, 3200); }
  function clampPhotoTow(value, min, max, fallback) { var n = Number(value); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback; }
  function normalizePhotoTowConfig(raw) {
    raw = raw && typeof raw === 'object' ? raw : {};
    return {
      speed: clampPhotoTow(raw.speed, .5, 2, PHOTO_TOW_DEFAULTS.speed),
      enter: clampPhotoTow(raw.enter, .5, 12, PHOTO_TOW_DEFAULTS.enter),
      hold: clampPhotoTow(raw.hold, 1, 30, PHOTO_TOW_DEFAULTS.hold),
      exit: clampPhotoTow(raw.exit, .5, 12, PHOTO_TOW_DEFAULTS.exit),
    };
  }
  function loadPhotoTowConfig() {
    try { return normalizePhotoTowConfig(JSON.parse(localStorage.getItem(PHOTO_TOW_CONFIG_KEY) || 'null')); }
    catch (_) { return normalizePhotoTowConfig(PHOTO_TOW_DEFAULTS); }
  }
  function savePhotoTowConfig() {
    try { localStorage.setItem(PHOTO_TOW_CONFIG_KEY, JSON.stringify(photoTowConfig)); } catch (_) { /* Private browsing may disable local storage. */ }
  }
  function photoTowDuration(key) { return Math.max(200, Number(photoTowConfig[key]) * 1000 / photoTowConfig.speed); }
  function normalizeData(d) { var base = fallbackData(); d = d && typeof d === 'object' ? d : {}; d.star = Object.assign(base.star, d.star || {}); d.star.avatar_proxy = avatarUrl; ['wallpapers', 'fanart', 'clips', 'stickers', 'memes', 'notes', 'notices', 'milestones', 'persona'].forEach(function (key) { d[key] = Array.isArray(d[key]) ? d[key] : []; }); return d; }
  function parseRoute() {
    var parts = location.hash.replace(/^#\/?/, '').split('?');
    var h = parts[0].toLowerCase();
    var params = new URLSearchParams(parts[1]);
    if (h === 'memes') return 'archive';
    if (h === 'gallery' || h === 'stickers') {
      var tab = h === 'stickers' ? 'stickers' : params.get('tab');
      if (tab !== null) ui.galFilter = ['desktop', 'mobile', 'fanart', 'stickers'].includes(tab) ? tab : null;
      return 'gallery';
    }
    if (h === 'submit') {
      var kind = params.get('kind');
      if (kind !== null) ui.submitKind = ['sticker', 'gallery', 'meme'].includes(kind) ? kind : 'clip';
      if (!ui.submitTab || params.has('tab') || kind === 'gallery')
        ui.submitTab = ['desktop', 'mobile', 'fanart'].includes(params.get('tab')) ? params.get('tab') : 'desktop';
      ui.submitCategory = params.get('category');
    }
    return ['home', 'archive', 'clips', 'wall', 'submit'].includes(h) ? h : 'home';
  }
  const more = document.getElementById('lyMore');
  const panel = document.getElementById('lyMorePanel');
  function closeMore() {
    panel.hidden = true;
    more.setAttribute('aria-expanded', 'false');
  }
  more.addEventListener('click', () => {
    if (!panel.hidden) return closeMore();
    panel.hidden = false;
    more.setAttribute('aria-expanded', 'true');
    positionMore();
  });
  function positionMore() {
    if (panel.hidden) return;
    const rect = more.getBoundingClientRect();
    panel.style.top = rect.bottom + 6 + 'px';
    panel.style.left = Math.max(8, Math.min(rect.right, innerWidth - 8) - panel.offsetWidth) + 'px';
    panel.style.maxHeight = Math.max(0, innerHeight - rect.bottom - 14) + 'px';
  }
  panel.addEventListener('click', e => {
    if (e.target.closest('a,button')) {
      closeMore();
      more.focus({ preventScroll: true });
    }
  }, true);
  document.addEventListener('keydown', e => {
    if (!panel.hidden && e.key === 'Escape') {
      closeMore();
      more.focus();
    }
  });
  function dismissMore(e) {
    if (!panel.hidden && !more.contains(e.target) && !panel.contains(e.target)) closeMore();
  }
  document.addEventListener('pointerdown', dismissMore);
  document.addEventListener('focusin', dismissMore);
  window.addEventListener('resize', closeMore);
  window.addEventListener('hashchange', closeMore);
  more.parentElement.addEventListener('scroll', positionMore);

  const dock = document.getElementById('dock');
  const info = document.getElementById('pondInfo');
  window.LyWeather?.bind(panel.querySelector('[data-info="weather"]'));
  panel.addEventListener('click', e => {
    const type = e.target.closest('[data-info]')?.dataset.info;
    if (type === 'live' || type === 'notice') openInfo(type);
  });
  document.getElementById('pondBroadcast').addEventListener('click', () => openInfo('live'));
  function openInfo(type) {
    if (!state.data) return;
    const live = type === 'live';
    info.setAttribute('aria-label', live ? '直播现场' : '公告与请假记录');
    document.getElementById('pondDetails').innerHTML = live
      ? renderLiveCard()
      : renderHomeNotices(state.data.star);
    if (live) syncHomeLiveCard(state.data);
    info.showModal();
    info.scrollTop = 0;
  }
  info.addEventListener('click', e => { if (e.target.closest('a')) info.close(); });
  info.addEventListener('close', () => document.getElementById('pondDetails').replaceChildren());

  function glint(tab) {
    if (!tab || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const icon = tab.querySelector('i');
    if (!icon) return;
    if (!icon.querySelector('.water-seat')) icon.insertAdjacentHTML('beforeend',
      '<span class="water-seat"></span><span class="highlight"></span>');
    tab.classList.remove('glint');
    void icon.offsetWidth;
    tab.classList.add('glint');
  }
  dock.addEventListener('click', e => glint(e.target.closest('#dock > a, #dock > button')));
  dock.addEventListener('pointerover', e => {
    const tab = e.target.closest('#dock > a, #dock > button');
    if (tab && !tab.contains(e.relatedTarget)) glint(tab);
  });
  let nextGlint = 0;
  setInterval(() => {
    if (document.hidden || dock.matches(':hover,:focus-within') || document.querySelector('dialog[open]')) return;
    const tabs = dock.querySelectorAll(':scope > a,:scope > button');
    glint(tabs[nextGlint++ % tabs.length]);
  }, 6200);

  function syncNav() {
    document.querySelectorAll('[data-route]').forEach(link => {
      const current = link.dataset.route === state.route;
      link.classList.toggle('is-on', current);
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }
  function syncTopbar() { var topbar = document.getElementById('lyTopbar'); if (topbar) topbar.classList.toggle('is-scrolled', window.scrollY > 22); }
  function connectionText() { return !state.realLoaded && (retryBox.hidden || refreshing) ? '连接中…' : '暂时无法获取'; }
  function updateLive(d) {
    if (!liveEl) return;
    if (readOnly) { liveEl.textContent = '只读预览'; return; }
    var live = d.star.live || {};
    var on = live.live_status === 'ON';
    liveEl.classList.toggle('is-on', state.realLoaded && on);
    var status = on ? 'LIVE · ' + fmtDur(live.live_seconds) : 'OFF AIR · 今日弹幕 ' + fmtInt(live.chats);
    liveEl.innerHTML = '<i></i><span>' + (state.realLoaded && live.live_status ? status : connectionText()) + '</span>';
  }
  function itemCount(d) { return (currentLibrary(d)?.rows.length ?? d.clips.length) + (d.wallpapers || []).length + (d.fanart || []).length + (d.stickers || []).length + (d.memes || []).length; }

  function syncHomeLiveCard(d) {
    if (!d?.star) return;
    const room = d.star.live || {};
    const on = room.live_status === 'ON';
    const ready = state.realLoaded && !readOnly;
    const status = readOnly ? '只读预览' : !ready || !room.live_status ? connectionText()
      : on ? '直播中' : room.live_status === 'REPLAY' ? '回放中' : '休息中';
    const metric = n => ready && Number.isFinite(n) ? n.toLocaleString('en-US') : '—';
    const values = {
      duration: !ready || !room.live_status ? '—' : on ? fmtDur(room.live_seconds) : '未开播',
      chats: metric(room.chats), fans: metric(room.fans),
      items: state.realLoaded ? itemCount(d) + ' 项' : '—',
      room: d.star.room_id || '25294100', badge: d.star.badge_name || '电饭煲'
    };
    const statusLabel = view.querySelector('#pondStatus');
    if (statusLabel) {
      statusLabel.textContent = status;
      statusLabel.classList.toggle('is-on', on && ready);
      view.querySelector('#pondChats').textContent = values.chats;
      view.querySelector('#pondFans').textContent = values.fans;
    }
    const card = info.querySelector('.ly-live-card');
    if (!card) return;
    const stateEl = card.querySelector('.ly-live-state');
    stateEl.classList.toggle('is-on', on && ready);
    stateEl.textContent = status;
    card.querySelectorAll('[data-live-value]').forEach(el => { el.textContent = values[el.dataset.liveValue]; });
  }

  function fallbackData() { return { star: { slug: SLUG, name: '鲤鱼炫', role: '牛牛传媒主播', badge_name: '电饭煲', room_id: '25294100', huya_url: 'https://www.huya.com/25294100', cover_url: '/stars/liyuxuan/cover.jpg', avatar_proxy: '/stars/liyuxuan/assets/liyuxuan-mascot.png', bio: '把直播间的高光、鱼塘里的水纹和水友写下的信，放进一座会呼吸的蓝色鱼塘。', live: { live_status: 'OFF', live_seconds: 0, chats: 0 } }, wallpapers: [], fanart: [], clips: [], stickers: [], memes: [], notes: [], notices: [], milestones: [], persona: [] }; }
  function allowedUrl(value) {
    return typeof value === 'string' && /^(?:https?:\/\/|\/(?![\/\\]))/i.test(value) && !/[\s\\]/.test(value);
  }

  // The gallery remains the source of truth. Titles only decorate the pond.
  function reflectionPhotos(d) {
    var seen = new Set();
    var legacyFanart = typeof fanartFiles !== 'undefined' ? fanartFiles : new Set();
    return (Array.isArray(d.wallpapers) ? d.wallpapers : []).filter(function (photo) {
      if (!photo || !allowedUrl(photo.image_url) || (photo.kind && photo.kind !== 'wallpaper')) return false;
      if (photo.tags !== galleryLabels.desktop && photo.tags !== galleryLabels.mobile) return false;
      var filename = String(photo.image_url).split(/[?#]/)[0].split('/').pop();
      if (legacyFanart.has(filename) || seen.has(photo.image_url)) return false;
      seen.add(photo.image_url);
      return true;
    });
  }
  function rotationControlElements() {
    return {
      dialog: document.getElementById('lyRotationDialog'),
      form: document.getElementById('lyRotationForm'),
      speed: document.getElementById('lyRotationSpeed'),
      enter: document.getElementById('lyRotationEnter'),
      hold: document.getElementById('lyRotationHold'),
      exit: document.getElementById('lyRotationExit'),
      speedOutput: document.getElementById('lyRotationSpeedOutput'),
      enterOutput: document.getElementById('lyRotationEnterOutput'),
      holdOutput: document.getElementById('lyRotationHoldOutput'),
      exitOutput: document.getElementById('lyRotationExitOutput'),
      summary: document.getElementById('lyRotationSummary'),
    };
  }
  function syncRotationControls(config) {
    var controls = rotationControlElements();
    if (!controls.form) return;
    config = normalizePhotoTowConfig(config);
    controls.speed.value = String(config.speed);
    controls.enter.value = String(config.enter);
    controls.hold.value = String(config.hold);
    controls.exit.value = String(config.exit);
    controls.speedOutput.textContent = config.speed.toFixed(1) + '×';
    controls.enterOutput.textContent = config.enter.toFixed(1) + ' 秒';
    controls.holdOutput.textContent = config.hold.toFixed(1) + ' 秒';
    controls.exitOutput.textContent = config.exit.toFixed(1) + ' 秒';
    controls.summary.textContent = '实际入场 ' + (config.enter / config.speed).toFixed(1) + ' 秒 · 停留 ' + (config.hold / config.speed).toFixed(1) + ' 秒 · 出场 ' + (config.exit / config.speed).toFixed(1) + ' 秒';
  }
  function readRotationControls() {
    var controls = rotationControlElements();
    return normalizePhotoTowConfig({ speed: controls.speed.value, enter: controls.enter.value, hold: controls.hold.value, exit: controls.exit.value });
  }
  function applyRotationControls() {
    photoTowConfig = readRotationControls();
    savePhotoTowConfig();
    var controls = rotationControlElements();
    syncRotationControls(photoTowConfig);
    if (controls.dialog && controls.dialog.open) controls.dialog.close();
    if (state.data) {
      homeGallery.start(state.data);
      toast('照片轮换已更新');
    }
  }
  function bindRotationControls() {
    var controls = rotationControlElements();
    var trigger = document.getElementById('lyRotationTrigger');
    var close = document.getElementById('lyRotationClose');
    var reset = document.getElementById('lyRotationReset');
    var apply = document.getElementById('lyRotationApply');
    if (!controls.dialog || !controls.form || !trigger) return;
    syncRotationControls(photoTowConfig);
    [controls.speed, controls.enter, controls.hold, controls.exit].forEach(function (input) {
      input.addEventListener('input', function () { syncRotationControls(readRotationControls()); });
    });
    trigger.addEventListener('click', function () { syncRotationControls(photoTowConfig); controls.dialog.showModal(); });
    if (close) close.addEventListener('click', function () { controls.dialog.close(); });
    if (reset) reset.addEventListener('click', function () { syncRotationControls(PHOTO_TOW_DEFAULTS); });
    if (apply) apply.addEventListener('click', applyRotationControls);
    controls.form.addEventListener('submit', function (event) { event.preventDefault(); applyRotationControls(); });
    controls.dialog.addEventListener('click', function (event) { if (event.target === controls.dialog) controls.dialog.close(); });
  }

  function homeIcon(name) {
    var paths = {
      compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.5 7.5l-3 6-6 3 3-6z',
      waves: 'M2 7q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 17q2.5-3 5 0t5 0 5 0 5 0',
      live: 'M8 8a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
      notice: 'M3 7h5l12-4v16L8 15H3zM8 7v8m-3 0 2 6h4l-2-5',
      clip: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM10 8l6 4-6 4z',
      photo: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM4 17l5-5 3 3 4-5 5 6M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
      smile: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9v1m6-1v1m-7 4q4 5 8 0',
      letter: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 6l9 7 9-7',
      bottle: 'M13 3l8 8m-7-7-3 3-4 1-5 5q-1 1 0 2l7 7q1 1 2 0l5-5 1-4 3-3M6 11l7 7M15 5l3-3 4 4-3 3',
      arrow: 'M4 12h15m-6-6 6 6-6 6'
    };
    return '<svg class="ly-home-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + paths[name] + '"/></svg>';
  }

  function homeHeading(icon, title, extra) {
    return '<div class="ly-home-heading">' + homeIcon(icon) + '<h2>' + title + '</h2>' + (extra || '') + '</div>';
  }

  function renderHomeNotices(star) {
    var notices = Array.isArray(star.notices) ? star.notices : [];
    return '<section class="ly-pool-card ly-notice-card">' +
      homeHeading('notice', '公告 &amp; 请假记录', '<small>' + notices.length + ' 条记录</small>') +
      '<div class="sm-notice-list">' + (notices.map(function (n) {
        var kind = n.kind === '请假' ? ' is-leave' : (n.kind === '活动' ? ' is-act' : '');
        var link = /^(?:https?:\/\/|#|\/(?!\/))/i.test(n.link || '') ?
          '<a class="sm-n-link" href="' + esc(n.link) + '">' + esc(n.link_text || '去看看') + homeIcon('arrow') + '</a>' : '';
        return '<div class="sm-notice-row"><span class="sm-n-kind' + kind + '">' + esc(n.kind || '公告') + '</span>' +
          '<span class="sm-n-date">' + esc(n.date || '最新') + '</span><div class="sm-n-txt">' + esc(n.text) + '</div>' + link + '</div>';
      }).join('') || '<p>暂无最新公告，欢迎随时逛逛切片、画廊与留言墙。</p>') + '</div></section>';
  }

  function renderLiveCard() {
    function liveRow(label, key) {
      return '<div class="ly-live-row"><span>' + label + '</span><b data-live-value="' + key + '"></b></div>';
    }
    return (
      '<aside class="ly-live-card ly-pool-card">' +
        homeHeading('live', '直播现场', '<span class="ly-live-state"></span>') +
        liveRow('直播时长', 'duration') + liveRow('今日弹幕', 'chats') + liveRow('粉丝', 'fans') + liveRow('已收录内容', 'items') +
        liveRow('房间号', 'room') + liveRow('粉丝牌', 'badge') + '</aside>');
  }

  var BOTTLES_PER_PAGE = 12;
  let bottleNo = 0;
  function jar(k) {
    const id = 'b' + ++bottleNo,
      swatches = [
        ['#9cfff7', '#30bdbf', '#197189', '#f07158', '#ffe291'],
        ['#ffe5a8', '#fcac5d', '#a05b59', '#d94749', '#fff3a2'],
        ['#eddafc', '#ba9eda', '#6267a3', '#e68ba7', '#ffde92'],
      ],
      [rim, light, deep, ribbon, shine] = swatches[k] || swatches[0];
    const shape = [
      'M40 28V35C39 41 22 41 20 59L19 75Q18 91 32 93H68Q82 91 81 75L80 59C78 41 61 41 60 35V28Z',
      'M40 28V36Q39 39 33 42A29 29 0 1 0 67 42Q61 39 60 36V28Z',
      'M40 28V36Q40 39 32 42L21 53L23 83L34 93H66L77 83L79 53L68 42Q60 39 60 36V28Z',
    ][k];
    return `<i class="jar jar-${k}" aria-hidden="true"><svg viewBox="0 0 100 102" fill="none" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="${id}c" x2="0.3" y2="1"><stop stop-color="#ffe2a1"/><stop offset=".6" stop-color="#bf7441"/><stop offset="1" stop-color="#844b36"/></linearGradient>
 <linearGradient id="${id}g" x2=".7" y2="1"><stop stop-color="${rim}"/><stop offset=".38" stop-color="${light}" stop-opacity=".68"/><stop offset="1" stop-color="${deep}" stop-opacity=".9"/></linearGradient>
 <radialGradient id="${id}l"><stop stop-color="#fff9c3" stop-opacity=".96"/><stop offset="1" stop-color="${shine}" stop-opacity="0"/></radialGradient>
 </defs>
 <g stroke-linecap="round" stroke-linejoin="round">
 <path d="M38 10Q50 6 62 10L60 26H40Z" fill="url(#${id}c)" stroke="#603e35" stroke-width="2.6"/>
 <ellipse cx="50" cy="10" rx="12" ry="3.3" fill="#f8c887" stroke="#945135" stroke-width="1.8"/>
 <path d="M44 15l1 5m10-4v2" stroke="#874432" stroke-width="2.1"/>
 <path d="${shape}" fill="url(#${id}g)" stroke="#123954" stroke-width="5"/>
 <path d="${shape}" stroke="${rim}" stroke-width="2.4"/>
 <ellipse cx="49" cy="67" rx="30" ry="29" fill="url(#${id}l)"/>
 <g transform="rotate(18 50 66)" stroke="#a16145" stroke-width="1.4">
 <path d="M38 47q9-5 20-2l4 4v35q-10-4-21 0l-3-2Z" fill="#ffde9e"/>
 <path d="M39 47q13-6 22-1v35q-11-3-19 1V51q-5 0-3-4" fill="#fff1c2"/>
 <path d="M42 51q8-4 19-2m-14 6h9m-9 4h6m-6 13h10m-10 3h5" stroke="#cc965d" stroke-width="1.15"/>
 <path d="M40 65q10-3 22 0M51 66l-4 9 4-2 3 3 1-10" stroke="${ribbon}" stroke-width="3"/>
 <circle cx="52" cy="65" r="5.8" fill="#cf5342" stroke="#913b2d"/><path d="M52 61l1.3 2.8L56 65l-2.7 1.2L52 69l-1.3-2.8L48 65l2.7-1.2Z" fill="#ffdc88" stroke="none"/></g>
 <path d="M25 75Q44 89 75 72Q76 92 51 91Q29 91 25 75" fill="${light}" opacity=".58"/>
 <path d="M28 78Q47 86 71 77" stroke="${rim}" stroke-width="2" opacity=".75"/>
 <rect x="34" y="21" width="32" height="9" rx="4.5" fill="${light}" stroke="#214454" stroke-width="2.3"/>
 <path d="M38 24h23" stroke="${rim}" stroke-width="2.9"/>
 <path d="M39 34q12 4 23-1M39 37q12 4 22-1" stroke="#99533a" stroke-width="4"/>
 <path d="M39 34q12 4 23-1M39 37q12 4 22-1" stroke="${shine}" stroke-width="1.8"/>
 <path d="M60 35q12 0 16 14l-7-2-1 4q-2-10-10-13" fill="${ribbon}" stroke="#834039" stroke-width="1.4"/>
 <path d="M60 35Q74 19 78 30Q78 38 60 35ZM60 35Q65 48 71 44Q75 37 60 35Z" fill="${ribbon}" stroke="#863e37" stroke-width="1.5"/>
 <circle cx="60" cy="35" r="3.7" fill="#ffdc88" stroke="#b67137" stroke-width="1.2"/>
 <path d="M32 50q-5 4-5 12" stroke="#f6ffff" stroke-width="4.3"/><path d="M27 68v2M69 82l4-5" stroke="#fcfff1" stroke-width="2.8"/>
 <path d="M72 48q1 9 8 10-7 2-8 10-2-8-8-10 7-2 8-10" fill="#fffee1"/>
 <circle cx="35" cy="73" r="1.8" fill="white"/><circle cx="65" cy="71" r="1.3" fill="#fffad9"/>
 </g></svg></i>`;
  }
  function bottlePosition(index) { var positions = [[11, 18], [30, 11], [50, 19], [70, 12], [86, 26], [17, 47], [38, 43], [60, 42], [82, 52], [12, 73], [36, 72], [65, 71]]; return positions[index % positions.length]; }
  var canManageMemes = false;
  var permissionCheck = 0;
  var deletingMemes = new Set();

  // 只在档案页查看当前管理员可管理的主播。实际删除仍由服务端按词条归属鉴权。
  async function checkMemeAccess() {
    var check = ++permissionCheck;
    canManageMemes = false;
    if (state.route !== 'archive') return;
    syncMemeActions();
    try {
      var response = await fetch('/api/admin/me', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (!response.ok) return;
      var me = await response.json();
      if (check !== permissionCheck || state.route !== 'archive') return;
      canManageMemes = Array.isArray(me.manageable_stars) &&
        me.manageable_stars.some(function (star) { return star.slug === SLUG; });
      syncMemeActions();
    } catch { /* 无法确认权限时保持只读。 */ }
  }

  function syncMemeActions() {
    view.querySelectorAll('.ly-meme-actions').forEach(function (row) { row.remove(); });
    if (!canManageMemes || state.route !== 'archive') return;
    view.querySelectorAll('[data-sm-acc]').forEach(function (entry) {
      var id = Number(entry.dataset.smAcc);
      var body = entry.querySelector('.sm-acc-body');
      if (!body || !Number.isSafeInteger(id) || id <= 0) return;
      var row = document.createElement('div');
      row.className = 'ly-meme-actions';
      row.textContent = '词条 #' + id;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'ly-mini-btn is-danger';
      button.disabled = deletingMemes.has(id);
      button.textContent = button.disabled ? '删除中…' : '删除词条';
      button.addEventListener('click', function () { deleteMeme(id); });
      row.append(button);
      body.append(row);
    });
  }

  async function deleteMeme(id) {
    if (!canManageMemes || state.route !== 'archive' || deletingMemes.has(id)) return;
    var meme = state.data.memes.find(function (item) { return Number(item.id) === id; });
    if (!meme) { render(); toast('词条列表已更新，请重新查看。'); return; }
    var message = '永久删除词条 #' + id + '「' + meme.term + '」？\n' +
      '整理人：@' + (meme.author_nick || '水友分享') + '\n' + meme.meaning +
      '\n\n仅删除这一条，操作无法撤销。';
    if (!window.confirm(message)) return;
    deletingMemes.add(id);
    syncMemeActions();
    try {
      var response = await fetch('/api/admin/moderate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'meme', id: id, action: 'delete' })
      });
      if (response.status === 401 || response.status === 403) {
        permissionCheck++;
        canManageMemes = false;
        toast(response.status === 401 ? '管理员登录已过期，请重新登录。' : '没有管理该词条的权限。');
        return;
      }
      var result = await response.json();
      if (!response.ok || !result.ok) {
        toast(result.error || '删除失败，请稍后重试。');
        return;
      }
      state.data.memes = state.data.memes.filter(function (item) { return Number(item.id) !== id; });
      if (Number(ui.openMemeId) === id) ui.openMemeId = 0;
      if (!state.data.memes.some(function (item) { return item.category === ui.memeCat; })) ui.memeCat = 'all';
      if (state.route === 'archive') render();
      toast('已删除词条 #' + id + '「' + meme.term + '」');
    } catch {
      toast('未能确认删除结果，请刷新后核对。');
    } finally {
      deletingMemes.delete(id);
      syncMemeActions();
    }
  }

  function renderArchive(d, modules) {
    // 平台分区不代表主播定位。只调整本页档案，不改接口数据或水友投稿。
    var star = { ...d.star };
    var cs2 = /CS\s*2/i;
    if (cs2.test(star.role)) star.role = '牛牛传媒主播';
    if (cs2.test(star.bio)) star.bio = '欢迎来到鲤鱼炫的蓝色鱼塘。这里收录了直播切片、写真和水友们的漂流瓶留言。';
    if (Array.isArray(star.milestones)) {
      star.milestones = star.milestones.map(function (item) {
        if (!cs2.test(item.desc)) return item;
        return { ...item, desc: item.desc.replace(/，开启\s*CS\s*2\s*直播之旅/i, '').replace(/CS\s*2\s*/gi, '') };
      });
    }
    // 复用公共梗百科的署名与验证标记，保留全部词条用于本地筛选。
    const template = document.createElement('template');
    template.innerHTML = modules.renderArchivePage({ ...d, star: { ...star, persona: [] } }, { ...ui, memeQ: '', memeCat: 'all' });
    return { dictionary: template.content.querySelector('.sm-lex-bar').parentElement, star };
  }

  // 这三份二创在接口中归为壁纸。按文件名识别，兼容相对路径和预览域名。
  var fanartFiles = new Set([
    'mxu5p1g3-934daa1d62d0.jpg',
    'mxtt0fo9-04fea0d04c2c.jpg',
    'mxtfm05y-2b9002d5dd2f.jpg'
  ]);

  // 旧投稿的方向可能是接口默认值。新投稿有对应的分类标签，优先尊重投稿人的选择。
  var photoDirections = new Map();
  var galleryFrame = 0;
  function checkPhotoDirections(photos) {
    photos.forEach(function (photo) {
      var url = photo.image_url;
      if (photoDirections.has(url)) return;
      if (['desktop', 'mobile'].includes(photo.aspect) && photo.tags === galleryLabels[photo.aspect]) {
        photoDirections.set(url, photo.aspect);
        return;
      }
      photoDirections.set(url, null);
      var img = new Image();
      function finish(direction) {
        photoDirections.set(url, direction);
        if (galleryFrame || state.route !== 'gallery') return;
        galleryFrame = requestAnimationFrame(function () {
          galleryFrame = 0;
          if (state.route === 'gallery') render();
        });
      }
      img.onload = function () { finish(img.naturalHeight > img.naturalWidth ? 'mobile' : 'desktop'); };
      img.onerror = function () { finish(photo.aspect === 'mobile' ? 'mobile' : 'desktop'); };
      img.src = photo.thumb_url || photo.preview_url || url;
    });
  }

  function submitUrl(kind, selection) {
    var params = new URLSearchParams({ kind: kind });
    if (selection != null) params.set(kind === 'meme' ? 'category' : 'tab', selection);
    return '#/submit?' + params;
  }

  function populateMemeCategories(form, memes) {
    var select = form.querySelector('select');
    var custom = form.querySelector('.ly-new-category');
    var categories = new Set(memes.map(function (m) { return m.category; }).filter(Boolean));
    select.replaceChildren();
    categories.forEach(function (name) { select.add(new Option(name, name)); });
    select.add(new Option('自定义分类', ''));
    if (custom.value || ui.submitCategory === '' || categories.has(ui.submitCategory)) {
      select.value = custom.value ? '' : ui.submitCategory;
    }
    select.dispatchEvent(new Event('change'));
  }

  function bindMemeForm(form, memes) {
    var custom = form.elements.category;
    var select = document.createElement('select');
    select.className = 'sm-sel';
    custom.before(select);
    custom.value = custom.defaultValue = '';
    custom.placeholder = '填写新分类，最多 20 个字';
    custom.setAttribute('aria-label', '自定义分类名称');
    custom.classList.add('ly-new-category');
    select.addEventListener('change', function () {
      var isCustom = !select.value;
      select.name = isCustom ? '' : 'category';
      custom.name = isCustom ? 'category' : '';
      custom.hidden = custom.disabled = !isCustom;
      custom.required = isCustom;
      if (state.realLoaded) {
        ui.submitCategory = select.value;
        history.replaceState(history.state, '', submitUrl('meme', select.value));
      }
    });
    custom.addEventListener('input', function () {
      var name = custom.value.trim();
      custom.setCustomValidity(!name ? '请填写分类名称' : name === 'all' || name === '全部' ? '请使用具体的分类名称' : '');
    });
    populateMemeCategories(form, memes);
  }

  function bindGalleryForm(form) {
    var select = form.elements.kind;
    var sticker = ui.submitKind === 'sticker';
    form.elements.title.placeholder = sticker ? '给这张表情包起个名字' : '给这幅作品起个名字';
    if (sticker) {
      select.replaceChildren(new Option(galleryLabels.stickers, 'sticker', true, true));
      select.disabled = true;
      // 禁用的选择框不会进入 FormData，显式保留接口需要的作品类型。
      form.addEventListener('formdata', function (event) {
        event.formData.set('kind', 'sticker');
      });
      return;
    }
    var file = form.elements.file;
    var hint = document.createElement('small');
    hint.className = 'ly-submit-hint';
    hint.setAttribute('role', 'status');
    select.after(hint);
    select.replaceChildren();
    ['desktop', 'mobile', 'fanart'].forEach(function (tab) {
      select.add(new Option(galleryLabels[tab], tab));
    });
    select.value = ui.submitTab;
    function isPhoto() { return ['desktop', 'mobile'].includes(select.value); }
    function sync() {
      ui.submitTab = select.value;
      hint.textContent = isPhoto() ? '选择图片后自动识别横竖屏，也可以手动调整。' : '';
      history.replaceState(history.state, '', submitUrl('gallery', select.value));
    }
    var detection = 0;
    select.addEventListener('change', function () {
      detection++;
      file.setCustomValidity('');
      sync();
    });
    file.addEventListener('change', async function () {
      var id = ++detection;
      var image = file.files[0];
      file.setCustomValidity('');
      if (!isPhoto() || !image || image.size > 8 * 1024 * 1024) return;
      var bitmap;
      try {
        file.setCustomValidity('正在识别图片方向，请稍候');
        bitmap = await createImageBitmap(image);
        if (id !== detection || !form.isConnected) return;
        select.value = bitmap.height > bitmap.width ? 'mobile' : 'desktop';
        sync();
        hint.textContent = '已识别为' + galleryLabels[select.value] + '，可手动调整。';
      } catch {
        if (id === detection) hint.textContent = '无法识别图片方向，请手动选择类别。';
      } finally {
        if (bitmap) bitmap.close();
        if (id === detection) file.setCustomValidity('');
      }
    });
    // 横屏和竖屏共用 wallpaper 类型，方向单独提交。
    form.addEventListener('formdata', function (event) {
      if (!isPhoto()) return;
      event.formData.set('kind', 'wallpaper');
      event.formData.set('aspect', select.value);
      event.formData.set('tags', galleryLabels[select.value]);
    });
    sync();
  }

  function bindClipForm(form) {
    var url = form.elements.url;
    var hint = document.createElement('small');
    hint.className = 'ly-submit-hint';
    hint.setAttribute('role', 'status');
    url.after(hint);
    url.addEventListener('input', function () {
      var host = '';
      try { host = new URL(url.value).hostname; } catch { /* 输入中的地址可能不完整。 */ }
      var platform = /(^|\.)(bilibili\.com|b23\.tv)$/.test(host) ? 'B站'
        : /(^|\.)(douyin\.com|iesdouyin\.com)$/.test(host) ? '抖音'
        : /(^|\.)huya\.com$/.test(host) ? '虎牙'
        : /(^|\.)(xiaohongshu\.com|xhslink\.com)$/.test(host) ? '小红书' : '其他平台';
      hint.textContent = host ? '识别平台 · ' + platform : '';
    });
    url.parentElement.insertAdjacentHTML('afterend',
      '<div class="sm-field"><label>视频时长（选填）</label>' +
      '<input class="sm-inp" name="duration" maxlength="16" placeholder="例如 03:25 或 1:02:30" ' +
      'pattern="([0-9]+:)?[0-5]?[0-9]:[0-5][0-9]" title="请填写分:秒或时:分:秒"></div>');
  }

  function bindSubmission(d) {
    var form = view.querySelector('#smSubmitForm');
    if (ui.submitKind === 'meme') bindMemeForm(form, d.memes);
    else if (ui.submitKind === 'clip') bindClipForm(form);
    else bindGalleryForm(form);
    form.querySelectorAll('.sm-field').forEach(function (field, i) {
      var control = field.querySelector('input, select, textarea');
      control.id = 'lySubmitField' + i;
      field.querySelector('label').htmlFor = control.id;
    });
  }

  // Route-local UI state. Only the shared member and admin APIs determine privileges.
  const qA = (s, p = view) => p.querySelector(s),
    allA = (s, p = view) => [...p.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const a = {
    reading: new Map(),
    badgeOpen: false,
    portraitId: 100,
    query: '',
    platform: 'all',
    order: 'default',
    rank: 0,
    paused: still.matches,
    galleryDepth: {},
    wall: 0,
    letterPage: 0,
    opened: new Set(),
    words: '',
    nick: '',
    letter: '',
    drafts: {},
    timers: []
  };
  const aDate = (t) =>
    t
      ? new Date(t)
          .toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
          .replaceAll('/', '.')
      : '';
  const aAuthor = (s, v) =>
    `@${esc(s || '水友')}${+v === 1 ? '<span class="a-verified" title="已认证虎牙"> ✓ 已认证</span>' : ''}`;
  function safeLink(value) {
    const url = String(value || '').trim();
    return /^(?:#|\/(?![\/\\])|https?:\/\/)/i.test(url) && !/[\x00-\x1f\\]/.test(url) ? url : '#';
  }
  const aURL = (value) => esc(safeLink(value));
  const outside = 'target="_blank" rel="noopener noreferrer"';
  const aBtn = (label, attrs = '', type = '') =>
    `<button type="button" class="a-btn ${type}" ${attrs}>${label}</button>`;
  const aLink = (label, href, type = '', attrs = '') =>
    `<a class="a-btn ${type}" href="${aURL(href)}" ${attrs}>${label}</a>`;
  const aJump = (text, id, type = '') => aBtn(text, `data-jump="${id}"`, type);
  const aHeading = (title, right = '', info = '') =>
    `<div class="a-heading"><h2>${title}</h2>${info ? `<small>${info}</small>` : ''}<div class="a-row">${right}</div></div>`;
  const aSearch = (id, hint, val) =>
    `<label class="a-search"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="${id}" type="search" value="${esc(val)}" placeholder="${hint}" aria-label="${hint}"></label>`;
  function aGo(id, instant = false) {
    const el = document.getElementById(id);
    if (!el) return;
    const h = document.getElementById('lyTopbar').offsetHeight;
    if (!el.matches('button,a,input')) el.tabIndex = -1;
    el.focus({ preventScroll: true });
    scrollBy({
      top: el.getBoundingClientRect().top - h - 18,
      behavior: still.matches || instant ? 'instant' : 'smooth'
    });
  }
  function aBreak(i, len, id, what, step = 24) {
    if (!i || i % step || i >= len) return '';
    return (
      '<div class="a-break"><span>' +
      i +
      ' / ' +
      len +
      '</span>' +
      aJump(what + ' ↑', id, 'a-plain') +
      aBtn('回到顶部 ↑', 'data-top', 'a-plain') +
      '</div>'
    );
  }
  function aCleanup() {
    a.timers.splice(0).forEach((fn) => fn());
    if (lightboxDialog.open) lightboxDialog.close();
  }
  // Hash navigation replaces the previous page. Restore after mounting the destination,
  // so native history traversal cannot scroll the outgoing DOM before we save its place.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function readingKey() {
    if (state.route === 'gallery') return 'gallery/' + ui.galFilter;
    if (state.route === 'submit') return 'submit/' + ui.submitKind;
    return state.route;
  }
  function aRemember() {
    const top = Math.max(0, window.scrollY);
    const place = { top };
    if (top > 0) {
      const bar = document.getElementById('lyTopbar').getBoundingClientRect().bottom;
      const nodes = allA('section[id], #catalog .a-clip, #dict');
      // A section-relative offset also works after rotating the device or reflowing the header.
      for (const node of nodes) {
        if (node === lake) continue;
        const rect = node.getBoundingClientRect();
        if (rect.top <= bar + 110 && rect.bottom > bar) {
          place.id = node.id;
          place.offset = rect.top - bar;
        }
      }
    }
    a.reading.set(readingKey(), place);
    if (state.route === 'submit') aSaveForm();
  }
  function aResume() {
    if (location.hash.startsWith('#/memes')) return aGo('dict', true);
    const place = a.reading.get(readingKey());
    const node = place?.id && document.getElementById(place.id);
    let top = place?.top ?? 0;
    if (node && view.contains(node)) {
      const bar = document.getElementById('lyTopbar').getBoundingClientRect().bottom;
      top = scrollY + node.getBoundingClientRect().top - bar - place.offset;
    }
    window.scrollTo({ top, behavior: 'instant' });
  }
  function aPage(d, M) {
    const defs = {
      archive: ['鱼塘档案', '01', 'PROFILE', aProfile],
      clips: ['水下切片', '02', 'CLIPS', aClips],
      gallery: ['倒影图库', '03', 'GALLERY', aGallery],
      wall: ['漂流瓶', '04', 'LETTERS', aWall],
      submit: ['投放投稿', '05', 'SUBMIT', aSubmit]
    };
    const [title, num, en, make] = defs[state.route];
    document.title = `${title} · 鲤鱼炫的蓝色鱼塘`;
    return `<div class="a-page" data-route-page="${state.route}">
         <header class="a-mast">
          <div class="a-ink"><div class="a-over"><i></i>${num}　/　${en}</div><h1>${title}</h1>
          <button type="button" class="ly-sky-trigger a-sky" aria-haspopup="dialog" aria-controls="lyWeather" aria-label="鱼塘天气"><b>鱼塘天气</b>　⌄</button></div>
          <div data-home-frame></div>
         </header>
         ${make(d, M)}
         <div class="a-tail">${aLink('返回池面', '#/home', 'a-plain')}${aBtn('回到顶部 ↑', 'data-top')}</div>
         <button class="a-back" type="button" aria-label="回到顶部" data-top hidden>↑</button>
      </div>`;
  }
  function aMount(d, M) {
    const page = qA('.a-page'),
      back = qA('.a-back');
    view.setAttribute('aria-live', 'off');
    let scroll = () => (back.hidden = scrollY < innerHeight * 0.8);
    addEventListener('scroll', scroll, { passive: true });
    scroll();
    a.timers.push(() => {
      removeEventListener('scroll', scroll);
      view.setAttribute('aria-live', 'polite');
    });
    page.addEventListener('click', (e) => {
      const t = e.target.closest('button,a');
      if (!t) return;
      if (t.hasAttribute('data-top')) {
        window.scrollTo({ top: 0, behavior: still.matches ? 'instant' : 'smooth' });
        qA('h1').tabIndex = -1;
        qA('h1').focus({ preventScroll: true });
      }
      if (t.dataset.jump) aGo(t.dataset.jump);
      if (!still.matches && e.detail && !t.closest('.ly-photo-tow')) {
        const ripple = document.createElement('span');
        ripple.className = 'a-wave';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 900);
      }
    });
    const nav = document.querySelector('.ly-nav-link.is-on');
    if (nav) {
      const topAgain = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: still.matches ? 'instant' : 'smooth' });
      };
      nav.addEventListener('click', topAgain);
      a.timers.push(() => nav.removeEventListener('click', topAgain));
    }
    const activeTab = panel.contains(nav) ? more : nav;
    if (activeTab)
      activeTab.parentElement.scrollLeft =
        activeTab.offsetLeft - activeTab.parentElement.offsetLeft - activeTab.parentElement.clientWidth * 0.35;
    const act = {
      archive: aBindProfile,
      clips: aBindClips,
      gallery: aBindGallery,
      wall: aBindWall,
      submit: aBindSubmit
    };
    act[state.route](d, M);
  }
  const archiveIcons = {
    find: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    play: '<path d="m8 5 11 7L8 19z" fill="currentColor"/>',
    focus: '<path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/>',
  };
  const archiveIcon = (name) =>
    '<svg viewBox="0 0 24 24" class="arch-svg" aria-hidden="true">' + archiveIcons[name] + '</svg>';
  const turns = (prefix, subject) => `
    <button class="arch-turn back" data-${prefix}="-1" aria-label="上一${subject}">${archiveIcon('arrow')}</button>
    <button class="arch-turn" data-${prefix}="1" aria-label="下一${subject}">${archiveIcon('arrow')}</button>`;
  // The API owns milestone text and order. Only match artwork to known events.
  const archiveMilestones = [[134, '加入牛牛传媒'], [121, '电饭煲'], [157, '蓝色鱼塘上线']];
  const archiveHighlights = [
    [550, '满月纪念 · One Month, Not One Last Kiss'],
    [695, '下雪天'],
    [697, '看水友们做的网站'],
    [711, '满月直播，写给粉丝们的信'],
    [699, '下播前的每日一亲'],
    [660, '这个冬天'],
  ];
  function archiveReel(clip, title) {
    if (!clip || !allowedUrl(clip.url) || !allowedUrl(clip.cover_url)) return '';
    let url = clip.url;
    if (clip.platform === 'douyin') {
      const videoId = url.match(/[?&]modal_id=(\d+)(?:&|$)/)?.[1];
      if (videoId) url = 'https://www.douyin.com/video/' + videoId;
    }
    const duration = clip.duration || ({ douyin: '抖音', bilibili: '哔哩哔哩' }[clip.platform] || '');
    return `<a class="reel" href="${esc(url)}" target="_blank" rel="noopener noreferrer" title="${esc(clip.title)}">
        <div class="film"><img src="${esc(safeLink(clip.cover_thumb_url) !== '#' ? clip.cover_thumb_url : clip.cover_url)}" loading="lazy" alt="">
          <span>${archiveIcon('play')}</span><small>${esc(duration)}</small>
        </div><h3>${esc(title)}</h3><p>@${esc(clip.author_nick || '水友分享')}</p></a>`;
  }
  function highlights(d, star) {
    const photos = new Map(d.wallpapers.map(p => [Number(p.id), p]));
    const rows = Array.isArray(star.milestones) ? star.milestones : [];
    const memories = rows.map(event => {
      const ref = archiveMilestones.find(([id, name]) => event.title?.includes(name) ||
        (id === 157 && event.title?.includes('主页上线')));
      const picture = ref && photos.get(ref[0]);
      const image = picture ? safeLink(picture.thumb_url || picture.preview_url || picture.image_url) : '#';
      const photo = image === '#' ? '' : `<button type="button" data-enlarge="${+picture.id}" aria-label="放大写真 ${esc(picture.title)}">
        <img loading="lazy" src="${esc(image)}" alt="${esc(picture.title)}">${archiveIcon('focus')}</button>`;
      return `<article class="memory${photo ? '' : ' no-print'}"><div class="mem-photo">${photo}</div><div class="mem-dot"><b></b></div>
        <div class="mem-text"><div class="mem-index">${esc([event.year,event.date,event.stamp].filter(Boolean).join(' · '))}</div>
        <h3>${esc(event.title)}</h3><p>${esc(event.desc)}</p></div></article>`;
    }).join('');
    const clips = new Map(d.clips.map(c => [Number(c.id), c]));
    const reels = archiveHighlights.map(([id,title]) => archiveReel(clips.get(id),title)).join('');
    return `<section id="milestones" class="a-section">${aHeading('高光里程碑')}
      <div class="timeline"><div class="river"><div></div></div>${memories || '<p>暂无公开里程碑</p>'}</div></section>
      <section id="moments" class="a-section">${aHeading('名场面',aLink('全部切片 ↗','#/clips'))}
      ${reels ? `<div class="reels">${reels}</div><div class="reel-foot"><div class="reel-bar"><i></i></div>${turns('reel','组切片')}</div>` : '<p>暂无公开精选片段</p>'}</section>`;
  }
  function bindHighlights(d) {
    const root = qA('.a-archive'), snap = qA('.reels'), bar = qA('.reel-bar i');
    const river = qA('.river');
    const controller = new AbortController(), opts = {signal:controller.signal};
    let frame = 0;
    root.addEventListener('click', e => {
      const t = e.target.closest('button');
      if (t?.dataset.reel) snap.scrollBy({left: Number(t.dataset.reel) * (snap.firstElementChild.offsetWidth + 16) *
        Math.max(1,Math.floor((snap.clientWidth + 16) / (snap.firstElementChild.offsetWidth + 16))), behavior: still.matches ? 'instant' : 'smooth'});
      if (t?.dataset.enlarge) openLightbox(d.wallpapers.find(p => +p.id === +t.dataset.enlarge));
    }, opts);
    function updateFilm() {
      if (!bar) return;
      const limit = snap.scrollWidth - snap.clientWidth;
      bar.parentElement.hidden = limit <= 1;
      for (const b of root.querySelectorAll('[data-reel]')) b.hidden = limit <= 1;
      root.querySelector('[data-reel="-1"]').disabled = snap.scrollLeft < 2;
      root.querySelector('[data-reel="1"]').disabled = snap.scrollLeft >= limit - 2;
      bar.style.width = (100 * (snap.clientWidth + snap.scrollLeft)) / snap.scrollWidth + '%';
    }
    snap?.addEventListener('scroll', updateFilm, opts);
    function check() {
      frame = 0;
      if (!root.isConnected) return;
      const r = river.getBoundingClientRect();
      river.firstElementChild.style.transform =
        'scaleY(' + Math.max(0, Math.min(1, (innerHeight * 0.64 - r.top) / Math.max(1,r.height))) + ')';
      for (const m of root.querySelectorAll('.memory:not(.arrived)'))
        if (m.getBoundingClientRect().top < innerHeight * 0.91) m.classList.add('arrived');
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener('scroll', schedule, { ...opts, passive: true });
    function resize() { schedule(); updateFilm(); }
    window.addEventListener('resize', resize, opts);
    resize();
    a.timers.push(() => { controller.abort(); cancelAnimationFrame(frame); });
  }
  // 只使用仍在公开图库中的写真。
  function profileCovers(d) {
    return [100, 133, 186].map(id => (d.wallpapers || []).find(photo => Number(photo?.id) === id))
      .filter(photo => photo && (allowedUrl(photo.preview_url) || allowedUrl(photo.image_url)));
  }

  function bindProfileCovers(d) {
    const stage = qA('.a-portrait');
    const photos = profileCovers(d);
    const zoom = qA('.profile-zoom', stage);
    const label = qA('.profile-caption', stage);
    const controls = qA('.profile-turns', stage);
    let current = Math.max(0, photos.findIndex(photo => Number(photo.id) === a.portraitId));
    let start;
    let dragged = false;

    function show(index) {
      if (!photos.length) {
        stage.hidden = true;
        return;
      }
      current = (index + photos.length) % photos.length;
      const photo = photos[current];
      a.portraitId = Number(photo.id);
      const title = homeGallery.inscription(photo)?.title || photo.title || '鲤鱼炫';
      const image = new Image();
      image.alt = title;
      image.draggable = false;
      image.dataset.cover = photo.id;
      image.onload = () => {
        if (photos[current] !== photo || !stage.isConnected) return;
        zoom.replaceChildren(image);
        zoom.disabled = false;
        zoom.setAttribute('aria-label', '查看原图 ' + title);
        label.textContent = title;
        controls.hidden = photos.length < 2;
        stage.hidden = false;
        zoom.onclick = event => {
          if (event.detail && dragged) return;
          openLightbox({ ...photo, image_url: allowedUrl(photo.image_url) ? photo.image_url : image.src, title });
        };
      };
      image.onerror = () => {
        if (photos[current] !== photo || !stage.isConnected) return;
        photos.splice(current, 1);
        show(current);
      };
      image.src = allowedUrl(photo.preview_url) ? photo.preview_url : photo.image_url;
    }

    controls.addEventListener('click', event => {
      const button = event.target.closest('[data-portrait]');
      if (button) show(current + Number(button.dataset.portrait));
    });
    zoom.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0) return;
      dragged = false;
      start = [event.clientX, event.clientY];
      zoom.setPointerCapture(event.pointerId);
    };
    zoom.onpointercancel = () => { start = null; };
    zoom.onpointerup = event => {
      if (!start || !event.isPrimary) return;
      const dx = event.clientX - start[0], dy = event.clientY - start[1];
      start = null;
      dragged = Math.hypot(dx, dy) > 10;
      if (photos.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3)
        show(current + (dx < 0 ? 1 : -1));
    };
    show(current);
  }

  function aProfile(d, M) {
    const {dictionary, star} = renderArchive(d, M);
    const badge = esc(star.badge_name || '电饭煲');
    // 仅略去当前的通用简介，后续更新的档案文案仍按原样展示。
    const bio = (star.bio || '').trim();
    const showBio = bio && bio !== '牛牛传媒户外主播，温柔又有烟火气的日常聊天直播。欢迎各位电饭煲常来逛逛切片、表情包和留言墙。';
    dictionary.id = 'dict';
    dictionary.classList.remove('sm-sec');
    dictionary.querySelector('.sm-sec-head').outerHTML = `
      <div class="lexicon-heading">
        <h2 class="sm-sec-h2"><i></i>梗百科<i></i></h2>
        <a id="memeSubmit" href="${submitUrl('meme')}"><span aria-hidden="true">+</span>补充新梗</a>
      </div>`;
    const search = dictionary.querySelector('#smMemeSearch');
    search.placeholder = '搜索梗或解释';
    search.setAttribute('aria-label', search.placeholder);
    search.insertAdjacentHTML('beforebegin', `<span class="search-icon">${archiveIcon('find')}</span>`);
    dictionary.querySelector('.sm-empty')?.remove();
    dictionary.insertAdjacentHTML('beforeend', '<div class="sm-empty" role="status" hidden><h3>暂无匹配的梗词条</h3><p>试试其他关键词或分类。</p></div>');
    return `<section class="a-profile a-glass" aria-labelledby="profileName">
        <div class="profile-copy">
          <div class="a-over"><span>虎牙 ${esc(star.room_id)}</span><span>${esc(star.schedule_text || '晚间常驻开播')}</span></div>
          <h2 id="profileName">鲤鱼炫</h2>
          <div class="profile-role">${esc(star.role || '牛牛传媒主播')}
            <button type="button" id="badge" aria-controls="badgeNote" aria-expanded="false">粉丝牌 · ${badge}</button>
          </div>
          <p id="badgeNote" hidden>「${badge}」是鲤鱼炫的粉丝牌。在鱼塘里看到这个名字，就知道遇见同好啦。</p>
          ${showBio ? '<p class="profile-bio">' + esc(bio) + '</p>' : ''}
          <div class="profile-actions">
            ${aLink('去直播间 ↗', star.huya_url, 'a-gold', outside)}
          </div>
        </div>
        <div class="a-portrait" aria-label="人物写真" role="group">
          <button type="button" class="profile-zoom" disabled aria-label="查看写真原图"></button>
          <div class="profile-caption" aria-live="polite"></div>
          <div class="profile-turns" hidden>${turns('portrait', '张写真')}</div>
        </div>
      </section>
      <div class="a-section ly-inner-content a-archive">
         ${highlights(d, star)}
         ${dictionary.outerHTML}</div>`;
  }
  function aBindProfile(d) {
    bindProfileCovers(d);
    bindHighlights(d);

    function showBadge(open) {
      a.badgeOpen = open;
      qA('#badgeNote').hidden = !open;
      qA('#badge').setAttribute('aria-expanded', String(open));
    }
    showBadge(a.badgeOpen);
    qA('#badge').onclick = () => showBadge(!a.badgeOpen);
    bindDictionary(d.memes);
  }

  function setMemeOpen(row, open) {
    row.classList.toggle('is-open', open);
    row.querySelector('.sm-acc-head').setAttribute('aria-expanded', String(open));
    row.querySelector('.ly-meme-panel').inert = !open;
  }

  function bindDictionary(memes) {
    const dict = qA('#dict');
    const search = qA('#smMemeSearch', dict);
    const list = qA('.sm-acc-list', dict);
    const rows = dict.querySelectorAll('.sm-acc-item');
    const records = new Map(memes.map(m => [String(m.id), m]));
    search.value = ui.memeQ;
    for (const row of rows) {
      const body = row.querySelector('.sm-acc-body');
      const panel = document.createElement('div');
      panel.id = 'lyMeme-' + row.dataset.smAcc;
      panel.className = 'ly-meme-panel';
      body.before(panel);
      const clip = document.createElement('div');
      clip.append(body);
      panel.append(clip);
      row.querySelector('.sm-acc-head').setAttribute('aria-controls', panel.id);
    }

    // Near the page end, a shorter entry can put the viewport past the new
    // document bottom. Reserve only the missing space, without scrolling.
    function releaseSpace() {
      if (list) list.style.minHeight = '';
    }
    window.addEventListener('resize', releaseSpace);
    a.timers.push(() => window.removeEventListener('resize', releaseSpace));

    function filterDictionary() {
      releaseSpace();
      list?.classList.remove('ly-toggling');
      for (const button of dict.querySelectorAll('[data-sm-mcat]')) {
        const selected = button.dataset.smMcat === ui.memeCat;
        button.classList.toggle('is-on', selected);
        button.setAttribute('aria-pressed', String(selected));
      }
      qA('#memeSubmit', dict).href = submitUrl('meme', ui.memeCat === 'all' ? null : ui.memeCat);
      const query = ui.memeQ.trim().toLowerCase();
      let count = 0;
      for (const row of rows) {
        const m = records.get(row.dataset.smAcc);
        row.hidden = !m || (ui.memeCat !== 'all' && m.category !== ui.memeCat) ||
          ![m.term, m.meaning, m.example].join(' ').toLowerCase().includes(query);
        if (!row.hidden) row.querySelector('.sm-acc-no').textContent = 'NO.' + String(++count).padStart(2, '0');
        setMemeOpen(row, !row.hidden && (ui.openMemeId ? Number(m.id) === ui.openMemeId : count === 1));
      }
      if (list) list.hidden = !count;
      qA('.sm-empty', dict).hidden = !!count;
    }

    function toggleMeme(button) {
      const row = button.closest('.sm-acc-item');
      const open = !row.classList.contains('is-open');
      ui.openMemeId = open ? Number(row.dataset.smAcc) : -1;
      const page = document.documentElement;
      const below = Math.max(0, page.scrollHeight - page.clientHeight - window.scrollY);
      const floor = list.getBoundingClientRect().height - below;
      list.style.minHeight = floor > 0 ? Math.ceil(floor) + 'px' : '';
      list.classList.add('ly-toggling');
      for (const other of dict.querySelectorAll('.sm-acc-item.is-open')) {
        if (other !== row) setMemeOpen(other, false);
      }
      setMemeOpen(row, open);
    }

    // Only dictionary controls bypass the shared full-page rerender.
    function searchMemes() {
      if (ui.memeQ === search.value) return;
      ui.memeQ = search.value;
      filterDictionary();
    }
    search.addEventListener('input', event => {
      event.stopPropagation();
      if (!event.isComposing) searchMemes();
    });
    search.addEventListener('compositionend', searchMemes);
    dict.addEventListener('click', event => {
      const button = event.target.closest('[data-sm-acc-toggle], [data-sm-mcat]');
      if (!button) return;
      event.stopPropagation();
      if (button.hasAttribute('data-sm-acc-toggle')) toggleMeme(button);
      else if (ui.memeCat !== button.dataset.smMcat) {
        ui.memeCat = button.dataset.smMcat;
        filterDictionary();
      }
    });
    filterDictionary();
  }

  // 接口分页独立于屏幕宽度，旋转设备时仍按原偏移请求。
  const clipPageSize = 20;
  let libraryCache = null;
  const libraryKey = d => d.clips.map(c => c.id).join(',');
  function currentLibrary(d) {
    if (!libraryCache || performance.now() - libraryCache.at >= 60000) return null;
    return libraryCache.key === libraryKey(d) ? libraryCache : null;
  }

  const clipCover = c => c.cover_thumb_url || c.cover_preview_url || c.cover_url;
  const aPlatforms = { all: '全部', bilibili: 'B 站', douyin: '抖音', huya: '虎牙', local: '站内直放' };
  const directA = (c) => safeLink(c.url) !== '#' && /\.(mp4|webm)(?:\?|$)/i.test(c.url);
  const platformA = (c) => (directA(c) ? 'local' : c.platform);
  const sourceA = (c) => (Object.hasOwn(aPlatforms, platformA(c)) ? aPlatforms[platformA(c)] : '外部视频');
  const playsA = (c) => (c.play_count > 0 ? Number(c.play_count).toLocaleString('zh-CN') + ' 次播放' : '播放量暂缺');
  function aPicture(c, hero = false) {
    const cover = clipCover(c);
    return `<div class="a-cover${cover ? '' : ' a-missing'}">${cover ? `<img loading="${hero ? 'eager' : 'lazy'}" decoding="async" src="${aURL(cover)}" alt="${esc(c.title)}">` : '<span>鲤鱼炫<br><small>暂缺封面</small></span>'}
      ${hero ? '<span class="a-play" aria-hidden="true"></span>' : `<span class="a-platform">${sourceA(c)}</span>`}
      ${c.duration ? `<span class="a-duration">${esc(c.duration)}</span>` : ''}</div>`;
  }
  function aClipCard(c, i) {
    const front = directA(c),
      tag = front ? 'article' : 'a';
    return `<${tag} class="a-clip" id="clip-${+c.id}" data-clip="${+c.id}" ${front ? '' : `href="${aURL(c.url)}" ${outside}`}>
       ${front ? `<video controls playsinline preload="none" poster="${aURL(clipCover(c) || '')}" src="${aURL(c.url)}"></video>` : aPicture(c)}
       <div class="a-clipText"><div class="a-info"><small>${String(i + 1).padStart(3, '0')}　${aDate(c.pub_ts || c.created_at)}</small><b>${playsA(c)}</b></div>
       <h3>${esc(c.title)}</h3><p>${esc(c.description?.trim() || '原片未提供简介')}</p>
       <div class="a-info"><span>${aAuthor(c.author_nick, c.member_verified)}</span>${front ? `<a href="${aURL(c.url)}" download>下载视频</a>` : `<span>看原片 ↗</span>`}</div></div></${tag}>`;
  }
  function aClips(d) {
    return `<section class="a-theater a-glass" aria-label="高播放量推荐">
     <div id="feature" aria-live="off"></div>
     <div class="a-controls">${aBtn('‹', 'data-shift="-1" aria-label="上一条推荐"', 'a-round')}<span id="featureNo"></span>${aBtn('›', 'data-shift="1" aria-label="下一条推荐"', 'a-round')}${aBtn(a.paused ? '自动轮播' : '暂停轮播', 'id="pauseReel"', 'a-plain')}</div></section>
     <section class="a-section" id="library">
      ${aHeading('切片库', aLink('＋ 分享切片', '#/submit?kind=clip'), '<span id="result" role="status"></span>')}
      <div class="clip-search">
        ${aSearch('findClip', '搜片名、简介、作者或标签', a.query)}
        ${aBtn('捞一段', 'data-lucky aria-label="从当前展示中捞一段"', 'a-gold')}
      </div>
      <div class="a-tools"><div id="platforms" class="a-row"></div>
      <div class="a-row"><select id="sortClips" aria-label="切片排序"><option value="default">默认顺序</option><option value="new">最近发布</option><option value="views">播放量从高到低</option><option value="old">最早发布</option></select>
      ${aBtn('清空筛选', 'data-reset', 'a-plain')}</div></div>
      <div id="catalog" class="a-catalog" role="region" aria-label="切片列表"></div>
      <div id="clipStatus" role="status"></div><nav id="clipEnd" class="a-end" aria-label="切片分页"></nav></section>`;
  }
  function aBindClips(d) {
    const search = qA('#findClip'),
      sort = qA('#sortClips'),
      theater = qA('.a-theater'),
      list = qA('#catalog');
    let current = [],
      shown = [],
      hover = false,
      visible = true;
    const cache = currentLibrary(d);
    // The detail endpoint returns the latest 200 at most. Continue at the page
    // containing the first unseen offset, deduplicating overlap by clip ID.
    const rows = cache?.rows.slice() || d.clips.slice();
    let page = cache?.page ?? Math.floor(rows.length / clipPageSize) + 1;
    let complete = readOnly || !!cache?.complete;
    const narrow = matchMedia('(max-width: 700px)');
    const pageSize = () => narrow.matches ? 12 : 18;
    let offset = cache?.offset || 0;
    let pending = null;
    const status = qA('#clipStatus');
    const end = qA('#clipEnd');
    const remember = () => {
      libraryCache = { key:libraryKey(d), rows, page, offset, complete, at:performance.now() };
    };
    function cancelPage() {
      clearTimeout(pending?.timer);
      pending?.controller.abort();
      pending = null;
      end.removeAttribute('aria-busy');
    }
    function resizePage() {
      cancelPage();
      status.textContent = '';
      renderPage();
    }
    narrow.addEventListener('change', resizePage);
    a.timers.push(() => {
      narrow.removeEventListener('change', resizePage);
      cancelPage();
    });
    const popularity = (x, y) => (y.play_count || 0) - (x.play_count || 0),
      age = (c) => c.pub_ts || c.created_at;
    function feature(delta = 0) {
      theater.hidden = !shown.length;
      if (!shown.length) return;
      a.rank = (a.rank + delta + shown.length) % shown.length;
      let c = shown[a.rank],
        source = sourceA(c);
      qA('#feature').innerHTML = `<a href="${aURL(c.url)}" ${outside} class="a-feature">${aPicture(c, true)}
         <div class="a-featureText"><div class="a-over"><i></i>${c.play_count ? '高播放推荐' : '切片推荐'}　/　${source}</div>
         <h2>${esc(c.title)}</h2><div class="a-row a-feet"><strong>${playsA(c)}</strong><span>${aAuthor(c.author_nick, c.member_verified)}</span><b>去${source}看 ↗</b></div></div></a>`;
      qA('#featureNo').textContent =
        String(a.rank + 1).padStart(2, '0') + ' / ' + String(shown.length).padStart(2, '0');
      qA('.a-controls').hidden = shown.length < 2;
    }
    function filter(reset = false, refreshFeature = true) {
      a.query = search.value;
      a.order = sort.value;
      const terms = a.query.toLowerCase().trim().split(/\s+/);
      const hits = rows.filter((c) => {
        const text = [c.title, c.description, c.author_nick, c.bvid, c.tags].join(' ').toLowerCase();
        return terms.every((t) => text.includes(t));
      });
      const matches = (k) => hits.filter((c) => k === 'all' || platformA(c) === k);
      current = matches(a.platform);
      if (a.order !== 'default')
        current.sort(
          a.order === 'views'
            ? popularity
            : a.order === 'new'
              ? (x, y) => age(y) - age(x)
              : (x, y) => age(x) - age(y)
        );
      if (reset) {
        a.rank = 0;
        cancelPage();
        status.textContent = '';
        offset = 0;
      }
      if (refreshFeature) {
        shown = current.filter((c) => !directA(c)).sort(popularity).slice(0, 5);
        feature();
      }
      qA('#platforms').innerHTML = Object.entries(aPlatforms)
        .map(([k, label]) =>
          aBtn(
            `${label} <small>${matches(k).length}</small>`,
            `data-plat="${k}" aria-pressed="${a.platform === k}"`,
            'a-tab'
          )
        )
        .join('');
      const scope = complete ? '共' : '已载入';
      qA('#result').textContent = scope + ' ' + rows.length + ' 条 · 匹配 ' + current.length + ' 条';
      renderPage();
    }

    function renderPage() {
      const size = pageSize();
      const count = Math.ceil(current.length / size);
      const index = Math.max(0, Math.min(Math.floor(offset / size), count - 1));
      offset = index * size;
      remember();
      const items = current.slice(offset, offset + size);
      qA('[data-lucky]').disabled = !items.length;
      const template = document.createElement('template');
      template.innerHTML = items.map((c, i) => aClipCard(c, offset + i)).join('');
      const videos = new Map(allA('video', list).map(node => [node.parentElement.id, node]));
      for (const video of template.content.querySelectorAll('video')) {
        const previous = videos.get(video.parentElement.id);
        if (previous?.src === video.src) video.replaceWith(previous);
      }
      list.replaceChildren(template.content);
      list.setAttribute('aria-label', items.length ? '切片列表，第 ' + (index + 1) + ' 页' : '切片列表');

      const controls = [];
      const pageButton = (label, target, attrs = '') =>
        aBtn(label, `data-clip-page="${target}" aria-controls="catalog" ${attrs}`);
      if (!items.length) {
        controls.push('<span>已载入的片段中没有匹配项。</span>', aBtn('清空筛选', 'data-reset'));
      } else if (count > 1 || !complete) {
        controls.push(pageButton('上一页', index - 1, index ? '' : 'disabled'));
        const width = narrow.matches ? 3 : 5;
        const first = Math.max(0, Math.min(index - Math.floor(width / 2), count - width));
        for (let i = first; i < Math.min(count, first + width); i++) {
          controls.push(pageButton(i + 1, i, `aria-label="第 ${i + 1} 页"` + (i === index ? ' aria-current="page"' : '')));
        }
      }
      if (count > 1 || !complete) {
        controls.push(pageButton('下一页', count ? index + 1 : 0, complete && index + 1 >= count ? 'disabled' : ''));
      }
      end.innerHTML = controls.join('');
      end.hidden = !controls.length;
    }

    async function turnPage(button) {
      if (pending || !end.contains(button) || button.hasAttribute('aria-current')) return;
      const size = pageSize();
      const target = Number(button.dataset.clipPage) * size;
      if (target < 0) return;
      status.textContent = '';
      if (complete || target + size <= current.length || target < offset) {
        offset = target;
        renderPage();
        aGo('catalog', true);
        return;
      }
      // 只有主动翻到尚未载入的范围才取一页，筛选无匹配时不连续请求。
      end.setAttribute('aria-busy', 'true');
      status.textContent = '正在加载…';
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      pending = { controller, timer };
      try {
        const res = await fetch('/api/cosmos/clips?star=liyuxuan&sort=latest&limit=' + clipPageSize + '&page=' + page,
          { signal:controller.signal });
        if (!res.ok) throw Error();
        const data = await res.json();
        if (!pending || controller.signal.aborted) throw Error();
        const { items, total, has_more:hasMore } = data;
        if (!Number.isSafeInteger(total) || total < 0 || data.page !== page ||
            !Array.isArray(items) || typeof hasMore !== 'boolean' || (hasMore && page >= 200) ||
            items.length !== Math.max(0, Math.min(clipPageSize, total - (page - 1) * clipPageSize)) ||
            hasMore !== ((page - 1) * clipPageSize + items.length < total)) throw Error();
        const ids = new Set(rows.map(c => String(c.id)));
        const incoming = new Set();
        for (const item of items) {
          if (item.star_slug !== SLUG || !/^[1-9]\d*$/.test(String(item.id)) || !Number.isSafeInteger(+item.id) ||
              incoming.has(String(item.id))) throw Error();
          incoming.add(String(item.id));
        }
        const added = items.filter(c => !ids.has(String(c.id)));
        rows.push(...added);
        page++;
        complete = !hasMore;
        pending = null;
        end.removeAttribute('aria-busy');
        const previous = current.length;
        offset = target;
        filter(false, false);
        if (current.length && (offset === target || current.length > previous)) aGo('catalog', true);
        else status.textContent = complete ? '已到最后一页。' : '这批没有匹配项，可继续翻页。';
      } catch {
        if (pending?.controller !== controller) return;
        pending = null;
        end.removeAttribute('aria-busy');
        status.textContent = '加载失败，已保留本页，请再次点击翻页重试。';
      } finally {
        clearTimeout(timer);
      }
    }
    const pause = qA('#pauseReel');
    sort.value = a.order;
    filter();
    search.oninput = () => {
      // 输入时，上方推荐区可能随匹配结果显隐。保持搜索框的位置。
      const top = search.getBoundingClientRect().top;
      filter(true);
      const delta = search.getBoundingClientRect().top - top;
      if (delta) scrollBy({ top: delta, behavior: 'instant' });
    };
    sort.onchange = () => filter(true);
    qA('.a-page').addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      const v = t.dataset;
      if ('clipPage' in v) return turnPage(t);
      if (v.shift) feature(+v.shift);
      if (t === pause) {
        a.paused = !a.paused;
        t.textContent = a.paused ? '自动轮播' : '暂停轮播';
      }
      if (v.plat) {
        a.platform = v.plat;
        filter(true);
        qA(`[data-plat="${v.plat}"]`).focus({ preventScroll: true });
        aGo('library', true);
      }
      if ('reset' in v) {
        search.value = '';
        sort.value = 'default';
        a.platform = 'all';
        filter(true);
        aGo('library', true);
      }
      if ('lucky' in v && current.length) {
        const id = 'clip-' + current[offset + Math.floor(Math.random() * Math.min(current.length - offset, pageSize()))].id;
        aGo(id, true);
        qA('#' + id).classList.add('a-caught');
        setTimeout(() => document.getElementById(id)?.classList.remove('a-caught'), 2600);
      }
    });
    theater.onpointerenter = (e) => (hover = e.pointerType === 'mouse');
    theater.onpointerleave = () => (hover = false);
    const io = new IntersectionObserver(([r]) => (visible = r.isIntersecting));
    io.observe(theater);
    const timer = setInterval(() => {
      if (
        !a.paused &&
        visible &&
        !hover &&
        !document.hidden &&
        !qA('#feature').matches(':focus-within') &&
        shown.length > 1
      )
        feature(1);
    }, 7000);
    a.timers.push(() => {
      clearInterval(timer);
      io.disconnect();
    });
  }

  function aAlbums(d) {
    const groups = { desktop: [], mobile: [], fanart: [...d.fanart], stickers: d.stickers };
    const photos = [];
    for (const photo of d.wallpapers) {
      const file = String(photo.image_url || '')
        .split(/[?#]/)[0]
        .split('/')
        .pop();
      if (fanartFiles.has(file)) groups.fanart.push(photo);
      else photos.push(photo);
    }
    if (state.route === 'gallery') checkPhotoDirections(photos);
    for (const photo of photos) {
      const tag = photoDirections.get(photo.image_url) || photo.aspect;
      groups[tag === 'mobile' ? 'mobile' : 'desktop'].push(photo);
    }
    return groups;
  }
  function aGalSubmit() {
    return ui.galFilter === 'stickers' ? submitUrl('sticker') : submitUrl('gallery', ui.galFilter || 'desktop');
  }
  function aPicActions(x) {
    return (
      aBtn('看原图', `data-sm-lb="${+x.id}"`, 'a-plain') +
      (x.kind === 'sticker' || ui.galFilter === 'stickers'
        ? aBtn('复制', `data-copy-sticker="${+x.id}"`, 'a-plain')
        : '') +
      aLink(
        x.kind === 'sticker' || ui.galFilter === 'stickers' ? '保存 ↓' : '下载 ↓',
        x.image_url,
        'a-plain',
        `${outside} download="${esc(x.title)}" data-sm-dl="${+x.id}"`
      ) +
      (/^https?:/.test(x.source_url) ? aLink('来源 ↗', x.source_url, 'a-plain', outside) : '')
    );
  }
  const galleryBatchSize = () => innerWidth <= 700 ? 12 : 16;
  function aGallery(d) {
    const groups = aAlbums(d),
      tab = ui.galFilter || Object.keys(groups).find((k) => groups[k].length) || 'desktop',
      album = groups[tab];
    if (state.realLoaded) ui.galFilter = tab;
    // Restore enough cards before aResume scrolls back into this album.
    const depth = scrollY || a.reading.get('gallery/' + tab)?.top ? a.galleryDepth[tab] || 0 : 0;
    a.galleryDepth[tab] = Math.min(album.length, Math.max(galleryBatchSize(), depth));
    return `<div class="a-row a-tabs" id="galleryTabs">${Object.entries(groups)
      .map(([k, arr]) =>
        aLink(
          `${galleryLabels[k]} <small>${arr.length}</small>`,
          '#/gallery?tab=' + k,
          'a-tab',
          `aria-current="${k === tab ? 'page' : 'false'}"`
        )
      )
      .join('')}</div>
     <section class="a-section" id="photos">${aHeading(galleryLabels[tab], aLink('＋ 投递' + galleryLabels[tab], aGalSubmit()), `${album.length} 张`)}
     ${album.length
       ? `<div class="a-album a-${tab}">${galleryTiles(album, 0, a.galleryDepth[tab])}</div>`
       : `<p>暂时没有${galleryLabels[tab]}，欢迎投递作品。</p>`}</section>`;
  }
  function galleryTiles(album, start, end) {
    return album.slice(start, end).map((x, offset) => {
      const i = start + offset;
      return aBreak(i, album.length, 'galleryTabs', '回到分类', 12) +
        `<article class="a-tile">
      <button type="button" data-sm-lb="${+x.id}" aria-label="查看原图 ${esc(x.title)}"><img src="${aURL(x.thumb_url || x.preview_url || x.image_url)}" loading="lazy" decoding="async" alt="${esc(x.title)}"></button>
      <div><h3>${esc(x.title)}</h3><small>${aAuthor(x.author_nick, x.member_verified)} · ${fmtInt(x.downloads)} 次下载</small>
      <div class="a-row">${aPicActions(x)}</div></div></article>`;
    }).join('');
  }
  function observeGallery(album, tab) {
    if (a.galleryDepth[tab] >= album.length) return;
    const grid = qA('#photos .a-album');
    const marker = document.createElement('div');
    marker.style.height = '1px';
    marker.setAttribute('aria-hidden', 'true');
    grid.after(marker);
    const observer = new IntersectionObserver(entries => {
      if (!marker.isConnected || !entries.some(entry => entry.isIntersecting)) return;
      observer.unobserve(marker);
      const start = a.galleryDepth[tab];
      const end = Math.min(start + galleryBatchSize(), album.length);
      grid.insertAdjacentHTML('beforeend', galleryTiles(album, start, end));
      a.galleryDepth[tab] = end;
      if (end < album.length) observer.observe(marker);
      else marker.remove();
    }, { rootMargin: '480px 0px' });
    observer.observe(marker);
    a.timers.push(() => observer.disconnect());
  }
  function aBindGallery(d) {
    const tab = ui.galFilter || 'desktop';
    observeGallery(aAlbums(d)[tab], tab);
    if (tab !== 'stickers') return;
    qA('.a-page').addEventListener('click', async (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      const v = t.dataset;
      if (v.copySticker) {
        try {
          const img = new Image();
          img.src = safeLink(d.stickers.find((x) => x.id === +v.copySticker).image_url);
          await img.decode();
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          canvas.getContext('2d').drawImage(img, 0, 0);
          const png = await new Promise((res) => canvas.toBlob(res));
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
          toast('已复制静态图片，动图请使用「保存」');
        } catch {
          toast('浏览器未允许复制，请使用「保存」');
        }
      }
    });
  }

  const LETTERS_PER_PAGE = 20;
  function aWall() {
    return `<div class="a-bay"><section id="reading">
       <div class="a-bottles" aria-label="选择漂流瓶"></div>
       <div class="a-row a-pages">${aBtn('上一批', 'data-batch="-1"')}<span id="poolNo"></span>${aBtn('下一批', 'data-batch="1"')}${aBtn('换一批', 'data-batch="random"', 'a-plain')}</div>
       <div class="a-row letter-actions">
         ${aBtn('捞一封', 'id="fishLetter" data-fish aria-haspopup="dialog"', 'a-gold')}
         ${aJump('写一封', 'writing', 'a-plain')}
         ${aJump(readOnly ? '读示例信' : '读来信', 'letters', 'a-plain')}
       </div></section>
       <section class="a-glass a-write" id="writing">
         <div><h2>留一封信</h2><small>${readOnly ? '信件均为示例，仅可预览草稿，不会发送或同步点赞。' : '装瓶前可以预览，发出后按站内规则审核。'}</small></div>
         <form id="smWallForm" class="a-form">
          <label>昵称<input required maxlength="24" name="nick" value="${esc(a.nick)}" placeholder="如何称呼你？"></label>
          <label>信的内容<textarea required minlength="2" maxlength="240" name="content" rows="4" placeholder="写下想说的话…">${esc(a.letter)}</textarea></label>
          <div class="a-row"><small id="chars"></small><button class="a-btn a-gold" type="button" id="previewLetter">预览装瓶</button><button class="a-btn" type="submit">发出漂流瓶</button></div>
          <div id="draftLetter" hidden></div>
         </form></section></div>
       <dialog id="letterPaper" aria-labelledby="paperTitle">
         ${aBtn('×', 'id="shutLetter" aria-label="关闭信件" autofocus', 'a-round')}
         <div id="paperBody"></div>
       </dialog>
       <section class="a-section" id="letters">${aHeading(readOnly ? '示例来信' : '鱼塘来信', aSearch('findNote', '搜索昵称或正文', a.words), '<span id="noteCount" role="status"></span>')}
        <div id="letterGrid"></div>
        <div class="a-end" id="noteEnd">
          <nav class="a-row" aria-label="来信分页" id="letterPages">
            ${aBtn('上一页', 'data-page-step="-1"')}<span id="pageNo"></span>${aBtn('下一页', 'data-page-step="1"')}
          </nav>
          <div id="emptyLetters" hidden></div>${aJump('回到水面 ↑', 'reading', 'a-plain')}
        </div></section>`;
  }
  function aBindWall(d) {
    const arr = d.notes,
      total = Math.max(1, Math.ceil(arr.length / BOTTLES_PER_PAGE)),
      form = qA('#smWallForm'),
      find = qA('#findNote'),
      paper = qA('#letterPaper'),
      body = qA('#paperBody'),
      pending = new Set();
    const byId = (id) => arr.find((x) => x.id === id);
    a.wall = Math.min(a.wall, total - 1);
    qA('[data-batch="random"]').disabled = total < 2;
    qA('#fishLetter').disabled = !arr.length;
    const like = (n) =>
      aBtn(
        '♥ ' + fmtInt(n.likes),
        `data-like-letter="${+n.id}" aria-pressed="${!!n.liked}" aria-label="喜欢这封信" ${readOnly || n.liked || pending.has(n.id) ? 'disabled' : ''}`,
        'a-heart'
      );
    // The same letter can be shown in the list and the dialog at once.
    async function likeLetter(n) {
      if (!n || readOnly || n.liked || pending.has(n.id)) return;
      const buttons = () => allA(`[data-like-letter="${+n.id}"]`);
      pending.add(n.id);
      buttons().forEach((b) => (b.disabled = true));
      try {
        const response = await fetch('/api/cosmos/wall/' + encodeURIComponent(n.id) + '/like', { method: 'POST' });
        const result = await response.json();
        if (!response.ok || !result.ok) throw Error();
        n.likes = Number(result.likes) || 0;
        n.liked = true;
      } catch {
        if (paper.open && ui.selectedNoteId === n.id) qA('#paperStatus').textContent = '点赞失败，请重试';
        else if (paper.isConnected) toast('点赞失败，请重试');
      } finally {
        pending.delete(n.id);
        if (paper.isConnected) buttons().forEach((b) => {
          b.textContent = '♥ ' + fmtInt(n.likes);
          b.setAttribute('aria-pressed', String(!!n.liked));
          b.disabled = !!n.liked;
        });
      }
    }
    const name = (n) => aAuthor(n.nick, n.member_verified);
    function pool() {
      const start = a.wall * BOTTLES_PER_PAGE;
      qA('.a-bottles').innerHTML = arr
        .slice(start, start + BOTTLES_PER_PAGE)
        .map((n, i) => {
          const [x, y] = bottlePosition(i),
            picked = ui.selectedNoteId === n.id;
          return `<button type="button" aria-haspopup="dialog" aria-pressed="${picked}" data-letter="${+n.id}" class="ly-drift-bottle${picked ? ' is-selected' : ''}" style="--x:${x}%;--y:${y + 2}%;--phase:-${i * 1370}ms" aria-label="读 ${esc(n.nick)} 的信"><span class="ly-bottle-float">${jar(i % 3)}</span><span class="ly-bottle-nick">${a.opened.has(n.id) ? '✓ ' : ''}${esc(n.nick)}</span></button>`;
        })
        .join('');
      if (!arr.length) qA('.a-bottles').textContent = '水面上还没有漂流瓶';
      qA('#poolNo').textContent = arr.length ? a.wall + 1 + ' / ' + total : '0 / 0';
      qA('[data-batch="-1"]').disabled = a.wall === 0;
      qA('[data-batch="1"]').disabled = a.wall === total - 1;
    }
    let opener;
    function read(n, trigger) {
      if (!n) return;
      if (!paper.open) opener = trigger;
      ui.selectedNoteId = n.id;
      a.opened.add(n.id);
      const index = arr.indexOf(n);
      a.wall = Math.floor(index / BOTTLES_PER_PAGE);
      pool();
      body.innerHTML = `<div class="paper-date">${aDate(n.created_at)}${n.pinned ? ' · 置顶' : ''}</div>
        <div class="paper-scroll" tabindex="0" aria-label="信件内容">${jar(index % 3)}<h2 id="paperTitle">致鲤鱼炫</h2>
        <p class="paper-ink">${esc(n.content)}</p><div class="paper-sign">——　${name(n)}</div>
        <div class="paper-foot">${like(n)}${arr.length > 1 ? aBtn('再捞一封 →', 'data-fish', 'a-plain') : ''}</div>
        <div id="paperStatus" role="status"></div></div>`;
      if (!paper.open) paper.showModal();
      else qA('#shutLetter').focus({ preventScroll: true });
    }
    paper.onclick = (e) => {
      if (e.target !== paper) return;
      const box = paper.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) paper.close();
    };
    paper.onclose = () => {
      if (!paper.isConnected || paper.open) return;
      // Redrawing the pool replaces the bottle that opened the dialog.
      const target = opener?.isConnected ? opener : qA('.a-bottles .is-selected');
      target?.focus({ preventScroll: true });
    };
    a.timers.push(() => { if (paper.open) paper.close(); });
    function letters() {
      a.words = find.value;
      const query = a.words.toLowerCase().trim();
      const hits = query ? arr.filter((n) => (n.nick + ' ' + n.content).toLowerCase().includes(query)) : arr;
      const pages = Math.ceil(hits.length / LETTERS_PER_PAGE);
      a.letterPage = Math.max(0, Math.min(a.letterPage, pages - 1));
      const start = a.letterPage * LETTERS_PER_PAGE;
      const page = hits.slice(start, start + LETTERS_PER_PAGE);
      qA('#noteCount').textContent = hits.length ? `${start + 1}–${start + page.length} / ${hits.length} 封` : '0 封';
      qA('#letterGrid').innerHTML = page.map((n) =>
        `<article class="a-note"><div class="a-info"><b>${name(n)}</b>${n.pinned ? '<strong>置顶</strong>' : ''}</div>
         <p>${esc(n.content)}</p><div class="a-row"><small>${aDate(n.created_at)}</small>
         ${aBtn('读信', `data-letter="${+n.id}" aria-haspopup="dialog" aria-label="读 ${esc(n.nick)} 的信"`, 'a-plain')}${like(n)}</div></article>`
      ).join('');
      qA('#letterPages').hidden = pages < 2;
      qA('#pageNo').textContent = `第 ${a.letterPage + 1} / ${pages} 页`;
      qA('[data-page-step="-1"]').disabled = !a.letterPage;
      qA('[data-page-step="1"]').disabled = a.letterPage >= pages - 1;
      const empty = qA('#emptyLetters');
      empty.hidden = !!hits.length;
      if (!hits.length) empty.innerHTML = query
        ? `没有匹配的信　${aBtn('清空搜索', 'id="resetLetters"')}`
        : '还没有来信';
    }
    pool();
    letters();
    function searchLetters() {
      a.letterPage = 0;
      letters();
    }
    find.oninput = searchLetters;
    qA('.a-page').addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      const v = t.dataset;
      if (v.batch) {
        a.wall =
          v.batch === 'random' ? (a.wall + 1 + Math.floor(Math.random() * (total - 1))) % total : a.wall + +v.batch;
        ui.selectedNoteId = 0;
        pool();
      }
      if (v.letter) read(byId(+v.letter), t);
      if (v.likeLetter) {
        if (paper.open) qA('#paperStatus').textContent = '';
        likeLetter(byId(+v.likeLetter));
      }
      if (t.id === 'shutLetter') paper.close();
      if (t.hasAttribute('data-fish')) {
        const current = arr.findIndex((n) => n.id === ui.selectedNoteId);
        const offset = Math.floor(Math.random() * (arr.length - (current >= 0 ? 1 : 0)));
        read(arr[(current + 1 + offset) % arr.length], t);
      }
      if (v.pageStep) {
        a.letterPage += +v.pageStep;
        letters();
        aGo('letters', true);
      }
      if (t.id === 'resetLetters') {
        find.value = '';
        searchLetters();
        find.focus();
      }
    });
    function save() {
      a.nick = form.elements.nick.value;
      a.letter = form.elements.content.value;
      qA('#chars').textContent = a.letter.length + ' / 240';
      qA('#draftLetter').hidden = true;
    }
    form.oninput = save;
    form.addEventListener('reset', () => { a.nick = a.letter = ''; form.elements.nick.defaultValue = form.elements.content.defaultValue = ''; queueMicrotask(save); });
    save();
    qA('#previewLetter').onclick = () => {
      if (!form.reportValidity()) return;
      if (!a.letter.trim() || !a.nick.trim()) return toast('请填写昵称和正文');
      const draft = qA('#draftLetter');
      draft.hidden = false;
      draft.innerHTML = `<small>瓶中草稿 · 仅自己可见</small><h3>@${esc(a.nick)}</h3><p>${esc(a.letter)}</p>`;
      aGo('draftLetter');
    };
  }

  const aTypes = {
    clip: ['切片', '视频外链与封面', '水下切片'],
    gallery: ['图像', '壁纸、写真与二创', '倒影图库'],
    sticker: ['表情包', '静态图或 GIF', '倒影图库 · 表情包'],
    meme: ['直播间梗', '释义、出处与例句', '鱼塘档案 · 梗百科']
  };
  function aSaveForm() {
    const f = qA('#smSubmitForm');
    if (!f) return;
    const vals = Object.fromEntries(new FormData(f));
    if (f.elements.file) vals.file = f.elements.file.files[0] || null;
    if (f.dataset.smKind === 'meme') vals.custom = qA('.ly-new-category').value;
    a.drafts[f.dataset.smKind] = vals;
  }
  function aSubmit(d, M) {
    const tmp = document.createElement('div');
    tmp.innerHTML = M.renderSubmitPage(d, ui);
    const f = qA('form', tmp);
    f.firstElementChild.remove();
    f.lastElementChild.remove();
    f.className = 'a-form';
    f.insertAdjacentHTML(
      'beforeend',
      `<div class="a-row">${aJump('核对预览', 'review')}<button id="smSubmitBtn" type="submit" class="a-btn a-gold">确认投稿</button><span id="check" role="status"></span></div>`
    );
    const kind = ui.submitKind;
    const examples = aExamples(kind, d);
    return `<section class="a-choice">${aHeading('选一份礼物', '', '01 / 选择投稿类型')}
      <div class="a-types">${Object.entries(aTypes)
        .map(
          (
            [key, [title, desc]],
            i
          ) => `<a href="${esc(submitUrl(key, key === 'gallery' ? a.drafts[key]?.aspect || a.drafts[key]?.kind : null))}" aria-current="${key === kind ? 'page' : 'false'}">
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${['<rect x="3" y="6" width="26" height="20" rx="4"/><path d="M13 11v10l8-5z"/>', '<rect x="3" y="4" width="26" height="24" rx="4"/><circle cx="11" cy="11" r="2.5"/><path d="m4 23 7-5 4 3 7-8 7 8"/>', '<path d="M28 17V8q0-4-4-4H8Q4 4 4 8v16q0 4 4 4h9zM17 28v-7q0-4 4-4h7M10 11v1m8-1v1m-8 4q2 3 5 1"/>', '<path d="M4 8q0-4 4-4h16q4 0 4 4v12q0 4-4 4H14l-7 5v-5q-3 0-3-4zM10 12h12m-12 5h7"/>'][i]}</svg>
      <h3>${title}</h3><small>${desc}</small></a>`
        )
        .join('')}</div></section>
      <section class="a-section a-making" id="details">
      <div class="a-glass a-manuscript"><div class="a-over">02 / 填写内容</div><h2>${aTypes[kind][0]}投稿</h2>${f.outerHTML}</div>
      <div class="a-review" id="review"><div class="a-over">03 / 核对预览</div><h2 id="destination"></h2>
      <article id="mock"></article><div class="a-row">${aJump('返回修改 ↑', 'details', 'a-plain')}<span id="toPage"></span></div>
      <p>${readOnly ? '本页只供试填，不会上传文件或公开内容。预览不会提交。' : '请核对内容，确认投稿后按站内规则审核。'}切换类型保留草稿，刷新后清空。</p></div></section>
      <section class="a-section a-infoBox">${aHeading('投递前再看一眼')}<div class="a-row"><span>只投稿有权分享的内容。</span><span>检查署名和出处，避免留下私人信息。</span><span>外链需能直接打开对应原片。</span></div></section>${examples}`;
  }
  function aBindSubmit(d) {
    const kind = ui.submitKind,
      draft = a.drafts[kind],
      form = qA('#smSubmitForm');
    if (kind === 'meme' && ui.submitCategory == null && draft)
      ui.submitCategory = draft.custom ? '' : draft.category;
    bindSubmission(d);
    const el = form.elements;
    if (kind === 'clip') {
      el.title.placeholder = '例如：鲤鱼炫在满月直播里写给粉丝的信';
      qA('label[for="' + el.url.id + '"]').textContent = '视频外链 *（B 站、抖音、虎牙等，可自动补全 BV 封面）';
    }
    if (draft) {
      for (const key of ['author_nick', 'title', 'url', 'duration', 'term', 'meaning', 'example'])
        if (el[key] && draft[key]) el[key].value = draft[key];
      if (kind === 'meme' && draft.custom && !qA('.ly-new-category').hidden)
        qA('.ly-new-category').value = draft.custom;
      if (draft.file && el.file) {
        const dt = new DataTransfer();
        dt.items.add(draft.file);
        el.file.files = dt.files;
      }
      if (el.url) el.url.dispatchEvent(new Event('input'));
    }
    let last = null,
      preview = '';
    a.timers.push(() => {
      if (preview) URL.revokeObjectURL(preview);
    });
    function update() {
      if (!form.isConnected) return;
      qA('#check').textContent = '';
      const values = Object.fromEntries(new FormData(form)),
        file = el.file?.files[0],
        isImage = kind === 'gallery';
      if (file !== last) {
        if (preview) URL.revokeObjectURL(preview);
        last = file;
        preview = '';
        if (
          file &&
          ['image/webp', 'image/jpeg', 'image/png', 'image/gif'].includes(file.type) &&
          file.size <= (file.type === 'image/gif' ? 3 : 8) * 1024 ** 2
        )
          preview = URL.createObjectURL(file);
      }
      if (el.file && el.file.validationMessage !== '正在识别图片方向，请稍候')
        el.file.setCustomValidity(
          file && !preview ? '请选择 PNG、JPG 或 WebP（最多 8 MB），也可选 GIF（最多 3 MB）。' : ''
        );
      if (el.url)
        el.url.setCustomValidity(
          el.url.value && !/^https?:\/\//i.test(el.url.value) ? '请填写 http 或 https 视频链接' : ''
        );
      const title = values.title || values.term || '等待填写' + (kind === 'meme' ? '梗名' : '标题'),
        tab = el.kind?.value;
      if (isImage && form.dataset.ex !== tab) {
        form.dataset.ex = tab;
        qA('#examples').outerHTML = aExamples(kind, d);
      }
      const dest = isImage ? `倒影图库 · ${galleryLabels[tab]}` : aTypes[kind][2];
      qA('#destination').textContent = dest;
      qA('#mock').innerHTML =
        (kind === 'meme'
          ? `<small>${esc(values.category || '待填写分类')}</small>`
          : preview
            ? `<img src="${preview}" alt="所选投稿图片预览">`
            : `<div class="a-holder">${kind === 'clip' ? '切片封面 · 可选' : '选图后在此预览'}</div>`) +
        `<h3>${esc(title)}</h3>
            ${[values.url, values.duration, values.meaning, values.example]
              .filter(Boolean)
              .map((s) => `<p>${esc(s)}</p>`)
              .join('')}<small>@${esc(values.author_nick || '匿名水友')}</small>`;
      qA('#toPage').innerHTML = aLink(
        '去看展示位置 →',
        kind === 'clip' ? '#/clips' : kind === 'meme' ? '#/memes' : '#/gallery?tab=' + (isImage ? tab : 'stickers'),
        'a-plain'
      );
    }
    form.oninput = update;
    form.onchange = update;
    const obs = new MutationObserver(update);
    if (kind === 'gallery') obs.observe(qA('.ly-submit-hint'), { childList: true });
    a.timers.push(() => obs.disconnect());
    update();
  }

  function aExamples(kind, d) {
    let end = '',
      href = '#/clips';
    if (kind === 'clip') {
      const c = d.clips.slice(0, 3);
      end = `<div class="a-catalog">${c.map(aClipCard).join('')}</div>`;
    } else if (kind === 'meme') {
      href = '#/memes';
      end = `<div class="a-catalog">${d.memes
        .slice(0, 3)
        .map(
          (n) =>
            `<article class="a-note"><small>${esc(n.category)}</small><h3>${esc(n.term)}</h3><p>${esc(n.meaning)}</p><small>${aAuthor(n.author_nick, n.member_verified)}</small></article>`
        )
        .join('')}</div>`;
    } else {
      const tab = kind === 'sticker' ? 'stickers' : ui.submitTab;
      href = '#/gallery?tab=' + tab;
      end = `<div class="a-album a-${tab}">${aAlbums(d)
        [tab].slice(0, tab === 'desktop' || tab === 'fanart' ? 3 : 4)
        .map(
          (x) =>
            `<article class="a-tile"><button type="button" data-sm-lb="${+x.id}"><img loading="lazy" src="${aURL(x.thumb_url || x.preview_url || x.image_url)}" alt="${esc(x.title)}"></button><div><h3>${esc(x.title)}</h3><small>${aAuthor(x.author_nick, x.member_verified)}</small></div></article>`
        )
        .join('')}</div>`;
    }
    return `<section id="examples" class="a-section">${aHeading('看看水友的投稿', aLink('查看更多 →', href))}${end}</section>`;
  }

  const lake = document.getElementById('lake');
  const homeGallery = window.LyHomeGallery({
    state, photoTowDuration, openLightbox, reflectionPhotos, galleryLabels, lightboxDialog
  });
  function render() {
    if (!state.data || !window.NiuniuStarModules || !view) return;
    const d = state.data, M = window.NiuniuStarModules;
    const home = state.route === 'home';
    syncNav();
    updateLive(d);
    syncTopbar();
    aCleanup();
    const next = document.createElement('template');
    next.innerHTML = home ? '<section class="ly-page ly-home-page" data-route-page="home"><div data-home-frame></div></section>' : aPage(d, M);
    const previous = [...view.children];
    const dest = next.content.querySelector('[data-home-frame]');
    const firstMount = lake.hidden;
    view.append(next.content);
    // Move the same running portrait, preserving the shuffled order and pause state.
    if (dest.parentNode.moveBefore && lake.isConnected) dest.parentNode.moveBefore(lake, dest);
    else dest.before(lake);
    dest.remove();
    lake.hidden = false;
    previous.forEach(n => n.remove());
    window.LyPondScene?.setMode(home ? 'home' : 'ambient');
    window.LyCompanion?.render(state.route);
    if (firstMount) homeGallery.start(d);
    else homeGallery.reposition();
    if (home) {
      syncHomeLiveCard(d);
    } else {
      aMount(d, M);
      if (state.route === 'archive' && !readOnly) checkMemeAccess();
    }
    if (readOnly) {
      view.querySelectorAll('form button[type="submit"], [data-heart]').forEach(el=>{
        el.disabled=true;
        el.title='只读预览，无法写入';
        if (el.type==='submit')el.textContent='仅正式站可提交';
      });
    }
    const weatherButton = view.querySelector('.ly-sky-trigger');
    if (weatherButton && window.LyWeather) window.LyWeather.bind(weatherButton);
    if (home) document.title = '鲤鱼炫 · 蓝色鱼塘';
  }
  view.addEventListener(
    'error',
    function (event) {
      const image = event.target;
      if (!(image instanceof HTMLImageElement)) return;
      if (image.closest('.film,.mem-photo')) {
        image.hidden = true;
        return;
      }
      const cover = image.closest('.a-cover');
      if (!cover || (image.src.includes('/api/bili-cover') && Number(image.dataset.retry || 0) < 2)) return;
      cover.classList.add('a-missing');
      const message = document.createElement('span');
      message.textContent = '封面暂不可用';
      image.replaceWith(message);
    },
    true
  );
  function openLightbox(item) {
    if (!lightboxDialog || !item || safeLink(item.image_url) === '#') return;
    lbTitle.textContent = item.title || '倒影原图';
    lbBody.innerHTML =
      '<img src="' +
      esc(item.image_url) +
      '" alt="' +
      esc(item.title) +
      '"><div style="margin-top:14px"><a class="ly-btn ly-btn-primary" href="' +
      esc(item.image_url) +
      '" download>下载原图</a></div>';

    const large = lbBody.querySelector('img'),
      save = lbBody.querySelector('a');
    save.target = '_blank';
    save.rel = 'noopener';
    large.onerror = () => {
      large.onerror = null;
      if (item.preview_url) large.src = safeLink(item.preview_url);
      save.insertAdjacentHTML('beforebegin', '<p>原图暂时无法载入，请稍后重试。</p>');
    };
    save.insertAdjacentHTML(
      'afterend',
      ` <a class="ly-btn ly-btn-ghost" target="_blank" rel="noopener" href="${esc(item.image_url)}">新窗口看原图 ↗</a>`
    );

    lightboxDialog.showModal();
  }


  if (document.getElementById('lbClose')) document.getElementById('lbClose').onclick = function () { lightboxDialog.close(); };
  var thanksDialog = document.getElementById('lyThanks');
  document.getElementById('lyThanksTrigger').addEventListener('click', function () {
    thanksDialog.showModal();
    thanksDialog.querySelector('.ly-thanks-content').scrollTop = 0;
  });
  thanksDialog.querySelector('.ly-thanks-close').addEventListener('click', function () { thanksDialog.close(); });
  thanksDialog.addEventListener('click', function (event) {
    if (event.target === thanksDialog) thanksDialog.close();
  });
  bindRotationControls();
  window.addEventListener('hashchange', function () { if (thanksDialog.open) thanksDialog.close(); });
  function refreshCurrentRoute() {
    if (state.route === 'submit' && qA('#smSubmitForm')) {
      const section = qA('#examples');
      if (section) section.outerHTML = aExamples(ui.submitKind, state.data);
      return;
    }
    render();
  }
  window.NiuniuStarModules.bindInteractions({ root: view, slug: SLUG, getData: function () { return state.data; }, ui: ui, rerender: refreshCurrentRoute, toast: toast, openLightbox: openLightbox });
  const retryBox = document.getElementById('lyRetry');
  let refreshing = false;
  const photoIds = d => JSON.stringify(reflectionPhotos(d).map(p=>[p.id,p.image_url,p.tags,p.preview_url,p.thumb_url]));
  async function refreshStarData() {
    if (refreshing) return;
    refreshing = true;
    try {
      const res = await fetch('/api/cosmos/star/' + SLUG, {cache:'no-store', signal:AbortSignal.timeout(15000)});
      if (!res.ok) throw Error();
      const fresh = await res.json();
      if (!fresh?.star || fresh.star.slug !== SLUG) throw Error();
      const first = !state.realLoaded;
      const changed = !first && photoIds(state.data) !== photoIds(fresh);
      state.data = normalizeData(fresh);
      state.realLoaded = true;
      retryBox.hidden = true;
      if (first) {
        render();
        aResume();
      } else {
        updateLive(state.data);
        syncHomeLiveCard(state.data);
        if (changed || !lake.querySelector('.ly-tow-board')) homeGallery.start(state.data);
      }
    } catch {
      document.getElementById('lyRetryText').textContent = state.realLoaded ? '刷新失败，当前显示上次加载的内容。' : '鱼塘数据暂时无法获取，请检查网络。';
      retryBox.hidden = false;
    } finally { refreshing = false; }
  }
  retryBox.querySelector('button').onclick = refreshStarData;
  window.addEventListener('hashchange', () => {
    if (state.data) aRemember();
    if (lightboxDialog.open) lightboxDialog.close();
    state.route = parseRoute();
    render();
    if (state.data) aResume();
  });
  window.addEventListener('scroll', syncTopbar, {passive:true});
  state.route = parseRoute();
  if (readOnly) {
    view.addEventListener('submit', e => {e.preventDefault();e.stopImmediatePropagation()}, true);
  } else {
    setInterval(() => { if (!document.hidden) refreshStarData(); }, 60000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && state.route === 'archive') checkMemeAccess();
    });
  }
  refreshStarData();
  document.fonts && document.fonts.ready ? document.fonts.ready.then(function () { document.body.classList.remove('ly-font-pending'); document.body.classList.add('ly-font-ready'); }) : document.body.classList.add('ly-font-ready');
  window.addEventListener('beforeunload', function () { homeGallery.stop(); });
})();
