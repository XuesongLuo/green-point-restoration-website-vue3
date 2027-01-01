# GreenPointRestoration-Web

Green Point Restoration 官网的 Nuxt 重构项目。

迁移要求见 [迁移计划](MIGRATION_PLAN.md)，已执行的检查见 [验收记录](docs/migration/VALIDATION.md)，限制见 [问题清单](docs/migration/issues.md)。

后续经用户确认的三处对齐优化见 [对齐修复记录](docs/alignment-fixes/README.md)。

网站配色按 [配色优化计划](COLOR_OPTIMIZATION_PLAN.md) 分阶段实施。

最新配色的实施说明和检查结果见 [配色优化记录](docs/color-optimization/README.md)。

About 页 R.I.C.H. 徽章的响应式遮挡修复见 [修复记录](docs/about-responsive/README.md)。

新增紧急封板服务页 `/board-up`，内容、OpenGov 报价及邮箱启用说明见 [Board-Up 页面说明](docs/board-up/README.md)。

## 本地开发

使用 Node.js 24 LTS（版本见 `.nvmrc`）和 npm。

本机已使用 fnm 管理 Node，PowerShell 进入项目时自动切换至 `24.20.0`。其他项目的版本设置方法见 [Node 环境说明](docs/NODE_ENVIRONMENT.md)。

```powershell
npm ci
npm run dev
```

开发地址以终端输出为准，默认 http://localhost:3000。

```powershell
npm run build
npm run preview
```

`npm run generate` 用于生成静态站点。

当前按 Node SSR 方式完成验证，静态托管的路径映射需在选定平台上另外验收。

## 质量检查

```powershell
npx playwright install chromium
npm run typecheck
npm run build
npm test
```

截图与断点对照需要同级原 HTML 仓库；启动方式与复现命令见验收记录。`npm test` 自动启动所需的本地生产预览和原站服务，或复用已运行的服务。

## 迁移约定

- 原 HTML 项目位于同级 `../GreenPointRestoration`，作为外观与行为的对照。
- 已迁移 11 个正式页面，原 `.html` 地址继续可用。
- 保留原页面 DOM 层级、类名、CSS、图片和字体，不引入 UI 样式库。
- 原站实际首页为 `homepage.html`，`index.html` 是空白页面。
- 迁移时保留原 `.html` 地址，并让 `/` 展示首页。
- 按页面迁移，在相同浏览器、视口和交互状态下对比桌面及移动端截图。
- 完成外观与现有行为验证后，再添加新功能。

## 代码结构

- `app/pages/`：页面及显式 `.html` 路由。
- `app/components/`：公共导航和页脚。
- `app/composables/`：样式管理、菜单、评价、FAQ 和申请状态逻辑。
- `public/css/`、`public/images/`：原样式和资源，保持文件内容不变。
- `tests/`、`scripts/`：关键流程与原站对照验证。
- `docs/migration/`：资源基线、验证报告和本地截图证据。

服务申请沿用 `gp_request_service` 会话缓存；联系表单、服务申请及首页回电表单使用站内请求接口，SMTP 由服务器运行时配置。首页回电表单接受电话或邮箱，无需完整地址，只有邮件被接受后才记录广告线索。

新版首页采用独立样式；原 HTML 首页的像素级对照不再代表新版设计。新首页运行 `node scripts/test-homepage-callback.mjs`（先构建并安装 Playwright Chromium），验证响应式布局、链接、邮件成功/失败和转换事件；测试 SMTP 本地模拟，不会向真实邮箱发送。

项目显示名为 `GreenPointRestoration-Web`；npm 包名为 `green-point-restoration-web`。
