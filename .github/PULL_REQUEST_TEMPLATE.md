# 提 PR 模板

> 提 PR 前请把下面内容填完。不填会被打回。

## PR 类型

- [ ] 🐛 fix: 修复 bug
- [ ] ✨ feat: 新功能（新风格/新组件/新布局）
- [ ] 📝 docs: 文档更新
- [ ] 🔧 refactor: 重构（不改功能）
- [ ] ⚡ perf: 性能优化

## 实战背景

- 客户/项目：（填空，没有就写"内部使用"）
- 触发的需求：（如"客户要暗色 dashboard"）
- 用了哪个 layout：
- 用了哪个风格：

## 改动内容

**改动的文件**：
- `xxx.md` - 简述
- `xxx.html` - 简述

**新增的文件**（如有）：
- `xxx.html` - 简述

## 验证

- [ ] 用真实需求测试过
- [ ] `node scripts/validate-prototype.mjs assets/template-*.html` exit 0
- [ ] 已有原型不会被破坏（向后兼容）
- [ ] 配套更新了 examples.md（如新增组件/布局）

## 反模式 / 注意事项

- 这个改动有什么坑是后来人需要知道的？
- 有什么 follow-up 还没做的？

## Checklist

- [ ] 改了 `CHANGELOG.md` 的 Unreleased 段
- [ ] 改了 SKILL.md 的"风格选择表"（如新增风格）
- [ ] description 触发短语加了（如新增风格/关键词）
- [ ] `evals/evals.json` 加了新场景（如新增 layout/组件）
- [ ] commit message 用了 `feat:` / `fix:` / `docs:` 前缀
