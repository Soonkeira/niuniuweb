# Railway 后端部署说明（牛牛宇宙）

## 服务结构
- 前端仍由 Vercel 静态托管。
- Railway 运行仓库现有 Node.js API：`npm run start:api`。
- PostgreSQL 由 Railway PostgreSQL 服务提供。
- Railway 服务使用 `/api/health` 健康检查。

## Railway 配置
仓库根目录的 `railway.toml` 已配置 Nixpacks、启动命令和健康检查。
在 Railway 创建项目并连接本 GitHub 仓库，部署分支选择 `feature/niu-coin-virtual-shop`（验收完成后再切换正式分支）。

添加 PostgreSQL 服务后，将其连接字符串作为 API 服务变量 `DATABASE_URL`。不要把数据库密码提交到 Git，也不要发在聊天中。Railway 通常可通过变量引用 PostgreSQL 服务提供的连接字符串。

## 上线前必须完成
1. 确认 PostgreSQL 服务已创建，`DATABASE_URL` 已注入 API 服务。
2. 首次启动会执行项目内的 `initPgSchema`，检查部署日志确认数据库初始化成功。
3. Railway 分配公共域名后，打开 `https://<Railway域名>/api/health`，确认返回健康状态。
4. 将 Vercel 的 `/api/:path*` 请求代理到 Railway 域名；必须先拿到实际 Railway 域名再配置，不能猜测域名。
5. 通过 Vercel 域名完成真实登录、考试开始/续考/交卷、牛币入账、商城兑换和装备测试。
6. 确认 Cookie 在 Vercel 同源代理下正常工作，并检查重复提交不会重复发放奖励。

## 安全提醒
- 不要将 `DATABASE_URL`、会话密钥或管理员凭据写入仓库。
- 不要为了让健康检查通过而跳过数据库初始化。
- Vercel 构建成功不等于 Railway API 和 PostgreSQL 已经可用。
- 未完成上述端到端测试前，不要把该分支合并到 `main`。
