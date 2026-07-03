/**
 * 公共脚本：导航高亮、主题切换、Footer、移动端菜单
 * 所有页面共享的基础功能模块
 */
(function () {
  // 页面加载时依次初始化各模块
  initTheme();
  initNav();
  initMobileMenu();
  initFooter();
})();

/**
 * 初始化主题
 * 优先级：localStorage 记录 > 系统偏好 > 默认浅色
 */
function initTheme() {
  var saved = localStorage.getItem("theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = saved || (prefersDark ? "dark" : "light");

  // 设置 html 根元素的 data-theme 属性，CSS 变量据此切换
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeIcon(theme);

  // 绑定主题切换按钮的点击事件
  var btn = document.querySelector(".theme-toggle");
  if (btn) {
    btn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);  // 持久化用户偏好
      updateThemeIcon(next);
    });
  }
}

/**
 * 更新主题切换按钮的图标
 * @param {string} theme - 'dark' 或 'light'
 */
function updateThemeIcon(theme) {
  var btn = document.querySelector(".theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

/**
 * 导航链接高亮
 * 读取 body 的 data-page 属性，匹配对应导航项并添加 active 类
 */
function initNav() {
  var currentPage = document.body.dataset.page;
  if (!currentPage) return;

  document.querySelectorAll(".nav-links a").forEach(function (link) {
    if (link.dataset.page === currentPage) {
      link.classList.add("active");
    }
  });
}

/**
 * 移动端汉堡菜单
 * 点击 ☰ 按钮展开/收起导航链接
 */
function initMobileMenu() {
  var toggle = document.querySelector(".menu-toggle");
  var links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  // 点击汉堡图标切换菜单的 open 类
  toggle.addEventListener("click", function () {
    links.classList.toggle("open");
  });

  // 点击任意导航项后自动关闭菜单
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
    });
  });
}

/**
 * 初始化页脚
 * 自动填充当前年份和作者名
 */
function initFooter() {
  var yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var authorEl = document.getElementById("footer-author");
  if (authorEl && typeof SITE_CONFIG !== "undefined") {
    authorEl.textContent = SITE_CONFIG.author;
  }
}

/**
 * 格式化日期为中文格式
 * @param {string} dateStr - ISO 日期字符串，如 "2026-06-20"
 * @returns {string} "2026年6月20日"
 */
function formatDate(dateStr) {
  var d = new Date(dateStr);
  return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日";
}

/**
 * 提取所有不重复的文章分类
 * @returns {string[]} 分类数组
 */
function getCategories() {
  var set = new Set(BLOG_POSTS.map(function (p) { return p.category; }));
  return Array.from(set);
}

/**
 * 根据 ID 查找文章
 * @param {string} id - 文章 ID
 * @returns {object|undefined} 文章对象，未找到返回 undefined
 */
function getPostById(id) {
  return BLOG_POSTS.find(function (p) { return p.id === id; });
}

/**
 * 估算文章阅读时间
 * 按中文字符数 / 400 计算，最少 1 分钟
 * @param {string} html - 文章 HTML 内容
 * @returns {number} 预计阅读分钟数
 */
function calcReadingTime(html) {
  var text = html.replace(/<[^>]+>/g, "");  // 去除 HTML 标签
  var chars = text.length;
  return Math.max(1, Math.ceil(chars / 400));
}

/**
 * 生成分类标签的 HTML
 * @param {string} category - 分类名
 * @param {boolean} active - 是否高亮
 * @returns {string} 标签的 HTML 字符串
 */
function createTagHTML(category, active) {
  return '<button class="tag' + (active ? " active" : "") + '" data-category="' + category + '">' + category + '</button>';
}

/**
 * 生成博客卡片的 HTML
 * @param {object} post - 文章对象
 * @returns {string} 卡片的 HTML 字符串
 */
function createBlogCard(post) {
  return (
    '<article class="card fade-in" data-id="' + post.id + '" onclick="location.href=\'article.html?id=' + post.id + '\'">' +
      '<div class="card-meta">' +
        '<time datetime="' + post.date + '">' + formatDate(post.date) + '</time>' +
        '<span class="tag">' + post.category + '</span>' +
      '</div>' +
      '<h3 class="card-title">' + post.title + '</h3>' +
      '<p class="card-summary">' + post.summary + '</p>' +
    '</article>'
  );
}
