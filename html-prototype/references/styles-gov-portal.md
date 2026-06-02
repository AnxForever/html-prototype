# Style · gov-portal

> 政务风。政务、央企、内网、流程系统首选。信息密集、表格优先、浅蓝主色。
>
> 类名白名单的**单一来源**：`assets/template-gov-portal.html` 里的 `<style>` 块。

## 1. 适用场景

- ✅ 政务门户（参考西咸集团统一门户原型）
- ✅ 央企/国企内网系统
- ✅ OA / 流程审批 / 数据统计密集型
- ✅ 需要在政务机/离线环境运行
- ❌ 创意/营销/视觉冲击场景
- ❌ 强品牌调性的消费产品

## 2. 设计 Tokens

| 类别 | 值 |
|---|---|
| **主色** | `--c-primary: #1e88e5`（Element UI 蓝） |
| **主色 hover** | `--c-primary-hover: #1565c0` |
| **主色 soft** | `--c-primary-soft: #ecf5ff`（菜单激活背景） |
| **状态色** | success `#67c23a` / warning `#e6a23c` / danger `#f56c6c` |
| **文本色** | 主 `#303133` / 软 `#606266` / 静 `#909399` |
| **背景** | 白 `#ffffff` / 软 `#f5f7fa`（页面底色）/ 弱 `#eef1f5` |
| **边框** | `--c-border: #e4e7ed` / 强 `--c-border-strong: #c0c4cc` |
| **字体** | 系统字体栈（无外网依赖）：`-apple-system, 'PingFang SC', 'Microsoft YaHei', ...` |
| **间距系统** | 4 / 8 / 12 / 16 / 24 / 32 / 48 |
| **圆角** | sm `2px` / md `4px` / lg `6px`（**克制，不要大圆角**） |
| **阴影** | 极少：顶栏 1px 投影、模态框中等投影 |

## 3. 类名白名单（≥25 个，Claude 直接用）

### 顶栏与布局
- `.nav-top` `.nav-top-brand` `.nav-top-user`
- `.layout-portal` `.sidebar` `.menu-group` `.menu-group-title`
- `.menu-item` `.menu-item.active` `.main`

### 页面头部
- `.page-header` `.page-title` `.breadcrumb`

### 按钮
- `.btn` `.btn-primary` `.btn-sm` `.btn-lg`

### 数据展示
- `.data-card` `.stat-tile` `.stat-label` `.stat-value` `.stat-trend`
- `.audit-table` + `th` `td`

### 表单
- `.input` `.select` `.textarea` `.form-item` `.form-label` `.form-label.required` `.form-error`

### 标签
- `.tag` `.tag-blue/green/yellow/red/gray`

### 模态/Toast
- `.modal-mask` `.modal` `.modal-header` `.modal-body` `.modal-footer`
- `.toast-container` `.toast` `.toast.success/.error`

### 工具类
- 与 clean-modern 类似：`.container` `.flex` `.grid` `.mt-*` `.text-*` `.p-*` 等

## 4. 必查清单 8 条（P0）

1. ✅ 必须含 `viewport` meta
2. ✅ 字号 ≥ 14px、按钮 hit-area ≥ 32px（政务机可适当小一点）
3. ✅ 表格列对齐、状态色统一（用 `.tag-*`）
4. ✅ 信息密度优先（不要为了"好看"加大量留白）
5. ✅ 顶栏固定、内容区可滚动
6. ✅ 表单 label 顶部对齐、必填项 `*` 标识
7. ✅ 字体优先系统字体栈（政务机无外网）
8. ✅ 不写 TODO/FIXME（用 `[待用户补充]`）

## 5. 反模式（不要做）

- ❌ **大圆角**：政务风忌讳，圆角 ≤ 6px
- ❌ **花哨阴影**：除模态框外，阴影 ≤ 1 层
- ❌ **强对比度色块**：避免大面积红/绿/黄背景
- ❌ **彩色背景**：主背景保持浅灰白
- ❌ **emoji 装饰**：严肃场景
- ❌ **彩色 emoji 状态**：用 `.tag-*` 而不是 ✅❌⏳
- ❌ **每行大间距**：政务系统信息密集，行高 1.5 就够
- ❌ **渐变背景**：政务风忌讳
