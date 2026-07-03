/**
 * 项目展示页：项目卡片渲染 + Canvas 标签统计柱状图
 */
(function () {
  renderProjects();
  renderTagChart();
})();

/**
 * 渲染项目卡片网格
 * 从 PROJECTS 数组中读取数据，动态生成 Grid 布局
 */
function renderProjects() {
  var container = document.getElementById("project-grid");
  if (!container) return;

  container.innerHTML = PROJECTS.map(function (p) {
    return (
      '<div class="project-card">' +
        // 项目封面图
        '<img class="project-cover" src="' + p.cover + '" alt="' + p.name + ' 封面">' +
        // 卡片底部信息区
        '<div class="project-body">' +
          '<h3>' + p.name + '</h3>' +
          '<p>' + p.description + '</p>' +
          // 技术标签
          '<div class="tag-list">' +
            p.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join("") +
          '</div>' +
        '</div>' +
        // 悬浮时显示的遮罩层（项目完整描述）
        '<div class="project-overlay">' + p.description + '</div>' +
      '</div>'
    );
  }).join("");
}

/**
 * 使用 Canvas API 绘制博客文章分类统计柱状图
 * 支持高 DPI 屏幕、主题切换时自动重绘、窗口缩放响应
 */
function renderTagChart() {
  var canvas = document.getElementById("tagChart");
  if (!canvas) return;

  // ----- 统计每个分类的文章数量 -----
  var counts = {};
  BLOG_POSTS.forEach(function (p) {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  var labels = Object.keys(counts);  // 分类名称数组
  var values = Object.values(counts); // 对应数量数组

  // 暖色系柱状图配色（与网站主题呼应）
  var colors = ["#d97706", "#f59e0b", "#fbbf24", "#fde68a", "#b45309", "#92400e"];

  // ----- 处理高 DPI（Retina）屏幕的清晰度 -----
  var dpr = window.devicePixelRatio || 1;
  var W = 500;   // CSS 逻辑宽度
  var H = 280;   // CSS 逻辑高度
  canvas.width = W * dpr;   // Canvas 物理像素宽度
  canvas.height = H * dpr;  // Canvas 物理像素高度
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";

  var ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);  // 缩放绘图上下文以匹配设备像素比

  // ----- 根据当前主题选择文字和网格线颜色 -----
  var isDark = document.documentElement.getAttribute("data-theme") === "dark";
  var textColor = isDark ? "#fef7ed" : "#1c1917";
  var gridColor = isDark ? "#44403c" : "#e7d7c4";

  // ----- 计算布局参数 -----
  var maxVal = Math.max.apply(null, values);  // 最大值，用于确定 Y 轴刻度
  var barWidth = 50;
  var chartBottom = H - 40;
  var chartTop = 30;
  var chartHeight = chartBottom - chartTop;
  // 柱间间距：总宽度减去左右留白和柱宽，平均分配
  var gap = (W - 60 - barWidth * labels.length) / (labels.length + 1);

  ctx.clearRect(0, 0, W, H);  // 先清空画布

  // ----- 绘制水平网格线和 Y 轴刻度 -----
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  for (var i = 0; i <= 4; i++) {
    var y = chartTop + (chartHeight / 4) * i;
    // 网格线
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(W - 10, y);
    ctx.stroke();

    // Y 轴刻度数字
    ctx.fillStyle = textColor;
    ctx.font = "11px sans-serif";
    ctx.textAlign = "right";
    var val = Math.round(maxVal - (maxVal / 4) * i);
    ctx.fillText(val, 36, y + 4);
  }

  // ----- 绘制每个分类的柱状图 -----
  labels.forEach(function (label, i) {
    var barHeight = (values[i] / maxVal) * chartHeight;
    var x = 50 + gap + i * (barWidth + gap);
    var y = chartBottom - barHeight;

    // 柱子（圆角矩形）
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, [6, 6, 0, 0]);
    ctx.fill();

    // 柱顶数值
    ctx.fillStyle = textColor;
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(values[i], x + barWidth / 2, y - 8);

    // 柱底分类标签
    ctx.font = "11px sans-serif";
    ctx.fillText(label, x + barWidth / 2, chartBottom + 18);
  });

  // ----- 图表标题 -----
  ctx.fillStyle = textColor;
  ctx.font = "bold 14px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("博客文章分类统计", W / 2, 18);
}

// 监听主题切换 → 自动重绘图表（因为文字颜色需要跟随主题变化）
new MutationObserver(function () { renderTagChart(); }).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["data-theme"]
});

// 监听窗口缩放 → 图表不需要实际重绘（CSS 缩放），但这里保留以保持响应
window.addEventListener("resize", renderTagChart);
