# html-prototype · 西安比特飞扬团队共享 Skill

> 快速产出单文件 HTML 原型，给客户演示、内部评审、需求确认用。
> 团队共享 skill，根据实战经验持续迭代。

## 一句话介绍

用户说"做个 HTML 原型" / "mockup 一下" / "做个 dashboard 看看" → 自动激活 → 数分钟内产出可双击打开的 `.html` 文件。

## 快速安装

```bash
# 全局装（推荐，所有项目都能用）
npx skills add https://github.com/AnxForever/html-prototype --skill html-prototype

# 或项目级装（只当前项目用）
cd D:\your-project
npx skills add https://github.com/AnxForever/html-prototype --skill html-prototype --project
```

装完后在 Claude Code 里说"做个销售 dashboard 原型"就会自动激活。

## 包含什么

- **2 套视觉风格**：clean-modern（现代克制） + gov-portal（政务风）
- **5 个布局骨架**：dashboard / landing / list+filter / form-flow / detail
- **8 个核心组件**：nav / card / table / form / modal / toast / chart / loading
- **真实感 mock 数据工具**（HP.mockList）+ Chart.js 包装
- **5 条硬规则校验脚本**（防止双击打不开）
- **完整评估文件**（evals.json + trigger_evals.json + benchmark）

详见 [`html-prototype/SKILL.md`](html-prototype/SKILL.md)。

## 目录结构

```
.
├── README.md                    ← 你正在看
├── LICENSE                       MIT
├── html-prototype/               skill 主体
│   ├── SKILL.md                  主入口
│   ├── README.md                 维护者说明
│   ├── references/               7 个参考文档
│   ├── assets/                   2 模板 + 2 工具
│   ├── scripts/                  校验脚本
│   └── evals/                    4 个评估文件
├── docs/
│   ├── INSTALL.md                详细安装说明
│   ├── ITERATION.md              ⭐ 如何贡献实战经验
│   ├── STYLE_GUIDE.md            风格选择指南
│   └── CHANGELOG.md              版本历史
└── .github/
    └── PULL_REQUEST_TEMPLATE.md  PR 模板
```

## 贡献实战经验

我们用 **PR 流程** 收集和整合实战经验。详见 [`docs/ITERATION.md`](docs/ITERATION.md)。

简版流程：

1. 你用过 skill 几次，记录下"哪里好/哪里卡/哪里想加"
2. Fork 仓库 → 创建分支 → 改 `html-prototype/` 里的内容或加新文件
3. 提 PR，按 `.github/PULL_REQUEST_TEMPLATE.md` 填写
4. 维护者 review → merge → 其他人 `npx skills update` 拉新版本

## 团队约定

- **版本号规则**：v0.MINOR.PATCH（MINOR 加新风格/新组件；PATCH 改 bug/小优化）
- **commit 规范**：`feat: 加暗色风格` / `fix: chart-helper 内存泄漏` / `docs: 更新安装说明`
- **冲突解决**：风格类变更需团队 2 人以上确认；bug 修复 1 人即可
- **保密**：不提交任何客户真实数据到 examples（用 mock 替代）

## 维护者

- 主维护：AnxForever
- 贡献者：见 [Contributors](https://github.com/AnxForever/html-prototype/graphs/contributors)

## 反馈

遇到问题/想加新风格/新组件 → 直接提 Issue 或 PR，详见 [docs/ITERATION.md](docs/ITERATION.md)。
