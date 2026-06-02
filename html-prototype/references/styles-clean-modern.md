# Style · clean-modern

> 现代克制风。SaaS、工具、仪表盘、落地页首选。
>
> 类名白名单的**单一来源**：`assets/template-clean-modern.html` 里的 `<style>` 块。
> 改这里时务必同步改模板,改模板时务必同步改这里。

## 1. 适用场景

- ✅ SaaS 产品落地页
- ✅ 后台/管理类 dashboard
- ✅ 工具类产品页
- ✅ 内部产品/工具（不需要强品牌调性）
- ❌ 强企业感、强品牌调性（用 `gov-portal` 或自定义）
- ❌ 创意/营销/视觉冲击场景

## 2. 设计 Tokens

| 类别 | 值 |
|---|---|
| **主色** | `--c-primary: #2563eb`（Tailwind blue-600） |
| **主色 hover** | `--c-primary-hover: #1d4ed8`（blue-700） |
| **主色 soft** | `--c-primary-soft: #dbeafe`（blue-100，背景/hover） |
| **状态色** | success `#10b981` / warning `#f59e0b` / danger `#ef4444` |
| **文本色** | 主 `#0f172a` / 软 `#475569` / 静 `#94a3b8` |
| **背景** | 白 `#ffffff` / 软 `#f8fafc` / 弱 `#f1f5f9` |
| **边框** | `--c-border: #e2e8f0` / 强 `--c-border-strong: #cbd5e1` |
| **字体** | Inter（英文）+ Noto Sans SC（中文）+ 系统字体栈 |
| **间距系统** | 4 / 8 / 12 / 16 / 24 / 32 / 48（8px 基础） |
| **圆角** | sm `6px` / md `8px` / lg `12px` / xl `16px` |
| **阴影** | soft: 轻悬浮 / elevated: 弹窗和悬浮卡 |

## 3. 类名白名单（≥30 个，Claude 直接用）

### 布局
- `.container` `.page` `.section`
- `.grid` `.grid-2/3/4` `.flex` `.flex-col`
- `.items-center` `.justify-between` `.justify-end`
- `.gap-2/3/4` `.mt-2/4/6` `.mb-2/4/6`
- `.text-sm/base/lg/xl/2xl/3xl` `.font-medium/semibold/bold`
- `.text-soft/.text-muted/.text-primary/.text-success/.text-danger`
- `.text-center` `.p-4/.p-6`

### 按钮
- `.btn` `.btn-primary` `.btn-secondary` `.btn-outline` `.btn-ghost`
- `.btn-sm` `.btn-lg` `.is-loading`（+ `.spinner`）

### 卡片
- `.card` `.card-hover` `.card-title` `.card-body`

### 输入
- `.input` `.select` `.textarea` `.label` `.form-group`
- `.input-error` `.input-hint` `.input-error-msg` `.required`

### 徽章
- `.badge` `.badge-blue/green/yellow/red/gray`

### 表格
- `.table` + `th` `td`（无需额外 class）

### 导航
- `.nav` `.nav-brand` `.nav-links` `.nav-link` `.nav-link.active`
- `.layout-sidebar` `.sidebar` `.menu-item` `.menu-item.active` `.main`

### 业务组件
- `.kpi` `.kpi-label` `.kpi-value` `.kpi-trend.up/.down`
- `.chart-card` `.chart-container`

### 反馈
- `.modal-mask` `.modal` `.modal-title`
- `.toast-container` `.toast` `.toast.success/.error`
- `.spinner`

## 4. 必查清单 8 条（P0）

1. ✅ 必须含 `viewport` meta —— 移动端必崩
2. ✅ 字号 ≥ 14px（正文/按钮）、hit-area ≥ 36px
3. ✅ hover/focus 不只靠颜色（加图标或文字）
4. ✅ 图表容器 `position: relative` + 明确高度
5. ✅ 列表 > 20 条加分页占位
6. ✅ 表单有必填校验 + 错误态样式
7. ✅ 不引外部图片（用占位 + 注释）
8. ✅ 不写 TODO/FIXME（用 `[待用户补充]`）

## 5. 反模式（不要做）

- ❌ **阴影滥用**：不要每张卡都 hover 抬升，最多 1 个 hero flourish
- ❌ **emoji 装饰**：原型不靠 emoji 撑场面，靠真实文案
- ❌ **渐变滥用**：背景渐变 1 处足够，不要按钮、卡片、文本全渐变
- ❌ **网格错位**：所有间距用 `--s-*` token，不要 `13px` `17px` 这种随机值
- ❌ **图标过密**：用 Lucide 文字配套（不要纯图标按钮，至少带 `aria-label`）
- ❌ **彩色文字大段**：正文用 `--c-text-soft`，不要每段都彩色
- ❌ **圆角过大**：CTA 按钮 6px、卡片 12px，最大别超 16px
