# Layouts · 5 个布局骨架

> 每个布局给：适用场景 + HTML 骨架 + 关键提示
> 跨风格通用，但类名以 clean-modern 为准；gov-portal 时把 `.card` 改为 `.data-card`、`.badge` 改为 `.tag` 等。

---

## 1. Dashboard（仪表盘）

**适用**：数据概览类页面（销售、运营、监控）

**骨架**：
```html
<div class="page">
  <nav class="nav">
    <div class="nav-brand">产品名</div>
    <div class="nav-links">
      <a class="nav-link active" href="#">Dashboard</a>
      <a class="nav-link" href="#">订单</a>
      <a class="nav-link" href="#">用户</a>
    </div>
  </nav>

  <div class="layout-sidebar">
    <aside class="sidebar">
      <div class="menu-item active">概览</div>
      <div class="menu-item">销售</div>
      <div class="menu-item">用户</div>
      <div class="menu-item">设置</div>
    </aside>
    <main class="main">
      <!-- 页面标题 -->
      <h1 class="text-2xl font-bold mb-6">销售概览</h1>

      <!-- KPI 卡组 -->
      <div class="grid grid-4 mb-6">
        <div class="kpi">
          <div class="kpi-label">总销售额</div>
          <div class="kpi-value">¥1,234,567</div>
          <div class="kpi-trend up">↑ 12.5%</div>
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

      <!-- 主图表 + 侧列表 -->
      <div class="grid" style="grid-template-columns: 2fr 1fr;">
        <div class="chart-card">
          <div class="flex items-center justify-between mb-2">
            <h3 class="card-title">销售趋势</h3>
            <div class="flex gap-2">
              <button class="btn btn-sm btn-secondary">7天</button>
              <button class="btn btn-sm btn-primary">30天</button>
            </div>
          </div>
          <div class="chart-container">
            <canvas id="trendChart"></canvas>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">最新订单</h3>
          <div class="flex flex-col gap-3 mt-4">
            <!-- 重复 5-6 次 -->
            <div class="flex items-center justify-between">
              <div>
                <div class="font-medium">订单 #1234</div>
                <div class="text-sm text-muted">张三 · 5分钟前</div>
              </div>
              <div class="text-right">
                <div class="font-semibold">¥299.00</div>
                <span class="badge badge-green">已支付</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>
```

**关键提示**：
- 顶部 4 个 KPI 卡一定要有对比数据（up/down 箭头）
- 主图表占 2/3 宽度，侧列表占 1/3
- 侧列表要"真实感"（时间、人名、金额）

---

## 2. Landing Page（落地页）

**适用**：产品/服务宣传页

**骨架**：
```html
<div class="page">
  <nav class="nav">
    <div class="nav-brand">产品名</div>
    <div class="nav-links">
      <a class="nav-link" href="#features">特性</a>
      <a class="nav-link" href="#pricing">价格</a>
      <a class="nav-link" href="#about">关于</a>
    </div>
    <button class="btn btn-primary">免费试用</button>
  </nav>

  <!-- Hero -->
  <section class="section" style="background: linear-gradient(180deg, #f8fafc 0%, #fff 100%);">
    <div class="container text-center">
      <span class="badge badge-blue mb-4">全新发布 v2.0</span>
      <h1 class="text-3xl font-bold mb-4">用 AI 重新定义工作流</h1>
      <p class="text-lg text-soft mb-6" style="max-width: 600px; margin-left: auto; margin-right: auto;">
        一句话描述你的需求,AI 自动搭建专属工作流。
      </p>
      <div class="flex gap-3 justify-center">
        <button class="btn btn-primary btn-lg">免费开始</button>
        <button class="btn btn-outline btn-lg">观看演示</button>
      </div>
      <!-- 产品截图占位 -->
      <div class="card mt-6" style="aspect-ratio: 16/9; display: flex; align-items: center; justify-content: center; color: var(--c-text-muted);">
        [产品截图占位]
      </div>
    </div>
  </section>

  <!-- 特性 3 列 -->
  <section class="section" id="features">
    <div class="container">
      <h2 class="text-2xl font-bold text-center mb-6">核心特性</h2>
      <div class="grid grid-3">
        <div class="card">
          <div class="text-2xl mb-2">⚡</div>
          <h3 class="card-title">快速搭建</h3>
          <p class="card-body">无需编码,自然语言描述即可生成完整工作流。</p>
        </div>
        <div class="card">
          <div class="text-2xl mb-2">🔒</div>
          <h3 class="card-title">安全可靠</h3>
          <p class="card-body">企业级安全,数据本地化部署,符合合规要求。</p>
        </div>
        <div class="card">
          <div class="text-2xl mb-2">🔌</div>
          <h3 class="card-title">灵活集成</h3>
          <p class="card-body">支持 100+ 主流系统对接,API 开放。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 客户 logo 墙 -->
  <section class="section" style="background: var(--c-bg-soft);">
    <div class="container text-center">
      <p class="text-soft mb-4">已被 1000+ 企业信赖</p>
      <div class="flex items-center justify-between gap-6" style="opacity: 0.6;">
        <!-- 重复 5-6 个 logo 占位 -->
        <div style="width: 120px; height: 40px; background: var(--c-border); border-radius: 4px;"></div>
      </div>
    </div>
  </section>

  <!-- 底部 CTA -->
  <section class="section text-center">
    <h2 class="text-2xl font-bold mb-4">准备好开始了吗?</h2>
    <button class="btn btn-primary btn-lg">立即免费试用</button>
  </section>
</div>
```

**关键提示**：
- Hero 区一定要"大"（占满首屏）
- 3 列特性用 emoji 装饰是 OK 的（仅限落地页）
- logo 墙用占位灰块（不引外部图片）
- 底部 CTA 重复一次加强转化

---

## 3. List + Filter（列表 + 筛选）

**适用**：订单列表、用户管理、商品列表等

**骨架**：
```html
<div class="page">
  <nav class="nav">...</nav>

  <div class="container section">
    <!-- 页面标题 + 操作 -->
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold">订单管理</h1>
      <div class="flex gap-2">
        <button class="btn btn-secondary">导出</button>
        <button class="btn btn-primary">新建订单</button>
      </div>
    </div>

    <!-- 筛选条 -->
    <div class="card mb-4">
      <div class="flex gap-3 items-end">
        <div style="flex: 1;">
          <label class="label">关键词</label>
          <input class="input" placeholder="搜索订单号/客户名" />
        </div>
        <div>
          <label class="label">状态</label>
          <select class="select">
            <option>全部</option>
            <option>待支付</option>
            <option>已支付</option>
            <option>已完成</option>
          </select>
        </div>
        <div>
          <label class="label">日期</label>
          <input class="input" type="date" />
        </div>
        <button class="btn btn-primary">查询</button>
        <button class="btn btn-secondary">重置</button>
      </div>
    </div>

    <!-- 表格 -->
    <div class="card">
      <table class="table">
        <thead>
          <tr>
            <th>订单号</th>
            <th>客户</th>
            <th>金额</th>
            <th>状态</th>
            <th>创建时间</th>
            <th style="width: 120px;">操作</th>
          </tr>
        </thead>
        <tbody>
          <!-- 重复 10-15 条 -->
          <tr>
            <td>#20240612001</td>
            <td>张三</td>
            <td>¥299.00</td>
            <td><span class="badge badge-yellow">待支付</span></td>
            <td>2024-06-12 10:30</td>
            <td>
              <a href="#">查看</a> ·
              <a href="#">编辑</a>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 分页 -->
      <div class="flex items-center justify-between mt-4">
        <span class="text-sm text-soft">共 128 条,第 1/11 页</span>
        <div class="flex gap-2">
          <button class="btn btn-sm">上一页</button>
          <button class="btn btn-sm btn-primary">1</button>
          <button class="btn btn-sm">2</button>
          <button class="btn btn-sm">3</button>
          <button class="btn btn-sm">...</button>
          <button class="btn btn-sm">11</button>
          <button class="btn btn-sm">下一页</button>
        </div>
      </div>
    </div>
  </div>
</div>
```

**关键提示**：
- 筛选条 4 个字段以内，超过考虑用"高级筛选"折叠
- 操作列要克制（最多 3 个操作）
- 分页要带"共 X 条"提示
- 表格 hover 高亮整行

---

## 4. Form Flow（表单向导）

**适用**：注册流程、申请流程、多步表单

**骨架**：
```html
<div class="page">
  <nav class="nav">...</nav>

  <div class="container section" style="max-width: 800px;">
    <h1 class="text-2xl font-bold mb-6">新建项目</h1>

    <!-- 步骤条 -->
    <div class="card mb-6">
      <div class="flex items-center">
        <div class="flex items-center gap-2">
          <div class="badge badge-blue">1</div>
          <span class="font-medium">基本信息</span>
        </div>
        <div style="flex: 1; height: 2px; background: var(--c-border); margin: 0 16px;"></div>
        <div class="flex items-center gap-2">
          <div class="badge badge-gray">2</div>
          <span class="text-soft">详细设置</span>
        </div>
        <div style="flex: 1; height: 2px; background: var(--c-border); margin: 0 16px;"></div>
        <div class="flex items-center gap-2">
          <div class="badge badge-gray">3</div>
          <span class="text-soft">确认完成</span>
        </div>
      </div>
    </div>

    <!-- 表单内容 -->
    <div class="card">
      <h2 class="text-lg font-semibold mb-4">基本信息</h2>

      <div class="form-group">
        <label class="label required">项目名称</label>
        <input class="input" placeholder="请输入项目名称" />
        <div class="input-hint">项目名称创建后不可修改</div>
      </div>

      <div class="form-group">
        <label class="label required">项目类型</label>
        <select class="select">
          <option>请选择</option>
          <option>Web 应用</option>
          <option>移动应用</option>
          <option>桌面应用</option>
        </select>
      </div>

      <div class="form-group">
        <label class="label">项目描述</label>
        <textarea class="textarea" rows="4" placeholder="简单描述项目用途..."></textarea>
      </div>

      <!-- 操作 -->
      <div class="flex justify-end gap-2 mt-6">
        <button class="btn btn-secondary">取消</button>
        <button class="btn btn-primary">下一步</button>
      </div>
    </div>
  </div>
</div>
```

**关键提示**：
- 步骤条当前步骤用主色，其余灰
- 必填项用 `*` 标识
- 按钮位置：底部右侧（取消 + 下一步）
- 步骤之间用细线连接

---

## 5. Detail Page（详情页）

**适用**：订单详情、用户详情、商品详情

**骨架**：
```html
<div class="page">
  <nav class="nav">...</nav>

  <div class="container section">
    <!-- 面包屑 -->
    <div class="breadcrumb mb-4">
      <a href="#">订单管理</a> / <span>订单详情</span>
    </div>

    <!-- 标题 + 操作 -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold">订单 #20240612001</h1>
        <p class="text-soft mt-2">创建于 2024-06-12 10:30 · 客户:张三</p>
      </div>
      <div class="flex gap-2">
        <button class="btn btn-secondary">打印</button>
        <button class="btn btn-secondary">编辑</button>
        <button class="btn btn-primary">发货</button>
      </div>
    </div>

    <div class="grid" style="grid-template-columns: 1fr 300px;">
      <!-- 主体内容 -->
      <div class="flex flex-col gap-4">
        <div class="card">
          <h2 class="text-lg font-semibold mb-4">商品清单</h2>
          <table class="table">
            <thead>
              <tr><th>商品</th><th>单价</th><th>数量</th><th>小计</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>商品 A</td>
                <td>¥99.00</td>
                <td>2</td>
                <td>¥198.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h2 class="text-lg font-semibold mb-4">操作日志</h2>
          <div class="flex flex-col gap-3">
            <div class="flex gap-3">
              <div class="text-sm text-muted" style="width: 140px;">2024-06-12 10:30</div>
              <div>张三 创建了订单</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 侧栏 -->
      <div class="flex flex-col gap-4">
        <div class="card">
          <h3 class="text-base font-semibold mb-3">订单信息</h3>
          <div class="flex flex-col gap-2 text-sm">
            <div class="flex justify-between">
              <span class="text-soft">状态</span>
              <span class="badge badge-yellow">待支付</span>
            </div>
            <div class="flex justify-between">
              <span class="text-soft">金额</span>
              <span class="font-semibold">¥299.00</span>
            </div>
            <div class="flex justify-between">
              <span class="text-soft">支付方式</span>
              <span>--</span>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 class="text-base font-semibold mb-3">客户信息</h3>
          <div class="flex flex-col gap-2 text-sm">
            <div>张三</div>
            <div class="text-soft">zhangsan@example.com</div>
            <div class="text-soft">138****8888</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

**关键提示**：
- 主体 1fr + 侧栏 300px
- 侧栏用"小卡片"堆叠（信息、状态、操作）
- 操作日志时间对齐左侧
- 主操作按钮（如"发货"）放右上
