# Changelog

所有重要变更记录在这里。格式参考 [Keep a Changelog](https://keepachangelog.com/)。

## [Unreleased]

### 计划中
- 暗色科技感风格（来自客户需求）
- 日期选择器组件（来自订单管理需求）
- 工作流画布布局（来自流程系统需求）

## [0.1.1] - 2026-06-02

### Added
- `evals/evals.json` 4 个端到端测试场景
- `evals/trigger_evals.json` 20 个触发评估（10 should-trigger + 10 near-miss should-not-trigger）
- `evals/benchmark-iteration-1.md` 手工 with-skill vs baseline 对比
- 共享仓库基础设施（README/INSTALL/ITERATION/CHANGELOG）

### Changed
- SKILL.md description 改为 pushy 版本（命中"dashboard/landing/form/detail/list"等关键词即触发）
- 必查清单从 8 条 `✅` 改为可勾选 `- [ ]` 格式
- 交付话术拆为"做了什么 / 没做什么 / 接下来可以怎么做"三段式
- 加"遇到问题怎么办"和"未知问题处理"段

### Fixed
- N/A（首个公开版本）

## [0.1.0] - 2026-06-02

### Added
- 初始版本，2 套视觉风格（clean-modern + gov-portal）
- 5 个布局骨架（dashboard / landing / list+filter / form-flow / detail）
- 8 个核心组件配方
- `assets/data-helpers.js`（HP.mockList / localStorage / toast / loading）
- `assets/chart-helper.js`（HPC.initChart 懒加载 + 错误降级）
- `scripts/validate-prototype.mjs`（5 条硬规则）
- 4 个 references 文档（styles/components/layouts/patterns）

### Notes
- 这个版本是 AnxForever 写完后给团队使用的起点
- 没有触发评估、没有 benchmark、description 不够 pushy
- 这些都在 v0.1.1 补上了
