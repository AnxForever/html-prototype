# Workflow · 7 问澄清 + 工作流详解

> SKILL.md 给了 5 步精简版。这里是详细版：所有可能的问题、决策表、默认行为。
> 实际执行时，**v0.1 只强制问 2 个问题**（Q1 风格 + Q2 页面类型），其他问题看情况。

---

## 7 问澄清清单

### Q1. 风格选哪个？
- **clean-modern**（默认）—— SaaS、工具、仪表盘、落地页
- **gov-portal** —— 政务、央企、内网、流程系统
- **让 Claude 推荐** —— 我看完需求再决定

**自动判断规则**（如果用户没明示）：
| 关键词命中 | 默认 |
|---|---|
| 政务/政府/央企/门户/内网/审批/公文 | gov-portal |
| SaaS/工具/产品/启动/创业 | clean-modern |
| 都没提 | clean-modern |

### Q2. 页面类型？
- **dashboard** —— 仪表盘（KPI + 图表 + 列表）
- **landing** —— 落地页（hero + 特性 + CTA）
- **list+filter** —— 列表筛选（搜索 + 表格 + 分页）
- **form-flow** —— 表单向导（步骤条 + 多步表单）
- **detail** —— 详情页（标题 + 侧栏 + 主体）
- **other** —— 自定义（Claude 看需求决定）

### Q3. 页面叫什么名字？放哪里？
**默认**：`~/Desktop/<项目名>-prototype/index.html`
- 用户可能指定其他路径（如 `D:\test\demo.html`）
- 多个页面用 `index.html` / `list.html` / `detail.html` 区分

### Q4. 核心模块有哪些？（高级）
**默认**：从页面类型推断（见 `layouts.md`）
- 用户可指定（如"dashboard 只要 KPI + 趋势图，不要侧列表"）
- 用户可加（如"再加一个搜索栏"）

### Q5. 文案/数据用什么？
**默认**：用真实感 mock 数据（中文姓名、真实格式日期、合理数字）
- 用户给了文案 → 直接用
- 用户说"随便填" → 用 `data-helpers.js` 的 `mockList` 生成

### Q6. 交互要不要全做？
**默认**：做核心交互（点击切换、模态框、Toast、表单校验）
- 不做：路由、登录鉴权、真实 API 调用

### Q7. 输出后要不要继续迭代？
**默认**：交付后等用户反馈再改
- 用户说"接着改" → 进入迭代模式

---

## 工作流详解（5 步）

### Step 1 · 需求澄清（30 秒内）

**只问 Q1 + Q2**。其他问题看情况问。

如果用户描述很完整（如"做一个订单管理 dashboard，4 个 KPI 卡，1 个趋势图，1 个最近订单列表"），跳过 Q1+Q2 直接进 Step 2。

**反模式**：不要问超过 3 个问题。每多一个问题用户疲劳度 +30%。

### Step 2 · 拷贝模板

```bash
# Windows
copy "C:\Users\34758\.claude\skills\html-prototype\assets\template-clean-modern.html" "<输出路径>\index.html"

# 或 macOS/Linux
cp "/path/to/html-prototype/assets/template-clean-modern.html" "<输出路径>/index.html"
```

**模板已包含**：
- DOCTYPE + viewport + meta charset
- 字体（Inter + Noto Sans SC via Google Fonts CDN，失败时降级到系统字体）
- 图标（Lucide via CDN，可选）
- 基础 reset + 8px 间距系统 + 风格类名白名单
- `<div id="app"></div>` 占位 + 引导注释
- toast 容器 + 初始化脚本

### Step 3 · 读风格规范

按选定风格 Read 对应文件：
- `references/styles-clean-modern.md` —— 看清所有类名白名单、必查清单、反模式
- 或 `references/styles-gov-portal.md`

**关键**：
- 类名白名单里的 class 才是"安全"的
- 必查清单 8 条要在最后过一遍

### Step 4 · 选布局 + 填内容

读 `references/layouts.md`，挑对应布局骨架 HTML 片段粘进 `#app`，然后：
1. 替换文案
2. 替换 mock 数据（用 `assets/data-helpers.js` 的 `HP.mockList` / `HP.mockChartData`）
3. 加交互（用 `HP.toast` / `HP.loading`）
4. 调样式（**优先用 class**，不要 inline style 污染全局）

**5 个布局骨架**：
| 骨架 | 适用 | 关键组件 |
|---|---|---|
| Dashboard | 数据概览 | KPI + 主图表 + 侧列表 |
| Landing | 产品宣传 | Hero + 特性 + Logo 墙 + CTA |
| List+Filter | 列表管理 | 筛选条 + 表格 + 分页 |
| Form-Flow | 多步表单 | 步骤条 + 表单 + 上下步 |
| Detail | 详情展示 | 标题 + 侧栏 + 主体 + 操作区 |

### Step 5 · 校验 + 交付

```bash
# Windows
node "C:\Users\34758\.claude\skills\html-prototype\scripts\validate-prototype.mjs" "<输出文件>"

# macOS/Linux
node "/path/to/html-prototype/scripts/validate-prototype.mjs" "<输出文件>"
```

**校验通过**（exit 0）：
- 告知用户文件路径
- 提示"双击在浏览器打开"
- 简单说明"修改哪些文件可以换风格/加组件"

**校验失败**（exit 1）：
- 修到通过为止，不交付半成品

---

## 默认行为表（"用户没指定时"怎么选）

| 维度 | 默认值 | 理由 |
|---|---|---|
| 风格 | clean-modern | 适用范围最广 |
| 页面类型 | 看关键词推断 | dashboard 出现 → dashboard；表单出现 → form-flow |
| 路径 | `~/Desktop/<项目>-prototype/index.html` | 用户最容易找到 |
| mock 数据 | 真实感（中文姓名、真实日期、合理金额） | "假得真实"比空态好 |
| 交互 | 做核心（点击、模态框、Toast、表单校验） | 体现"可点击 demo"价值 |
| 字体 | Inter + Noto Sans SC（clean） / 系统字体栈（gov） | 兼顾中英文 |
| 响应式 | 基础断点（768px） | 桌面优先，移动端可用即可 |
| 图表库 | Chart.js CDN | 业界标准 |
| 图标库 | Lucide CDN | 轻量、风格统一 |

---

## 何时跳过 Step 1 直接做

如果用户已经给了**完整需求清单**，跳过澄清：
- ✅ "做一个订单管理 dashboard，4 个 KPI（销售额/订单数/用户数/转化率），1 个 30 天趋势图，1 个最近订单列表"
- ✅ "做一个注册页，3 步：基本信息 → 邮箱验证 → 完成"
- ❌ "做个页面"（太模糊，必须问）
- ❌ "做个好看点的"（必须问风格）

---

## 交付时的话术模板

**v0.1 完成时**（明确告诉用户"做了什么 / 没做什么 / 接下来能怎么做"）：

> 原型已生成：`~/Desktop/order-dashboard/index.html`
> 风格：clean-modern · 已通过 `validate-prototype.mjs` 校验
>
> **做了什么**：
> - 4 个 KPI 卡（销售额/订单数/用户数/转化率）
> - 30 天销售趋势图（Chart.js）
> - 最近 8 条订单（mock 数据，状态徽章）
> - 顶部"刷新"按钮（Toast 反馈）
>
> **没做什么**（避免误导）：
> - ❌ 没接真实后端 API（用的 `HP.mockList` 生成）
> - ❌ 没做移动端深度优化（基础 768px 断点）
> - ❌ 没做数据导出/打印
>
> 👉 双击 `index.html` 在浏览器打开
>
> **接下来可以**：
> - 换风格（gov-portal）：复制 `template-gov-portal.html` 改 `<style>` 块
> - 加组件：参考 `references/components.md`（8 个核心组件）
> - 改文案/数据：直接编辑 `index.html` 里的文本
> - 调整布局：参考 `references/layouts.md`（5 个布局骨架）
>
> 哪里想改告诉我，或者直接说"加个搜索栏"、"加个暗色"等。

**用户说"接着改"时**：

- 增量修改（不重写整个文件）
- 修改后重新跑 `validate-prototype.mjs`
- 告诉用户"**改了 X，Y 不变**" —— 让用户知道边界

## 问题升级（强制原则）

> 学自"通用前后端API对接规范"——遇到问题立即暂停、不绕过、不掩盖。

**触发场景**（满足任一就升级）：

1. 用户需求自相矛盾（如"做一个 dashboard 但要 landing 风格"）
2. 类名白名单查不到需要的效果（如"加个霓虹阴影"，clean-modern 没这个）
3. 技术不可行（如"接真实后端 API"——v0.1 范围外）
4. 用户改了 3 次方向但每次都不一样（说明没想清楚）
5. 数据/文案明显需要用户输入（如真实业务名、真实 logo）

**处理流程**：

```
1. 暂停: 不要继续往下做
2. 说清楚: 把问题描述具体、影响范围、可能的方案 A/B/C 列出来
3. 询问: 让用户选择
4. 等回复: 拿到明确答案再继续
```

**话术模板**：

> ⚠️ 遇到一个问题想先和你确认：
>
> **问题**：你想要 [X]，但 [Y 冲突原因]。具体来说：[详细描述]。
>
> **方案 A**：[做法 1，优点 1/优点 2，缺点]
> **方案 B**：[做法 2，优点，缺点]
> **方案 C**：[做法 3 ...]
>
> 你倾向哪个？或者有其他想法？

**反模式**（不要做）：

- ❌ "可以先这样后续再改" —— v0.1 交付就要交付可用版本
- ❌ "我猜你可能想要 [我没问过的功能]，加上了" —— 加功能前必须确认
- ❌ "忽略这个细节" —— 主动告知，让用户决定
- ❌ "和你的需求略有出入但我做了" —— 偏离需求必须停下来确认
