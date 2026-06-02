---
name: html-prototype
description: >
  **Make sure to use this skill** whenever the user wants a browser-openable
  visual mockup of any webpage — dashboard, landing page, settings page,
  admin console, registration flow, product detail, list view, login page
  — **even if they don't say "HTML" or "prototype" explicitly**. Triggers
  on "做 HTML 原型", "快速做个页面 demo", "搭个静态原型", "mockup 一下",
  "出个单文件 HTML", "做一个 XX 页面给我看看", "生成可点击的原型", "画个
  界面", "做个 dashboard 看看", "出个落地页", or any specific page type
  (dashboard/landing/form/detail/list) needing a clickable demo.

  Outputs a single self-contained .html with inline CSS/JS in clean-modern
  (SaaS/tools default) or gov-portal (政府/央企/内网) style. Auto-picks
  gov-portal on 政务/政府/央企/内网/门户 keywords.

  Do NOT use for: real React/Vue projects (→ frontend-patterns), apps
  needing a real backend (→ backend-patterns), or pure ASCII wireframes.
version: 0.1.1
---

# HTML Prototype

## 这个 Skill 做什么

生成**单文件 HTML 原型**：用户描述一个页面/界面需求，产出 1 个 `.html` 文件，浏览器双击即开。提供 2 套视觉风格（clean-modern 现代克制、gov-portal 政务风），8 个核心组件配方，5 个布局骨架，全部基于原生 CSS + 内嵌 JS（按需引入 Chart.js）。

## 何时使用 / 何时不用

**使用**（适合需求确认、内部评审、布局探索）：
- 客户说"想要一个 XX 页面/系统"，先出个原型给客户看
- 团队内部评审"这个流程/信息架构行不行"
- 设计师/PM 快速验证布局方向，不写代码也能出可点击 demo
- 给后端/前端开发者讲解"我要的东西长这样"

**不用**（交给其他 skill 或工具）：
- 用户要 React/Vue/Next 真实项目代码 → 走 `frontend-patterns`
- 用户要带真实后端的应用 → 走 `backend-patterns` + `frontend-patterns`
- 用户只要文字 wireframe / 低保真线框 → 直接 markdown 即可

## 工作流（5 步精简版）

1. **澄清** —— 必问 2 个问题：风格（clean-modern / gov-portal）、页面类型（dashboard / landing / form-flow / detail / list+filter）。详细 7 问见 `references/workflow.md`。
2. **拷贝模板** —— 把 `assets/template-<style>.html` 复制到输出目录。
3. **读风格规范** —— Read 对应的 `references/styles-<style>.md`，获得类名白名单和必查清单。
4. **填内容** —— 从 `references/layouts.md` 选布局骨架 HTML 粘进 `#app`，用 `assets/data-helpers.js` 工具生成 mock 数据，按需引入 `assets/chart-helper.js`。
5. **校验** —— `node scripts/validate-prototype.mjs <输出文件>`，通过后告诉用户文件路径 + 双击打开方式。

## 风格选择

| 风格 | 适用 | 调性 | 不适用 |
|---|---|---|---|
| **clean-modern** | SaaS、工具、仪表盘、落地页、内部产品 | 现代、克制、留白、信息密度适中 | 强企业感、强品牌调性 |
| **gov-portal** | 政务、央企、内网、流程系统、信息密集型 | 浅蓝主色、信息密集、表格优先 | 创意/营销/视觉冲击 |

**默认选 clean-modern**（除非用户提到"政务/政府/央企/内网/门户"）。

## 必查清单 P0（每次生成后过一遍，可勾选）

```markdown
- [ ] 包含 <!DOCTYPE html> + <meta charset> + <meta name="viewport">
- [ ] 字号 ≥ 14px（正文）、按钮 hit-area ≥ 36px
- [ ] hover/focus 状态不只靠颜色（配图标或文字）
- [ ] 列表 > 20 条必加占位分页或"显示更多"
- [ ] 表单有必填校验 + 错误态样式
- [ ] 图表容器 position:relative + 明确高度
- [ ] 不引外部图片（占位 + 注释）
- [ ] 不写 TODO/FIXME（用 [待用户补充]）
- [ ] 跑过 validate-prototype.mjs，exit 0
```

详细踩坑见 `references/patterns-and-pitfalls.md`。每完成一项**勾选**，未完成项**明确告诉用户**。

## 遇到问题怎么办（强制原则）

学自通用前后端API对接规范：

1. **立即暂停** —— 发现任何不符合预期（用户需求矛盾 / 技术不可行 / 类名白名单查不到）→ 不要硬猜或绕过
2. **立即询问** —— 把问题说清楚，列出可能的方案 A / B / C，让用户选
3. **不要假装问题不存在** —— "可以先这样后续再改"是 v0.1 的反模式
4. **不要在不告知的情况下改变范围** —— 加一个用户没要的"小优化"也要说一声

详见 `references/workflow.md` 的"问题升级"段。

## 资源导览

```
html-prototype/
├── SKILL.md                          ← 你正在看
├── README.md                         维护者说明
├── references/
│   ├── workflow.md                   7 问澄清 + 工作流详解
│   ├── styles-clean-modern.md        风格 A 规范
│   ├── styles-gov-portal.md          风格 B 规范
│   ├── components.md                 8 个核心组件配方
│   ├── layouts.md                    5 个布局骨架 HTML 片段
│   ├── patterns-and-pitfalls.md      踩坑日志(append-only)
│   └── examples.md                   3-5 个端到端案例
├── assets/
│   ├── template-clean-modern.html    干净现代风种子模板
│   ├── template-gov-portal.html      政务风种子模板
│   ├── data-helpers.js               mock/LS/toast/loading 工具
│   └── chart-helper.js               Chart.js 包装(懒加载)
└── scripts/
    └── validate-prototype.mjs        静态校验脚本(5 条硬规则)
```

## 设计原则

1. **可读 > 漂亮** —— 原型是为了让对方理解结构和信息，不是展示视觉表现力
2. **真实数据感 > 漂亮空态** —— mock 数据要"假得真实"（中文姓名、真实格式日期、合理的数字范围）
3. **默认能用 > 自定义灵活** —— 给出可工作的最小集，让用户/Claude 基于此迭代

## 反馈

使用后请告诉用户：哪里想加风格（比如"再加一套暗色科技感"）/ 哪里想加组件（比如"加个日期选择器"）/ 哪里卡住了。这会作为 v0.2+ 的迭代输入。

## 学到了什么（v0.1 → v0.1.1 迭代记录）

> 借鉴同事"通用前后端API对接规范"提炼的 4 条经验：
>
> 1. **强制原则**：遇到问题立即暂停、立即询问、不要绕过（已加入上文"遇到问题怎么办"）
> 2. **检查清单可勾选化**：`✅` 改为 `- [ ]` markdown 任务列表格式（已应用）
> 3. **交付话术明确边界**：做什么 + 没做什么 + 接下来可以怎么做（见 `workflow.md`）
> 4. **不加评审和总结环节**：保持原型"快速"本质，不照搬 9 类文档
>
> 同事规范中**不适用**的部分：9 类产出文档、评审环节、影响范围评估。原型 ≠ 工程实施。
