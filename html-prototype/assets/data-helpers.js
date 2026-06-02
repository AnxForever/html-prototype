// data-helpers.js · 单文件HTML原型工具集
// 引用方式: <script src="data-helpers.js"></script>
// 全部挂到 window.HP (HTML Prototype) 命名空间

(function (global) {
  'use strict';

  const HP = {};

  // ============================================================
  // 1. mockList(n, shape) - 生成 n 条结构化 mock 数据
  // ============================================================
  HP.mockList = function (n, shape) {
    const result = [];
    const surnames = ['王', '李', '张', '刘', '陈', '杨', '黄', '赵', '吴', '周', '徐', '孙', '马', '朱', '胡'];
    const givenNames = ['伟', '芳', '娜', '敏', '静', '丽', '强', '磊', '军', '洋', '勇', '艳', '杰', '娟', '涛'];
    const cities = ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '南京', '西安', '重庆'];
    const statuses = [
      { value: 'pending', label: '待处理', color: 'yellow' },
      { value: 'active', label: '进行中', color: 'blue' },
      { value: 'done', label: '已完成', color: 'green' },
      { value: 'rejected', label: '已驳回', color: 'red' },
    ];

    for (let i = 0; i < n; i++) {
      const item = {};
      if (shape.id !== undefined) item.id = shape.id.replace('{i}', i + 1);
      if (shape.name) item.name = surnames[Math.floor(Math.random() * surnames.length)] + givenNames[Math.floor(Math.random() * givenNames.length)];
      if (shape.amount !== undefined) item.amount = Math.floor(Math.random() * 100000) / 100;
      if (shape.date) {
        const d = new Date(Date.now() - Math.floor(Math.random() * 30 * 86400000));
        item.date = d.toISOString().slice(0, 10);
      }
      if (shape.datetime) {
        const d = new Date(Date.now() - Math.floor(Math.random() * 7 * 86400000));
        item.datetime = d.toISOString().slice(0, 19).replace('T', ' ');
      }
      if (shape.city) item.city = cities[Math.floor(Math.random() * cities.length)];
      if (shape.status) {
        const s = statuses[Math.floor(Math.random() * statuses.length)];
        item.status = s.value;
        item.statusLabel = s.label;
        item.statusColor = s.color;
      }
      if (shape.email) item.email = `user${i + 1}@example.com`;
      if (shape.phone) item.phone = `1${Math.floor(300000000 + Math.random() * 600000000)}`.slice(0, 11);
      if (shape.desc) item.desc = `这是第 ${i + 1} 条 mock 数据的描述信息,用于原型展示。`;
      if (shape.value !== undefined) item.value = Math.floor(Math.random() * 1000);
      result.push(item);
    }
    return result;
  };

  // ============================================================
  // 2. mockChartData(type, labels) - 图表数据生成
  // ============================================================
  HP.mockChartData = function (type, labels) {
    labels = labels || ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    if (type === 'line' || type === 'bar') {
      return {
        labels: labels,
        datasets: [{
          label: '数据量',
          data: labels.map(() => Math.floor(Math.random() * 1000) + 100),
          backgroundColor: type === 'line' ? 'rgba(37, 99, 235, 0.1)' : 'rgba(37, 99, 235, 0.8)',
          borderColor: '#2563eb',
          borderWidth: 2,
          tension: 0.3,
        }],
      };
    }
    if (type === 'pie' || type === 'doughnut') {
      return {
        labels: ['类别A', '类别B', '类别C', '类别D'],
        datasets: [{
          data: labels.map(() => Math.floor(Math.random() * 100) + 20),
          backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#ef4444'],
        }],
      };
    }
    return {};
  };

  // ============================================================
  // 3. localStorage 封装(带 try/catch)
  // ============================================================
  HP.saveLS = function (key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      console.warn('saveLS failed:', e);
      return false;
    }
  };
  HP.loadLS = function (key, def) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : def;
    } catch (e) {
      console.warn('loadLS failed:', e);
      return def;
    }
  };
  HP.removeLS = function (key) {
    try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
  };

  // ============================================================
  // 4. toast(msg, type) - 简单 toast
  // ============================================================
  HP.toast = function (msg, type, duration) {
    type = type || 'info';
    duration = duration || 3000;
    const container = document.getElementById('toast-container');
    if (!container) { console.log('[toast]', msg); return; }
    const el = document.createElement('div');
    el.className = 'toast ' + (type === 'success' ? 'success' : type === 'error' ? 'error' : '');
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity .3s';
      setTimeout(() => el.remove(), 300);
    }, duration);
  };

  // ============================================================
  // 5. loading(btnEl, on, text) - 按钮 loading 态
  // ============================================================
  HP.loading = function (btn, on, text) {
    if (!btn) return;
    if (on) {
      btn.dataset.originalText = btn.textContent;
      btn.disabled = true;
      btn.classList.add('is-loading');
      btn.textContent = '';
      const sp = document.createElement('span');
      sp.className = 'spinner';
      btn.appendChild(sp);
      const t = document.createElement('span');
      t.textContent = ' ' + (text || '处理中');
      t.style.marginLeft = '4px';
      btn.appendChild(t);
    } else {
      btn.disabled = false;
      btn.classList.remove('is-loading');
      btn.textContent = btn.dataset.originalText || btn.textContent;
    }
  };

  // ============================================================
  // 6. 通用工具
  // ============================================================
  HP.formatMoney = function (n) {
    return '¥' + Number(n).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  HP.formatDate = function (d) {
    if (typeof d === 'string') d = new Date(d);
    return d.toISOString().slice(0, 10);
  };
  HP.escapeHtml = function (s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  };
  HP.qs = (sel, root) => (root || document).querySelector(sel);
  HP.qsa = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  HP.on = (el, ev, fn) => el && el.addEventListener(ev, fn);

  global.HP = HP;
})(window);
