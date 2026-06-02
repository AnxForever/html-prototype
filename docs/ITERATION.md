# 实战经验迭代流程

> **这个文档是这个仓库最重要的内容**。skill 的价值不在"我写得多好"，而在"团队用得越多越好"。

## 核心理念

```
v0.1.0 写出来 → 团队用起来 → 实战反馈 → 提 PR → 合并 → 所有人升级
       ↑                                                            ↓
       └────────────────────────────────────────────────────────────┘
```

**谁提 PR 都行**。维护者不一定是技术最好的人，最常使用的人提的 PR 最有价值。

---

## 4 类典型反馈

### 1. 🐛 踩坑了（必提）

**场景**：你按 skill 流程出原型，结果某个地方崩了 / 不好看 / 不符合规范。

**怎么做**：
1. 在 `html-prototype/references/patterns-and-pitfalls.md` 追加新条目（P-XXX）
2. 如果是机器可检查的，同步加一条到 `html-prototype/scripts/validate-prototype.mjs`
3. 提 PR，标题前缀 `fix:` 或 `pitfall:`

**示例 PR**：
> **fix: 模态框在 768px 以下被遮罩遮挡**
>
> 实战发现：移动端打开模态框时，遮罩覆盖不全。
> 根因：`.modal-mask` 没设 `inset: 0` 的 z-index 上下文。
> 修复：加了 `z-index: 1000` 和 `overflow: hidden`。
>
> 同步更新：patterns-and-pitfalls.md 加 P-106 条目。

### 2. ✨ 想加新风格

**场景**：客户/PM 想要"暗色科技感" / "杂志感" / "医疗风"等现有 2 套风格之外的视觉。

**怎么做**：
1. 创建 `html-prototype/assets/template-<style-name>.html`（参考现有 2 套模板）
2. 创建 `html-prototype/references/styles-<style-name>.md`（参考 styles-clean-modern.md 的 5 段结构）
3. 更新 SKILL.md 的"风格选择表"和 description 触发短语
4. 提 PR，标题前缀 `feat: add <style-name> style`

**示例 PR**：
> **feat: add dark-tech style**
>
> 适用场景：客户演示内部系统、SaaS 工具夜间模式、监控大屏。
> Tokens: 主色 #00d4ff（青蓝），背景 #0a0e1a（深黑），字体 JetBrains Mono
> 类名白名单: 25 个
> 反模式: 禁止圆角 > 4px、禁止浅色文字

### 3. 🧩 想加新组件

**场景**：8 个核心组件不够用，需要日期选择器 / 下拉菜单 / Tabs / Accordion / 分步上传等。

**怎么做**：
1. 在 `html-prototype/references/components.md` 追加组件配方
2. **关键**：把组件 HTML 片段加到对应 `template-*.html`（让模板自带这个组件）
3. 提 PR，标题前缀 `feat: add <component-name> component`

**示例 PR**：
> **feat: add date-picker component**
>
> 配方：components.md 加第 9 节"Date Picker"
> 模板更新：template-clean-modern.html 加 `<style>` 块定义 `.date-picker` 类
> 验证：用 dashboard 场景的"日期筛选"测试通过

### 4. 📐 想加新布局

**场景**：5 个布局骨架（dashboard/landing/list/form/detail）之外需要其他（如"工作流画布" / "时间线" / "画板"）。

**怎么做**：
1. 在 `html-prototype/references/layouts.md` 追加布局骨架
2. 同步在 `html-prototype/references/examples.md` 加 1 个端到端案例
3. 提 PR，标题前缀 `feat: add <layout-name> layout`

---

## 实战反馈记录模板

在提 PR 前，先记录下（方便写 PR 描述）：

```markdown
## 实战背景
- 客户/项目：
- 用了什么 layout：
- 用了什么风格：

## 实际表现
- 哪里好：
- 哪里卡：
- 哪里想加：

## 建议改动
- 改哪个文件：
- 加什么内容：
- 是否破坏向后兼容（已有原型是否需要改）：

## 验证
- 跑了哪些场景测试：
- validate-prototype.mjs 是否通过：
```

---

## PR 流程

### Step 1: Fork + 克隆

```bash
# 第一次
git clone https://github.com/AnxForever/html-prototype.git
cd html-prototype

# 创建分支
git checkout -b feat/dark-tech-style
# 或
git checkout -b fix/modal-mobile-zindex
```

### Step 2: 修改

```bash
# 改了 skill 内容
$EDITOR html-prototype/SKILL.md
# 或加了新文件
cp dark-tech-template.html html-prototype/assets/
```

### Step 3: 自测

```bash
# 把你的分支同步到本地 skill 目录测试
cp -r html-prototype/* ~/.claude/skills/html-prototype/

# 用 1-2 个真实需求测试
# 在 Claude Code 里说"做个 XXX 原型"

# 跑校验
cd html-prototype
node scripts/validate-prototype.mjs assets/template-*.html
```

### Step 4: 提交

```bash
git add .
git commit -m "feat: add dark-tech style for night-mode dashboards"
git push origin feat/dark-tech-style
```

### Step 5: 在 GitHub 提 PR

- 标题：`feat: add dark-tech style for night-mode dashboards`
- 描述：按 `.github/PULL_REQUEST_TEMPLATE.md` 填写
- 关联 Issue：如有

### Step 6: 维护者 Review

- 主维护（AnxForever）会在 1-3 工作日内 review
- 必要时来回讨论
- 通过后 merge

### Step 7: 全员升级

合并后所有同事：
```bash
npx skills update html-prototype
```

---

## 维护者 Review 关注点

- **不破坏向后兼容**：已有原型不应该因为你的改动而坏掉
- **符合规范**：参考 references/ 已有文档的格式
- **校验通过**：`validate-prototype.mjs` 必须 exit 0
- **examples 配套**：新组件/布局必须在 `examples.md` 有对应案例
- **反模式明确**：新风格必须有"反模式"段，避免后续误用

---

## 紧急修复通道

发现 skill 有严重 bug（导致原型打不开、文件损坏）：
- 直接在群里 @AnxForever
- 维护者会 hotfix 立即发布（绕过常规 review）
- 事后补 PR 记录

---

## 长期路线图（参考）

按团队需求动态调整，每次迭代更新本节：

- [x] v0.1.0 起步版：2 套风格、5 布局、8 组件
- [x] v0.1.1 pushy description + evals.json
- [ ] v0.2.0 ???（等你提）
- [ ] v0.3.0 ???

任何人提 Issue 写"v0.2.0 我想加 XX"都会被记录。
