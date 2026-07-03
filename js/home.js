/**
 * 首页模块：打字机动效 + 最新文章展示
 */
(function () {
  initTypewriter();
  renderLatestPosts();
})();

/**
 * 打字机效果
 * 循环输出预设文字，模拟打字→暂停→删除→切换的动画
 */
function initTypewriter() {
  var el = document.getElementById("typewriter");
  if (!el || !SITE_CONFIG.typewriterTexts) return;

  var texts = SITE_CONFIG.typewriterTexts;
  var textIndex = 0;     // 当前显示第几条文字
  var charIndex = 0;     // 当前显示到第几个字符
  var isDeleting = false; // 是否处于删除阶段

  function type() {
    var current = texts[textIndex];

    if (isDeleting) {
      // 删除阶段：逐字减少
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // 输入阶段：逐字增加
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    // 根据阶段设置不同的时间间隔
    var delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      // 输入完毕，停留 2 秒后开始删除
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // 删除完毕，切换到下一条文字
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      delay = 500;  // 切换间隙
    }

    setTimeout(type, delay);
  }

  type();  // 启动打字机循环
}

/**
 * 渲染首页最新 3 篇文章卡片
 * 从 BLOG_POSTS 中按日期降序取前 3 条
 */
function renderLatestPosts() {
  var container = document.getElementById("latest-posts");
  if (!container) return;

  var latest = BLOG_POSTS
    .sort(function (a, b) { return new Date(b.date) - new Date(a.date); })
    .slice(0, 3);

  // 复用 main.js 中的 createBlogCard 生成卡片 HTML
  container.innerHTML = latest.map(createBlogCard).join("");
}
