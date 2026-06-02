# Components · 8 个核心组件配方

> 每个组件给：HTML 片段 + 类名 + 可定制点 + 常见错误
> 跨风格通用，但类名可能略不同（clean-modern 用 `.card`，gov-portal 用 `.data-card`）

---

## 1. Nav（顶栏）

**clean-modern**：
```html
<nav class="nav">
  <div class="nav-brand">产品名</div>
  <div class="nav-links">
    <a class="nav-link active" href="#">首页</a>
    <a class="nav-link" href="#">产品</a>
    <a class="nav-link" href="#">关于</a>
  </div>
  <button class="btn btn-primary btn-sm">登录</button>
</nav>
```

**gov-portal**：
```html
<div class="nav-top">
  <span class="nav-top-brand">门户名称</span>
  <div class="nav-top-user">
    <span>欢迎,张三</span>
    <a href="#">退出</a>
  </div>
</div>
```

**可定制点**：logo 位置（左右）、菜单项数、右侧用户区
**常见错误**：菜单项过多挤压、logo 文字过长折行、移动端没汉堡菜单

---

## 2. Card（卡片）

**clean-modern**：
```html
<div class="card card-hover">
  <div class="card-title">卡片标题</div>
  <div class="card-body">卡片内容描述,可以多行</div>
</div>
```

**gov-portal**：
```html
<div class="data-card">
  <h3 class="text-lg">标题</h3>
  <p class="text-soft mt-2">内容</p>
</div>
```

**可定制点**：是否 hover、padding、是否带边框或纯阴影
**常见错误**：卡片内嵌卡片（嵌套混乱）、无 padding 导致文字贴边

---

## 3. Table（表格）

```html
<table class="table">  <!-- gov-portal 用 .audit-table -->
  <thead>
    <tr><th>姓名</th><th>状态</th><th>金额</th><th>操作</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>张三</td>
      <td><span class="badge badge-green">已完成</span></td>
      <td>¥1,234.00</td>
      <td><a href="#">查看</a></td>
    </tr>
  </tbody>
</table>
```

**可定制点**：列对齐（左/右/中）、斑马纹、排序、表头点击
**常见错误**：金额列不右对齐、状态色不一致（混用 emoji 和 badge）

---

## 4. Form（表单）

```html
<form onsubmit="return false">
  <div class="form-group">  <!-- gov-portal 用 .form-item -->
    <label class="label required">姓名</label>
    <input class="input" type="text" placeholder="请输入" />
    <div class="input-hint">提示文字</div>
  </div>
  <div class="form-group">
    <label class="label">邮箱</label>
    <input class="input input-error" type="email" value="bad-email" />
    <div class="input-error-msg">邮箱格式不正确</div>
  </div>
  <button class="btn btn-primary" type="submit">提交</button>
</form>
```

**可定制点**：必填校验、错误态、占位文案、提交后 loading
**常见错误**：label 和 input 不关联（缺 `for`/`id`）、错误信息位置不一致

---

## 5. Modal（模态框）

```html
<div class="modal-mask" id="myModal">
  <div class="modal">
    <div class="modal-title">确认操作</div>
    <div class="modal-body">
      <p>确定要删除这条记录吗?</p>
    </div>
    <div class="flex gap-2 justify-end mt-4">
      <button class="btn btn-secondary" onclick="closeModal()">取消</button>
      <button class="btn btn-primary" onclick="confirm()">确定</button>
    </div>
  </div>
</div>

<script>
  function openModal() { document.getElementById('myModal').style.display = 'flex'; }
  function closeModal() { document.getElementById('myModal').style.display = 'none'; }
  // ESC 关闭
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  // 遮罩点击关闭
  document.getElementById('myModal').addEventListener('click', e => {
    if (e.target.id === 'myModal') closeModal();
  });
</script>
```

**可定制点**：宽度、是否有 footer、是否带遮罩关闭、是否带 ESC 关闭
**常见错误**：不能 ESC 关闭、不能遮罩关闭、内容过长溢出

---

## 6. Toast（提示）

```html
<div id="toast-container" class="toast-container"></div>
<button onclick="HP.toast('保存成功', 'success')">成功</button>
<button onclick="HP.toast('保存失败', 'error')">失败</button>
<button onclick="HP.toast('提示信息')">普通</button>
```

> 依赖 `data-helpers.js`

**可定制点**：位置（顶右/底中）、持续时间、是否可手动关闭
**常见错误**：提示消失太快（< 1.5s 用户没看清）、多个 toast 堆叠

---

## 7. Chart Container（图表容器）

```html
<div class="chart-card">
  <div class="flex items-center justify-between">
    <h3 class="card-title">访问趋势</h3>
    <span class="text-sm text-soft">最近 7 天</span>
  </div>
  <div class="chart-container">
    <canvas id="myChart"></canvas>
  </div>
</div>

<script>
  HP && HPC && HPC.initChart(
    document.getElementById('myChart'),
    'line',
    HP.mockChartData('line'),
    null,
    'clean'  // 或 'gov'
  );
</script>
```

> 依赖 `data-helpers.js` + `chart-helper.js`

**可定制点**：图表类型、高度、是否显示图例
**常见错误**：canvas 无明确高度（变成 0 高度）、多 chart 时未 destroy 旧实例

---

## 8. Loading（按钮 loading）

```html
<button class="btn btn-primary" onclick="handleSubmit(this)">提交</button>

<script>
  function handleSubmit(btn) {
    HP.loading(btn, true, '提交中');
    setTimeout(() => {
      HP.loading(btn, false);
      HP.toast('提交成功', 'success');
    }, 1500);
  }
</script>
```

> 依赖 `data-helpers.js`

**可定制点**：loading 文案、是否禁用、是否带 spinner
**常见错误**：loading 后忘记还原、loading 期间表单可重复点击

---

## 组件组合模式

### 搜索 + 表格 + 分页（list+filter 布局核心）
```html
<div class="card">
  <div class="flex gap-2 mb-4">
    <input class="input" placeholder="搜索..." style="max-width: 300px" />
    <button class="btn btn-primary">查询</button>
    <button class="btn btn-secondary">重置</button>
  </div>
  <table class="table">...</table>
  <div class="flex justify-between items-center mt-4">
    <span class="text-sm text-soft">共 128 条</span>
    <div class="flex gap-2">
      <button class="btn btn-sm">上一页</button>
      <button class="btn btn-sm btn-primary">1</button>
      <button class="btn btn-sm">2</button>
      <button class="btn btn-sm">3</button>
      <button class="btn btn-sm">下一页</button>
    </div>
  </div>
</div>
```

### KPI 卡片组（dashboard 顶部）
```html
<div class="grid grid-4">
  <div class="kpi">
    <div class="kpi-label">总用户数</div>
    <div class="kpi-value">12,345</div>
    <div class="kpi-trend up">↑ 12.5% 较上周</div>
  </div>
  <!-- 重复 4 次,改 label/value/trend -->
</div>
```

### 步骤条（form-flow 布局）
```html
<div class="flex items-center justify-between mb-6">
  <div class="flex items-center gap-2">
    <div class="badge badge-blue">1</div>
    <span>基本信息</span>
  </div>
  <div style="flex: 1; height: 1px; background: var(--c-border); margin: 0 16px;"></div>
  <div class="flex items-center gap-2">
    <div class="badge badge-gray">2</div>
    <span>详细资料</span>
  </div>
  <div style="flex: 1; height: 1px; background: var(--c-border); margin: 0 16px;"></div>
  <div class="flex items-center gap-2">
    <div class="badge badge-gray">3</div>
    <span>完成</span>
  </div>
</div>
```
