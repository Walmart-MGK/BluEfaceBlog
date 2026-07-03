/**
 * 博客列表页：分类筛选 + 关键词搜索 + 日期排序
 * 三者可任意组合使用
 */
(function () {
  // 当前筛选状态
  var currentCategory = "all";  // 当前选中的分类，"all" 表示全部
  var searchQuery = "";          // 搜索关键词
  var sortOrder = "desc";        // 排序方向：desc（最新优先）/ asc（最早优先）

  // 页面加载：渲染筛选标签 → 渲染文章列表 → 绑定交互事件
  renderFilters();
  renderPosts();
  bindEvents();

  /**
   * 渲染分类筛选标签
   * 从文章数据中提取全部分类，生成可点击的标签按钮
   */
  function renderFilters() {
    var container = document.getElementById("tag-filters");
    if (!container) return;

    var categories = getCategories();
    // "全部" 标签始终存在且默认选中
    var html = '<button class="tag active" data-category="all">全部</button>';
    html += categories.map(function (c) {
      return createTagHTML(c, false);
    }).join("");
    container.innerHTML = html;
  }

  /**
   * 核心：筛选 + 搜索 + 排序的组合逻辑
   * 三层过滤串联：分类筛选 → 关键词搜索 → 日期排序
   * @returns {object[]} 处理后的文章数组
   */
  function getFilteredPosts() {
    var posts = BLOG_POSTS.slice();  // 浅拷贝，避免修改原始数据

    // 第一层：按分类筛选（"all" 时不筛选）
    if (currentCategory !== "all") {
      posts = posts.filter(function (p) {
        return p.category === currentCategory;
      });
    }

    // 第二层：按关键词模糊搜索（匹配标题或摘要，不区分大小写）
    if (searchQuery) {
      var q = searchQuery.toLowerCase();
      posts = posts.filter(function (p) {
        return p.title.toLowerCase().indexOf(q) !== -1 ||
               p.summary.toLowerCase().indexOf(q) !== -1;
      });
    }

    // 第三层：按日期排序
    posts.sort(function (a, b) {
      var diff = new Date(a.date) - new Date(b.date);
      return sortOrder === "asc" ? diff : -diff;
    });

    return posts;
  }

  /**
   * 渲染文章列表到页面
   * 同时更新文章计数、处理空结果状态
   */
  function renderPosts() {
    var container = document.getElementById("blog-list");
    var countEl = document.getElementById("post-count");
    if (!container) return;

    var posts = getFilteredPosts();

    // 更新页面顶部的文章数量显示
    if (countEl) {
      countEl.textContent = "共 " + posts.length + " 篇文章";
    }

    // 无匹配结果时显示空状态提示 + 清除筛选按钮
    if (posts.length === 0) {
      container.innerHTML = (
        '<div class="empty-state">' +
          '<p>没有找到匹配的文章</p>' +
          '<button class="btn btn-outline btn-sm" id="reset-filters">清除筛选</button>' +
        '</div>'
      );
      document.getElementById("reset-filters").addEventListener("click", function () {
        // 重置所有筛选条件
        currentCategory = "all";
        searchQuery = "";
        document.getElementById("search-input").value = "";
        // 重置标签高亮到"全部"
        document.querySelectorAll("#tag-filters .tag").forEach(function (t) {
          t.classList.toggle("active", t.dataset.category === "all");
        });
        renderPosts();
      });
      return;
    }

    // 正常渲染：生成卡片网格
    container.innerHTML = '<div class="card-grid">' + posts.map(createBlogCard).join("") + '</div>';
  }

  /**
   * 绑定用户交互事件
   * 分类标签点击 / 搜索框输入 / 排序下拉切换
   */
  function bindEvents() {
    // 分类标签点击：使用事件委托，在父容器上统一监听
    var tagContainer = document.getElementById("tag-filters");
    if (tagContainer) {
      tagContainer.addEventListener("click", function (e) {
        var btn = e.target.closest(".tag");
        if (!btn) return;

        currentCategory = btn.dataset.category;
        // 更新标签高亮状态
        document.querySelectorAll("#tag-filters .tag").forEach(function (t) {
          t.classList.toggle("active", t.dataset.category === currentCategory);
        });
        renderPosts();
      });
    }

    // 搜索框输入：实时过滤，不需要点按钮
    var searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        searchQuery = e.target.value.trim();
        renderPosts();
      });
    }

    // 排序下拉切换
    var sortSelect = document.getElementById("sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", function (e) {
        sortOrder = e.target.value;
        renderPosts();
      });
    }
  }
})();
