/* Xiaowei · Ruanruan Desktop Pet Showcase Module (#/pet)
   On-demand same-origin module — zero external scripts, zero background rAF burn.
   Permanent Lanzou Cloud folder link keeps website updates decoupled from installer releases. */

const LANZOU_FOLDER_URL = 'https://wwaxl.lanzouc.com/b01jtsfssf';
const LANZOU_CODE = '0609';

const asset = (name) => '/stars/xiaowei/assets/' + name;
const thumbUrl = (name) =>
  window.XiaoweiPhotoQuality ? window.XiaoweiPhotoQuality.thumb(asset(name)) : asset(name);

const SVG = {
  download:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M4 19h16"/></svg>',
  copy:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"/></svg>',
  apple:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 3.5c-.9 1.1-2.2 1.8-3.4 1.7-.1-1.3.5-2.6 1.4-3.4C14.3.9 15.6.3 16.7.2c.1 1.3-.4 2.5-1.3 3.3Z"/><path d="M19.8 16.5c-.5 1.1-1.1 2.1-1.9 3-.9 1.1-1.9 2.2-3.2 2.2-1.2 0-1.6-.7-3-.7s-1.9.7-3.1.7c-1.3 0-2.3-1.2-3.2-2.3-1.8-2.4-3-6.5-1.3-9.5.9-1.5 2.4-2.5 4.1-2.5 1.3 0 2.5.9 3.2.9.7 0 2.1-1.1 3.6-.9.6 0 2.4.2 3.5 1.9-3.1 1.8-2.6 5.9.3 7.2Z"/></svg>',
  windows:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5 10.5 4.5v7H3v-6Zm9.5-1.2L21 3v8.5h-8.5V4.3ZM3 13h7.5v7L3 18.8V13Zm9.5 0H21v8.2l-8.5-1.2V13Z"/></svg>',
  layers:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z"/><path d="m3 12.8 9 4.8 9-4.8"/><path d="m3 17.4 9 4.8 9-4.8"/></svg>',
  sparkle:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 14.2 9.8 21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z"/></svg>',
  keyboard:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="2.8"/><path d="M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M7.5 14h9"/></svg>',
  bell:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4.5 1.8 6 2.5 6.8H4c.7-.8 2.5-2.3 2.5-6.8Z"/><path d="M9.8 20a2.4 2.4 0 0 0 4.4 0"/></svg>',
  mic:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21m-3.5 0h7"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5.5c0 4.7 3 8.4 7 9.5 4-1.1 7-4.8 7-9.5V6l-7-3Z"/><path d="m9.2 12.2 2 2 3.8-4.2"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  monitor:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="2.2"/><path d="M8.5 20h7M12 16.5V20"/></svg>',
  close:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};

const FORMS = {
  companion: {
    label: '默认陪伴',
    img: 'ruanruan-idle.webp',
    alt: '默认陪伴形态的软软',
    bubble: '在呢在呢，软软一直守在屏幕角落陪着你 ♡',
    patImg: 'ruanruan-yawn.webp',
    patBubbles: [
      '呼噜呼噜～摸摸头最舒服啦 ♡',
      '记得喝口温水，别一直盯着屏幕哦',
      '小唯开播的时候，我会第一时间叫你！',
    ],
  },
  sunflower: {
    label: '小黄花限定',
    img: 'ruanruan-birthday.webp',
    alt: '戴着小黄花的软软',
    bubble: '戴上小黄花啦！今天有 5 种专属待机动作 🌻',
    patImg: 'ruanruan-letter.webp',
    patBubbles: [
      '小黄花戴歪了吗？帮我扶一扶～',
      '0609 是小唯的生日，也是提取码哦 🌻',
      '今天也很努力呢，奖励你一条小鱼干！',
    ],
  },
  typing: {
    label: '打字拍爪',
    img: 'ruanruan-sleep.webp',
    alt: '打字模式下的软软',
    bubble: '点下面键帽试试：敲键盘时我会跟着拍爪爪！',
    patImg: 'ruanruan-idle.webp',
    patBubbles: [
      '哒哒哒！左爪右爪跟上你的打字节奏啦～',
      '打字模式只感应匿名键区，绝不记录输入内容',
      '码字辛苦啦，番茄钟到点我来提醒你伸懒腰！',
    ],
  },
};

const PACKAGES = [
  {
    id: 'mac-arm',
    osGroup: 'mac',
    icon: SVG.apple,
    name: 'macOS · Apple Silicon',
    sub: 'M1 / M2 / M3 / M4 芯片 Mac',
    defaultTag: '新款 Mac 推荐',
    desc: '原生 Apple Silicon 架构，透明渲染丝滑省电。支持多桌面常驻与全屏应用自动退让。',
    file: '文件名含 macOS-AppleSilicon.dmg',
    format: '.dmg',
    hint: '双击打开，拖进 Applications 即可',
  },
  {
    id: 'mac-intel',
    osGroup: 'mac-intel',
    icon: SVG.apple,
    name: 'macOS · Intel 老款兼容版',
    sub: '2012–2020 Intel 处理器 · macOS 10.15+',
    defaultTag: '老款 Mac 专用',
    desc: '专门为老款 Intel Mac 做了图像、样式与系统接口向下兼容，无需升级最新系统也能流畅养软软。',
    file: '文件名含 macOS-Intel.dmg',
    format: '.dmg',
    hint: '适配 Catalina 10.15 及以上全部 Intel Mac',
  },
  {
    id: 'win-setup',
    osGroup: 'win',
    icon: SVG.windows,
    name: 'Windows 64位 · 标准安装版',
    sub: 'Windows 10 / 11（64 位）',
    defaultTag: 'Windows 推荐',
    desc: '简体中文向导一键安装，支持开始菜单快捷方式、开机自启与覆盖升级自动保留全部进度。',
    file: '文件名含 Windows-x64-setup.exe',
    format: '.exe',
    hint: '双击一路下一步完成安装',
  },
  {
    id: 'win-portable',
    osGroup: 'win-portable',
    icon: SVG.windows,
    name: 'Windows 64位 · 免安装便携版',
    sub: 'Windows 10 / 11 绿色免装',
    defaultTag: '解压即用',
    desc: '无需管理员安装流程，解压后双击 Ruanruan Pet.exe 即可召唤软软，适合公司电脑或随身携带。',
    file: '文件名含 Windows-x64-portable.zip',
    format: '.zip',
    hint: '解压后直接运行 Ruanruan Pet.exe',
  },
];

const FEATURES = [
  {
    icon: SVG.layers,
    title: '桌面置顶 · 全屏自动退让',
    desc: '平时安静浮在窗口上方陪你学习办公；打开全屏游戏或全屏看剧时自动退让，绝不遮挡画面。',
  },
  {
    icon: SVG.sparkle,
    title: '多形态透明原生待机动画',
    desc: '覆盖默认陪伴、小黄花限定与打字拍爪三种形态，包含打哈欠、揉脸、打盹、挥爪与摇尾巴等丰富动作。',
  },
  {
    icon: SVG.keyboard,
    title: '敲键盘 · 拍爪实时联动',
    desc: '开启打字模式后随键鼠节拍拍动小肉垫；仅监听匿名键区位置，不读取、不上传任何输入内容。',
  },
  {
    icon: SVG.bell,
    title: '小唯开播与健康番茄钟',
    desc: '内置 31461014 虎牙开播提醒、喝水提醒、伸懒腰提醒与 25/5 番茄钟，专注休息两不误。',
  },
  {
    icon: SVG.mic,
    title: '小唯定制语音陪伴',
    desc: '摸摸头、喂小鱼干、开播召集、早安晚安与 2027 跨年彩蛋语音随心开关，音量独立可调。',
  },
  {
    icon: SVG.shield,
    title: '本机隐私 · 覆盖升级无忧',
    desc: '零账号绑定、零云端上传，亲密度、小鱼干与明信片全部存在本机目录，以后覆盖安装自动继承。',
  },
];

function detectPlatform() {
  const ua = String(navigator.userAgent || '').toLowerCase();
  const plat = String(navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
  const maxTouch = Number(navigator.maxTouchPoints || 0);
  const isIpadDesktopUa = (plat.includes('mac') || ua.includes('macintosh')) && maxTouch > 1;
  const isMobile = /iphone|ipad|ipod|android|mobile|harmonyos|webos|blackberry/.test(ua) || isIpadDesktopUa;
  if (isMobile) {
    return {
      kind: 'mobile',
      recId: null,
      label: '当前为手机 / 平板访问：软软桌面宠物仅支持 macOS 与 Windows 电脑安装，建议复制链接发到电脑下载，或先去豆奶小屋玩网页版软软',
    };
  }
  if (plat.includes('win') || ua.includes('windows')) {
    return {
      kind: 'win',
      recId: 'win-setup',
      label: '已识别为 Windows 电脑，推荐下载「Windows 64位 · 标准安装版」',
    };
  }
  if (plat.includes('mac') || ua.includes('mac os')) {
    return {
      kind: 'mac',
      recId: 'mac-arm',
      label: '已识别为 Mac 电脑：M1–M4 选 Apple Silicon 版，2012–2020 老款选 Intel 兼容版',
    };
  }
  return {
    kind: 'other',
    recId: 'win-setup',
    label: '支持 macOS（M 芯片 / Intel 老款）与 Windows 10/11 64 位电脑',
  };
}

function buildPcShareText() {
  const pageUrl = `${location.origin}${location.pathname}#/pet`;
  return `软软桌面宠物（macOS / Windows 电脑版）\n介绍与下载页：${pageUrl}\n蓝奏云直链：${LANZOU_FOLDER_URL}（提取码：${LANZOU_CODE}）`;
}

function ensureStylesheet(cssVersion) {
  const existing = document.querySelector('link[data-xwp-css]');
  if (existing) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.dataset.xwpCss = '1';
  link.href = '/stars/xiaowei/pet-download.css?v=' + encodeURIComponent(cssVersion || 'dev');
  document.head.append(link);
}

async function copyCodeToClipboard(code) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(code);
      return true;
    } catch {}
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = code;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

export function mountPetDownload(host, cssVersion, ctx = {}) {
  ensureStylesheet(cssVersion);
  const toast = typeof ctx.toast === 'function' ? ctx.toast : () => {};
  const detected = detectPlatform();
  let currentForm = 'companion';
  let fullscreenSim = false;
  let patIdx = 0;
  let popTimer = 0;
  let fxTimer = 0;
  let destroyed = false;

  const esc = (v) =>
    String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isMobile = detected.kind === 'mobile';

  host.innerHTML = `
    <div class="xwp-page"${isMobile ? ' data-device="mobile"' : ''}>
      ${
        isMobile
          ? `<div class="xwp-mobile-banner" role="note" aria-label="电脑端使用提醒">
              <strong>${SVG.monitor}<span>提示：软软桌面宠物仅支持电脑安装</span></strong>
              <p>安装包为 macOS（.dmg）与 Windows（.exe / .zip），手机和平板无法直接安装运行。请复制下方链接发给电脑打开，或先去豆奶小屋玩网页版软软。</p>
            </div>`
          : ''
      }
      <div class="xwp-hero">
        <div class="xwp-hero-copy">
          <span class="xwp-eyebrow">GEMINI 0609 · DESKTOP PET <span class="xwp-eyebrow-ver">仅限电脑端</span></span>
          <p class="xwp-script" aria-hidden="true">Ruanruan</p>
          <h1 class="xwp-title">把软软请到你的电脑桌面</h1>
          <p class="xwp-lead">
            关掉浏览器，软软也能一直在屏幕角落陪你打字、打盹、催你喝水和蹲小唯开播。支持 macOS（含 M 芯片与老款 Intel）与 Windows 64 位，免登录蓝奏云高速下载。
          </p>
          <div class="xwp-meta-pills">
            <span class="xwp-meta-pill"><strong>多形态</strong> 透明原生动画</span>
            <span class="xwp-meta-pill"><strong>全屏退让</strong> 看剧游戏不挡屏</span>
            <span class="xwp-meta-pill"><strong>macOS &amp; Win</strong> 免登录高速下载</span>
          </div>
          <div class="xwp-cta-group">
            ${
              isMobile
                ? `<button type="button" class="xwp-btn xwp-btn-primary" data-xwp-copy-link>
                    ${SVG.copy}<span>复制电脑下载链接与提取码 ${LANZOU_CODE}</span>
                  </button>
                  <a class="xwp-btn xwp-btn-code" href="#/club">
                    <span>先玩网页版软软 →</span>
                  </a>`
                : `<a class="xwp-btn xwp-btn-primary" href="${LANZOU_FOLDER_URL}" target="_blank" rel="noopener noreferrer" data-xwp-open>
                    ${SVG.download}<span>复制提取码 ${LANZOU_CODE} 并去下载 ↗</span>
                  </a>
                  <button type="button" class="xwp-btn xwp-btn-code" data-xwp-copy>
                    ${SVG.copy}<span>提取码</span><span class="xwp-code-badge">${LANZOU_CODE}</span>
                  </button>`
            }
          </div>
          <p class="xwp-detect-note">
            ${isMobile ? SVG.monitor : SVG.check}<span>${esc(detected.label)}</span>
          </p>
        </div>

        <div class="xwp-hero-stage">
          <div class="xwp-desktop-frame" id="xwpStage" data-form="companion">
            <div class="xwp-desktop-bar">
              <span class="xwp-traffic" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="xwp-desktop-bar-title">桌面预览</span>
              <button type="button" class="xwp-guard-btn" id="xwpGuardBtn" aria-pressed="false">
                <i class="xwp-guard-dot" aria-hidden="true"></i>
                <span id="xwpGuardLabel">置顶陪伴中</span>
              </button>
            </div>
            <div class="xwp-desktop-scene">
              <div class="xwp-mock-app" aria-hidden="true">
                <span class="xwp-mock-app-label" id="xwpMockLabel">WORKSPACE · 桌面窗口</span>
                <div class="xwp-mock-app-lines"><span></span><span></span><span></span></div>
                <p class="xwp-mock-fs-note">检测到全屏剧场 / 全屏游戏，软软已自动安静退让到窗口后方，退出全屏立即回来陪你。</p>
              </div>
              <div class="xwp-mini-pomo" aria-hidden="true"><i></i><span>25:00</span></div>
              <div class="xwp-pet-actor">
                <div class="xwp-pet-bubble" id="xwpBubble" role="status">${esc(FORMS.companion.bubble)}</div>
                <button type="button" class="xwp-pet-trigger" id="xwpPetTrigger" aria-label="戳一戳预览桌面软软">
                  <img class="xwp-pet-img" id="xwpPetImg" src="${esc(thumbUrl(FORMS.companion.img))}" alt="${esc(FORMS.companion.alt)}" decoding="async">
                  <span class="xwp-pet-fx" id="xwpPetFx" aria-hidden="true">♡</span>
                </button>
                <div class="xwp-pet-kbd" aria-label="模拟键盘敲击">
                  <button type="button" class="xwp-keycap" data-xwp-key="左爪">A</button>
                  <button type="button" class="xwp-keycap" data-xwp-key="双爪">SPACE</button>
                  <button type="button" class="xwp-keycap" data-xwp-key="右爪">L</button>
                </div>
              </div>
            </div>
            <div class="xwp-stage-dock">
              <div class="xwp-form-tabs" role="group" aria-label="切换软软桌面形态">
                ${Object.entries(FORMS)
                  .map(
                    ([key, item]) =>
                      `<button type="button" class="xwp-form-tab" data-xwp-form="${key}" aria-pressed="${key === 'companion'}">${esc(item.label)}</button>`,
                  )
                  .join('')}
              </div>
              <button type="button" class="xwp-pat-btn" id="xwpPatBtn">摸摸软软 ♡</button>
            </div>
          </div>
        </div>
      </div>

      <div class="xwp-sec">
        <div class="xwp-sec-head">
          <div>
            <small>DOWNLOAD · 4 PACKAGES</small>
            <h2>选择适配你电脑的安装包</h2>
          </div>
          <p class="xwp-sec-sub">统一入口永久有效 · 后续发布新版直接换包，无需更换收藏链接</p>
        </div>
        <div class="xwp-dl-grid">
          ${PACKAGES.map((pkg) => {
            const isRec = pkg.id === detected.recId;
            return `<article class="xwp-dl-card${isRec ? ' is-recommended' : ''}">
              <div class="xwp-dl-top">
                <div class="xwp-dl-os">
                  <span class="xwp-dl-ico">${pkg.icon}</span>
                  <div>
                    <h3>${esc(pkg.name)}</h3>
                    <small>${esc(pkg.sub)}</small>
                  </div>
                </div>
                <span class="xwp-dl-tag">${esc(isRec && detected.kind !== 'mobile' ? '当前设备推荐' : pkg.defaultTag)}</span>
              </div>
              <p class="xwp-dl-desc">${esc(pkg.desc)}</p>
              <div class="xwp-dl-file">
                <span>${esc(pkg.file)}</span>
                <span>${esc(pkg.format)}</span>
              </div>
              <div class="xwp-dl-foot">
                <span class="xwp-dl-hint">${esc(pkg.hint)}</span>
                <a class="xwp-dl-link" href="${LANZOU_FOLDER_URL}" target="_blank" rel="noopener noreferrer" data-xwp-open data-xwp-pkg="${esc(pkg.name)}" data-xwp-fmt="${esc(pkg.format)}">
                  ${isMobile ? '电脑安装包 ↗' : '去蓝奏云下载 ↗'}
                </a>
              </div>
            </article>`;
          }).join('')}
        </div>
        <div class="xwp-lanzou-bar">
          <div>
            <strong>蓝奏云固定文件夹：</strong>进入后输入小唯生日提取码 <code>${LANZOU_CODE}</code>，免登录、不限速，点击对应文件名即可直接下载（无需二次输码）。
          </div>
          <button type="button" class="xwp-btn xwp-btn-code" data-xwp-copy style="padding:7px 14px;font-size:12px">
            ${SVG.copy}<span>复制提取码 ${LANZOU_CODE}</span>
          </button>
        </div>
      </div>

      <div class="xwp-sec">
        <div class="xwp-sec-head">
          <div>
            <small>FEATURES · MADE FOR DOUNAI</small>
            <h2>桌面版和网页版有什么不同？</h2>
          </div>
          <p class="xwp-sec-sub">原生桌面应用 · 脱离浏览器也能全天候陪伴</p>
        </div>
        <div class="xwp-feat-grid">
          ${FEATURES.map(
            (f) => `<article class="xwp-feat">
              <span class="xwp-feat-ico">${f.icon}</span>
              <h3>${esc(f.title)}</h3>
              <p>${esc(f.desc)}</p>
            </article>`,
          ).join('')}
        </div>
      </div>

      <div class="xwp-sec">
        <div class="xwp-sec-head">
          <div>
            <small>QUICK GUIDE · FAQ</small>
            <h2>安装指引与常见问题</h2>
          </div>
          <p class="xwp-sec-sub">30 秒上手 · 覆盖升级保留全部亲密度与收藏</p>
        </div>
        <div class="xwp-guide-grid">
          <article class="xwp-guide-card">
            <h3>${SVG.apple}<span>macOS 安装与区分芯片</span></h3>
            <ol class="xwp-guide-list">
              <li>点击屏幕左上角 <strong> → 关于本机</strong>：写着「芯片 Apple M1/M2/M3/M4」选 <strong>Apple Silicon</strong>；写着「处理器 Intel」选 <strong>Intel 老款兼容版</strong>（兼容 macOS 10.15 及以上）。</li>
              <li>双击打开 <code>.dmg</code>，把 <strong>Ruanruan Pet</strong> 拖进 Applications 文件夹即可。</li>
              <li>如首次打开提示「无法验证开发者」，前往「系统设置 → 隐私与安全性」点击<strong>仍要打开</strong>一次即可。</li>
            </ol>
          </article>
          <article class="xwp-guide-card">
            <h3>${SVG.windows}<span>Windows 安装与升级说明</span></h3>
            <ol class="xwp-guide-list">
              <li>日常使用推荐 <strong>setup.exe 标准安装版</strong>，可开启开机自启；不想安装或需随 U 盘带走选 <strong>portable.zip 免安装便携版</strong>。</li>
              <li>若 Windows SmartScreen 弹出蓝色提示框，点「更多信息 → 仍要运行」即可正常安装。</li>
              <li>后续发新版直接覆盖安装，<strong>亲密度、小鱼干、明信片与偏好设置全部自动保留</strong>。</li>
            </ol>
          </article>
        </div>
      </div>

      <div class="xwp-foot-bridge">
        <p><strong>想先在网页里体验？</strong> 豆奶小屋里也藏着网页版软软，随时能摸摸头、攒小鱼干和抽 69 款小卡。</p>
        <div class="xwp-foot-links">
          <a href="#/club">先去软软小屋 →</a>
          <a href="#/home">返回双面剧场首页</a>
        </div>
      </div>

      ${
        isMobile
          ? `<dialog class="xwp-mobile-dialog" id="xwpMobileDialog" aria-labelledby="xwpMobileDialogTitle">
              <div class="xwp-mobile-dialog-box">
                <div class="xwp-mobile-dialog-head">
                  <span class="xwp-mobile-dialog-badge">${SVG.monitor}<span>仅支持电脑安装</span></span>
                  <button type="button" class="xwp-mobile-dialog-close" id="xwpMobileDialogClose" aria-label="关闭提示">${SVG.close}</button>
                </div>
                <h3 class="xwp-mobile-dialog-title" id="xwpMobileDialogTitle">当前是手机 / 平板设备</h3>
                <p class="xwp-mobile-dialog-desc" id="xwpMobileDialogDesc">
                  软软桌面宠物为电脑端安装包，手机下载后无法安装运行。推荐一键复制下载页与提取码 0609 发给自己电脑打开，或先去豆奶小屋玩网页版软软。
                </p>
                <div class="xwp-mobile-dialog-actions">
                  <button type="button" class="xwp-btn xwp-btn-primary" data-xwp-copy-link>
                    ${SVG.copy}<span>复制电脑下载链接与提取码 ${LANZOU_CODE}</span>
                  </button>
                  <a class="xwp-btn xwp-btn-code" href="#/club" data-xwp-close-dialog>
                    <span>先去玩网页版软软 →</span>
                  </a>
                  <a class="xwp-mobile-dialog-force" href="${LANZOU_FOLDER_URL}" target="_blank" rel="noopener noreferrer" data-xwp-open-force>
                    我需要手机转存，仍要打开蓝奏云 ↗
                  </a>
                </div>
              </div>
            </dialog>`
          : ''
      }
    </div>
  `;

  const stage = host.querySelector('#xwpStage');
  const bubbleEl = host.querySelector('#xwpBubble');
  const imgEl = host.querySelector('#xwpPetImg');
  const triggerEl = host.querySelector('#xwpPetTrigger');
  const fxEl = host.querySelector('#xwpPetFx');
  const guardBtn = host.querySelector('#xwpGuardBtn');
  const guardLabel = host.querySelector('#xwpGuardLabel');
  const mockLabel = host.querySelector('#xwpMockLabel');
  const mobileDialog = host.querySelector('#xwpMobileDialog');
  const mobileDialogTitle = host.querySelector('#xwpMobileDialogTitle');
  const mobileDialogDesc = host.querySelector('#xwpMobileDialogDesc');

  function openMobileDialog(pkgName, pkgFmt) {
    if (!mobileDialog) return;
    if (mobileDialogTitle) {
      mobileDialogTitle.textContent = pkgName ? `仅限电脑安装 · ${pkgName}` : '当前是手机 / 平板设备';
    }
    if (mobileDialogDesc) {
      const fmtText = pkgFmt ? `（${pkgFmt}）` : '';
      mobileDialogDesc.textContent = `该安装包为电脑端程序${fmtText}，手机 / 平板下载后无法安装运行。建议一键复制下载链接与提取码 ${LANZOU_CODE} 发给电脑打开，或先去豆奶小屋玩网页版软软。`;
    }
    if (!mobileDialog.open) {
      if (typeof mobileDialog.showModal === 'function') mobileDialog.showModal();
      else mobileDialog.setAttribute('open', '');
    }
  }

  function closeMobileDialog() {
    if (!mobileDialog || !mobileDialog.open) return;
    if (typeof mobileDialog.close === 'function') mobileDialog.close();
    else mobileDialog.removeAttribute('open');
  }

  function setForm(nextForm) {
    if (!FORMS[nextForm]) return;
    currentForm = nextForm;
    const cfg = FORMS[nextForm];
    if (stage) stage.dataset.form = nextForm;
    if (imgEl) {
      imgEl.src = thumbUrl(cfg.img);
      imgEl.alt = cfg.alt;
    }
    if (bubbleEl) bubbleEl.textContent = cfg.bubble;
    host.querySelectorAll('[data-xwp-form]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.xwpForm === nextForm));
    });
  }

  function triggerInteract(customBubble) {
    if (fullscreenSim) toggleFullscreenSim(false);
    const cfg = FORMS[currentForm];
    const line = customBubble || cfg.patBubbles[patIdx++ % cfg.patBubbles.length];
    if (bubbleEl) bubbleEl.textContent = line;
    if (imgEl && cfg.patImg) {
      imgEl.src = thumbUrl(cfg.patImg);
      clearTimeout(popTimer);
      popTimer = setTimeout(() => {
        if (!destroyed && imgEl && FORMS[currentForm]) {
          imgEl.src = thumbUrl(FORMS[currentForm].img);
        }
      }, 950);
    }
    if (triggerEl) {
      triggerEl.classList.remove('is-pop');
      void triggerEl.offsetWidth;
      triggerEl.classList.add('is-pop');
    }
    if (fxEl) {
      fxEl.textContent = currentForm === 'typing' ? '🐾' : '♡';
      fxEl.classList.remove('is-rise');
      void fxEl.offsetWidth;
      fxEl.classList.add('is-rise');
      clearTimeout(fxTimer);
      fxTimer = setTimeout(() => fxEl?.classList.remove('is-rise'), 820);
    }
  }

  function toggleFullscreenSim(force) {
    fullscreenSim = typeof force === 'boolean' ? force : !fullscreenSim;
    stage?.classList.toggle('is-fullscreen', fullscreenSim);
    guardBtn?.setAttribute('aria-pressed', String(fullscreenSim));
    if (guardLabel) guardLabel.textContent = fullscreenSim ? '全屏已退让 · 点击恢复' : '置顶陪伴中 · 模拟全屏';
    if (mockLabel) mockLabel.textContent = fullscreenSim ? 'FULLSCREEN · 全屏沉浸模式' : 'WORKSPACE · 桌面窗口';
  }

  // Initialize guard label cleanly
  if (guardLabel) guardLabel.textContent = '置顶陪伴中 · 模拟全屏';

  const onClick = async (e) => {
    if (e.target === mobileDialog || e.target.closest('#xwpMobileDialogClose')) {
      closeMobileDialog();
      return;
    }
    if (e.target.closest('[data-xwp-close-dialog]')) {
      closeMobileDialog();
      return;
    }
    const copyLinkBtn = e.target.closest('[data-xwp-copy-link]');
    if (copyLinkBtn) {
      const ok = await copyCodeToClipboard(buildPcShareText());
      closeMobileDialog();
      toast(ok ? `已复制电脑下载链接与提取码 ${LANZOU_CODE}，发到电脑打开即可` : `请保存提取码 ${LANZOU_CODE} 并在电脑端打开本页`);
      return;
    }
    const copyBtn = e.target.closest('[data-xwp-copy]');
    if (copyBtn) {
      const ok = await copyCodeToClipboard(LANZOU_CODE);
      toast(ok ? `已复制提取码 ${LANZOU_CODE}（小唯生日）` : `提取码：${LANZOU_CODE}`);
      return;
    }
    const forceOpen = e.target.closest('[data-xwp-open-force]');
    if (forceOpen) {
      closeMobileDialog();
      const ok = await copyCodeToClipboard(LANZOU_CODE);
      toast(ok ? `已复制提取码 ${LANZOU_CODE}，正在打开蓝奏云（仅支持电脑安装）` : `正在打开蓝奏云（提取码 ${LANZOU_CODE}，仅支持电脑安装）`);
      return;
    }
    const openLink = e.target.closest('[data-xwp-open]');
    if (openLink) {
      if (isMobile) {
        e.preventDefault();
        openMobileDialog(openLink.dataset.xwpPkg || '', openLink.dataset.xwpFmt || '');
        return;
      }
      const ok = await copyCodeToClipboard(LANZOU_CODE);
      toast(ok ? `已复制提取码 ${LANZOU_CODE}，正在打开蓝奏云…` : `正在打开蓝奏云（提取码 ${LANZOU_CODE}）`);
      return;
    }
    const formBtn = e.target.closest('[data-xwp-form]');
    if (formBtn) {
      if (fullscreenSim) toggleFullscreenSim(false);
      setForm(formBtn.dataset.xwpForm);
      return;
    }
    const keyBtn = e.target.closest('[data-xwp-key]');
    if (keyBtn) {
      keyBtn.classList.add('is-down');
      setTimeout(() => keyBtn.classList.remove('is-down'), 120);
      triggerInteract(`哒哒！${keyBtn.dataset.xwpKey}拍下去啦，陪你一起码字 🐾`);
      return;
    }
    if (e.target.closest('#xwpPetTrigger') || e.target.closest('#xwpPatBtn')) {
      triggerInteract();
      return;
    }
    if (e.target.closest('#xwpGuardBtn')) {
      toggleFullscreenSim();
    }
  };

  host.addEventListener('click', onClick);

  return {
    destroy() {
      destroyed = true;
      clearTimeout(popTimer);
      clearTimeout(fxTimer);
      closeMobileDialog();
      host.removeEventListener('click', onClick);
      host.replaceChildren();
    },
  };
}
