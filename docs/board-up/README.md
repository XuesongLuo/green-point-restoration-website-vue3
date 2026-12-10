# Emergency Board-Up 页面

日期：2026-12-09。

## 当前状态

- 本地页面：`http://127.0.0.1:4173/board-up`。
- 计划正式地址：`https://greenpointrestore.com/board-up`。
- 已完成页面、手机适配、一键拨号、现有导航入口和独立邮件提交接口。
- **未部署到正式域名。** 未生成或印刷消防转介卡，也未宣称获得 SMFD 认可。
- **未收到 OpenGov 报价。** 价格区显示来电确认，没有编造、估算或套用其他公司的金额。
- **未收到收件邮箱及发信凭据。** 在线申请明确显示暂不可用，字段及提交按钮关闭；一键拨号始终可用。

## 页面内容和入口

1. 24/7 Emergency Board-Up Services 主标题。
2. CALL NOW: (714) 882-9008，链接为 `tel:+17148829008`。
3. Our Services：门窗封板、火灾后财产保护、紧急防护。
4. Pricing：待提供正式报价后按原始项目、单价、单位和条件录入。
5. Request Service：姓名、房屋地址、电话、现场情况。

手机使用单列内容和底部拨号入口，输入字段字号为 16px。页脚采用简化版本，页面没有额外 App 或新域名依赖。

原站 Services 下拉菜单与页脚已加入 Emergency Board-Up 链接。页面地址 `/board-up` 不随文案、报价或联系方式更新而改变；二维码应始终指向正式 HTTPS 地址，而不是本地地址。

## 维护内容与报价

文件：`app/data/board-up.ts`。

- 修改 `phone` 和 `telephone` 更新本页电话，错误提示与邮件来源也读取该数据。
- 修改 `services` 更新服务卡片。
- `pricing` 当前为空；仅在拿到实际 OpenGov 提交文件后填入准确内容。
- 每条报价保留 `service`、`price`、`unit`、`conditions`，不自行添加折扣、免费服务、收费上限或估算金额。
- 保存报价来源和生效日期，核对后再替换来电确认提示。

注意：现有旧页面仍有各自电话文案，如今后修改全站电话，需要一起检查；本文件集中管理的是 Board-Up 页面及其接口。

## 开启邮件接收

生产服务需运行 Nuxt 的 Node 服务端，不能只上传静态页面。新增接口不依赖原来浏览器内的申请流程。

配置变量见根目录 `.env.example`。本地开发可复制为 `.env` 并填写，生产环境应在托管平台的私密环境变量中填写：

| 变量 | 用途 |
| --- | --- |
| `NUXT_SMTP_HOST` | 发信服务主机 |
| `NUXT_SMTP_PORT` | SMTP 端口，465 使用直接 TLS，587 使用 STARTTLS |
| `NUXT_SMTP_SECURE` | 465 填 true；587 填 false，仍强制升级 TLS |
| `NUXT_SMTP_USER` | 发信账号 |
| `NUXT_SMTP_PASSWORD` | 发信凭据，不能放到网页、Git 或聊天中 |
| `NUXT_BOARD_UP_FROM` | 发信邮箱地址，填写纯地址 |
| `NUXT_BOARD_UP_TO` | 接收申请的邮箱地址，填写单个纯地址 |

收件邮箱可以是 Gmail；发信服务和收件邮箱不一定相同。如果使用 Gmail 发信，本实现可用于支持应用密码的账号；Google 要求账号先开启两步验证，部分组织或高级保护账号可能不可用，见 [Google 应用密码说明](https://support.google.com/accounts/answer/185833?hl=en)。当前实现未接 Google OAuth；账号不支持应用密码时，需要改用支持的 SMTP 发信服务或另外接 OAuth。

SMTP 配置依据 [Nodemailer 文档](https://nodemailer.com/smtp)。不要使用 Gmail 主密码代替适用的发信凭据。

配置完整后页面会开放申请表；这只表示配置齐全，不证明生产邮箱已成功连通。上线前应确认真实接收情况。当前没有提供真实邮箱，所以未发送任何真实测试邮件。

## 接口行为

- `GET /api/board-up/availability` 只返回布尔状态，不返回邮箱或凭据。
- `POST /api/board-up` 校验四个字段；成功发送并获得 SMTP 接收确认后才返回成功。
- 发送失败保留用户输入，页面给出来电替代方式，不展示成功提示。
- 收件人和发件人只来自私密配置，用户不能指定邮件接收人；邮件为纯文本。
- 不写入浏览器 sessionStorage、数据库或提交内容日志。
- 配有同源检查、字段长度限制、honeypot 和单进程内存限流：同一直接连接 IP 十分钟最多五次提交尝试。
- 当前限流不信任客户端转发 IP；部署在反向代理、多实例或 serverless 环境时，需要根据实际平台配置可信 IP 和共享限流。当前不是多实例生产限流方案。

## 检查与结果

```powershell
npm run typecheck
npm run build
npm test
npm run test:board-up:mail
```

- 19 项功能回归全部通过，结果见 [functional-results.json](functional-results.json)。类型检查和生产构建通过。
- 页面在 320、360、375、390、640、641、768、900、901、1024、1280、1440、1920px 检查布局，无横向溢出。
- 截图：`evidence/`，包含桌面、平板和手机。
- 邮件测试：[mail-integration.json](mail-integration.json)。测试使用本地模拟 SMTP 和假邮箱，覆盖服务端校验、失败后保留输入、成功发送四项信息、限流与私密配置不出现在 HTML 中。
- 已复查原站导航、评价、FAQ、旧申请流程、配色及 About 响应式行为。

后续全站截图和断点脚本已将新增 Board-Up 导航纳入批准基准，结果写入本目录的 `regression/`，不覆盖前期的历史报告。

## 正式上线前剩余事项

- [ ] 提供并核对 OpenGov 原始报价。
- [ ] 确定收件邮箱、发信服务和私密凭据，验证真实收件。
- [ ] 部署新版本到现有 `greenpointrestore.com` 托管环境，验证 `/board-up` 直接访问和刷新。
- [ ] 根据实际托管环境检查可信代理 IP、限流、TLS 和发信连通性。
- [ ] 用实际手机扫描正式 URL 的二维码并拨号，再印刷转介卡。

保持链接地址不变即可在以后更新内容，无需因普通文案或价格更新重新印刷相同 URL 的二维码。
