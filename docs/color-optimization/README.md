# 配色优化实施记录

日期：2026-12-09。实施依据：[配色优化计划](../../COLOR_OPTIMIZATION_PLAN.md)。

后续 About 页徽章遮挡修复及最新功能报告见 [About 响应式修复](../about-responsive/README.md)；本目录保留配色阶段的验收结果。

## 已实施

1. 首页主视觉增加深蓝渐变遮罩，服务卡片加强遮罩，说明与 Learn More 使用不透明白色。
2. 普通链接、面包屑、评价展开入口及正文标题统一颜色角色；主要申请按钮与紧急电话继续使用品牌红。
3. 页脚采用深蓝和更深蓝，原 Logo 和社交图标通过 CSS 显示为白色，订阅按钮改为白底蓝字；原图片文件未修改。
4. Contact、申请表单的聚焦边框改为蓝色，深色页脚采用浅蓝聚焦边框。错误红、成功绿和原有状态文案保持不变。

原布局、字号、文案、图片、路由和业务流程保持原有行为；照片遮罩、链接、页脚及状态颜色是用户批准的视觉变化。样式集中在 `public/css/color-theme.css`，由公共页面 composable 在原样式及对齐修复之后加载。首页使用 `page-home` 标记，避免遮罩影响服务详情页。

## 分步检查

| 步骤 | 检查内容 | 证据 |
| --- | --- | --- |
| 第一步 | 1440、768、390px 的首页主视觉及卡片位置、尺寸不变；图片文字可读性 | [phase1-results.json](phase1-results.json)，`evidence/phase1/` 前后截图 |
| 第二步 | 普通链接为蓝色、照片链接为白色、主要行动仍为红色 | [phase2-results.json](phase2-results.json) |
| 第三步 | 深蓝页脚、白色图标、白底蓝字订阅按钮；桌面与手机截图 | [phase3-results.json](phase3-results.json)，`evidence/phase3/` |
| 第四步 | 三类表单及页脚聚焦边框正确；聚焦前后文档坐标和尺寸不变 | [phase4-results.json](phase4-results.json) |
| 第五步 | 生产构建、功能、截图、布局与对比度回归 | 下列最终报告 |

## 对比度抽查

| 组合 | 结果 |
| --- | --- |
| 普通评价链接 / 浅灰背景 | 9.65:1 |
| 主要按钮白字 / 品牌红 | 6.11:1 |
| 订阅按钮蓝字 / 白底 | 10.16:1 |
| 页脚输入提示文字 / 实际合成背景 | 8.33:1 |
| 主视觉白字 / 遮罩覆盖的最亮白色图片底色 | 保守下限 5.62:1 |
| 卡片白字 / 遮罩覆盖的最亮白色图片底色 | 保守下限 6.08:1 |

照片下限根据渐变最浅位置的透明度和 RGB 合成计算，未依赖图片现有的额外降亮度过滤。此项验证只覆盖指定区域，不等于全站或第三方内容的 WCAG 合规认证。

## 最终报告与复现

- 类型检查：`npm run typecheck`。
- 生产构建：`npm run build`。
- 功能与对齐、颜色角色、焦点回归：[functional-results.json](functional-results.json)。
- 77 组截图对照：[visual-results.json](visual-results.json)。55 组精确一致，22 组仅拨号按钮圆角边缘抗锯齿差异，排除边缘抗锯齿后全部为 0。
- 响应式断点：297 组全部通过，见 [breakpoint-results.json](breakpoint-results.json)。
- 对比度：[contrast-results.json](contrast-results.json)。

截图基准明确为“原 HTML + 批准的对齐修复 + 批准的配色主题”，不声称新版仍与未优化的原 HTML 同色。独立颜色、对比度和对齐断言用于验证目标效果。原始迁移及对齐修复的报告保留在原目录。

覆盖 11 页、每页 7 个视口（1440、1280、1100、768、721、390、375px），以及 480、640、720、768、900、960、1000、1024、1180px 各自前后 1px 的布局。布局对照保留元素矩形与计算样式检查；auto margin 使用 CSS Typed OM 比较，避免浏览器将使用值暂时序列化为 0 带来误报。

复现命令：

```powershell
npm run typecheck
npm run build
npm test
# 在原站与最新生产预览均运行时：
npm run test:visual:baseline
npm run test:visual
npm run test:breakpoints
```

重新构建后需重启已运行的生产预览，避免使用旧的服务端代码。详细服务启动方式见迁移验收记录。

## 限制与回退

验证环境为 Windows Chromium、DPR 1；第三方 iframe 在截图测试中使用固定响应和遮罩。其他浏览器、真机、第三方视频播放、依赖告警处理及正式上线仍需分别验收。

原 HTML 仓库与原 CSS/图片均保持完整；回退配色时移除 `useLegacyPage` 对 `color-theme.css` 的加载，并恢复首页的页面标记。保留此前的 `alignment-fixes.css` 即可保留对齐修复。
