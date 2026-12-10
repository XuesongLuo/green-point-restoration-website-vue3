# 迁移实施与验收记录

日期：2026-12-09（Asia/Shanghai）。

本文件记录初始迁移验收。之后用户批准了三处对齐优化，当前版本的变更和最新验证结果见 [对齐修复记录](../alignment-fixes/README.md)。

之后的配色优化及当前回归结果见 [配色优化记录](../color-optimization/README.md)。

## 实施结果

11 个正式页面已迁移到 `app/pages/`，保留 `.html` 路由。首页同时支持 `/` 与 `/homepage.html`，公共头尾分别位于 `SiteHeader.vue`、`SiteFooter.vue`，不额外插入布局包装元素。

原站 CSS 和全部图片复制到 `public/`，字节内容未改变。页面使用 `useLegacyPage` 按原顺序管理样式和 body class，路由卸载时移除页面专属样式。页面正文在服务端输出，JavaScript 负责现有菜单、评价、FAQ 和申请流程。

原站位置：`D:\GreenPointProjects\GreenPointRestoration`。  
原站完整提交：`7485360bc001b4245a6c744a2fecef57e90b043f`。  
原站运行：`npm run reference`，地址 `http://127.0.0.1:4174`。  
新站验证：生产构建的 Node SSR 服务，`http://127.0.0.1:4173`。  
新站版本状态：本次迁移的本地工作区，尚未创建 Git 提交。  
资源来源和 SHA-256：见 [source-inventory.json](source-inventory.json)。

## 外观对照

浏览器：Chromium `159.0.8154.6`，Windows，缩放 100%，DPR 1，禁用 GPU，浅色模式。原版与新版使用同一环境和同一数据。截图等待图片解码、字体加载完成；原图片、字体和 CSS 不做替换。

| 项目 | 数量与结果 |
| --- | --- |
| 页面截图 | 11 页 × 5 个视口 = 55 组 |
| 视口 | 1440×900、1280×800、768×1024、390×844、375×812 |
| 精确逐像素一致 | 38 组 |
| 仅圆角边缘抗锯齿差异 | 17 组，每组 13 像素 |
| 排除边缘抗锯齿后的差异 | 全部为 0；未使用整页差异比例阈值 |
| 断点布局对照 | 11 页 × 24 宽度 = 264 组，全部一致 |
| 断点 | 480、640、720、768、900、960、1000、1024px，各检查 −1、原值、+1 |
| 对照内容 | 元素数量、标签、位置与尺寸、计算样式、横向溢出状态和 iframe src |

第三方 iframe 的外部响应在测试中固定，截图区域使用白色遮罩，防止外部播放器加载时机影响结果。iframe 的尺寸和地址另行比对，生产页面仍使用原始嵌入地址。此处不声称第三方视频播放已验收。

机器可读结果：

- [visual-results.json](visual-results.json)
- [breakpoint-results.json](breakpoint-results.json)
- [baseline.json](baseline.json)

本地原图、新图和实际存在差异的差异图位于 `evidence/<page>/<viewport>/`。完整 PNG 约 125 MB，保留在本机，已从 Git 排除，可通过脚本重新生成。交互状态截图和结果位于 `evidence/states/`。

## 功能验证

测试源码：[migration.spec.ts](../../tests/migration.spec.ts)。最新机器结果见 [functional-results.json](functional-results.json)。

`npm run typecheck` 和 `npm run build` 均通过。最终功能回归共 13 项，覆盖正常及异常申请流程，并保留交互状态截图。

已覆盖：

- 全部页面的服务端正文、原页面标题、样式加载顺序和图片加载。
- 首页兼容地址、历史地址的 301 跳转和未知地址的真实 404。
- 不刷新文档的 Vue 路由导航、前进后退、页面专属样式卸载。
- 桌面 Services 悬停、键盘焦点状态与原站截图对照。
- 手机菜单、Services 展开、Escape、遮罩关闭、反复进入页面后的状态清理。
- 首页评价展开和收起的显示与截图对照。
- 四个服务页面的 FAQ 展开及自动关闭其他项。
- 桌面和手机的申请字段、必填和手机号校验、第二步服务类型校验。
- 第一步返回回填、刷新、州名大写、复选框、第二步数据恢复、完成页摘要和前进后退。
- 原 sessionStorage 数据兼容、空或损坏缓存、直接访问、HTML 字符串按文本安全显示。

## 复现步骤

安装依赖与浏览器：

```powershell
npm ci
npx playwright install chromium
npm run typecheck
npm run build
npm test
```

`npm test` 会在需要时启动原站和新站服务，使用已有同地址服务时请确认新站对应最新构建。修改后重新构建，并重启已运行的预览服务。

截图与断点脚本需要同时运行两个服务，分别在两个终端执行：

```powershell
npm run reference
```

```powershell
npm run preview -- --port 4173 --host 127.0.0.1
```

再运行：

```powershell
npm run test:visual:baseline
npm run test:visual
npm run test:breakpoints
```

原站须维持本文件记录的提交，不能用已经改变的原站重建基线而掩盖差异。

## 实际范围和发布条件

当前完成的是本地 Chromium 下的页面、布局和既有交互迁移，未发布网站、未切换原站，也未实现后台提交。

上线前仍需确定域名和托管方式，处理依赖告警，验证真实网络下的嵌入内容，并补充目标浏览器及真机验收。见 [问题清单](issues.md)。

回退：原 HTML 仓库未改动，后续上线前保存现网部署产物和配置；新站切换异常时恢复原产物与路由配置。尚未发生线上切换，因此目前没有线上回退操作。
