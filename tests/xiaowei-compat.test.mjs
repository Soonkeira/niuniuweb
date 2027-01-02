import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
const read = p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const app=read('stars/xiaowei/app.js'), frame=read('public/xiaowei-frame.html');
test('cover paths only use same-origin cache; reject untrusted hosts and credentials',()=>{
  const code=app.slice(app.indexOf('  const coverHosts='),app.indexOf('  function cover(v)'));
  const {coverPath}=vm.runInNewContext(code+'\n({coverPath})',{URL,location:{origin:'https://preview.example'}});
  assert.equal(coverPath('https://i1.hdslb.com/a.jpg'),'/api/bili-cover?url=https%3A%2F%2Fi1.hdslb.com%2Fa.jpg');
  assert.equal(coverPath('/uploads/wall.jpg'),'/uploads/wall.jpg');
  assert.equal(coverPath('https://i1.hdslb.com.evil.test/a.jpg'),'');
  assert.equal(coverPath('/api/bili-cover?url=https://evil.test/x'),'');
  assert.equal(coverPath('https://user:password@i1.hdslb.com/a.jpg'),'');
});
test('all four modes preserve the allowlisted frame URL; changed resources carry content hashes',()=>{
  assert.match(app,/legacy\/index\.html\?mode='\+mode\+'&v=20261221-xw5/);
  assert.match(read('server.mjs'),/xwFramePath \+ '\?mode=' \+ mode \+ '&v=20261221-xw5'/);
  assert.match(read('dev-preview.mjs'),/mode=\(cards\|cheer\|club\|wall\)&v=20261221-xw5/);
  for(const rel of ['stars/xiaowei/theme.js','stars/xiaowei/theme.css','stars/xiaowei/source-content.js','stars/xiaowei/photo-quality.js','stars/xiaowei/legacy/cloud-save.js','stars/xiaowei/legacy/app.js','stars/xiaowei/legacy/universe.js','stars/xiaowei/legacy/universe.css','stars/xiaowei/legacy/embed.css','stars/xiaowei/legacy/embed.js','stars/xiaowei/legacy/cozy-home.css','stars/xiaowei/legacy/cozy-home.js']){
    const hash=crypto.createHash('sha256').update(read(rel).replace(/\r\n/g, '\n')).digest('hex').slice(0,12);
    assert.ok(frame.includes('/'+rel+'?v='+hash),rel);
  }
  assert.doesNotMatch(frame,/legacy\/source-content\.js/);
  assert.doesNotMatch(app,/rel='prefetch'/);
});
test('clock/scene intervals are visibility protected; only actual clock modes use 1s timer',()=>{
 const a=read('stars/xiaowei/legacy/app.js');
 assert.match(a,/\['cards', 'club'\]\.includes\(clockMode\)/);
 assert.match(a,/setInterval\(\(\) => \{ if \(!document.hidden\) clock\(\); \}, 1000\)/);
 assert.match(a,/const syncScene = \(\) => \{\s*if \(document.hidden\) return/);
 assert.match(a,/visibilitychange', syncScene/);
});
test('note decorations escape authors and reject unverified or invalid cosmetics',()=>{
 const src=read('stars/xiaowei/legacy/universe.js');
 const code=src.slice(src.indexOf('  function noteAuthor('),src.indexOf('  function notes(items)'));
 const esc=v=>String(v).replaceAll('<','&lt;').replaceAll('>','&gt;');
 const render=vm.runInNewContext(code+'\nnoteAuthor',{esc});
 const n={nick:'<牛>',member_verified:1,cosmetics:[{category:'frame',item_id:'frame-bull-crown'},{category:'nickname',item_id:'nick-aurora'}]};
 assert.match(render(n),/xw-frame-bull-crown/);assert.match(render(n),/xw-nick-aurora/);assert.doesNotMatch(render(n),/<牛>/);
 assert.doesNotMatch(render({...n,member_verified:0}),/xw-frame|xw-nick/);
 assert.doesNotMatch(render({...n,cosmetics:[{category:'frame',item_id:'evil"'}]}),/evil/);
});
test('unified theme supports auto/light/dark cycle, frame sync, and avoids --xw-ink collision',()=>{
 const html=read('stars/xiaowei/index.html');
 const css=read('stars/xiaowei/theme.css');
 assert.match(html,/theme\.js\?v=__V_JS__/);
 assert.match(html,/theme\.css\?v=__V_CSS__/);
 assert.match(html,/id="themeToggle"/);
 assert.match(css,/prefers-color-scheme:\s*dark/);
 assert.match(css,/:root\[data-theme="dark"\]/);
 assert.doesNotMatch(css,/--xw-ink\s*:/);

 const store=new Map();
 const listeners={};
 const docEl={dataset:{},style:{}};
 const meta={name:'theme-color',content:''};
 const win={
   location:{origin:'https://preview.example'},
   parent:null,
   matchMedia:()=>({matches:false,addEventListener(){}}),
   localStorage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},
   addEventListener:(t,fn)=>{(listeners[t] ||= []).push(fn)},
   dispatchEvent:()=>{},
   CustomEvent:class{constructor(type,init){this.type=type;this.detail=init?.detail;}},
 };
 win.parent=win;
 const sandbox={
   window:win,
   localStorage:win.localStorage,
   location:win.location,
   CustomEvent:win.CustomEvent,
   document:{documentElement:docEl,body:{classList:{contains:()=>false}},head:{append(){}},querySelector:s=>s.includes('theme-color')?meta:null,querySelectorAll:()=>[]},
 };
 vm.runInNewContext(read('stars/xiaowei/theme.js'),sandbox);
 const api=win.XiaoweiTheme;
 assert.equal(api.getPref(),'auto');
 assert.equal(api.getResolved(),'light');
 assert.equal(docEl.dataset.theme,'light');

 // First cycle from auto (light system) switches immediately to dark, then light, then auto.
 assert.deepEqual({...api.cycle()},{pref:'dark',resolved:'dark'});
 assert.equal(store.get('xw.theme'),'dark');
 assert.equal(meta.content,'#120f13');
 assert.deepEqual({...api.cycle()},{pref:'light',resolved:'light'});
 assert.equal(store.get('xw.theme'),'light');
 assert.deepEqual({...api.cycle()},{pref:'auto',resolved:'light'});
 assert.equal(store.has('xw.theme'),false);

 // Reject cross-origin theme messages; accept same-origin messages.
 for(const fn of listeners.message||[]){
   fn({origin:'https://evil.example',data:{type:'xiaowei:theme',pref:'dark'}});
 }
 assert.equal(docEl.dataset.theme,'light');
 for(const fn of listeners.message||[]){
   fn({origin:'https://preview.example',data:{type:'xiaowei:theme',pref:'dark'}});
 }
 assert.equal(docEl.dataset.theme,'dark');
 assert.equal(store.has('xw.theme'),false);
});
test('lossless image loading avoids upscaled 1440w hero copies, GPU readback, and per-frame shadowBlur',()=>{
 const html=read('stars/xiaowei/index.html');
 const pq=read('stars/xiaowei/photo-quality.js');
 const css=read('stars/xiaowei/style.css');
 const legacyApp=read('stars/xiaowei/legacy/app.js');
 const legacyUni=read('stars/xiaowei/legacy/universe.js');
 assert.doesNotMatch(html,/-1440\.webp/);
 assert.doesNotMatch(pq,/-1440\.webp/);
 assert.match(pq,/\(!known\.has\(img\)&&!photo\(img\.getAttribute\('src'\)\)\)/);
 assert.match(pq,/clearTimeout\(resizeTimer\)/);
 assert.doesNotMatch(app,/getImageData\(/);
 assert.match(app,/thumb_url/);
 assert.match(app,/preview_url/);
 assert.match(app,/cover_thumb_url/);
 assert.doesNotMatch(css,/filter:brightness\(\.78\)/);
 assert.doesNotMatch(legacyApp,/pen\.shadowBlur/);
 assert.match(legacyUni,/thumb_url/);

 // Execute photo-quality hero/apply against real manifest to verify zero upscaling and full original availability.
 const win={location:{href:'https://preview.example/star/xiaowei',origin:'https://preview.example'},navigator:{},addEventListener(){}};
 const doc={readyState:'loading',addEventListener(){}};
 const sandbox={window:win,document:doc,location:win.location,navigator:win.navigator,URL,addEventListener(){},requestAnimationFrame:()=>{}};
 vm.runInNewContext(read('stars/xiaowei/photo-manifest.js'),sandbox);
 vm.runInNewContext(pq,sandbox);
 const api=win.XiaoweiPhotoQuality;
 const mkImg=(src='')=>{
   const attrs=new Map(src?[['src',src]]:[]);
   return {
     attrs,
     getAttribute:k=>attrs.get(k)??null,
     setAttribute:(k,v)=>attrs.set(k,String(v)),
     removeAttribute:k=>attrs.delete(k),
     hasAttribute:k=>attrs.has(k),
     closest:()=>null,
     get src(){return attrs.get('src')||'';},
     set src(v){attrs.set('src',String(v));},
     get srcset(){return attrs.get('srcset')||'';},
     set srcset(v){attrs.set('srcset',String(v));},
     get sizes(){return attrs.get('sizes')||'';},
     set sizes(v){attrs.set('sizes',String(v));},
   };
 };
 const heroWide=mkImg();
 api.hero(heroWide,'/stars/xiaowei/assets/frame-5.webp','52vw');
 assert.match(heroWide.srcset,/frame-5\.webp-960\.webp 960w/);
 assert.match(heroWide.srcset,/\/stars\/xiaowei\/assets\/frame-5\.webp 1156w/);
 assert.doesNotMatch(heroWide.srcset,/-1440\.webp/);
 const heroNarrowOrig=mkImg();
 api.hero(heroNarrowOrig,'/stars/xiaowei/assets/look-12.webp','35vw');
 assert.doesNotMatch(heroNarrowOrig.srcset,/-960\.webp|-1440\.webp/);
 assert.match(heroNarrowOrig.srcset,/\/stars\/xiaowei\/assets\/look-12\.webp 924w/);
 const cardImg=mkImg('/stars/xiaowei/assets/profile.webp');
 api.apply(cardImg);
 assert.match(cardImg.srcset,/profile\.webp-480\.webp 480w/);
 assert.match(cardImg.srcset,/\/stars\/xiaowei\/assets\/profile\.webp 1156w/);
 const hdImg=mkImg('/stars/xiaowei/assets/profile.webp');
 api.apply(hdImg,null,{hd:true});
 assert.equal(hdImg.srcset,'/stars/xiaowei/assets/profile.webp 1156w');
});
test('black-box QA fixes: XHS SVG icon, unified header/mobile layout, menu scroll lock, cheer contrast, and voice landmark',()=>{
 const html=read('stars/xiaowei/index.html');
 const css=read('stars/xiaowei/style.css');
 const menuCss=read('stars/xiaowei/fusion-menu.css');
 const embedCss=read('stars/xiaowei/legacy/embed.css');
 const voiceJs=read('stars/xiaowei/voice/module.js');
 assert.match(html,/aria-label="小红书">\s*<svg viewBox="0 0 24 24"/);
 assert.match(css,/html:has\(body\.opened\),html:has\(dialog\[open\]\)/);
 assert.match(css,/body:not\(\.home\):not\(\.fusion-cheer\)\.opened header/);
 assert.match(menuCss,/body\.fusion-cheer\.opened header\{color:#fff/);
 assert.match(menuCss,/body:not\(\.home\) header\{height:64px/);
 assert.match(menuCss,/#viewer img\{width:auto;height:auto;max-width:82vw;max-height:82dvh/);
 assert.match(embedCss,/html\[data-embed="cards"\] #collector \.stack \.backside strong/);
 assert.doesNotMatch(voiceJs,/createElement\('main'\)/);
});
test('club checkin "去抽小卡" navigates parent shell to #/cards in non-cards embed modes',()=>{
 const legacyApp=read('stars/xiaowei/legacy/app.js');
 assert.match(legacyApp,/embedMode\s*&&\s*embedMode\s*!==\s*'cards'\s*&&\s*parent\s*!==\s*window/);
 assert.match(legacyApp,/parent\.postMessage\(\s*\{\s*type:\s*'xiaowei:navigate',\s*route:\s*'cards'\s*\}\s*,\s*location\.origin\s*\)/);
});
test('dynamic wrapping containers reserve fixed heights to prevent layout bounce',()=>{
 const styleCss=read('stars/xiaowei/style.css');
 const menuCss=read('stars/xiaowei/fusion-menu.css');
 const cozyCss=read('stars/xiaowei/legacy/cozy-home.css');
 const embedCss=read('stars/xiaowei/legacy/embed.css');
 const voiceCss=read('stars/xiaowei/voice/style.css');
 // Clips title & meta fixed height + media 16/9 lock
 assert.match(menuCss,/\.video-title\{[^}]*height:/);
 assert.match(menuCss,/\.video-title h2\{[^}]*-webkit-line-clamp:\s*2/);
 assert.match(styleCss,/\.media\{[^}]*aspect-ratio:\s*16\s*\/\s*9/);
 // Cozy milk room message 2-line min-height
 assert.match(cozyCss,/#cozy-message[^{]*\{[^}]*min-height:\s*3em/);
 // Embedded milk modal, passport clock, card binder/forge fixed heights
 assert.match(embedCss,/#content10\s+#take10\[hidden\]\{[^}]*visibility:\s*hidden/);
 assert.match(embedCss,/#rule10\{[^}]*min-height:/);
 assert.match(embedCss,/#club\s+#clock[^{]*\{[^}]*white-space:\s*nowrap/);
 assert.match(embedCss,/#recipe13[^{]*\{[^}]*min-height:/);
 // Voice workshop dynamic status & dog-screen anti-bounce locks
 assert.match(voiceCss,/\.dog-screen\{[^}]*min-height:\s*112px/);
 assert.match(voiceCss,/#fxStatus[^{]*\{[^}]*min-height:/);
 assert.match(voiceCss,/\.match-meta\{[^}]*flex-wrap:\s*nowrap/);
});
test('rabbit-hole theater & moonlit meadow keep power guards, lossless loading, and full route coverage',()=>{
 const html=read('stars/xiaowei/index.html');
 const rsJs=read('stars/xiaowei/rabbit-stage.js');
 const rsCss=read('stars/xiaowei/rabbit-stage.css');
 assert.match(html,/rabbit-stage\.css\?v=__V_CSS__/);
 assert.match(html,/rabbit-stage\.js\?v=__V_JS__/);
 assert.doesNotMatch(html,/https?:\/\/[^"']+\.(js|css)/);
 // Power & visibility guards on both canvases
 assert.match(rsJs,/IntersectionObserver/);
 assert.match(rsJs,/document\.hidden/);
 assert.match(rsJs,/visibilitychange/);
 assert.match(rsJs,/cancelAnimationFrame/);
 // Twin white/black rabbit theme integration without --xw-ink collision
 assert.match(rsJs,/XiaoweiTheme\?\.setPref/);
 assert.match(rsJs,/xw:themechange/);
 assert.doesNotMatch(rsCss,/--xw-ink\s*:/);
 // All key sub-routes reachable from underground burrow
 for(const route of ['#/gallery','#/cards','#/dance','#/clips','#/club','#/voice','#/wall','#/cheer','#/archive','#/submit']){
   assert.ok(rsJs.includes(route),'missing route in burrow: '+route);
 }
 // Stacking pyramid, unified fixed navbar, hover menu & mobile WebView hardening regression locks
 assert.match(rsCss,/body\.home\s+#menu\s*\{[^}]*z-index:\s*55/);
 assert.match(rsCss,/body\.home\s+output[^{]*\{[^}]*z-index:\s*75/);
 assert.match(rsCss,/body\.home\s+aside\s*\{[^}]*position:\s*static/);
 assert.match(html,/<\/main>\s*<aside aria-label="社交平台">/);
 assert.match(rsCss,/body:not\(\.home\)\s+header[^{]*\{[^}]*transform:\s*none/);
 assert.match(rsCss,/--xwr-header-mobile:\s*#fcf7f9/);
 assert.match(rsCss,/--xwr-header-mobile:\s*#120d1c/);
 assert.match(rsCss,/--xwr-burrow-soil:\s*#f7ecf2/);
 assert.match(rsCss,/background:\s*var\(--xwr-header-mobile\)\s*!important/);
 assert.match(rsJs,/xwrBurrowCta/);
 assert.match(rsJs,/xwrScrollCue/);
 // First-screen integrated meadow & full-theater blank-area carrot drop hit zone
 assert.doesNotMatch(rsJs,/class="xwr-meadow-band"/);
 assert.match(rsJs,/class="xwr-meadow-canvas"[\s\S]*?<\/section>\s*<section class="xwr-burrow"/);
 assert.match(rsJs,/theater\.addEventListener\('click',\s*onTheaterClick\)/);
 assert.match(rsJs,/INTERACTIVE_SEL/);
 assert.match(rsCss,/\.xwr-meadow-canvas\s*\{[^}]*pointer-events:\s*none/);
 // Android / WeChat WebView tap-highlight suppression across main shell, theater, iframes, and voice shadow DOM
 assert.match(read('stars/xiaowei/theme.css'),/html\s*\{[^}]*-webkit-tap-highlight-color:\s*transparent/);
 assert.match(rsCss,/\.xwr-theater\s*\{[^}]*-webkit-tap-highlight-color:\s*transparent/);
 assert.match(rsCss,/\.xwr-theater\s*\{[^}]*touch-action:\s*manipulation/);
 assert.match(rsCss,/\.xwr-meadow-hit\s*\{[^}]*-webkit-tap-highlight-color:\s*transparent/);
 assert.match(rsCss,/\.xwr-meadow-hit\s*\{[^}]*touch-action:\s*manipulation/);
 assert.match(rsCss,/@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)\s*\{\s*\.xwr-theater,\s*\.xwr-meadow-hit\s*\{\s*cursor:\s*pointer;/);
 assert.match(read('stars/xiaowei/voice/style.css'),/:host\s*\{[^}]*-webkit-tap-highlight-color:\s*transparent/);
 // Physics regression: dropping 20 carrots across the screen must be eaten cleanly without overshoot deadlock
 {
   const listeners = new Map();
   const mkEl = (id = '', extra = {}) => {
     const map = new Map();
     const el = {
       id,
       clientWidth: 1440,
       clientHeight: 900,
       textContent: '',
       dataset: {},
       style: {},
       classList: { toggle(){}, add(){}, remove(){} },
       getBoundingClientRect: () => ({ left: 0, top: 0, width: 1440, height: 900, bottom: 900 }),
       addEventListener: (t, fn) => { const arr = map.get(t) || []; arr.push(fn); map.set(t, arr); },
       removeEventListener: (t, fn) => { const arr = map.get(t) || []; map.set(t, arr.filter((f) => f !== fn)); },
       dispatch: (t, evt) => { for (const fn of map.get(t) || []) fn(evt); },
       setAttribute(){},
       querySelector: () => null,
       querySelectorAll: () => [],
       ...extra,
     };
     listeners.set(id, el);
     return el;
   };
   const noop = () => {};
   const ctx2d = {
     setTransform: noop, clearRect: noop, save: noop, restore: noop, translate: noop,
     scale: noop, rotate: noop, beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop,
     arc: noop, ellipse: noop, fill: noop, stroke: noop, rect: noop, roundRect: noop,
     fillText: noop, measureText: (s) => ({ width: String(s).length * 10 }),
     createLinearGradient: () => ({ addColorStop: noop }),
   };
   const statusSpan = { textContent: '' };
   const theaterEl = mkEl('xwrTheater');
   const meadowCanvas = mkEl('xwrMeadowCanvas', { getContext: () => ctx2d });
   const starsCanvas = mkEl('xwrStars', { getContext: () => ctx2d });
   const statusBtn = mkEl('xwrMeadowStatus');
   const dropBtn = mkEl('xwrDropCarrot');
   const hostRoot = {
     querySelector: (sel) => ({
       '#xwrTheater': theaterEl,
       '#xwrMeadowCanvas': meadowCanvas,
       '#xwrStars': starsCanvas,
       '#xwrMeadowStatus': statusBtn,
       '#xwrMeadowStatus span': statusSpan,
       '#xwrDropCarrot': dropBtn,
     }[sel] || null),
     querySelectorAll: () => [],
   };
   let rafId = 0;
   const rafQueue = new Map();
   const win = {
     innerWidth: 1440,
     innerHeight: 900,
     devicePixelRatio: 1,
     matchMedia: () => ({ matches: false }),
     XiaoweiTheme: { getResolved: () => 'light', setPref: noop },
     addEventListener: noop,
     removeEventListener: noop,
     getSelection: () => '',
   };
   const sandbox = {
     window: win,
     document: { hidden: false, addEventListener: noop, removeEventListener: noop },
     localStorage: { getItem: () => null },
     performance: { now: () => 0 },
     requestAnimationFrame: (fn) => { const id = ++rafId; rafQueue.set(id, fn); return id; },
     cancelAnimationFrame: (id) => { rafQueue.delete(id); },
     setTimeout: () => 1,
     clearTimeout: noop,
     Image: class { decode() { return Promise.resolve(); } },
   };
   vm.runInNewContext(rsJs, sandbox);
   win.XiaoweiRabbitStage.mount(hostRoot, { library: {}, data: {}, esc: (s) => s, safe: (s) => s, renderCover: () => '', toast: noop, openLightbox: noop });
   // Click 20 blank spots spaced across the hero (including 35px-40px spacing that triggered overshoot ping-pong)
   for (let i = 0; i < 20; i++) {
     const cx = 140 + i * 60;
     theaterEl.dispatch('click', { clientX: cx, clientY: 220, target: { closest: () => null } });
   }
   // Step 600 animation frames (~10s at 60fps); all 20 carrots should be smoothly eaten
   for (let f = 1; f <= 600 && rafQueue.size; f++) {
     const batch = [...rafQueue.entries()];
     rafQueue.clear();
     for (const [, fn] of batch) fn(f * 16.6);
   }
   assert.equal(statusSpan.textContent, '已投喂 20 根胡萝卜 · 草坡小兔超开心');
   win.XiaoweiRabbitStage.unmount();
 }
 assert.match(read('stars/xiaowei/theme.js'),/isCheer\s*\?\s*'#1c1322'\s*:\s*resolved\s*===\s*'dark'\s*\?\s*'#120f13'\s*:\s*'#fcf7f9'/);
 assert.match(read('stars/xiaowei/voice/style.css'),/:host\(\[data-theme="dark"\]\)\{color-scheme:dark\}/);
 assert.match(rsCss,/body:not\(\.home\)\s+section\s*>\s*h1\s*\{[^}]*display:\s*block;[^}]*width:\s*fit-content;[^}]*margin-inline:\s*auto/);
 assert.match(rsCss,/body\.menu-hover\s+#menu\s*\{/);
 assert.match(app,/menuMode\s*=\s*pinned\s*\?\s*'pinned'\s*:\s*'hover'/);
 assert.match(app,/toggle\.addEventListener\('pointerenter'/);
});
test('fan wall supports fixed-height scrollable box, manual expand toggle, and windowed pagination',()=>{
 const uni=read('stars/xiaowei/legacy/universe.js');
 const embedCss=read('stars/xiaowei/legacy/embed.css');
 assert.match(uni,/const WALL_PAGE_SIZE\s*=\s*10/);
 assert.match(uni,/data-wall-expand/);
 assert.match(uni,/data-wall-page/);
 assert.match(embedCss,/\.wall-stage\{[^}]*overflow-y:\s*auto/);
 assert.match(embedCss,/\.wall-stage\.is-expanded\{[^}]*height:\s*auto/);
 assert.match(embedCss,/\.wall-pager\{/);
 // Execute wallPageWindow in sandbox across small & large page counts
 const fnSrc=uni.slice(uni.indexOf('  function wallPageWindow('),uni.indexOf('  function wallPager('));
 const wallPageWindow=vm.runInNewContext(fnSrc+'\nwallPageWindow');
 assert.deepEqual([...wallPageWindow(1,5)],[1,2,3,4,5]);
 assert.deepEqual([...wallPageWindow(1,12)],[1,2,'…',12]);
 assert.deepEqual([...wallPageWindow(6,12)],[1,'…',5,6,7,'…',12]);
 assert.deepEqual([...wallPageWindow(12,12)],[1,'…',11,12]);
});
test('cloud-save integration: reuses member-ui, rejects cross-origin member messages, degrades on 404, and isolates switched accounts',async()=>{
 const html=read('stars/xiaowei/index.html');
 const cloudCode=read('stars/xiaowei/legacy/cloud-save.js');
 assert.match(html,/\/assets\/member-ui\.js\?v=__V_MEMBER_UI_JS__/);
 assert.match(html,/id="memberBtn"/);
 assert.match(html,/id="memberLogout"/);
 assert.match(app,/window\.NNMemberUI\.openModal\('login'\)/);
 assert.match(app,/e\.origin!==location\.origin/);
 assert.match(read('stars/xiaowei/legacy/cozy-home.css'),/:not\(#xwCloudBar\)/);
 assert.ok(app.indexOf('let navigationId=0, activeFrame=null')>0 && app.indexOf('let navigationId=0, activeFrame=null')<app.indexOf('function broadcastMember'));

 const listeners={};
 const events=[];
 const store=new Map([['gemini.dates',JSON.stringify([20445])]]);
 let fetchHandler=async()=>({ok:false,status:404,json:async()=>({error:'not found'})});
 const mkEl=()=>({isConnected:true,dataset:{},innerHTML:'',textContent:'',hidden:true,className:'',firstElementChild:null,classList:{add(){},remove(){}},setAttribute(){},addEventListener(){},prepend(child){this.firstElementChild=child;},scrollIntoView(){}});
 const wonderland=mkEl(), notice=mkEl();
 const win={
   location:{origin:'https://preview.example',search:'?mode=cards',protocol:'https:'},
   parent:{postMessage(){}},
   XW:{get:(k,d)=>store.has(k)?JSON.parse(store.get(k)):d,signal:()=>undefined},
   addEventListener:(t,fn)=>{(listeners[t] ||= []).push(fn)},
 };
 const doc={
   readyState:'complete',
   getElementById:id=>id==='wonderland'?wonderland:id==='notice10'?notice:null,
   createElement:()=>mkEl(),
   dispatchEvent:e=>events.push(e),
   addEventListener(){},
 };
 const sandbox={
   window:win,parent:win.parent,document:doc,location:win.location,URLSearchParams,CustomEvent:class{constructor(type,init){this.type=type;this.detail=init?.detail;}},
   fetch:(...args)=>fetchHandler(...args),setTimeout:()=>0,clearTimeout(){},
 };
 vm.runInNewContext(cloudCode,sandbox);
 const api=win.XiaoweiCloud;
 assert.equal(api.status(),'guest');

 // Cross-origin message must be ignored
 for(const fn of listeners.message||[]) fn({origin:'https://evil.example',data:{type:'xiaowei:member',logged_in:true,member:{id:1,name:'evil'}}});
 assert.equal(api.status(),'guest');

 // Same-origin login against old backend (404) degrades gracefully to local mode
 for(const fn of listeners.message||[]) fn({origin:'https://preview.example',data:{type:'xiaowei:member',logged_in:true,member:{id:1,name:'alpha'}}});
 await new Promise(r=>setTimeout(r,10));
 assert.equal(api.status(),'unavailable');
 assert.equal(api.isActive(),false);

 // Old cosmos.mjs falls through unmatched /api/member/* to admin auth 401 -> must degrade to unavailable without refresh loop
 const posted=[];
 win.parent.postMessage=msg=>posted.push(msg);
 let saveCalls=0;
 fetchHandler=async(url)=>{
   if(String(url).includes('/api/member/xiaowei-save')){
     saveCalls++;
     return {ok:false,status:401,json:async()=>({error:'请先登录管理员账号'})};
   }
   return {ok:true,status:200,json:async()=>({logged_in:true,member:{id:99}})};
 };
 for(const fn of listeners.message||[]) fn({origin:'https://preview.example',data:{type:'xiaowei:member',logged_in:true,member:{id:99,name:'oldapi'}}});
 await new Promise(r=>setTimeout(r,10));
 assert.equal(api.status(),'unavailable');
 assert.equal(saveCalls,1);
 assert.equal(posted.some(m=>m?.type==='xiaowei:member-refresh'),false);
 // Repeated member broadcast for same account in unavailable state must not re-fetch
 for(const fn of listeners.message||[]) fn({origin:'https://preview.example',data:{type:'xiaowei:member',logged_in:true,member:{id:99,name:'oldapi'}}});
 await new Promise(r=>setTimeout(r,10));
 assert.equal(saveCalls,1);

 // Empty cloud save (revision 0) + existing local dates enters needs_choice
 fetchHandler=async()=>({ok:true,status:200,json:async()=>({memberId:2,revision:0,today:20446,todayKey:'2026-12-25',signed:false,streak:0,limit:0,left:0,totalCards:0,milkUsed:false,state:{dates:[],counts:Array(69).fill(0),used:{},pending:null,binder:{order:Array.from({length:69},(_,i)=>i+1),skin:0,pin:0,locks:[]},fridge:[],milkDay:-1,found:[],pats:0}})});
 for(const fn of listeners.message||[]) fn({origin:'https://preview.example',data:{type:'xiaowei:member',logged_in:true,member:{id:2,name:'beta'}}});
 await new Promise(r=>setTimeout(r,10));
 assert.equal(api.status(),'needs_choice');
 assert.equal(api.needsChoice(),true);

 // Switching to guest clears cloud snapshot immediately and marks accountChanged
 for(const fn of listeners.message||[]) fn({origin:'https://preview.example',data:{type:'xiaowei:member',logged_in:false,member:null}});
 assert.equal(api.status(),'guest');
 assert.equal(api.snapshot(),null);
 assert.equal(events.at(-1).detail.accountChanged,true);
});

test('cloud-save resets busy on 409 recovery and in-flight account switch, skips wall/cheer fetches, and folds UTC+9 usedToday',async()=>{
 const cloudCode=read('stars/xiaowei/legacy/cloud-save.js');
 const legacyApp=read('stars/xiaowei/legacy/app.js');
 const mkSnap=(memberId,revision,today=20446)=>({
   memberId,revision,today,todayKey:'2026-12-25',signed:false,streak:0,limit:0,left:0,totalCards:0,milkUsed:false,
   state:{dates:[],counts:Array(69).fill(0),used:{},pending:null,binder:{order:Array.from({length:69},(_,i)=>i+1),skin:0,pin:0,locks:[]},fridge:[],milkDay:-1,found:[],pats:0},
 });
 const bootCloud=({search='?mode=cards',storeEntries=[],fetchHandler,runTimers=false})=>{
   const listeners={};
   const store=new Map(storeEntries);
   const createdBars=[];
   const mkEl=()=>{
     const elListeners={};
     return {
       isConnected:true,dataset:{},innerHTML:'',textContent:'',hidden:true,className:'',firstElementChild:null,
       classList:{add(){},remove(){}},setAttribute(){},
       addEventListener(t,fn){(elListeners[t] ||= []).push(fn);},
       emit(t,ev){for(const fn of elListeners[t]||[]) fn(ev);},
       prepend(child){this.firstElementChild=child;},scrollIntoView(){},
     };
   };
   const wonderland=mkEl(), notice=mkEl();
   const win={
     location:{origin:'https://preview.example',search,protocol:'https:'},
     parent:{postMessage(){}},
     XW:{get:(k,d)=>store.has(k)?JSON.parse(store.get(k)):d,signal:()=>undefined},
     addEventListener:(t,fn)=>{(listeners[t] ||= []).push(fn)},
   };
   const doc={
     readyState:'complete',
     getElementById:id=>id==='wonderland'?wonderland:id==='notice10'?notice:null,
     createElement:()=>{const el=mkEl();createdBars.push(el);return el;},
     dispatchEvent(){},
     addEventListener(){},
   };
   const sandbox={
     window:win,parent:win.parent,document:doc,location:win.location,URLSearchParams,
     CustomEvent:class{constructor(type,init){this.type=type;this.detail=init?.detail;}},
     fetch:(...args)=>fetchHandler(...args),
     setTimeout:(fn)=>{if(runTimers)fn();return 0;},
     clearTimeout(){},
   };
   vm.runInNewContext(cloudCode,sandbox);
   return {
     api:win.XiaoweiCloud,
     sendMember:(data)=>{for(const fn of listeners.message||[]) fn({origin:'https://preview.example',data:{type:'xiaowei:member',...data}});},
     getBar:()=>createdBars[0]||null,
   };
 };

 // 1) 409 conflict triggers loadCloud() reload and must NOT leave busy wedged at true
 {
   let postCount=0, getCount=0;
   const {api,sendMember}=bootCloud({
     fetchHandler:async(url,opts={})=>{
       if((opts.method||'GET')==='GET'){
         getCount++;
         return {ok:true,status:200,json:async()=>mkSnap(10,getCount)};
       }
       postCount++;
       if(postCount===1) return {ok:false,status:409,json:async()=>({error:'状态已变更'})};
       return {ok:true,status:200,json:async()=>mkSnap(10,3)};
     },
   });
   sendMember({logged_in:true,member:{id:10,name:'alpha'}});
   await new Promise(r=>setTimeout(r,10));
   assert.equal(api.status(),'ready');
   assert.equal(api.snapshot().revision,1);

   const first=await api.act({action:'checkin'});
   assert.equal(first,null);
   await new Promise(r=>setTimeout(r,10));
   assert.equal(api.status(),'ready');
   assert.equal(api.snapshot().revision,2);

   const second=await api.act({action:'checkin'});
   assert.equal(postCount,2);
   assert.equal(second?.revision,3);
 }

 // 2) In-flight act() interrupted by account switch must NOT wedge busy for the new member
 {
   let releaseOldPost;
   const oldPostPromise=new Promise(r=>{releaseOldPost=r;});
   const postMembers=[];
   const {api,sendMember}=bootCloud({
     fetchHandler:async(url,opts={})=>{
       if((opts.method||'GET')==='GET'){
         return {ok:true,status:200,json:async()=>mkSnap(currentMember,1)};
       }
       const body=JSON.parse(opts.body||'{}');
       postMembers.push(body.memberId);
       if(body.memberId===10) return oldPostPromise;
       return {ok:true,status:200,json:async()=>mkSnap(20,2)};
     },
   });
   let currentMember=10;
   sendMember({logged_in:true,member:{id:10,name:'alpha'}});
   await new Promise(r=>setTimeout(r,10));
   assert.equal(api.snapshot().memberId,10);

   const inflight=api.act({action:'checkin'});
   currentMember=20;
   sendMember({logged_in:true,member:{id:20,name:'beta'}});
   await new Promise(r=>setTimeout(r,10));
   assert.equal(api.status(),'ready');
   assert.equal(api.snapshot().memberId,20);

   releaseOldPost({ok:true,status:200,json:async()=>mkSnap(10,2)});
   assert.equal(await inflight,null);

   const nextRes=await api.act({action:'pat'});
   assert.deepEqual(postMembers,[10,20]);
   assert.equal(nextRes?.memberId,20);
   assert.equal(nextRes?.revision,2);
 }

 // 3) wall and cheer embed modes must skip both bootProbe and /api/member/xiaowei-save fetches
 for(const mode of ['wall','cheer']){
   const urls=[];
   const {api,sendMember}=bootCloud({
     search:'?mode='+mode,
     runTimers:true,
     fetchHandler:async(url)=>{urls.push(String(url));return {ok:true,status:200,json:async()=>({})};},
   });
   sendMember({logged_in:true,member:{id:55,name:'viewer'}});
   await new Promise(r=>setTimeout(r,10));
   assert.deepEqual(urls,[],`embedMode=${mode} should not fetch cloud-save or member/me`);
   assert.equal(api.status(),'guest');
 }

 // 4) UTC+9 first-day legacy import folds serverToday + 1 dates AND used draws cleanly
 {
   let postedBody=null;
   const counts=Array(69).fill(0);
   counts[0]=2; counts[1]=1;
   const {api,sendMember,getBar}=bootCloud({
     storeEntries:[
       ['gemini.dates',JSON.stringify([20447])],
       ['gemini.secret13',JSON.stringify({counts,used:{20447:3}})],
     ],
     fetchHandler:async(url,opts={})=>{
       if((opts.method||'GET')==='GET') return {ok:true,status:200,json:async()=>mkSnap(30,0,20446)};
       postedBody=JSON.parse(opts.body||'{}');
       return {ok:true,status:200,json:async()=>mkSnap(30,1,20446)};
     },
   });
   sendMember({logged_in:true,member:{id:30,name:'tokyo'}});
   await new Promise(r=>setTimeout(r,10));
   assert.equal(api.status(),'needs_choice');
   getBar().emit('click',{target:{closest:()=>({dataset:{cloudAct:'import'},disabled:false})}});
   await new Promise(r=>setTimeout(r,10));
   assert.equal(postedBody?.action,'import');
   assert.deepEqual(postedBody?.legacy?.dates,[20446]);
   assert.deepEqual(postedBody?.legacy?.used,{'20446':3});
 }

 // 5) Logout error handling and legacy binder/scene guards
 assert.match(app,/ok=r\.ok;[\s\S]*退出登录失败，请稍后重试/);
 assert.match(legacyApp,/if \(scene === 4 && !found\.includes\(0\)\)[\s\S]*setScene\(autoScene\(\)\)/);
 assert.match(legacyApp,/\$\('#skin13'\)\.onclick = async \(\) => \{\s*if \(cloudGuard\(\)\) return;/);
 assert.match(legacyApp,/\$\('#pin13'\)\.onclick = async \(\) => \{\s*if \(cloudGuard\(\)\) return;/);
 assert.match(legacyApp,/\$\('#lock13'\)\.onclick = async \(\) => \{\s*if \(cloudGuard\(\)\) return;/);
});

test('rabbit-stage guards legacy slideshow timer, reuses subset font, lazy-loads wing/card images, and cleans up timers/rAF',()=>{
 const rsJs=read('stars/xiaowei/rabbit-stage.js');
 const rsCss=read('stars/xiaowei/rabbit-stage.css');
 // Legacy app.js schedule() must bail out when XiaoweiRabbitStage is active
 assert.match(app,/function schedule\(\)\{\s*clearTimeout\(timer\);\s*if\(window\.XiaoweiRabbitStage\)return;/);
 // Avoid 240KB Allura-Regular.ttf; reuse existing XW-Signature subset font
 assert.doesNotMatch(rsCss,/Allura-Regular\.ttf/);
 assert.doesNotMatch(rsCss,/XW-Allura/);
 assert.match(rsCss,/font-family:\s*'XW-Signature'/);
 // Lazy-load wing cards & room 2 card preview; avoid eager wing downloads and raw original slide preloads
 assert.doesNotMatch(rsJs,/class="xwr-wing-card[\s\S]{0,260}loading="eager"/);
 assert.match(rsJs,/class="xwr-wing-card[\s\S]{0,260}loading="lazy"/);
 assert.match(rsJs,/class="xwr-card-foil"[\s\S]{0,160}loading="lazy"/);
 assert.match(rsJs,/let slideReqId = 0/);
 assert.match(rsJs,/reqId !== slideReqId/);
 assert.doesNotMatch(rsJs,/pre\.src\s*=\s*asset\(item\.file\)/);
 // Cleanup flip timers on unmount and cancel rAF on document.hidden
 assert.match(rsJs,/clearTimeout\(flipTimer1\)/);
 assert.match(rsJs,/clearTimeout\(flipTimer2\)/);
 assert.match(rsJs,/cancelAnimationFrame\(starRaf\);\s*starRaf = 0;/);
 assert.match(rsJs,/cancelAnimationFrame\(meadowRaf\);\s*meadowRaf = 0;/);
});

test('cloud-saved activities show non-blocking login reminders across header, home, submit, wall, and legacy dialogs',async()=>{
 const html=read('stars/xiaowei/index.html');
 const rsJs=read('stars/xiaowei/rabbit-stage.js');
 const cloudCode=read('stars/xiaowei/legacy/cloud-save.js');
 const legacyApp=read('stars/xiaowei/legacy/app.js');
 const universeJs=read('stars/xiaowei/legacy/universe.js');

 // 1) Header login pill, home burrow rooms 02/04/06, and #/submit banner reuse NNMemberUI without custom auth
 assert.match(html,/id="headerMemberBtn"/);
 assert.match(app,/headerMemberBtn=\$\('#headerMemberBtn'\)/);
 assert.match(app,/id="submitMemberTip"/);
 assert.match(app,/openLogin' in d/);
 assert.match(rsJs,/id="xwrRoomCloudCards"/);
 assert.match(rsJs,/id="xwrRoomCloudClub"/);
 assert.match(rsJs,/id="xwrRoomCloudWall"/);
 assert.match(rsJs,/updateMember/);

 // 2) Legacy dialogs & collector hint render inline cloud tips and refresh open passport on cloud change
 assert.match(legacyApp,/cloudTip\('签到护照'\)/);
 assert.match(legacyApp,/cloudTip\('秘密发现册'\)/);
 assert.match(legacyApp,/cloudTip\('豆奶便利店'\)/);
 assert.match(legacyApp,/cloudTip\('69 款小卡与卡册'\)/);
 assert.match(legacyApp,/deckCloudTip\.id = 'deckCloudTip'/);
 assert.match(legacyApp,/if \(box\.open && \$\('#heading'\)\.textContent === 'My Passport'\) passport\(false\);/);

 // 3) #/wall passively listens to same-origin xiaowei:member without fetching /api/member/*
 assert.match(universeJs,/id="wallMemberTip"/);
 assert.match(universeJs,/e\.origin !== location\.origin/);
 assert.match(universeJs,/e\.data\?\.type !== 'xiaowei:member'/);
 assert.match(universeJs,/type: 'xiaowei:open-login'/);
 assert.doesNotMatch(universeJs,/\/api\/member\//);

 // 4) XiaoweiCloud.renderInlineTip covers guest/choice/ready/unavailable/error, escapes names, mounts club inline tip, and delegates clicks cleanly
 const listeners={};
 const docClickListeners=[];
 const posted=[];
 const clubAnchor={appended:[],append(child){this.appended.push(child);}};
 const mkEl=()=>{
   const elListeners={};
   return {
     id:'',isConnected:true,dataset:{},innerHTML:'',textContent:'',hidden:true,className:'',firstElementChild:null,
     classList:{add(){},remove(){}},setAttribute(){},
     addEventListener(t,fn){(elListeners[t] ||= []).push(fn);},
     contains(){return false;},
     prepend(child){this.firstElementChild=child;},scrollIntoView(){},
   };
 };
 const wonderland=mkEl(), notice=mkEl();
 let clubTipEl=null;
 let fetchHandler=async()=>({ok:false,status:404,json:async()=>({error:'not found'})});
 const win={
   location:{origin:'https://preview.example',search:'?mode=club',protocol:'https:'},
   parent:{postMessage:msg=>posted.push(msg)},
   XW:{get:(k,d)=>d,signal:()=>undefined},
   addEventListener:(t,fn)=>{(listeners[t] ||= []).push(fn)},
 };
 const doc={
   readyState:'complete',
   getElementById:id=>id==='wonderland'?wonderland:id==='notice10'?notice:id==='clubInlineCloudTip'?clubTipEl:null,
   querySelector:sel=>sel==='.cozy-legacy-title'?clubAnchor:null,
   createElement:()=>{const el=mkEl();return el;},
   dispatchEvent(){},
   addEventListener(t,fn){if(t==='click')docClickListeners.push(fn);},
 };
 const sandbox={
   window:win,parent:win.parent,document:doc,location:win.location,URLSearchParams,
   CustomEvent:class{constructor(type,init){this.type=type;this.detail=init?.detail;}},
   fetch:(...args)=>fetchHandler(...args),setTimeout:()=>0,clearTimeout(){},
 };
 vm.runInNewContext(cloudCode,sandbox);
 const api=win.XiaoweiCloud;

 // Guest state renders login button and mounts club inline tip inside .cozy-legacy-title
 const guestHtml=api.renderInlineTip('豆奶便利店');
 assert.match(guestHtml,/data-state="guest"/);
 assert.match(guestHtml,/data-cloud-act="login"/);
 assert.equal(clubAnchor.appended.length,1);
 clubTipEl=clubAnchor.appended[0];
 assert.equal(clubTipEl.id,'clubInlineCloudTip');
 assert.match(clubTipEl.innerHTML,/豆奶便利店、秘密发现册与签到护照/);
 assert.match(clubTipEl.innerHTML,/data-cloud-act="login"/);

 // Delegated click on inline login button posts xiaowei:open-login once
 for(const fn of docClickListeners) fn({target:{closest:()=>({dataset:{cloudAct:'login'},disabled:false})}});
 assert.deepEqual(posted.map(m=>({...m})),[{type:'xiaowei:open-login'}]);

 // Ready state escapes member name and drops login prompt
 fetchHandler=async()=>({ok:true,status:200,json:async()=>({memberId:7,revision:2,today:20446,todayKey:'2026-12-28',signed:true,streak:1,limit:7,left:7,totalCards:1,milkUsed:false,state:{dates:[20446],counts:Array(69).fill(0),used:{},pending:null,binder:{order:Array.from({length:69},(_,i)=>i+1),skin:0,pin:0,locks:[]},fridge:[],milkDay:-1,found:[],pats:0}})});
 for(const fn of listeners.message||[]) fn({origin:'https://preview.example',data:{type:'xiaowei:member',logged_in:true,member:{id:7,name:'<img src=x>'}}});
 await new Promise(r=>setTimeout(r,10));
 const readyHtml=api.renderInlineTip('签到护照');
 assert.match(readyHtml,/data-state="ready"/);
 assert.match(readyHtml,/&lt;img src=x&gt;/);
 assert.doesNotMatch(readyHtml,/data-cloud-act="login"/);
 assert.match(clubTipEl.innerHTML,/data-state="ready"/);

 // Unavailable state hides login CTA cleanly
 fetchHandler=async()=>({ok:false,status:404,json:async()=>({error:'not found'})});
 for(const fn of listeners.message||[]) fn({origin:'https://preview.example',data:{type:'xiaowei:member',logged_in:true,member:{id:8,name:'fallback'}}});
 await new Promise(r=>setTimeout(r,10));
 const unavailHtml=api.renderInlineTip('秘密发现册');
 assert.match(unavailHtml,/data-state="unavailable"/);
 assert.doesNotMatch(unavailHtml,/data-cloud-act="login"/);

 // 5) XiaoweiRabbitStage renders guest vs logged-in cloud hints and updates live via updateMember()
 {
   const escFn=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
   const slots={cards:{innerHTML:''},club:{innerHTML:''},wall:{innerHTML:''}};
   const rsWin={
     innerWidth:1440,innerHeight:900,devicePixelRatio:1,
     matchMedia:()=>({matches:true}),
     XiaoweiTheme:{getResolved:()=>'light',setPref(){}},
     addEventListener(){},removeEventListener(){},
     requestAnimationFrame:()=>1,cancelAnimationFrame(){},
   };
   const rsDoc={hidden:false,addEventListener(){},removeEventListener(){}};
   vm.runInNewContext(rsJs,{
     window:rsWin,document:rsDoc,localStorage:{getItem:()=>null},
     setTimeout:()=>0,clearTimeout(){},
     requestAnimationFrame:()=>1,cancelAnimationFrame(){},
     Image:class{},
   });
   const stage=rsWin.XiaoweiRabbitStage;
   const baseCtx={data:{clips:[],notes:[]},library:{},esc:escFn,safe:u=>u,renderCover:()=>'',toast(){},openLightbox(){}};
   const guestHome=stage.renderHome({...baseCtx,member:{logged_in:false,member:null},memberName:'水友'});
   assert.match(guestHome,/data-cloud-room="cards" data-logged="0"/);
   assert.match(guestHome,/data-cloud-room="club" data-logged="0"/);
   assert.match(guestHome,/data-cloud-room="wall" data-logged="0"/);
   assert.match(guestHome,/data-open-login/);
   const mockRoot={
     querySelector:sel=>({'#xwrRoomCloudCards':slots.cards,'#xwrRoomCloudClub':slots.club,'#xwrRoomCloudWall':slots.wall}[sel]||null),
     querySelectorAll:()=>[],
   };
   stage.mount(mockRoot,{...baseCtx,member:{logged_in:false,member:null},memberName:'水友'});
   stage.updateMember({...baseCtx,member:{logged_in:true,member:{id:999}},memberName:'<b>豆奶测试号</b>'});
   assert.match(slots.cards.innerHTML,/data-logged="1"/);
   assert.match(slots.cards.innerHTML,/&lt;b&gt;豆奶测试号&lt;\/b&gt;/);
   assert.doesNotMatch(slots.cards.innerHTML,/data-open-login/);
   assert.match(slots.club.innerHTML,/data-logged="1"/);
   assert.match(slots.wall.innerHTML,/data-logged="1"/);
   stage.updateMember({...baseCtx,member:{logged_in:false,member:null},memberName:'水友'});
   assert.match(slots.cards.innerHTML,/data-logged="0"/);
   assert.match(slots.cards.innerHTML,/data-open-login/);
   stage.unmount();
 }

 // 6) QA layout regression locks: arch-centered wing hint and embedMode-aware mobile pet anchoring + wall form avoidance
 const rsCss=read('stars/xiaowei/rabbit-stage.css');
 assert.match(rsCss,/\.xwr-wing-hint\s*\{[^}]*left:\s*50%[^}]*white-space:\s*nowrap/);
 assert.match(legacyApp,/const embeddedPet = Boolean\(embedMode \|\| document\.documentElement\.dataset\.embed\)/);
 assert.match(legacyApp,/\.form-panel :is\(h3,p\),\.wall-member-tip/);
});

test('new-year 2027 splash & card honors UTC+8 2026-12-31..2027-01-03 window, localStorage cache-once, and auto-retire',async()=>{
  const snippet=app.slice(
    app.indexOf('  const NEW_YEAR_2027_ENABLED ='),
    app.indexOf("  document.addEventListener('visibilitychange',syncNewYearVisibility);"),
  );
  assert.match(app,/const r=await fetch\('\/api\/cosmos\/star\/xiaowei',\{cache:'no-store'[\s\S]{0,80}syncServerClock\(r\);/);

  const makeStorage=(initial={},opts={})=>{
    const map=new Map(Object.entries(initial));
    return {
      getItem:(k)=>{if(opts.throwGet)throw new Error('storage disabled');return map.has(k)?map.get(k):null;},
      setItem:(k,v)=>{if(opts.throwSet)throw new Error('storage disabled');map.set(k,String(v));},
      removeItem:(k)=>{map.delete(k);},
      _map:map,
    };
  };

  const makeHarness=(opts={})=>{
    const {
      hostname='nncm.top',
      search='',
      localStore=makeStorage(),
      sessionStore=makeStorage(),
      hidden=false,
    }=opts;
    let perfNow=1000, refreshes=0, destroys=0, activeDialog=null;
    const timers=[], mountCalls=[], appended=[];
    const fakeDocument={
      hidden,
      createElement:()=>{
        const host={
          isConnected:false,
          shadowRoot:{querySelector:(sel)=>sel==='dialog[open]'?activeDialog:null},
          remove(){host.isConnected=false;},
        };
        return host;
      },
      body:{append:(el)=>{el.isConnected=true;appended.push(el);}},
    };
    const fakeMod={
      mountNewYear:(host,cssV,auto)=>{
        mountCalls.push({host,cssV,auto});
        return {destroy(){destroys++;}};
      },
    };
    const ctx={
      location:{hostname,search},
      URLSearchParams,
      Date,
      Number,
      Math,
      Boolean,
      encodeURIComponent,
      cssVersion:'test-v',
      document:fakeDocument,
      performance:{now:()=>perfNow},
      localStorage:localStore,
      sessionStorage:sessionStore,
      route:'home',
      refresh:()=>{refreshes++;},
      setTimeout:(fn,ms)=>{const id=timers.length+1;timers.push({id,fn,ms,cleared:false});return id;},
      clearTimeout:(id)=>{const t=timers.find(x=>x.id===id);if(t)t.cleared=true;},
      __loadMod:()=>Promise.resolve(fakeMod),
    };
    const patchedSnippet=snippet.replace(
      "import('/stars/xiaowei/new-year-2027.js?v='+encodeURIComponent(cssVersion))",
      '__loadMod()',
    );
    const api=vm.runInNewContext(
      patchedSnippet+'\n({NEW_YEAR_2027_START_MS,NEW_YEAR_2027_END_MS,NEW_YEAR_SEEN_KEY,serverNowMs,isNewYearActive,hasSeenNewYearSplash,syncServerClock,scheduleNewYearHome,clearNewYearTimer,mountNewYearHome,unmountNewYearHome,retireNewYearHome,syncNewYearVisibility,getHost:()=>newYearHost})',
      ctx,
    );
    return {
      ...api,
      document:fakeDocument,
      localStore,
      sessionStore,
      setPerf:(v)=>{perfNow=v;},
      setOpenDialog:(d)=>{activeDialog=d;},
      getMountCalls:()=>mountCalls,
      getDestroys:()=>destroys,
      getRefreshes:()=>refreshes,
      getTimers:()=>timers,
      fakeResp:(dateHeader)=>({headers:{get:(k)=>k.toLowerCase()==='date'?dateHeader:null}}),
      flush:()=>new Promise(r=>setImmediate(r)),
    };
  };

  // 1) Exact UTC+8 window: [2026-12-31 00:00:00+08:00, 2027-01-04 00:00:00+08:00)
  const prod=makeHarness({hostname:'nncm.top',search:'?newyear=1'});
  assert.equal(prod.NEW_YEAR_2027_START_MS,Date.UTC(2026,11,30,16,0,0));
  assert.equal(prod.NEW_YEAR_2027_END_MS,Date.UTC(2027,0,3,16,0,0));
  // Fail-closed before server Date arrives; non-loopback ?newyear=1 cannot bypass gate
  assert.equal(prod.serverNowMs(),null);
  assert.equal(prod.isNewYearActive(),false);

  // 1 second before midnight UTC+8 (2026-12-30 15:59:59 GMT): stays closed & schedules rollover timer
  prod.syncServerClock(prod.fakeResp('Wed, 30 Dec 2026 15:59:59 GMT'));
  assert.equal(prod.isNewYearActive(),false);
  assert.equal(prod.getHost(),null);
  assert.equal(prod.getTimers().length,1);
  assert.equal(prod.getTimers()[0].ms,1050);

  // Monotonic clock advances 1s to exact 2026-12-31 00:00:00 UTC+8 -> timer fires, unlocks, auto-opens & caches in localStorage
  prod.setPerf(2000);
  assert.equal(prod.isNewYearActive(),true);
  prod.getTimers()[0].fn();
  await prod.flush();
  assert.equal(prod.getMountCalls().length,1);
  assert.equal(prod.getMountCalls()[0].auto,true);
  assert.equal(prod.localStore.getItem('xiaowei.newYear.2027'),'1');

  // 2) Subsequent visit / new session reads localStorage cache -> does NOT auto-open, still mounts replay entry
  const revisit=makeHarness({localStore:prod.localStore,sessionStore:makeStorage()});
  revisit.syncServerClock(revisit.fakeResp('Sat, 02 Jan 2027 09:30:00 GMT'));
  await revisit.flush();
  assert.equal(revisit.isNewYearActive(),true);
  assert.equal(revisit.getMountCalls().length,1);
  assert.equal(revisit.getMountCalls()[0].auto,false);

  // Clearing localStorage cache allows auto-open once again within the active window
  revisit.localStore.removeItem('xiaowei.newYear.2027');
  const cleared=makeHarness({localStore:revisit.localStore,sessionStore:makeStorage()});
  cleared.syncServerClock(cleared.fakeResp('Sat, 02 Jan 2027 09:31:00 GMT'));
  await cleared.flush();
  assert.equal(cleared.getMountCalls().length,1);
  assert.equal(cleared.getMountCalls()[0].auto,true);
  assert.equal(cleared.localStore.getItem('xiaowei.newYear.2027'),'1');

  // 3) Restricted localStorage throws -> falls back to sessionStorage / in-memory without crashing
  const restrictedSession=makeStorage();
  const restricted=makeHarness({
    localStore:makeStorage({},{throwGet:true,throwSet:true}),
    sessionStore:restrictedSession,
  });
  restricted.syncServerClock(restricted.fakeResp('Sat, 02 Jan 2027 10:00:00 GMT'));
  await restricted.flush();
  assert.equal(restricted.getMountCalls().length,1);
  assert.equal(restricted.getMountCalls()[0].auto,true);
  assert.equal(restrictedSession.getItem('xiaowei.newYear.2027'),'1');
  restricted.unmountNewYearHome();
  restricted.mountNewYearHome();
  await restricted.flush();
  assert.equal(restricted.getMountCalls().length,2);
  assert.equal(restricted.getMountCalls()[1].auto,false);

  // 4) Background tab does not import or prematurely write localStorage until visible
  const bgStore=makeStorage();
  const bg=makeHarness({localStore:bgStore,hidden:true});
  bg.syncServerClock(bg.fakeResp('Sat, 02 Jan 2027 10:00:00 GMT'));
  await bg.flush();
  assert.equal(bg.getMountCalls().length,0);
  assert.equal(bgStore.getItem('xiaowei.newYear.2027'),null);
  bg.document.hidden=false;
  bg.syncNewYearVisibility();
  await bg.flush();
  assert.equal(bg.getMountCalls().length,1);
  assert.equal(bg.getMountCalls()[0].auto,true);
  assert.equal(bgStore.getItem('xiaowei.newYear.2027'),'1');

  // 5) End boundary: active at 2027-01-03 23:59:59+08:00 (15:59:59 GMT), auto-retires at 2027-01-04 00:00:00+08:00 (16:00:00 GMT)
  const ending=makeHarness({localStore:makeStorage({'xiaowei.newYear.2027':'1'})});
  ending.syncServerClock(ending.fakeResp('Sun, 03 Jan 2027 15:59:59 GMT'));
  await ending.flush();
  assert.equal(ending.isNewYearActive(),true);
  assert.equal(ending.getMountCalls().length,1);
  assert.equal(ending.getMountCalls()[0].auto,false);
  const endTimer=ending.getTimers().at(-1);
  assert.ok(endTimer && !endTimer.cleared,'end rollover timer scheduled');
  assert.equal(endTimer.ms,1050);
  // Advance 1s to 2027-01-04 00:00:00+08:00 with no dialog open -> unmounts immediately, schedules no new timer
  ending.setPerf(2000);
  assert.equal(ending.isNewYearActive(),false);
  const timerCountBeforeEnd=ending.getTimers().length;
  endTimer.fn();
  assert.equal(ending.getHost(),null);
  assert.equal(ending.getDestroys(),1);
  assert.equal(ending.getTimers().length,timerCountBeforeEnd);

  // 6) Crossing end boundary while a dialog is open preserves dialog until close, then retires
  const reading=makeHarness({localStore:makeStorage({'xiaowei.newYear.2027':'1'})});
  const closeListeners=[];
  const mockDialog={
    dataset:{},
    addEventListener:(type,fn)=>{if(type==='close')closeListeners.push(fn);},
  };
  reading.syncServerClock(reading.fakeResp('Sun, 03 Jan 2027 15:59:59 GMT'));
  await reading.flush();
  reading.setOpenDialog(mockDialog);
  reading.setPerf(2000);
  reading.getTimers().at(-1).fn();
  assert.notEqual(reading.getHost(),null,'keeps open dialog intact past midnight');
  assert.equal(reading.getDestroys(),0);
  assert.equal(closeListeners.length,1);
  // Simulate user closing the dialog
  reading.setOpenDialog(null);
  closeListeners[0]();
  reading.getTimers().at(-1).fn();
  assert.equal(reading.getHost(),null);
  assert.equal(reading.getDestroys(),1);

  // 7) Direct sync at or after 2027-01-04 00:00:00+08:00: stays closed, no import, no timer, no extra refresh on visibility
  const expired=makeHarness();
  expired.syncServerClock(expired.fakeResp('Sun, 03 Jan 2027 16:00:00 GMT'));
  await expired.flush();
  assert.equal(expired.isNewYearActive(),false);
  assert.equal(expired.getHost(),null);
  assert.equal(expired.getMountCalls().length,0);
  assert.equal(expired.getTimers().length,0);
  expired.syncNewYearVisibility();
  assert.equal(expired.getRefreshes(),0);
  assert.equal(expired.getTimers().length,0);

  // 8) Loopback preview (?newyear=1 on 127.0.0.1) still works outside the date window for local dev
  const local=makeHarness({hostname:'127.0.0.1',search:'?newyear=1'});
  assert.equal(local.isNewYearActive(),true);

  // Verify dynamic import uses cssVersion (star-dir cache buster), hashed assets exist, and hardening guards hold
  assert.match(app,/import\('\/stars\/xiaowei\/new-year-2027\.js\?v='\+encodeURIComponent\(cssVersion\)\)/);
  assert.match(app,/localStorage\.getItem\(NEW_YEAR_SEEN_KEY\)/);
  assert.match(app,/localStorage\.setItem\(NEW_YEAR_SEEN_KEY,'1'\)/);
  const nyJs=read('stars/xiaowei/new-year-2027.js');
  const mAudio=nyJs.match(/"new-year-2027\.mp3":\s*"([^"]+)"/);
  assert.ok(mAudio,'new-year-2027.mp3 hashed mapping exists');
  assert.ok(fs.existsSync(new URL('../stars/xiaowei/assets/new-year/'+mAudio[1],import.meta.url)),'mapped audio file exists');
  const mDesktop=nyJs.match(/'(opening-desktop-[0-9a-f]{12}\.mp4)'/);
  const mMobile=nyJs.match(/'(opening-mobile-[0-9a-f]{12}\.mp4)'/);
  assert.ok(mDesktop && mMobile,'hashed desktop and mobile opening MP4s referenced');
  for(const [label,name,maxBytes] of [['desktop',mDesktop[1],2*1024*1024],['mobile',mMobile[1],1024*1024]]){
    const fileUrl=new URL('../stars/xiaowei/assets/new-year/'+name,import.meta.url);
    assert.ok(fs.existsSync(fileUrl),label+' MP4 exists on disk: '+name);
    const stat=fs.statSync(fileUrl);
    assert.ok(stat.size>0 && stat.size<=maxBytes,label+' MP4 stays within 2C4G budget: '+stat.size);
  }
  assert.match(read('stars/xiaowei/assets/new-year/hanzi-writer-data-license.txt'),/^ARPHIC PUBLIC LICENSE\r?\n/);
  assert.equal((nyJs.match(/xwr-invite-writing/g)||[]).length,1,'xwr-invite-writing SVG is deduplicated');
  assert.match(nyJs,/const cleanXmlText\s*=\s*value\s*=>\s*String\(value\s*\?\?\s*''\)\.replace\(\/\[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\uFFFE\\uFFFF\]\/g,\s*''\)/);
  assert.match(nyJs,/if\s*\(changed && dialog\.classList\.contains\('reading'\)\)\s*\{\s*leave\(true\);\s*return;\s*\}/);
  assert.match(nyJs,/if\(document\.hidden\)\{cancelPrepare\(\);clearStallTimer\(\);/);
  assert.match(nyJs,/const XWR_SIGN_START = 7020;/);
  assert.match(nyJs,/const XWR_FINALE_AT = XWR_SIGN_START \+ XWR_SIGN_DUR;/);
  assert.match(nyJs,/xwr-intro-finish/);
  assert.match(nyJs,/xwr-entry-bunny/);
  assert.match(nyJs,/xwr-rabbit-awake/);
});

test('new-year 2027 letter shows bound Huya nickname while preserving unbound member and guest behavior',async()=>{
  const nyJs=read('stars/xiaowei/new-year-2027.js');
  const winListeners={};
  const docListeners={};
  let memberState={loaded:true,ok:true,logged_in:false,member:null};

  const makeClassList=()=>{
    const set=new Set();
    return {
      add:(...cls)=>cls.forEach(c=>set.add(c)),
      remove:(...cls)=>cls.forEach(c=>set.delete(c)),
      toggle:(c,force)=>{const on=force===undefined?!set.has(c):Boolean(force);if(on)set.add(c);else set.delete(c);return on;},
      contains:(c)=>set.has(c),
    };
  };
  const makeNode=(tag='div')=>{
    const attrs=new Map();
    const listeners={};
    const node={
      tagName:tag.toUpperCase(),
      className:'',
      classList:makeClassList(),
      hidden:false,
      disabled:false,
      value:'',
      innerHTML:'',
      textContent:'',
      dataset:{},
      style:{setProperty(){},removeProperty(){}},
      attrs,
      setAttribute:(k,v)=>attrs.set(k,String(v)),
      getAttribute:(k)=>attrs.get(k)??null,
      removeAttribute:(k)=>attrs.delete(k),
      hasAttribute:(k)=>attrs.has(k),
      addEventListener:(t,fn)=>{(listeners[t]||=[]).push(fn);},
      removeEventListener:(t,fn)=>{if(listeners[t])listeners[t]=listeners[t].filter(x=>x!==fn);},
      dispatch:(t,ev={})=>{(listeners[t]||[]).forEach(fn=>fn(ev));},
      insertAdjacentHTML(){},
      append(){},
      remove(){},
      focus(){},
      getBoundingClientRect:()=>({width:400,height:500}),
      querySelector:()=>null,
      querySelectorAll:()=>[],
    };
    return node;
  };
  const makeDialog=()=>{
    const d=makeNode('dialog');
    const els={
      'input':makeNode('input'),
      '.xwr-greeting':Object.assign(makeNode('div'),{hidden:true}),
      '.xwr-greeting strong':makeNode('strong'),
      '.xwr-to':makeNode('g'),
      '.xwr-field-ink':makeNode('i'),
      '.xwr-address':Object.assign(makeNode('label'),{hidden:true}),
      '.xwr-loading':makeNode('div'),
      '.xwr-listen':Object.assign(makeNode('button'),{disabled:true}),
      '.xwr-silent':Object.assign(makeNode('button'),{disabled:true}),
      '.xwr-replay':Object.assign(makeNode('button'),{hidden:true}),
      '.xwr-enter':makeNode('button'),
      '.xwr-save':makeNode('button'),
      '.xwr-art':makeNode('div'),
    };
    els['.xwr-address'].querySelector=sel=>sel==='input'?els['input']:null;
    d.open=false;
    d.showModal=()=>{d.open=true;};
    d.close=()=>{d.open=false;d.onclose?.({target:d});};
    d.querySelector=sel=>els[sel]||null;
    d.querySelectorAll=sel=>sel==='.xwr-listen,.xwr-silent'?[els['.xwr-listen'],els['.xwr-silent']]:[];
    d._els=els;
    return d;
  };

  let createdLink=null, entryBtn=null, activeDialog=null;
  const shadowRoot={
    append:(...items)=>{
      for(const it of items){
        if(it?.tagName==='LINK')createdLink=it;
        if(it?.className==='xwr-newyear-entry')entryBtn=it;
        if(it?.tagName==='DIALOG')activeDialog=it;
      }
    },
    querySelector:()=>null,
  };
  const host={
    dataset:{},
    style:{setProperty(){}},
    attachShadow:()=>shadowRoot,
    remove(){},
  };
  const svgPath=()=>({
    setAttribute(){},
    getTotalLength:()=>24,
    getPointAtLength:(pos)=>({x:pos,y:10}),
  });
  const win={
    matchMedia:()=>({matches:true}),
    NNMemberUI:{getState:()=>memberState,ready:async()=>memberState},
    addEventListener:(t,fn)=>{(winListeners[t]||=[]).push(fn);},
    removeEventListener:(t,fn)=>{if(winListeners[t])winListeners[t]=winListeners[t].filter(x=>x!==fn);},
    requestIdleCallback:undefined,
    cancelIdleCallback:undefined,
  };
  const doc={
    hidden:false,
    documentElement:{dataset:{theme:'light'}},
    createElement:(tag)=>{
      if(tag==='dialog')return makeDialog();
      return makeNode(tag);
    },
    createElementNS:()=>svgPath(),
    querySelector:()=>null,
    addEventListener:(t,fn)=>{(docListeners[t]||=[]).push(fn);},
    removeEventListener:(t,fn)=>{if(docListeners[t])docListeners[t]=docListeners[t].filter(x=>x!==fn);},
  };
  class FakeAudio{
    pause(){}
    load(){}
    play(){return Promise.resolve();}
    removeAttribute(){}
  }
  const modSrc=nyJs.replace(/export\s+function\s+mountNewYear/,'function mountNewYear')+'\nmountNewYear';
  const mountNewYear=vm.runInNewContext(modSrc,{
    window:win,
    document:doc,
    matchMedia:win.matchMedia,
    Audio:FakeAudio,
    fetch:async()=>({ok:true,json:async()=>({})}),
    setTimeout:()=>1,
    clearTimeout(){},
    setInterval:()=>1,
    clearInterval(){},
    requestAnimationFrame:()=>1,
    cancelAnimationFrame(){},
    performance:{now:()=>0},
    encodeURIComponent,
    HTMLDialogElement:function(){},
  });

  const emitMember=(next)=>{
    memberState=next;
    for(const fn of winListeners['nn-member-change']||[])fn({detail:next});
  };
  const ctrl=mountNewYear(host,'testv',false);
  createdLink.dispatch('load');

  // 1) Guest: defaults to 豆奶 and keeps input box visible
  entryBtn.dispatch('click');
  assert.equal(activeDialog.open,true);
  assert.equal(activeDialog._els['.xwr-greeting strong'].getAttribute('aria-label'),'豆奶');
  assert.equal(activeDialog._els['.xwr-to'].getAttribute('aria-label'),'致 豆奶');
  assert.equal(activeDialog._els['.xwr-address'].hidden,false);

  // Guest manual input updates greeting live
  activeDialog._els['input'].value='小西瓜';
  activeDialog._els['input'].oninput();
  assert.equal(activeDialog._els['.xwr-greeting strong'].getAttribute('aria-label'),'小西瓜');
  assert.equal(activeDialog._els['.xwr-to'].getAttribute('aria-label'),'致 小西瓜');

  // 2) Logged-in + Huya-bound: shows huya_nick (not numeric huya_uid) and hides input box
  emitMember({
    loaded:true,ok:true,logged_in:true,
    member:{id:11,username:'xg_user',display_name:'西瓜账号',huya_uid:'123456789',huya_nick:'小西瓜'},
  });
  assert.equal(activeDialog._els['.xwr-greeting strong'].getAttribute('aria-label'),'小西瓜');
  assert.equal(activeDialog._els['.xwr-to'].getAttribute('aria-label'),'致 小西瓜');
  assert.equal(activeDialog._els['.xwr-address'].hidden,true);

  // 3) Logged-in + Huya-bound with empty huya_nick: falls back to display_name before huya_uid
  emitMember({
    loaded:true,ok:true,logged_in:true,
    member:{id:12,username:'xg_user2',display_name:'西瓜二号',huya_uid:'987654321',huya_nick:''},
  });
  assert.equal(activeDialog._els['.xwr-greeting strong'].getAttribute('aria-label'),'西瓜二号');
  assert.equal(activeDialog._els['.xwr-to'].getAttribute('aria-label'),'致 西瓜二号');
  assert.equal(activeDialog._els['.xwr-address'].hidden,true);

  // 4) Logged-in + NOT bound to Huya: stays 豆奶 with visible empty input box
  emitMember({
    loaded:true,ok:true,logged_in:true,
    member:{id:13,username:'unbound_u',display_name:'未绑水友',huya_uid:null,huya_nick:''},
  });
  assert.equal(activeDialog._els['.xwr-greeting strong'].getAttribute('aria-label'),'豆奶');
  assert.equal(activeDialog._els['.xwr-to'].getAttribute('aria-label'),'致 豆奶');
  assert.equal(activeDialog._els['.xwr-address'].hidden,false);
  assert.equal(activeDialog._els['input'].value,'');

  // 5) Logout back to guest: clears bound state and keeps input box visible
  emitMember({loaded:true,ok:true,logged_in:false,member:null});
  assert.equal(activeDialog._els['.xwr-greeting strong'].getAttribute('aria-label'),'豆奶');
  assert.equal(activeDialog._els['.xwr-address'].hidden,false);

  // 6) Close and reopen directly as an already logged-in + Huya-bound member
  activeDialog.close();
  memberState={
    loaded:true,ok:true,logged_in:true,
    member:{id:14,username:'reopen_u',display_name:'重开水友',huya_uid:'555666777',huya_nick:'唯唯豆奶'},
  };
  entryBtn.dispatch('click');
  assert.equal(activeDialog.open,true);
  assert.equal(activeDialog._els['.xwr-greeting strong'].getAttribute('aria-label'),'唯唯豆奶');
  assert.equal(activeDialog._els['.xwr-to'].getAttribute('aria-label'),'致 唯唯豆奶');
  assert.equal(activeDialog._els['.xwr-address'].hidden,true);

  ctrl.destroy();
});

test('desktop pet showcase (#/pet), menu/home entry points, and web pet reminders stay cohesive and zero-external-script',async ()=>{
 const html=read('stars/xiaowei/index.html');
 const rsJs=read('stars/xiaowei/rabbit-stage.js');
 const rsCss=read('stars/xiaowei/rabbit-stage.css');
 const petJs=read('stars/xiaowei/pet-download.js');
 const petCss=read('stars/xiaowei/pet-download.css');
 const legacyApp=read('stars/xiaowei/legacy/app.js');
 const cozyJs=read('stars/xiaowei/legacy/cozy-home.js');

 // 1) Header nav, sidebar menu route, aliases, and lazy module loader
 assert.match(html,/<a href="#\/pet">桌面宠物<\/a>/);
 assert.match(app,/pet:\['桌面宠物','Desktop Pet'/);
 assert.match(app,/import\('\/stars\/xiaowei\/pet-download\.js\?v='\+encodeURIComponent\(cssVersion\)\)/);
 assert.match(app,/desktop:'pet',download:'pet','pet-download':'pet'/);
 assert.match(rsCss,/\.xwr-header-nav a\[href="#\/pet"\]/);

 // 2) Home hero CTA & Room 04 Ruanruan desktop pet entry points (with mobile desktop-only label)
 assert.match(rsJs,/class="xwr-btn xwr-btn-pet" href="#\/pet"/);
 assert.match(rsJs,/class="xwr-pet-label-mob">桌面宠物 · 仅电脑</);
 assert.match(rsJs,/class="xwr-chip xwr-chip-pet" href="#\/pet"/);
 assert.match(rsCss,/\.xwr-pet-label-mob\s*\{\s*display:\s*none;\s*\}/);

 // 3) Web pet (#petMenu, #club petLaunch) and cozy-home reminders navigate parent shell to #/pet
 assert.match(legacyApp,/id="petDesktopLink"/);
 assert.match(legacyApp,/id="petDesktopBtn"/);
 assert.match(legacyApp,/parent\.postMessage\(\{\s*type:\s*'xiaowei:navigate',\s*route:\s*'pet'\s*\},\s*location\.origin\)/);
 assert.match(cozyJs,/data-open-pet/);
 assert.match(cozyJs,/parent\.postMessage\(\{type:'xiaowei:navigate',route:'pet'\},location\.origin\)/);

 // 4) Permanent Lanzou Cloud folder URL, code 0609, all 4 packages, zero external scripts/rAF, mobile dialog CSS guards
 assert.match(petJs,/https:\/\/wwaxl\.lanzouc\.com\/b01jtsfssf/);
 assert.match(petJs,/LANZOU_CODE\s*=\s*'0609'/);
 assert.match(petJs,/macOS-AppleSilicon\.dmg/);
 assert.match(petJs,/macOS-Intel\.dmg/);
 assert.match(petJs,/Windows-x64-setup\.exe/);
 assert.match(petJs,/Windows-x64-portable\.zip/);
 assert.doesNotMatch(petJs,/v\d+\.\d+\.\d+/);
 assert.doesNotMatch(rsJs,/桌面版\s*v\d+/);
 assert.doesNotMatch(petJs,/requestAnimationFrame|cdn\.|unpkg\.com|jsdelivr/);
 assert.doesNotMatch(petJs,/<aside\b/i,'avoid bare <aside> hidden by global body:not(.home) aside rule');
 assert.doesNotMatch(petCss,/--xw-ink\s*:/);
 const petBackdrop=petCss.match(/\.xwp-mobile-dialog::backdrop\s*\{[^}]*\}/);
 assert.ok(petBackdrop,'mobile dialog backdrop rule present');
 assert.doesNotMatch(petBackdrop[0],/backdrop-filter/);
 assert.match(petCss,/\.xwp-mobile-dialog\s+button\s*\{[^}]*position:\s*static/);

 // 5) Runtime mobile vs desktop detection & download button validation (incl. iPadOS touch UA)
 const runPetMount=({ua,platform='',maxTouchPoints=0})=>{
   let copied='';
   const toasts=[];
   let clickHandler=null;
   const dialog={open:false,showModal(){this.open=true;},close(){this.open=false;}};
   const dialogTitle={textContent:''};
   const dialogDesc={textContent:''};
   const host={
     innerHTML:'',
     querySelector(sel){
       if(sel==='#xwpMobileDialog')return this.innerHTML.includes('id="xwpMobileDialog"')?dialog:null;
       if(sel==='#xwpMobileDialogTitle')return dialogTitle;
       if(sel==='#xwpMobileDialogDesc')return dialogDesc;
       return null;
     },
     querySelectorAll(){return [];},
     addEventListener(t,fn){if(t==='click')clickHandler=fn;},
     removeEventListener(){clickHandler=null;},
     replaceChildren(){this.innerHTML='';},
   };
   const sandbox={
     window:{},
     location:{origin:'https://nncm.top',pathname:'/star/xiaowei'},
     navigator:{userAgent:ua,platform,maxTouchPoints,clipboard:{writeText:async(t)=>{copied=String(t);}}},
     document:{
       head:{append(){}},
       querySelector:()=>({}),
       createElement:()=>({rel:'',dataset:{},href:''}),
     },
     setTimeout:()=>0,
     clearTimeout(){},
   };
   const modSrc=petJs.replace(/export\s+function\s+mountPetDownload/,'function mountPetDownload')+'\nmountPetDownload';
   const mountFn=vm.runInNewContext(modSrc,sandbox);
   const handle=mountFn(host,'testv',{toast:(m)=>toasts.push(m)});
   return {host,dialog,dialogTitle,dialogDesc,toasts,getCopied:()=>copied,click:(ev)=>clickHandler?.(ev),destroy:()=>handle.destroy()};
 };

 // Mobile iPhone: shows banner, hides false Windows highlight, swaps hero CTA, intercepts card download with dialog
 {
   const m=runPetMount({ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148'});
   assert.match(m.host.innerHTML,/class="xwp-mobile-banner"/);
   assert.match(m.host.innerHTML,/id="xwpMobileDialog"/);
   assert.doesNotMatch(m.host.innerHTML,/is-recommended/);
   let prevented=false;
   const openEl={dataset:{xwpPkg:'macOS · Apple Silicon',xwpFmt:'.dmg'}};
   m.click({
     target:{closest:(sel)=>sel==='[data-xwp-open]'?openEl:null},
     preventDefault(){prevented=true;},
   });
   assert.equal(prevented,true,'mobile intercepts direct Lanzou card click');
   assert.equal(m.dialog.open,true,'mobile opens desktop-only confirmation dialog');
   assert.match(m.dialogTitle.textContent,/macOS · Apple Silicon/);
   assert.match(m.dialogDesc.textContent,/\.dmg/);

   // Clicking copy-link inside dialog copies shareable PC URL + code and closes dialog
   m.click({
     target:{closest:(sel)=>sel==='[data-xwp-copy-link]'?{}:null},
     preventDefault(){},
   });
   await new Promise((r)=>setTimeout(r,5));
   assert.equal(m.dialog.open,false);
   assert.match(m.getCopied(),/https:\/\/nncm\.top\/star\/xiaowei#\/pet/);
   assert.match(m.getCopied(),/0609/);
   m.destroy();
 }

 // iPadOS desktop-mode UA (Macintosh + maxTouchPoints=5) is also detected as mobile
 {
   const ipad=runPetMount({ua:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',platform:'MacIntel',maxTouchPoints:5});
   assert.match(ipad.host.innerHTML,/class="xwp-mobile-banner"/);
   assert.doesNotMatch(ipad.host.innerHTML,/is-recommended/);
   ipad.destroy();
 }

 // Desktop Windows: no mobile banner/dialog, keeps recommended highlight and direct Lanzou click
 {
   const pc=runPetMount({ua:'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',platform:'Win32',maxTouchPoints:0});
   assert.doesNotMatch(pc.host.innerHTML,/class="xwp-mobile-banner"/);
   assert.doesNotMatch(pc.host.innerHTML,/id="xwpMobileDialog"/);
   assert.match(pc.host.innerHTML,/is-recommended/);
   let prevented=false;
   pc.click({
     target:{closest:(sel)=>sel==='[data-xwp-open]'?{dataset:{}}:null},
     preventDefault(){prevented=true;},
   });
   assert.equal(prevented,false,'desktop allows direct Lanzou download link');
   pc.destroy();
 }
});

test('homepage intro video has dual non-auto-popup entries, hashed lightweight assets, and on-demand playback teardown',()=>{
 const rsJs=read('stars/xiaowei/rabbit-stage.js');
 const rsCss=read('stars/xiaowei/rabbit-stage.css');

 // 1) Hashed MP4 & WebP cover assets exist and stay within 2C4G budget
 const mVid=rsJs.match(/video:\s*'(intro-film-[0-9a-f]{12}\.mp4)'/);
 const mCov=rsJs.match(/cover:\s*'(intro-cover-[0-9a-f]{12}\.webp)'/);
 assert.ok(mVid && mCov,'content-hashed intro film and cover referenced');
 const vidStat=fs.statSync(new URL('../stars/xiaowei/assets/'+mVid[1],import.meta.url));
 const covStat=fs.statSync(new URL('../stars/xiaowei/assets/'+mCov[1],import.meta.url));
 assert.ok(vidStat.size>0 && vidStat.size<=6*1024*1024,'intro MP4 within 6MB on-demand streaming cap: '+vidStat.size);
 assert.ok(covStat.size>0 && covStat.size<=250*1024,'intro WebP cover within 250KB cap: '+covStat.size);

 // 2) No backdrop-filter on dialog::backdrop, and dialog button overrides global style.css fixed positioning
 const backdropRule=rsCss.match(/\.xwr-intro-dialog::backdrop\s*\{[^}]*\}/);
 assert.ok(backdropRule,'dialog backdrop rule present');
 assert.doesNotMatch(backdropRule[0],/backdrop-filter/);
 assert.match(rsCss,/\.xwr-intro-dialog\s+button\s*\{[^}]*position:\s*static/);

 // 3) Runtime mount check: zero auto-popup, zero initial <video>, click mounts metadata-only player, hidden pauses, unmount tears down
 const escFn=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const docListeners={};
 const winListeners={};
 let createdVideo=null;
 const makeEl=(tag)=>{
   const attrs={};
   const listeners={};
   const children=[];
   const el={
     tagName:tag.toUpperCase(),
     className:'',
     children,
     open:false,
     paused:false,
     loadCount:0,
     playCount:0,
     pauseCount:0,
     innerHTML:'',
     setAttribute(k,v){attrs[k]=String(v);if(k==='open')this.open=true;},
     removeAttribute(k){delete attrs[k];if(k==='open')this.open=false;},
     getAttribute(k){return attrs[k]??null;},
     appendChild(c){children.push(c);return c;},
     addEventListener(t,fn){(listeners[t]||=[]).push(fn);},
     removeEventListener(t,fn){if(listeners[t])listeners[t]=listeners[t].filter(x=>x!==fn);},
     dispatch(t,ev={}){(listeners[t]||[]).forEach(fn=>fn(ev));},
     querySelectorAll(sel){return sel==='source'?children.filter(c=>c.tagName==='SOURCE'):[];},
     querySelector(){return null;},
     remove(){},
     showModal(){this.open=true;},
     close(){this.open=false;this.dispatch('close');},
     play(){this.playCount++;this.paused=false;return Promise.resolve();},
     pause(){this.pauseCount++;this.paused=true;},
     load(){this.loadCount++;},
   };
   if(tag==='video')createdVideo=el;
   return el;
 };
 const rsDoc={
   hidden:false,
   createElement:makeEl,
   addEventListener:(t,fn)=>{(docListeners[t]||=[]).push(fn);},
   removeEventListener:(t,fn)=>{if(docListeners[t])docListeners[t]=docListeners[t].filter(x=>x!==fn);},
 };
 const rsWin={
   innerWidth:1440,innerHeight:900,devicePixelRatio:1,
   matchMedia:()=>({matches:true}),
   XiaoweiTheme:{getResolved:()=>'light',setPref(){}},
   addEventListener:(t,fn)=>{(winListeners[t]||=[]).push(fn);},
   removeEventListener:(t,fn)=>{if(winListeners[t])winListeners[t]=winListeners[t].filter(x=>x!==fn);},
   requestAnimationFrame:()=>1,cancelAnimationFrame(){},
 };
 vm.runInNewContext(rsJs,{
   window:rsWin,document:rsDoc,localStorage:{getItem:()=>null},
   setTimeout:()=>0,clearTimeout(){},
   requestAnimationFrame:()=>1,cancelAnimationFrame(){},
   Image:class{},
 });
 const stage=rsWin.XiaoweiRabbitStage;
 const baseCtx={data:{clips:[],notes:[]},library:{},esc:escFn,safe:u=>u,renderCover:()=>'',toast(){},openLightbox(){},member:{logged_in:false,member:null},memberName:'水友'};
 const html=stage.renderHome(baseCtx);

 assert.match(html,/id="xwrIntroBtn"[^>]*data-open-intro/);
 assert.match(html,/class="xwr-room xwr-span-12 xwr-intro-banner"/);
 assert.match(html,new RegExp(mCov[1].replace('.','\\.')));
 assert.doesNotMatch(html,/<video\b/i,'no <video> preloaded in initial homepage HTML');

 const dialogEl=makeEl('dialog');
 const stageEl=makeEl('div');
 const closeEl=makeEl('button');
 const heroBtn=makeEl('button');
 const bannerBtn=makeEl('button');
 const mockRoot={
   querySelector:sel=>({'#xwrIntroDialog':dialogEl,'#xwrIntroStage':stageEl,'#xwrIntroClose':closeEl}[sel]||null),
   querySelectorAll:sel=>sel==='[data-open-intro]'?[heroBtn,bannerBtn]:[],
 };
 stage.mount(mockRoot,baseCtx);
 assert.equal(dialogEl.open,false,'does not auto-open intro dialog on mount');
 assert.equal(createdVideo,null,'does not create video element before user click');

 // User clicks entry -> opens dialog, mounts on-demand metadata video, starts play
 heroBtn.dispatch('click');
 assert.equal(dialogEl.open,true,'opens intro dialog on user click');
 assert.ok(createdVideo,'creates video on click');
 assert.equal(createdVideo.preload,'metadata');
 assert.equal(createdVideo.playCount,1);
 assert.match(createdVideo.children[0].src,new RegExp(mVid[1].replace('.','\\.')));

 // Tab hidden -> pauses video cleanly
 rsDoc.hidden=true;
 (docListeners.visibilitychange||[]).forEach(fn=>fn());
 assert.equal(createdVideo.pauseCount,1,'pauses video when document becomes hidden');

 // Source-level network error (non-bubbling in HTML5) -> renders retry UI
 createdVideo.children[0].dispatch('error');
 assert.match(stageEl.innerHTML,/data-retry-intro/,'source error renders retry UI');

 // Re-open and unmount -> closes dialog and unloads video decoder
 createdVideo=null;
 heroBtn.dispatch('click');
 assert.ok(createdVideo);
 stage.unmount();
 assert.equal(dialogEl.open,false,'closes dialog on unmount');
 assert.ok(createdVideo.loadCount>=1,'unloads media source on teardown');
});
