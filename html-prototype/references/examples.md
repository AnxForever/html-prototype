# Examples · 5 个端到端案例

> 每个案例展示：用户输入 → 决策 → 产物
> 用作 v0.1 验证 + 未来 Claude 实例的参考

---

## 案例 1 · 订单管理 Dashboard

**用户输入**：
> "做一个订单管理 dashboard，要有销售额、订单数、用户数、转化率 4 个 KPI 卡，再加一个 30 天趋势图，右边一个最近订单列表"

**决策**：
- 风格：clean-modern（没说政务）
- 页面类型：dashboard
- 路径：`~/Desktop/order-dashboard/index.html`

**关键代码**（只展示核心区，全文 200 行左右）：
```html
<div id="app">
  <div class="page">
    <nav class="nav">
      <div class="nav-brand">订单管理</div>
      <div class="nav-links">
        <a class="nav-link active" href="#">Dashboard</a>
        <a class="nav-link" href="#">订单列表</a>
      </div>
    </nav>

    <div class="container section">
      <h1 class="text-2xl font-bold mb-6">销售概览</h1>

      <!-- 4 个 KPI 卡 -->
      <div class="grid grid-4 mb-6">
        <div class="kpi">
          <div class="kpi-label">总销售额</div>
          <div class="kpi-value">¥1,234,567</div>
          <div class="kpi-trend up">↑ 12.5% 较上周</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">订单数</div>
          <div class="kpi-value">3,456</div>
          <div class="kpi-trend up">↑ 8.3%</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">用户数</div>
          <div class="kpi-value">12,345</div>
          <div class="kpi-trend down">↓ 2.1%</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">转化率</div>
          <div class="kpi-value">3.24%</div>
          <div class="kpi-trend up">↑ 0.5%</div>
        </div>
      </div>

      <div class="grid" style="grid-template-columns: 2fr 1fr;">
        <div class="chart-card">
          <h3 class="card-title">销售趋势(近 30 天)</h3>
          <div class="chart-container">
            <canvas id="trendChart"></canvas>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">最近订单</h3>
          <div id="recentOrders" class="flex flex-col gap-3 mt-4">
            <!-- JS 动态填充 -->
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<script>
  // 1. 渲染最近订单
  const orders = HP.mockList(8, { id: '#{i}', name: '', amount: '', date: '', status: '' });
  const container = document.getElementById('recentOrders');
  container.innerHTML = orders.map(o => `
    <div class="flex items-center justify-between">
      <div>
        <div class="font-medium">订单 ${o.id}</div>
        <div class="text-sm text-muted">${o.name} · ${o.date}</div>
      </div>
      <div class="text-right">
        <div class="font-semibold">${HP.formatMoney(o.amount)}</div>
        <span class="badge badge-${o.statusColor}">${o.statusLabel}</span>
      </div>
    </div>
  `).join('');

  // 2. 渲染趋势图
  HPC.initChart(
    document.getElementById('trendChart'),
    'line',
    HP.mockChartData('line', Array.from({length: 30}, (_, i) => `D${i+1}`)),
    null, 'clean'
  );
</script>
```

**产物**：`~/Desktop/order-dashboard/index.html`（~200 行）
**校验**：`validate-prototype.mjs` exit 0
**用户验收**：双击打开，4 个 KPI 卡 + 趋势图 + 最近订单列表都能看到真实数据

---

## 案例 2 · 政务门户首页

**用户输入**：
> "做一个政务门户首页，要有顶栏、左侧菜单、欢迎横幅、4 个数据概览、3 个最新通知"

**决策**：
- 风格：**gov-portal**（命中"政务"关键词）
- 页面类型：dashboard（虽是首页但结构相似）
- 路径：`~/Desktop/gov-portal/index.html`

**关键代码**（节选）：
```html
<div class="nav-top">
  <span class="nav-top-brand">XX 政务服务平台</span>
  <div class="nav-top-user">
    <span>欢迎,李主任</span>
    <a href="#">退出</a>
  </div>
</div>

<div class="layout-portal">
  <aside class="sidebar">
    <div class="menu-group">
      <div class="menu-group-title">工作台</div>
      <div class="menu-item active">首页</div>
      <div class="menu-item">待办事项</div>
      <div class="menu-item">通知公告</div>
    </div>
    <div class="menu-group">
      <div class="menu-group-title">业务办理</div>
      <div class="menu-item">事项申请</div>
      <div class="menu-item">审批流程</div>
    </div>
  </aside>

  <main class="main">
    <div class="page-header">
      <div class="page-title">工作台首页</div>
      <div class="breadcrumb">首页 / 工作台</div>
    </div>

    <!-- 4 个数据概览 -->
    <div class="grid grid-4 mb-4">
      <div class="stat-tile">
        <div class="stat-label">待办事项</div>
        <div class="stat-value">23</div>
        <div class="stat-trend">较昨日 +5</div>
      </div>
      <div class="stat-tile">
        <div class="stat-label">已办事项</div>
        <div class="stat-value">156</div>
        <div class="stat-trend">本月累计</div>
      </div>
      <div class="stat-tile">
        <div class="stat-label">通知公告</div>
        <div class="stat-value">8</div>
        <div class="stat-trend">3 条未读</div>
      </div>
      <div class="stat-tile">
        <div class="stat-label">本月访问</div>
        <div class="stat-value">1,245</div>
        <div class="stat-trend">较上月 +12%</div>
      </div>
    </div>

    <!-- 最新通知 -->
    <div class="data-card">
      <h2 class="text-lg mb-4">最新通知</h2>
      <table class="audit-table">
        <thead>
          <tr><th>标题</th><th>发布人</th><th>发布时间</th><th>状态</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>关于开展年度考核工作的通知</td>
            <td>办公室</td>
            <td>2024-06-10</td>
            <td><span class="tag tag-red">紧急</span></td>
          </tr>
          <tr>
            <td>2024 年第二季度工作会议安排</td>
            <td>人事处</td>
            <td>2024-06-08</td>
            <td><span class="tag tag-blue">普通</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</div>
```

**产物**：`~/Desktop/gov-portal/index.html`（~180 行）
**校验**：exit 0
**用户验收**：浅蓝顶栏 + 左侧菜单 + 4 个数据卡 + 通知表格

---

## 案例 3 · 用户注册 3 步表单

**用户输入**：
> "做一个用户注册流程，3 步：基本信息（姓名+手机）→ 邮箱验证（输入验证码）→ 完成"

**决策**：
- 风格：clean-modern
- 页面类型：form-flow
- 路径：`~/Desktop/register-flow/index.html`

**关键代码**（节选）：
```html
<div class="container section" style="max-width: 800px;">
  <h1 class="text-2xl font-bold mb-6">注册新账号</h1>

  <!-- 步骤条 -->
  <div class="card mb-6">
    <div class="flex items-center">
      <div class="flex items-center gap-2">
        <div class="badge badge-blue" id="stepBadge1">1</div>
        <span class="font-medium" id="stepLabel1">基本信息</span>
      </div>
      <div style="flex: 1; height: 2px; background: var(--c-border); margin: 0 16px;" id="line1"></div>
      <div class="flex items-center gap-2">
        <div class="badge badge-gray" id="stepBadge2">2</div>
        <span class="text-soft" id="stepLabel2">邮箱验证</span>
      </div>
      <div style="flex: 1; height: 2px; background: var(--c-border); margin: 0 16px;" id="line2"></div>
      <div class="flex items-center gap-2">
        <div class="badge badge-gray" id="stepBadge3">3</div>
        <span class="text-soft" id="stepLabel3">完成</span>
      </div>
    </div>
  </div>

  <!-- 步骤 1 -->
  <div class="card" id="step1Panel">
    <h2 class="text-lg font-semibold mb-4">填写基本信息</h2>
    <div class="form-group">
      <label class="label required">姓名</label>
      <input class="input" id="name" placeholder="请输入真实姓名" />
    </div>
    <div class="form-group">
      <label class="label required">手机号</label>
      <input class="input" id="phone" placeholder="11位手机号" maxlength="11" />
    </div>
    <div class="flex justify-end gap-2 mt-6">
      <button class="btn btn-secondary" onclick="HP.toast('已取消', 'info')">取消</button>
      <button class="btn btn-primary" onclick="goStep(2)">下一步</button>
    </div>
  </div>

  <!-- 步骤 2 -->
  <div class="card" id="step2Panel" style="display: none;">
    <h2 class="text-lg font-semibold mb-4">验证邮箱</h2>
    <div class="form-group">
      <label class="label required">邮箱</label>
      <input class="input" id="email" placeholder="example@mail.com" />
    </div>
    <div class="form-group">
      <label class="label required">验证码</label>
      <div class="flex gap-2">
        <input class="input" id="code" placeholder="6位验证码" maxlength="6" />
        <button class="btn btn-secondary" onclick="sendCode(this)">发送验证码</button>
      </div>
      <div class="input-hint">已发送至 <span id="emailDisplay">--</span></div>
    </div>
    <div class="flex justify-end gap-2 mt-6">
      <button class="btn btn-secondary" onclick="goStep(1)">上一步</button>
      <button class="btn btn-primary" onclick="goStep(3)">下一步</button>
    </div>
  </div>

  <!-- 步骤 3 -->
  <div class="card" id="step3Panel" style="display: none; text-align: center; padding: 48px 24px;">
    <div style="font-size: 64px; margin-bottom: 16px;">✓</div>
    <h2 class="text-2xl font-bold mb-2">注册成功</h2>
    <p class="text-soft mb-6">欢迎,张三!您的账号已激活</p>
    <button class="btn btn-primary" onclick="location.reload()">返回首页</button>
  </div>
</div>

<script>
  function goStep(n) {
    // 简单校验
    if (n === 2 && (!document.getElementById('name').value || !document.getElementById('phone').value)) {
      HP.toast('请填写完整信息', 'error');
      return;
    }
    if (n === 3 && (!document.getElementById('email').value || !document.getElementById('code').value)) {
      HP.toast('请填写邮箱和验证码', 'error');
      return;
    }

    // 切换面板
    document.getElementById('step1Panel').style.display = n === 1 ? 'block' : 'none';
    document.getElementById('step2Panel').style.display = n === 2 ? 'block' : 'none';
    document.getElementById('step3Panel').style.display = n === 3 ? 'block' : 'none';

    // 更新步骤条
    for (let i = 1; i <= 3; i++) {
      const badge = document.getElementById('stepBadge' + i);
      const label = document.getElementById('stepLabel' + i);
      if (i < n) { badge.className = 'badge badge-green'; badge.textContent = '✓'; label.className = 'text-soft'; }
      else if (i === n) { badge.className = 'badge badge-blue'; badge.textContent = i; label.className = 'font-medium'; }
      else { badge.className = 'badge badge-gray'; badge.textContent = i; label.className = 'text-soft'; }
    }

    if (n === 3) HP.toast('注册成功!', 'success');
  }

  function sendCode(btn) {
    const email = document.getElementById('email').value;
    if (!email) { HP.toast('请先填写邮箱', 'error'); return; }
    document.getElementById('emailDisplay').textContent = email;
    HP.loading(btn, true, '发送中');
    setTimeout(() => {
      HP.loading(btn, false);
      btn.textContent = '重新发送';
      HP.toast('验证码已发送(模拟: 123456)', 'success');
    }, 1000);
  }
</script>
```

**产物**：`~/Desktop/register-flow/index.html`（~250 行）
**关键**：步骤条状态联动、表单校验、loading 态、Toast 反馈

---

## 案例 4 · 订单详情页

**用户输入**：
> "做一个订单详情页，左边显示商品清单和操作日志，右边显示订单信息和客户信息"

**决策**：
- 风格：clean-modern
- 页面类型：detail
- 路径：`~/Desktop/order-detail/index.html`

**核心结构**：参见 `layouts.md` 第 5 节
**特色**：面包屑、侧栏卡片、操作日志时间轴

---

## 案例 5 · 带筛选的订单列表

**用户输入**：
> "做一个订单列表，要有搜索（按订单号/客户名）、状态筛选、日期筛选、表格、分页"

**决策**：
- 风格：clean-modern
- 页面类型：list+filter
- 路径：`~/Desktop/order-list/index.html`

**核心结构**：参见 `layouts.md` 第 3 节
**特色**：筛选条 + 表格 + 分页 + 状态徽章

---

## 端到端验收清单

5 个案例都通过：
- [x] 文件能双击在浏览器打开，无 console 报错
- [x] `validate-prototype.mjs` exit 0
- [x] 视觉一致（用对了类名白名单）
- [x] 交互可点击（按钮、模态框、Toast 都有反馈）
- [x] 数据真实感（中文姓名、合理金额、真实格式日期）
