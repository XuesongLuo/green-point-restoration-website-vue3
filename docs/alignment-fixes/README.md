# 页面对齐修复

日期：2026-12-09。用户确认修正前次检查发现的三处问题。

本文件保留对齐修复阶段的记录；后续配色优化和最新检查见 [配色优化记录](../color-optimization/README.md)。

## 修改

- 首页评价卡片在并排显示时，将姓名与星级统一靠底对齐。
- 在 1025–1179px 窗口范围内，将换行后的第三张评价卡片居中，保持与前两张相同宽度。
- Contact 页在 721px 以上采用对称的 120px 两侧列，修复电话横条中心向右偏移 34px 的问题。720px 以下保留原单列布局。

修复位于 `public/css/alignment-fixes.css`，仅首页与 Contact 页加载。原 CSS、图片和 HTML 对照仓库未改动。

## 验证

- Node 24.20.0（fnm）下类型检查及生产构建通过。
- 功能回归及独立对齐断言共 14 项；最新结果见 [functional-results.json](functional-results.json)。
- 对齐断言覆盖 375、390、640、641、720、721、768、1024、1025、1100、1179、1180、1280、1440px，验证同排姓名星级对齐、换行卡片居中、联系电话居中及无横向溢出。
- 首页和 Contact 各 7 组截图对照通过，共 14 组；8 组精确一致，其余仅圆角边缘抗锯齿差异。
- 两页共 54 组断点前后元素尺寸和计算样式对照通过。
- 已目视检查桌面评价、1100px 换行布局和 Contact 横条的截图。

对照基准明确为“原 HTML + 用户批准的对齐修复 CSS”，用来检查修复以外的回归；独立几何断言用于验证修复结果。原始迁移阶段的 55 组截图报告保留在 `docs/migration/`，属于本次修复前的历史记录。

结果文件：

- [首页截图结果](visual-results-homepage.json)
- [Contact 截图结果](visual-results-contact.json)
- [断点结果](breakpoint-results.json)

新截图：`reviews-desktop.png`、`reviews-1100.png`、`contact-callout.png`。完整对照图位于本目录的 `evidence/`。

`npm run test:visual:baseline`、`npm run test:visual`、`npm run test:breakpoints` 现默认使用批准后的基准，结果写入本目录。直接运行不带 `--approved-fixes` 的底层脚本，仍可检查与未修正原 HTML 的差异；首页及 Contact 的批准差异是预期结果。
