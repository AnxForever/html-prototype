// chart-helper.js · Chart.js 懒加载包装
// 引用方式: <script src="chart-helper.js"></script>
// 用法: window.HPC.initChart(canvas, 'line', data, options)

(function (global) {
  'use strict';

  const HPC = {};
  let chartPromise = null;

  function loadChartJS() {
    if (window.Chart) return Promise.resolve(window.Chart);
    if (chartPromise) return chartPromise;
    chartPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
      script.onload = () => window.Chart ? resolve(window.Chart) : reject(new Error('Chart.js failed to load'));
      script.onerror = () => reject(new Error('Chart.js CDN unreachable'));
      document.head.appendChild(script);
    });
    return chartPromise;
  }

  // 默认配置 - 干净现代风
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 12, font: { size: 12 } } },
      tooltip: { backgroundColor: '#0f172a', titleColor: '#fff', bodyColor: '#fff', cornerRadius: 6, padding: 8 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
      y: { grid: { color: '#f1f5f9' }, ticks: { color: '#94a3b8' }, beginAtZero: true },
    },
  };

  // 政务风配置
  const govOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 12, font: { size: 12 } } },
      tooltip: { backgroundColor: '#303133', cornerRadius: 4 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#909399' } },
      y: { grid: { color: '#eef1f5' }, ticks: { color: '#909399' }, beginAtZero: true },
    },
  };

  /**
   * 初始化图表(懒加载 Chart.js)
   * @param {HTMLCanvasElement} canvas
   * @param {'line'|'bar'|'pie'|'doughnut'} type
   * @param {object} data - Chart.js data 格式
   * @param {object} [options] - 自定义 options,会与默认合并
   * @param {'clean'|'gov'} [theme='clean']
   * @returns {Promise<Chart>}
   */
  HPC.initChart = function (canvas, type, data, options, theme) {
    theme = theme || 'clean';
    if (!canvas) return Promise.reject(new Error('canvas is required'));
    if (canvas._chart) { canvas._chart.destroy(); canvas._chart = null; }

    return loadChartJS().then(Chart => {
      const baseOpts = theme === 'gov' ? govOptions : defaultOptions;
      const merged = JSON.parse(JSON.stringify(baseOpts));
      if (options) Object.assign(merged, options);
      canvas._chart = new Chart(canvas, { type, data, options: merged });
      return canvas._chart;
    }).catch(err => {
      console.error('Chart init failed:', err);
      // 降级:显示文字提示
      if (canvas.parentElement) {
        const tip = document.createElement('div');
        tip.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:#94a3b8;font-size:13px;text-align:center;';
        tip.innerHTML = '📊 Chart.js 加载失败<br/>' + (err.message || '');
        canvas.parentElement.appendChild(tip);
      }
      throw err;
    });
  };

  /**
   * 销毁指定 canvas 上的图表
   */
  HPC.destroyChart = function (canvas) {
    if (canvas && canvas._chart) {
      canvas._chart.destroy();
      canvas._chart = null;
    }
  };

  /**
   * 销毁页面上所有图表
   */
  HPC.destroyAll = function () {
    document.querySelectorAll('canvas').forEach(c => {
      if (c._chart) { c._chart.destroy(); c._chart = null; }
    });
  };

  global.HPC = HPC;
})(window);
