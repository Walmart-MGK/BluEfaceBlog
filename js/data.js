/**
 * 博客文章与项目数据
 * 修改此处内容即可更新全站展示信息
 *
 * 数据分为三部分：
 *   1. SITE_CONFIG  — 站点全局配置（个人信息、联系方式等）
 *   2. BLOG_POSTS   — 博客文章列表（8篇技术文章）
 *   3. PROJECTS     — 项目展示列表（3个课程项目）
 */

// ==============================
//  站点全局配置
// ==============================
var SITE_CONFIG = {
  name: "BluEfaceBlog",                                        // 网站名称
  author: "欧玛尔",                                            // 作者姓名
  nickname: "YueMaiErJiang",                                    // 昵称
  avatar: "assets/images/avatar.jpg",                           // 头像路径
  tagline: "深圳大学 · 计算机科学与技术 · 热爱 Web 前端开发",       // 个人标签
  bio: "你好！我是约麦尔江，深圳大学计算机专业在读学生。正在学习 HTML、CSS、JavaScript 等 Web 技术，喜欢通过动手实践来探索前端开发的乐趣。这个博客记录我的学习笔记与项目心得。",
  email: "1816229593@qq.com",                                   // 联系邮箱
  github: "https://github.com/Walmart-MGK",                     // GitHub 主页
  typewriterTexts: [                                            // 首页打字机轮播文字
    "console.log('Hello, Web!');",
    "const passion = 'coding';",
    "while (learning) { grow(); }"
  ]
};

// ==============================
//  博客文章数据（共 8 篇）
// ==============================
var BLOG_POSTS = [
  {
    id: "html5-semantic",
    title: "HTML5 语义化标签实践指南",
    date: "2026-06-20",
    category: "HTML",
    summary: "语义化标签让页面结构更清晰，对 SEO 和可访问性都有帮助。本文介绍 header、nav、main、article 等常用标签的使用场景。",
    content: (
      '<p>HTML5 引入了大量语义化标签，使开发者能够用更有意义的元素来描述页面结构，而不再过度依赖 div 和 span。</p>' +
      '<h2>为什么需要语义化？</h2>' +
      '<p>语义化标签带来三方面好处：搜索引擎能更好地理解页面内容；屏幕阅读器能更准确地向视障用户传达信息；代码结构一目了然，便于团队协作与维护。</p>' +
      '<h2>常用语义化标签</h2>' +
      '<ul>' +
        '<li><code>&lt;header&gt;</code> — 页眉区域，通常包含 logo 和导航</li>' +
        '<li><code>&lt;nav&gt;</code> — 导航链接集合</li>' +
        '<li><code>&lt;main&gt;</code> — 页面主体内容，每页唯一</li>' +
        '<li><code>&lt;article&gt;</code> — 独立的文章内容</li>' +
        '<li><code>&lt;section&gt;</code> — 文档中的主题分组</li>' +
        '<li><code>&lt;footer&gt;</code> — 页脚区域</li>' +
      '</ul>' +
      '<h2>示例代码</h2>' +
      '<pre>&lt;article&gt;\n  &lt;header&gt;\n    &lt;h1&gt;文章标题&lt;/h1&gt;\n    &lt;time datetime="2026-06-20"&gt;2026-06-20&lt;/time&gt;\n  &lt;/header&gt;\n  &lt;p&gt;正文内容...&lt;/p&gt;\n&lt;/article&gt;</pre>' +
      '<p>在本博客项目中，所有页面都使用了语义化标签来组织内容，你可以在浏览器开发者工具中查看 DOM 结构。</p>'
    )
  },
  {
    id: "css-flexbox-grid",
    title: "CSS Flexbox 与 Grid 布局对比",
    date: "2026-06-15",
    category: "CSS",
    summary: "Flexbox 适合一维布局，Grid 适合二维布局。了解两者的特点与适用场景，能帮助你更高效地实现页面设计。",
    content: (
      '<p>现代 CSS 提供了 Flexbox 和 Grid 两套强大的布局系统，它们各有优势，在实际项目中常常配合使用。</p>' +
      '<h2>Flexbox — 一维布局</h2>' +
      '<p>Flexbox 沿主轴（row 或 column）排列子元素，非常适合导航栏、卡片内元素对齐、等高列等场景。</p>' +
      '<pre>.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}</pre>' +
      '<h2>Grid — 二维布局</h2>' +
      '<p>Grid 同时控制行和列，适合博客卡片网格、项目展示页等需要规则排列的场景。</p>' +
      '<pre>.card-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 24px;\n}</pre>' +
      '<h2>如何选择？</h2>' +
      '<p>如果需要在一行或一列中排列元素，选 Flexbox；如果需要同时控制行和列的二维布局，选 Grid。本博客的项目展示页使用了 Grid，导航栏使用了 Flexbox。</p>'
    )
  },
  {
    id: "js-dom-events",
    title: "JavaScript DOM 操作与事件处理",
    date: "2026-06-10",
    category: "JavaScript",
    summary: "通过 DOM API 可以动态修改页面内容和响应用户交互。本文梳理 querySelector、事件监听与事件委托等核心概念。",
    content: (
      '<p>JavaScript 与 HTML 的结合是通过 DOM（文档对象模型）实现的。掌握 DOM 操作是前端交互开发的基础。</p>' +
      '<h2>元素选择</h2>' +
      '<pre>const nav = document.querySelector(\'.navbar\');\nconst cards = document.querySelectorAll(\'.card\');</pre>' +
      '<h2>事件监听</h2>' +
      '<p>使用 addEventListener 绑定事件，比内联 onclick 更灵活，也便于移除监听。</p>' +
      '<pre>button.addEventListener(\'click\', (e) => {\n  console.log(\'按钮被点击\');\n});</pre>' +
      '<h2>事件委托</h2>' +
      '<p>将事件监听器绑定在父元素上，利用事件冒泡机制处理子元素的事件，适合动态生成的列表项。本博客的标签筛选功能就使用了这一技巧。</p>'
    )
  },
  {
    id: "localstorage-guide",
    title: "localStorage 实现前端数据持久化",
    date: "2026-06-05",
    category: "JavaScript",
    summary: "localStorage 可以在浏览器中持久存储键值对数据。本文演示如何用 localStorage 实现留言板的本地存储功能。",
    content: (
      '<p>localStorage 是 Web Storage API 的一部分，数据以键值对形式存储在浏览器中，关闭页面后仍然保留。</p>' +
      '<h2>基本用法</h2>' +
      '<pre>// 存储\nlocalStorage.setItem(\'key\', JSON.stringify(data));\n\n// 读取\nconst data = JSON.parse(localStorage.getItem(\'key\'));\n\n// 删除\nlocalStorage.removeItem(\'key\');</pre>' +
      '<h2>注意事项</h2>' +
      '<ul>' +
        '<li>存储容量约 5MB，适合小型数据</li>' +
        '<li>只能存储字符串，对象需要 JSON 序列化</li>' +
        '<li>同源策略限制，不同域名无法共享</li>' +
        '<li>不支持后端同步，刷新后仅在本地可见</li>' +
      '</ul>' +
      '<p>本博客的留言板功能正是基于 localStorage 实现的，你可以在「关于我」页面体验。</p>'
    )
  },
  {
    id: "responsive-design",
    title: "响应式 Web 设计入门",
    date: "2026-05-28",
    category: "CSS",
    summary: "通过媒体查询、弹性布局与相对单位，让网站在不同屏幕尺寸下都能良好展示。",
    content: (
      '<p>响应式设计让网站能够自适应手机、平板和桌面等不同设备，提供一致的用户体验。</p>' +
      '<h2>核心策略</h2>' +
      '<ol>' +
        '<li>流式布局 — 使用百分比而非固定像素</li>' +
        '<li>弹性图片 — max-width: 100%</li>' +
        '<li>媒体查询 — 针对不同断点调整样式</li>' +
      '</ol>' +
      '<h2>媒体查询示例</h2>' +
      '<pre>@media (max-width: 768px) {\n  .nav-links {\n    flex-direction: column;\n  }\n  .card-grid {\n    grid-template-columns: 1fr;\n  }\n}</pre>' +
      '<p>本博客在 768px 断点处切换为移动端布局，包括折叠导航菜单和单列卡片排列。</p>'
    )
  },
  {
    id: "web-accessibility",
    title: "Web 可访问性（a11y）基础",
    date: "2026-05-20",
    category: "Web开发",
    summary: "可访问性让所有人都能使用你的网站。了解 alt 属性、语义化标签和键盘导航等基本实践。",
    content: (
      '<p>Web 可访问性（Accessibility，简称 a11y）确保残障用户也能正常使用网站，同时也是良好开发习惯的体现。</p>' +
      '<h2>基本实践</h2>' +
      '<ul>' +
        '<li>为图片添加有意义的 alt 文本</li>' +
        '<li>使用语义化 HTML 标签</li>' +
        '<li>确保足够的颜色对比度</li>' +
        '<li>表单元素关联 label 标签</li>' +
        '<li>支持键盘导航（Tab 键切换焦点）</li>' +
      '</ul>' +
      '<h2>ARIA 属性</h2>' +
      '<p>当语义化标签不够用时，可以使用 ARIA 属性补充信息，如 aria-label、role 等。但应优先使用原生 HTML 语义。</p>'
    )
  },
  {
    id: "css-variables-theme",
    title: "CSS 变量实现深色模式切换",
    date: "2026-05-15",
    category: "CSS",
    summary: "利用 CSS 自定义属性（变量）配合 JavaScript，可以优雅地实现浅色/深色主题切换。",
    content: (
      '<p>CSS 变量（Custom Properties）允许在样式表中定义可复用的值，非常适合主题系统设计。</p>' +
      '<h2>定义变量</h2>' +
      '<pre>:root {\n  --color-bg: #fffbeb;\n  --color-text: #1c1917;\n}\n\n[data-theme="dark"] {\n  --color-bg: #1c1917;\n  --color-text: #fef7ed;\n}</pre>' +
      '<h2>JavaScript 切换</h2>' +
      '<pre>document.documentElement.setAttribute(\n  \'data-theme\',\n  isDark ? \'dark\' : \'light\'\n);\nlocalStorage.setItem(\'theme\', isDark ? \'dark\' : \'light\');</pre>' +
      '<p>点击本博客右上角的 🌙/☀️ 按钮即可体验主题切换，偏好会保存在 localStorage 中。</p>'
    )
  },
  {
    id: "study-notes-web",
    title: "《基于Web的编程》课程学习笔记",
    date: "2026-05-01",
    category: "学习笔记",
    summary: "记录本学期《基于Web的编程》课程的学习要点，包括 HTML 结构、CSS 样式和 JavaScript 交互三大部分。",
    content: (
      '<p>这学期学习了 Web 前端开发的三大核心技术，以下是我的学习笔记整理。</p>' +
      '<h2>HTML — 结构</h2>' +
      '<p>HTML 负责页面的内容和结构。重点掌握了文档类型声明、常用标签、表单元素和语义化标签的使用。</p>' +
      '<h2>CSS — 样式</h2>' +
      '<p>CSS 负责页面的视觉呈现。学习了选择器、盒模型、Flexbox/Grid 布局、过渡动画和响应式设计。</p>' +
      '<h2>JavaScript — 交互</h2>' +
      '<p>JavaScript 为页面添加动态行为。掌握了变量与数据类型、DOM 操作、事件处理、localStorage 等。</p>' +
      '<h2>大作业实践</h2>' +
      '<p>本次大作业要求实现一个个人技术博客网站，正好可以将所学知识综合应用。通过这个项目，我对前端开发有了更完整的认识。</p>'
    )
  }
];

// ==============================
//  项目展示数据（共 3 个）
// ==============================
var PROJECTS = [
  {
    id: "ir-search",
    name: "深大计软科研成果检索系统",
    description: "信息检索课程大作业。基于Flask构建的学术成果搜索引擎，手写倒排索引与TF-IDF+余弦相似度排序，集成DeepSeek API实现中文分词与结果摘要。爬取深大计软学院249条科研数据。",
    tags: ["Python", "Flask", "信息检索", "NLP"],
    cover: "assets/images/project-ir.svg"
  },
  {
    id: "sugarmaze",
    name: "SugarMaze — 糖尿病科普游戏",
    description: "游戏开发课程大作业。使用Unity 3D开发的2D像素风严肃游戏，通过叙事对话+迷宫玩法向青少年科普2型糖尿病知识。实现A*寻路、AI敌人行为、多场景对话系统。",
    tags: ["Unity", "C#", "游戏开发", "A*算法"],
    cover: "assets/images/project-sugarmaze.jpg"
  },
  {
    id: "jiku",
    name: "机库 — 极简二手机",
    description: "微信小程序，二手机出入库与利润管理工具。集成智谱GLM-4 API，支持粘贴非结构化文本一键解析手机型号/颜色/成本等信息，配合语音识别插件实现语音录入。含批量管理、销售报表等完整功能。",
    tags: ["微信小程序", "JavaScript", "AI", "云开发"],
    cover: "assets/images/project-jiku.svg"
  }
];
