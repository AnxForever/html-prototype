# 群通知模板

> 复制粘贴到群里。3 个版本，按场景选。

---

## 🚀 版本 A：极简版（推荐先发）

> **新工具 · 30 秒装好**
>
> **html-prototype** —— 一个 Claude Code skill，对话里说"做个 dashboard 原型"自动出可双击打开的 HTML 文件，给客户演示/内部评审用。
>
> **一行命令安装：**
> ```
> npx skills add https://github.com/AnxForever/html-prototype --skill html-prototype
> ```
>
> 装完说"做个销售 dashboard"试试。
>
> 反馈 / 想加新风格（新风格/新组件/新布局）→ 提 PR 到仓库：[github.com/AnxForever/html-prototype](https://github.com/AnxForever/html-prototype)
>
> 详细介绍看 👉 [README](https://github.com/AnxForever/html-prototype#readme)

---

## 📋 版本 B：标准版（详细但易读）

> **【新工具】html-prototype skill · 出 HTML 原型提速 10x**
>
> 👋 各位，给大家分享一个内部 skill。
>
> **解决什么痛点**：以前客户说"我想要个 XX 页面看看"我们要花 1-2 天写 demo，现在用 skill **5 分钟出可双击的 HTML**。
>
> **两种风格可切换**：
> - **clean-modern**（蓝主色，现代克制）—— SaaS/工具/dashboard
> - **gov-portal**（政务风，浅蓝主色）—— 政务/央企/内网
>
> **5 个常用布局**已内置：dashboard / 落地页 / 列表筛选 / 表单向导 / 详情页
>
> ### 怎么装？
> ```
> npx skills add https://github.com/AnxForever/html-prototype --skill html-prototype
> ```
> 装完重启 Claude Code 即可。
>
> ### 怎么用？
> 在 Claude Code 里直接说：
> - "做个销售 dashboard，要有 4 个 KPI + 趋势图 + 订单列表"
> - "mockup 一下，做个 SaaS 落地页"
> - "做一个政务门户首页"
>
> skill 会自动激活，问你 2 个问题（风格/页面类型），然后产出 HTML 文件。
>
> ### 怎么贡献实战经验？
> 用了几次觉得哪里要改/想加新风格/新组件 → 直接提 PR 到 [github.com/AnxForever/html-prototype](https://github.com/AnxForever/html-prototype)
>
> 详细流程看仓库里的 `docs/ITERATION.md`。
>
> ### 仓库地址
> 👉 [github.com/AnxForever/html-prototype](https://github.com/AnxForever/html-prototype)
>
> 任何问题群里 @我，或者提 Issue。

---

## 📚 版本 C：详细版（适合邮件 / 知识库）

> **主题：html-prototype skill 介绍 & 团队贡献指南**
>
> 各位好，
>
> 给团队分享一个内部 Claude Code skill：**html-prototype**。解决"客户/PM 要快速看页面效果"的需求，5 分钟出可双击打开的 HTML 文件，比之前手写或拼组件快 10x。
>
> ### 一、是什么
>
> 一个 Claude Code skill（`html-prototype`），激活后能：
> - 产出**单文件 HTML**（双击即开，无需 npm/构建）
> - 2 套视觉风格：**clean-modern**（SaaS/工具/产品）+ **gov-portal**（政务/央企/内网）
> - 5 个布局骨架：dashboard / landing / list+filter / form-flow / detail
> - 8 个核心组件：nav / card / table / form / modal / toast / chart / loading
> - 真实感 mock 数据（HP.mockList）+ Chart.js 图表
> - 5 条硬规则校验脚本（防止打不开）
>
> ### 二、怎么装
>
> 一行命令：
> ```
> npx skills add https://github.com/AnxForever/html-prototype --skill html-prototype
> ```
> 装完重启 Claude Code。说"做个 HTML 原型"或"做个 dashboard 看看"就会自动激活。
>
> 详细安装说明（含项目级/手动安装）：[github.com/AnxForever/html-prototype/blob/main/docs/INSTALL.md](https://github.com/AnxForever/html-prototype/blob/main/docs/INSTALL.md)
>
> ### 三、怎么用
>
> **典型使用流程**（约 5 分钟）：
> 1. 你说："做一个销售 dashboard 原型"
> 2. skill 问 2 个问题：风格（clean-modern 默认）+ 页面类型
> 3. skill 产出 `~/Desktop/sales-dashboard/index.html`（包含 data-helpers.js + chart-helper.js）
> 4. 你双击 `index.html` 在浏览器看效果
> 5. 不满意直接说"加个搜索栏" / "改成政务风" / "KPI 卡去掉一个"
>
> **支持的触发短语**（"做 HTML 原型" / "mockup 一下" / "做个 dashboard 看看" / "出个落地页" / "画个界面" / 任何具体页面类型 + "原型/demo" 关键词）
>
> ### 四、怎么贡献实战经验
>
> 这是最重要的部分 —— **skill 价值靠团队用出来**。
>
> 实战后如果有反馈/想加新功能：
> 1. 提 Issue：bug / 想加新风格 / 想加新组件 / 想加新布局
> 2. 提 PR：参考 `.github/PULL_REQUEST_TEMPLATE.md` 填写
> 3. 维护者（@AnxForever）会在 1-3 工作日 review
>
> **典型贡献场景**：
> - 🐛 客户演示时遇到 bug → 提 fix PR
> - ✨ 客户要"暗色科技感"风格 → 提 feat PR 加新风格
> - 🧩 缺日期选择器 → 提 feat PR 加组件
> - 📐 缺工作流画布布局 → 提 feat PR 加布局
>
> 详细贡献流程：[github.com/AnxForever/html-prototype/blob/main/docs/ITERATION.md](https://github.com/AnxForever/html-prototype/blob/main/docs/ITERATION.md)
>
> ### 五、仓库地址
>
> 👉 [github.com/AnxForever/html-prototype](https://github.com/AnxForever/html-prototype)
>
> ---
>
> 欢迎试用，有任何问题随时找我。
>
> AnxForever

---

## 🎯 发送建议

| 场景 | 用哪个版本 | 渠道 |
|---|---|---|
| 第一次发布 | **版本 A**（先抛钩子） + **版本 C**（附链接） | 钉钉/飞书群 |
| 周会/月会介绍 | **版本 B** | 屏幕共享 + 文档 |
| 新人入职 | **版本 C** | 邮件 / 知识库 |
| 催促贡献 | **版本 A** + 一句"上周有人提的 XX 已合并" | 钉钉/飞书群 |
| 客户演示前提醒 | **版本 A** | 钉钉/飞书群 |

## 群消息发送 checklist

发送前确认：
- [ ] GitHub 仓库已 push 成功（点开链接能看见代码）
- [ ] 仓库是 **public**（否则同事装不上）
- [ ] README.md 在仓库首页能正常渲染
- [ ] `npx skills add <你的 URL> --skill html-prototype` 命令在你机器上自测过

发送后关注：
- [ ] 24 小时内看有没有人反馈装不上
- [ ] 一周内看有没有人提 Issue/PR
- [ ] 两周后发个 follow-up："大家用得怎么样？"
