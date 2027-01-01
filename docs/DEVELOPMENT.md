# 从需求到可合并的改动

## 先判断改动放在哪里

| 需求 | 先查这些文件 | 交付范围 |
| --- | --- | --- |
| 单站主题、布局和设备内特效 | `stars/<slug>/index.html`、站内脚本、样式、`card.json` | 单站目录内处理，维护站点 README |
| 多站复用组件 | `public/assets/star-modules.js`、`star-modules.css`、`member-ui.js` | 先验证已有用法，公共组件改动要回归其他使用站点 |
| 主站首页与分站入口 | `public/cosmos.html`、`public/assets/cosmos.js`、`public/assets/home-pro.css`、`public/assets/home-pro.js`、`cosmos.mjs`、`server.mjs` 首页路由的 `__V_*__` 资源版本注入 | 查主页数据组装、跳转、封面来源和缓存失效 |
| 数据中心 | `public/index.html`、`public/assets/app.js`、`server.mjs`、`analysis-control.mjs`、`spending.mjs` | 确认已有聚合、日期范围、隐私过滤和查询预算 |
| 会员、社区、钱包、考试 | `cosmos.mjs`、`public/assets/member-ui.js`、`wallet.js`、`exam.js`、`exam-engine.mjs` | 共享会话、服务端业务规则和账本，按领域抽离纯逻辑 |
| 后台管理 | `public/admin.html`、`public/assets/admin.js`、`cosmos.mjs` | 管理员会话、站点范围、审计与前后端权限一致 |
| 数据和采集 | `db.mjs`、`collector.mjs`、`rollup.mjs`、`runtime.mjs` | 区分业务写入与实时采集，查事务、队列、汇总和清理 |
| 部署和缓存 | `deploy/Dockerfile`、`docker-compose.yml`、`Caddyfile`、`deploy.sh`，均在 `deploy/` 下 | 核对镜像复制清单、挂载、静态路径、配置与回退 |

## 主站加功能的顺序

**例子**　想让首页显示某站最近的公开投稿。以下是设计步骤，不能据此假定已有新接口。

1. 在需求或草稿 PR 里写清入口、目标读者、空状态、错误处理和可验收行为。先查 `/api/cosmos/home` 和 `/api/cosmos/star/<slug>` 的返回值。已有字段够用就直接复用，不要首页启动时并行拉八个分站详情。
2. 若需新增共享能力，先确认范围。将领域规则放在现有模块或单独的服务端模块。`server.mjs` 处理页面、分析和路由分发，`cosmos.mjs` 的 `handleRequest` 处理社区业务。先查匹配顺序、`/api/v1` 归一化和管理员兜底逻辑，匹配后只响应一次。新增运行模块须进入 [Dockerfile](../deploy/Dockerfile) 的复制清单。
3. 用 [接口契约](API.md) 定义方法、路径、验证、权限、错误和上限。例中只取允许公开的记录，分页限量、稳定排序、按需选列。禁止把待处理内容、IP 哈希或私有账号字段发给访客。若出现新的持久字段，继续走 [数据库流程](DATABASE.md)。
4. 页面调用同源路径。先实现加载、空、失败、无权限、限流和重试，再做成功态。响应晚到时不得覆盖切换后的账号或主播。内容被下架时核实详情、首页及缓存复访都不再展示。
5. 给出验收反例，例如协作管理员不能管理其他站点，未登录用户不能冒充会员，重复提交不能重复发放奖励。对照新旧前后端交叉测试。大范围功能按现有 OpenSpec 流程先说明需求和边界。
6. 改 [首页功能介绍](../README.md) 和 [开发地图](README.md)，同步 API、模型和运维中实际受影响的项。功能专页至少写入口、角色、使用步骤、状态变化、数据来源、异常与测试。没有完成的部分列为已知限制。把链接填回 PR。

## 性能与发布约束

- 当前生产预算为 2 核 4 GB。Compose 默认 API 与采集连接池上限分别为 20 和 6，分析并发 2、最多排队 8、排队等待 5 秒。核对 [配置](../deploy/docker-compose.yml) 与 [实现](../analysis-control.mjs)。这些是共享预算，新增接口不能另起连接池或自建并发通道。
- 优先复用 `SnapshotCache`、后台刷新和同键请求合并。缓存键覆盖站点、时间范围、权限和身份。身份相关数据不进入公共缓存，写入后只失效受影响的项。名单、可见性或权限变化后要验证旧缓存不能绕过限制。
- 查询用绑定参数、时间范围、分页上限与超时。昂贵查询走既有分析控制。报告查询次数、代表性数据量、执行计划和耗时前后对比，常规页面禁止每行追加一次查询。禁止在请求里全库扫描、执行迁移、同步读取大文件或临时重算历史汇总。
- 定时刷新在页面隐藏时暂停，回到前台按过期状态更新；避免重复定时器和请求重叠。外部调用有超时、失败降级与次数上限。图片和视频遵循 [共建指南](../CONTRIBUTING.md)。
- 不改变采集批量事务、积压保护和跨日任务串行约束。涉及这些路径时，在隔离环境比较心跳、各房间写入、重试、丢弃和队列恢复。禁止在生产压测。当前 `deploy.sh` 可能重建采集器，纯前端 PR 也须评估发布影响。

## 如何在本地验证

**页面预览**　运行 `node dev-preview.mjs`。预览覆盖 `/`、`/data`、`/live-wall`、`/wallet`、`/exam`、`/admin`、`/coin-admin` 及各主播分站路径，只允许 GET / HEAD，默认可读取线上公开数据。离线使用 `PREVIEW_OFFLINE=1`。它不能证明登录、写入、生产缓存头或数据库兼容性正确。

**全栈验证**　用 [README](../README.md) 中的本地 PostgreSQL 与 Node 服务。服务启动会初始化数据库，只用自己创建的空库，禁止指向生产。不要把生产配置、Cookie、题库或真实用户记录复制进测试机。

**自动测试**　根目录先 `npm ci`。运行改动脚本的 `node --check <文件>`、`git diff --check`，并对提交范围执行 `git diff --check upstream/main...HEAD`。仅使用语法检查无法证明业务通过。

完整测试需要本机 PostgreSQL 16 的隔离空库 `nncm_test`，预先启用 `pg_trgm`。两个测试变量只供当前测试进程使用，禁止把业务库地址复用到这里。下面给出 Bash 示例，`TEST_DB_URL` 由本机提供，须指向 `127.0.0.1` 上的 `/nncm_test`，不带查询参数。先确认当前目录为干净测试副本。

```bash
export NNCM_TEST_DATABASE_URL="${TEST_DB_URL:?先设置本机独立测试库}"
export QIAO_TEST_DATABASE_URL="$NNCM_TEST_DATABASE_URL"
npm test
node tests/deploy-script.mjs
```

`tests/exam-bank.test.mjs` 默认使用 [test/exam-fixture.mjs](../test/exam-fixture.mjs) 合成题库，也可通过 `NNCM_EXAM_BANK_PATH` 指向隔离题库文件，无需在仓库根目录写入 `exam-bank.json`。`npm test` 之外还有按需执行的部署与回放脚本，不要默认触发长测。报告通过、失败、跳过数；测试库缺失导致的跳过必须补测。若只能预览，PR 标「待后端验证」，不能写全量通过。

## 首页星图与封面素材

首页星图的三张基础 WebP 依据确认的设计稿和牛牛标志生成，均在 `public/assets/`。日间背景 `orbit-day-970d4d55.webp`（22,842 字节）、手写标题 `orbit-title-7b96dfc8.webp`（70,412 字节）和小牛宇航员 `orbit-cow-814ecf52.webp`（34,506 字节）合计 127,760 字节。夜间沿用 `deep-space-0a1cd4fd.webp`。替换时更新文件名中的内容摘要和 `public/cosmos.html` 的图片及预加载路径、`public/assets/cosmos.js` 的 `SKY_IMAGES` 与 `public/assets/home-pro.css` 的背景引用。旧版 `cosmos-bg.jpg` 仍供考试页使用。

首屏和下方栏目共用一张原创插画图集 `orbit-stickers-59732743.webp`（576 × 576，102,104 字节）。按三行三列等分，依次为牛奶盒、飞船、云朵小牛、日报、宇航员、相机、爆米花、信封和奖杯。星图边缘另用 `orbit-floats-e5325609.webp`（360 × 360，32,648 字节），按两行两列排放带环行星、小牛飞碟、纸飞机和卫星。宽度不超过 860px 时隐藏纸飞机和卫星。闪星、纸飞机尾迹、流星、广播和强调线用 SVG。每次进入页面设置随机动画起点，离屏和暂停时停播，减少动效偏好下保留静态开播标记。星图透明区域放行指针事件，星球单独接收点击。不要用整层覆盖宇航员按钮。

标题和星图使用 [ChillRoundGothic Heavy](https://github.com/Warren2060/ChillRoundGothic/tree/53505f0818983d2fcdda00dc66e051ad13e81ffb) 的本地精简版 `orbit-round-877b10e8.woff2`（49,060 字节，内部名称 Orbit Round）。随附 [SIL OFL 1.1 原文](../public/assets/orbit-round.LICENSE.txt)。使用 fontTools 去除 hinting 并按栏目、主播名及常用字母数字生成子集，保留版权声明。增补新字后需同步 HTML 预加载、CSS 和内容摘要。正文使用系统字体，便签与合影题注优先使用系统楷体。两张图集和字体共增加三项本地静态请求，无外部字体或运行时依赖。

首页默认采用按本地时段驱动的四时段光照（`auto`，5–8 时晨光 `dawn`、9–16 时晴昼 `day`、17–19 时暮色 `dusk`、其余深空 `night`），与手动 `light` / `dark` / `system` 一起写入 `data-home-theme` 和 `data-sky-phase`；`dawn` / `day` / `dusk` 复用白天背景并由 `home-pro.css` 叠层调整光感与天际线过渡，仅 `night` 启用 `.night` 并预加载深空背景，切回前台时经 `visibilitychange` 刷新而不轮询。数据中心（`/data`）、牛币中心（`/wallet`）、认证考试（`/exam`）、协作后台（`/admin`、`/coin-admin`）与共享会员组件（`member-ui.js`）均已接入同一套 `nn-home-theme` 偏好与 `storage` 跨标签同步，同屏直播（`/live-wall`）在无独立偏好时继承该昼夜默认值。主站维护页面的 UI 图标统一使用 inline SVG（装饰伪元素用 SVG CSS mask），禁止使用 emoji 或系统符号字形图标，由 `tests/cross-page-cohesion.test.mjs` 自动守门。`cosmos.js` 暴露 `window.NNHomeSky` 并在北京时间 2026–2030 节日表（元旦 12/31–01/03、春节、中秋、冬日初雪）内复用现有单 Canvas 粒子循环与上限（`<720px` 48 颗 / 其余 110 颗）及 `#stageFestivalChip` 展示节日氛围。支持 `?festival=<id>` 覆盖预览（非法值回退日历），点击 `#stageFestivalChip` 可按本机 `nn-festival-optout` 开关节日氛围并派发 `cosmos:festival` 事件（显式 `?festival=` 优先于本机关闭）。

元旦主题（`newyear`）白天仍预加载日间星图，星图中的「四时祈愿树」切换为「新年祈愿树」，保持 `/wish-tree` 深链。星图左下角的「弹幕记录」按需展开历史和今日高光，星球旁保留实时气泡，切片下方不再轮播消息。夜间预加载并显示 `newyear-night-1a67300c.webp`。节日氛围沿用同一 Canvas 的粒子与流星、节日开关及祈愿树和应援文案。`home-pro.js` 同步全家福 `#scrollStamp` 纪念章标题（无轮询定时器），并挂载 2027 元旦开屏纪念寄语（`#ny2027SplashDialog`，原生 `<dialog closedby="closerequest">`，纯白 `#ffffff` 画布配画廊相纸装裱合影、顶部哑光朱红纸胶带 `.ny2027-tape` 与朱红动态 `2027` 纪年，由 `window.NNNewYearSplash` 管理策略解析、`closed`/`open`/`closing` 状态机、`launchFirework` 与 `burstConfetti` 交互）：展示合影素材 `public/assets/newyear-2027-group-be815c36.jpg`（1604×980，题注 `2027.01.01 · 牛牛传媒跨年合影`，开屏时从 `data-src` 懒加载，非元旦零额外请求）与专为纯白背景设计的 Canvas 2D 烟花彩带纸屑层 `#ny2027SplashCanvas`（支持开场四连发、合影上方飘落彩带不遮挡人像、`放一朵烟花` 按钮、点击纯白留白处即点即放，以及点击主按钮 `#ny2027SplashCta` 时自按钮向上散射礼花彩纸并停留约 320ms 后平滑淡出，严格上限粒子数，关闭或 `visibilitychange` 隐藏标签页时自动停止 `rAF`，减弱动效时跳过），普通访问先展示星图，元旦期间可主动打开寄语，关闭写入 `nn-ny2027-splash-seen`，支持 `?splash=2027` 预览及 `#nySplashReplayBtn` 重播入口（随 `cosmos:festival` 同步显隐）。相关行为由 `tests/home-newyear-theme.test.mjs` 回归覆盖。今日脉搏 `#hub` 将 `/data#/digest` 升级为次按钮「每日宇宙记忆」，不再在 `.pb-mini-links` 重复挂出。

星图与「找主播」共用 `GET /api/cosmos/home` 的主播、头像和直播状态。选中后暂停定位，桌面左侧显示操作区并用虚线连接星球，手机底部显示操作卡。每 30 秒刷新时同步 `.is-live`、广播符号、姓名索引和选中主播的入口。`#orbitPilot` 从在播主播中抽选，多人时避开当前主播，无人开播时从全员中选。只打开信息卡。`crewLines` 的短句依据公开主播简介和粉丝牌创作。非核心房下播时切换到分站 `#/clips`，核心房保留虎牙入口。「刚刚错过的」复用 `highlights.clips`，按链接去重后最多显示三条。放映厅的精选条先按主播筛选、再按链接去重取六条。「全部切片」复用原弹窗。复测选中、再次点击、Esc、暂停和恢复、全屏与直播状态切换。

展厅倒影复用卡片封面，正面和侧前方卡片随角度改变倒影透明度。验证时分别检查桌面和手机的上一位、下一位按钮与单个筛选结果，暂停动效后按钮和方向键应直接切换。

环形与网格共用 `home-pro.js` 的 `coverLayers`。轮廓坐标按完整封面宽高归一化，使用原图前景叠加，无单独人物文件。后台换图应使用新文件名。只有路径后缀、原始尺寸和百分比定位匹配时才启用轮廓。不支持容器单位时直接显示封面。人物拼贴及物件海报只突出主体。更新时检查两种模式、鼠标悬停、暂停动效及 1440px 和 390px 的裁切。

### 首页动效与滚动复测

星图的轨道保持静止。桌面核心星球每 60 秒一圈，外侧主播每 120 秒一圈。粒子与星球公转共用约 30 Hz 的更新节奏，指针视差和展厅拖动独立跟随浏览器帧。展厅以连续帧时间差推进惯性与弹簧，拖动和滚轮输入合并到下一帧绘制。

视口宽度不超过 860px 时，`cosmos.js` 向 `.orrery-svg` 注入四条同心斜向投影轨道（`.mobile-tracks`），并按由内而外 30 / 40 / 60 秒的分层周期公转（120 秒完整回归）；节点按轨道纵向深度写入 `--orbit-scale` 与 `--orbit-z`，绘制前在内存中用非对称圆角包围盒分离逼近的标签与徽章。弹幕优先选来源附近的空位，跟随移动，空位消失时提前收起。用 320px、360px、390px、420px、768px 检查 120 秒全周期中徽章、名字和气泡的间距，检查按住、取消触摸、打开和关闭信息卡，再切到 1440px 复查桌面悬停和点选。

在本地只读预览分别以 1440×900 和 390×844 检查首屏静置、连续滚动到页尾、展厅连续换卡。记录每段的主线程任务用时、布局次数和长帧，区分桌面浏览器模拟与真机。星图完全离屏或暂停时检查 Canvas 不再持续重绘。切换昼夜、缩小视口后复核标题、筛选按钮、留言输入和页面锚点。
