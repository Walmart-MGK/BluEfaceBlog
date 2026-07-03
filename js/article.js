/**
 * 文章详情页：动态加载 + 阅读进度条 + 预计阅读时间
 * 通过 URL 参数 ?id=xxx 指定文章
 */
(function () {
  // 从 URL 查询参数中获取文章 ID
  var params = new URLSearchParams(window.location.search);
  var id = params.get("id");
  var post = id ? getPostById(id) : null;

  // 文章不存在时显示空状态页面
  if (!post) {
    showNotFound();
    return;
  }

  renderArticle(post);
  initReadingProgress();
})();

/**
 * 文章未找到时的占位内容
 */
function showNotFound() {
  document.getElementById("article-container").innerHTML = (
    '<div class="empty-state">' +
      '<p>文章不存在或已被移除</p>' +
      '<a href="blog.html" class="btn btn-primary">返回博客列表</a>' +
    '</div>'
  );
}

/**
 * 渲染文章详情
 * 动态生成文章头部（标题、元信息）和正文内容
 * @param {object} post - 文章对象
 */
function renderArticle(post) {
  var minutes = calcReadingTime(post.content);

  // 更新浏览器标签页标题
  document.title = post.title + " - " + SITE_CONFIG.name;

  document.getElementById("article-container").innerHTML = (
    '<article>' +
      // 文章头部：标题 + 元信息栏
      '<header class="article-header">' +
        '<h1>' + post.title + '</h1>' +
        '<div class="article-meta">' +
          '<time datetime="' + post.date + '">' + formatDate(post.date) + '</time>' +
          '<span class="tag">' + post.category + '</span>' +
          '<span class="reading-time">📖 约 ' + minutes + ' 分钟阅读</span>' +
        '</div>' +
      '</header>' +
      // 文章正文（HTML 格式）
      '<div class="article-content">' + post.content + '</div>' +
      // 返回博客列表的导航
      '<nav class="article-nav">' +
        '<a href="blog.html" class="btn btn-outline">← 返回博客列表</a>' +
      '</nav>' +
    '</article>'
  );
}

/**
 * 初始化阅读进度条
 * 在页面顶部创建固定进度条，随滚动实时更新
 * 进度 = 已滚动距离 / 可滚动总距离 × 100%
 */
function initReadingProgress() {
  // 动态创建进度条元素
  var bar = document.createElement("div");
  bar.className = "reading-progress";
  document.body.prepend(bar);

  window.addEventListener("scroll", function () {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    // 避免除以零
    var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = Math.min(progress, 100) + "%";
  });
}
