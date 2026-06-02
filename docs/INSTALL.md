# 安装说明

## 系统要求

- Claude Code 已安装
- Node.js ≥ 18（用于跑校验脚本）
- 网络可访问 GitHub（首次安装需要）

## 方式 1：全局安装（推荐）

所有项目都能用：

```bash
npx skills add https://github.com/AnxForever/html-prototype --skill html-prototype
```

skill 会装到 `C:\Users\<你>\.claude\skills\html-prototype\`（Windows）或 `~/.claude/skills/html-prototype/`（macOS/Linux）。

**验证**：
- 重启 Claude Code
- 在任意项目里说"做个 HTML 原型"
- 应该自动激活（不再需要说"用 html-prototype skill"）

## 方式 2：项目级安装

只当前项目能用，团队共享（提交到 git 后同事 clone 自动可用）：

```bash
cd D:\your-project
npx skills add https://github.com/AnxForever/html-prototype --skill html-prototype --project
```

skill 会装到 `D:\your-project\.claude\skills\html-prototype\`。

**适用场景**：
- 项目对 skill 有定制（改了 references/ 或 assets/）
- 团队项目希望"clone 即用"

## 方式 3：手动拷贝（离线/特殊环境）

如果 `npx skills add` 不可用：

```bash
# Windows
git clone https://github.com/AnxForever/html-prototype.git
xcopy /E /I html-prototype\html-prototype C:\Users\<你>\.claude\skills\html-prototype

# macOS/Linux
git clone https://github.com/AnxForever/html-prototype.git
cp -r html-prototype/html-prototype ~/.claude/skills/
```

## 升级

```bash
# 全局装
npx skills update html-prototype

# 项目级
cd D:\your-project
npx skills update html-prototype

# 或手动
cd ~/.claude/skills/html-prototype
git pull  # 如果是 git clone 方式装的
```

## 卸载

```bash
# 全局
npx skills remove html-prototype

# 项目级
cd D:\your-project
npx skills remove html-prototype --project
```

## 常见问题

### Q1: 安装后 skill 没自动激活？
- 检查：说"做个 dashboard 原型"是否触发（"做 HTML 原型"是更强的触发短语）
- 解决：参考 [STYLE_GUIDE.md](STYLE_GUIDE.md) 的触发短语列表

### Q2: 校验脚本跑不起来？
- 需要 Node.js ≥ 18
- 检查：`node --version`

### Q3: 改了 skill 里的文件，本地生效吗？
- **全局装**：本地改 `~/.claude/skills/html-prototype/` 立即生效（不需要重启）
- **项目级**：本地改 `.claude/skills/html-prototype/` 立即生效
- **注意**：本地改了下次 `npx skills update` 会被覆盖，重要改动请提 PR 到 GitHub 仓库

### Q4: 同事装了看不到我的最新改动？
- 全局装：让他跑 `npx skills update html-prototype`
- 项目级：让他 `git pull` 项目

## 内部访问（公司内网加速）

如果 GitHub 慢，可以让公司 IT 镜像仓库到内网 Gitea，然后：
```bash
npx skills add https://git.bitfly.local/bitfly/html-prototype --skill html-prototype
```
