/**
 * 留言板模块：表单验证 + localStorage 数据持久化
 * 留言数据存储在浏览器本地，刷新不丢失
 */
(function () {
  var STORAGE_KEY = "guestbook_messages";  // localStorage 的键名
  var form = document.getElementById("guestbook-form");
  var list = document.getElementById("guestbook-list");

  // 页面加载时渲染已有留言
  renderMessages();

  // 绑定表单提交事件
  if (form) {
    form.addEventListener("submit", handleSubmit);
  }

  /**
   * 从 localStorage 读取留言数据
   * @returns {object[]} 留言数组，读取失败时返回空数组
   */
  function getMessages() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];  // JSON 解析异常时容错处理
    }
  }

  /**
   * 将留言数组写入 localStorage
   * @param {object[]} messages
   */
  function saveMessages(messages) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }

  /**
   * 渲染留言列表
   * 如果无留言则显示引导文案
   */
  function renderMessages() {
    if (!list) return;
    var messages = getMessages();

    // 空状态提示
    if (messages.length === 0) {
      list.innerHTML = '<p style="color:var(--color-text-muted);text-align:center;padding:24px;">暂无留言，来做第一个留言的人吧！</p>';
      return;
    }

    // 每条留言以卡片形式展示：昵称 + 时间 + 内容
    list.innerHTML = messages.map(function (m) {
      return (
        '<div class="guestbook-item">' +
          '<div class="author">' + escapeHtml(m.nickname) + '</div>' +
          '<div class="time">' + m.time + '</div>' +
          '<div class="content">' + escapeHtml(m.content) + '</div>' +
        '</div>'
      );
    }).join("");
  }

  /**
   * 处理留言表单提交
   * 验证 → 存储 → 清空表单 → 刷新列表
   * @param {Event} e - 表单提交事件
   */
  function handleSubmit(e) {
    e.preventDefault();  // 阻止表单默认提交行为

    var nicknameInput = document.getElementById("gb-nickname");
    var contentInput = document.getElementById("gb-content");
    var nicknameError = document.getElementById("nickname-error");
    var contentError = document.getElementById("content-error");

    var nickname = nicknameInput.value.trim();
    var content = contentInput.value.trim();

    // ----- 前端验证 -----
    var valid = true;

    // 先清除上一次的错误状态
    nicknameError.textContent = "";
    contentError.textContent = "";
    nicknameInput.classList.remove("error");
    contentInput.classList.remove("error");

    if (!nickname) {
      nicknameError.textContent = "请输入昵称";
      nicknameInput.classList.add("error");
      valid = false;
    }

    if (!content) {
      contentError.textContent = "请输入留言内容";
      contentInput.classList.add("error");
      valid = false;
    }

    if (!valid) return;  // 验证不通过，中断提交流程

    // ----- 存储到localStorage中留言 -----
    var messages = getMessages();
    // 新留言插入数组头部，保证最新的在最前面
    messages.unshift({
      nickname: nickname,
      content: content,
      time: new Date().toLocaleString("zh-CN")
    });
    saveMessages(messages);

    // ----- 清空表单并刷新列表 -----
    nicknameInput.value = "";
    contentInput.value = "";
    renderMessages();
  }

  /**
   * HTML 转义，防止 XSS 攻击
   * 将用户输入中的特殊字符转为 HTML 实体
   * @param {string} str - 用户输入的内容
   * @returns {string} 转义后的安全字符串
   */
  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;  // textContent 自动转义 HTML 标签
    return div.innerHTML;
  }
})();
