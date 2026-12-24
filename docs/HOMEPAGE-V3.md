# 首页 V3.0（Dawn Glass）功能说明

> 入口：`/`（`public/cosmos.html`）；脚本 `public/assets/cosmos.js`、`home-pro.js`、`home-v3.js`；样式 `cosmos.css`、`home-pro.css`、`home-v3.css`。
> 本页描述当前默认分支的能力与边界；所有首页改动只消费既有公开接口，不新增接口或数据库字段。

## 模块与能力

| 区块 | 锚点 | 数据来源 | 说明 |
| --- | --- | --- | --- |
| 全局导航 | — | 静态 + `NNMemberUI` | 液态玻璃 Dock、弹性标签、弹性展开搜索（复用原命令面板数据）、日/夜主题（`localStorage.nn-theme`）、移动端底部弹性抽屉 |
| 宇宙星图 | `#cosmosStage` | `/api/cosmos/home` → `stars[]` | 十位主播星体 + 实时数据；hover 在 SVG 轨道上绘制局部弧段高亮并瞬时冻结目标星体，星尘粒子向选中星体聚拢；点击镜头聚焦 + 信息卡自星体生长；进入内部站点前播放 640ms 跃迁转场；`sessionStorage` 记录最后选中星体与滚动位置用于返回恢复；直播/休眠状态过渡、气泡/标签/信息卡碰撞避让 |
| 全站公告栏 | `#siteNoticeBar` | `site_notice` | 沿用主站全宽公告条（可关闭，关闭状态存 `localStorage`）；存在公告条时动态岛不重复播报同一公告 |
| 实时事件动态岛 | `#stagePulseDock` | `pulse.chats/gifts`、`stars[].live.live_status` 刷新差值、`highlights.clips/notes` 新条目 | 按类型形变；队列去重/优先级/过期/未读；无直播时明确显示直播休眠与最近动态并标注时间；礼物触发星光粒子飞向星体；存在全宽公告条时不重复播报 |
| 今日脉搏 | `#hub` | `telemetry`、`site_stats`、`boss_duel` | 仅当数值实际变化时触发 odometer 滚动；老板 vs 员工比例条保留 |
| 主播世界 | `#worlds` | `stars[]` | 海报墙（4 列响应式）+ 星际探索环（Acrylic Orbit × Carousel Ring 融合：亚克力材质层/景深模糊、弹簧 120/17 物理、拖拽惯性/吸附、滚轮逐卡、Shift+滚轮缩放、自动巡航/暂停回正、指针倾斜、← → Home End、圆点/前一后一/复位控件）；分类筛选与搜索 FLIP 平滑重排 |
| 全员纪念画卷 | `#family` | `stars[]` + `/assets/niuniu-family.jpg` | 3D 展卷、原版合影点击放大、指针 2.6× 局部放大镜、星印落款、本机纪念章打卡（`localStorage.nn-family-stamps-v1`，不宣称云同步） |
| 宇宙放映厅 | `#cinema` | `highlights.clips`、`highlights.gallery` | 编辑式精选切片卡（真实外链）+ B 站全站切片弹窗；写真扇形展开/卡片堆叠与拖拽甩卡；保存原图触发真实下载并调用 `POST /api/cosmos/gallery/<id>/download` |
| 水友星光应援墙 | `#wall` | `highlights.notes`、`POST /api/cosmos/submit/wall`、`POST /api/cosmos/wall/<id>/like` | 独立全宽便签墙（无嵌套滚动）、星座筛选、140 字计数环、快捷表情、提交成功纸飞机飞向对应星体、真实点赞（成功后才 +1；本机 `localStorage.nn-wall-liked-v1` 记住已点亮展示状态） |
| 宇宙建造者 | `#builders` | `contributors[]`、`stars[].builders` | 三列建造者名册、复制昵称、8 段共建进度环、同一主播多头像堆叠展开查看共建者与贡献说明 |
| 页脚 | `.ed-foot` | 静态 | 沿用 |

## 数据与交互边界（不伪造）

- 首页不新增任何后端接口或数据表；全部沿用 `/api/cosmos/home`、`/api/cosmos/submit/wall`、`/api/cosmos/wall/<id>/like`、`/api/cosmos/gallery/<id>/download` 与 `member-ui.js` 登录态。
- **点赞**：后端当前只有单向 `+1` 接口，没有取消点赞或查询已点赞的接口。因此首页只做「点亮」：仅在 POST 成功时更新计数、播放爱心粒子并把状态记在本机；再次点击提示「已经点亮过」，不伪造取消/回退服务端计数；失败时恢复原计数、提示错误并提供「重试」。若后续需要真正的取消点赞，需单独评审新接口。
- **纪念打卡**：属于本机纪念章，存于 `localStorage`，界面明确注明「本机纪念章 · 仅保存在此浏览器」，不当作账号云存档。
- **收藏/保存**：写真「保存原图」为真实下载原图，并调用现有下载计数接口；不保存虚假收藏状态。
- **实时事件**：首次加载只展示 `site_notice` 与真实的 `pulse` 最近动态（时间超过 5 分钟标注「最近动态 · HH:MM」）；开播/下播、新切片、新应援事件只在相邻两次 30s 刷新的真实数据发生变化时产生。无直播时动态岛显示休眠状态，不把历史消息伪装成实时消息。
- **视觉风格格式**：设计 token 仅作用于首页（`home-v3.css`），不覆盖各主播独立站的视觉主题。DawnUI（PolyForm Noncommercial 1.0.0）只作为交互原理参考，未复制其源码或运行库，牛牛宇宙代码仍为 MIT。

## 测试与本地预览

- 本地预览：`node dev-preview.mjs`（GET/HEAD 只读代理线上，不支持 POST 写入；开发时可用浏览器测试 POST 路径）。
- 语法检查：`node --check public/assets/cosmos.js public/assets/home-pro.js public/assets/home-v3.js server.mjs`。
- 关键验收：1440/390 视口无横向溢出；快滚无低透明度内容；30s 刷新不重建卡片 DOM；减少动效下内容可读、跃迁即时；键盘可操作主播环与灯箱/弹窗；暗色主题下各区块可读。
