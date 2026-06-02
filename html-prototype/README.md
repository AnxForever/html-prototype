# html-prototype

快速产出单文件 HTML 原型的 skill。给客户/团队演示、需求确认、布局探索用。

## 适用场景

- "做一个 XX 页面给我看看" → 数分钟内产出可点击 demo
- 客户需求确认阶段，先出原型对齐再投入开发
- 内部方案评审，验证信息架构和交互流
- 设计师交付前的快速 HTML 化

## 不适用

- 真实生产项目（React/Vue/Next）→ 用 `frontend-patterns`
- 带后端的完整应用 → 用 `backend-patterns` + `frontend-patterns`
- 性能优化 / 深度可访问性 / 国际化 → 原型不做这些

## 风格

- **clean-modern**：现代克制、留白、白底蓝主色（#2563eb）
- **gov-portal**：政务风、浅蓝主色（#1e88e5）、信息密集

## 快速使用

```bash
# 1. 拷贝模板
cp "C:\Users\34758\.claude\skills\html-prototype\assets\template-clean-modern.html" ./prototype.html

# 2. 编辑内容（按 references/styles-clean-modern.md 的类名白名单）

# 3. 校验
node "C:\Users\34758\.claude\skills\html-prototype\scripts\validate-prototype.mjs" ./prototype.html

# 4. 浏览器双击 prototype.html
```

## 迭代日志

- **v0.1.0** (2026-06-02) —— 初始版本，2 套风格、5 个布局、8 个组件

## 维护原则

1. **patterns-and-pitfalls.md 是 append-only** —— 每次踩坑追加，不修改历史
2. **新增 layout 必须配 examples.md 案例** —— 没有案例的 layout 不会被使用
3. **新增 P0 规则必须同步到校验脚本** —— 规则要可机器化才算落地
4. **类名白名单 = 单一来源** —— styles-*.md 改了，template-*.html 要同步改
