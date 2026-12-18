(function () {
  var PAGES = {
    "index.html": {
      id: "p-nav-2026-12-19-1",
      tag: "站点公告",
      date: "2026-12-19",
      title: "页面提速了一版",
      items: [
        "样式表和两小段脚本也一起内联了：整页现在只有一个请求，不再等 33 KB 的 polish.css 才能开始画。",
        "手机上顶栏不再做实时毛玻璃、弹窗遮罩也不做全屏模糊，滚动和开弹窗都不会再掉帧。",
        "页面本身只有 20 KB 上下，没有外部字体和图片；再觉得慢基本就是 GitHub Pages 的线路问题了。"
      ],
      ok: "知道了"
    },
    "software.html": {
      id: "p-soft-2026-12-19-3",
      tag: "站点公告",
      date: "2026-12-19",
      title: "这一版主要在提速",
      items: [
        "polish.css、backtop.js、empty.js 和公告全部内联进页面，进站从 4 个请求降到 1 个。",
        "手机端顶栏换成近乎不透明的实色，不再每帧算一次模糊；弹窗遮罩的模糊也去掉了。",
        "卡片那些悬停过渡在触屏设备上直接关掉，手指划过去不再有多余的动画开销。"
      ],
      ok: "知道了"
    },
    "games.html": {
      id: "p-games-2026-11-29-1",
      tag: "游戏资源公告",
      date: "2026-11-29",
      title: "曲奇聊天下载拆成 exe 和 jar 了",
      items: [
        "曲奇聊天现在按平台分开：Windows 选 exe，直接双击；Fabric 模组选对应 MC 版本的 jar。",
        "1.21.11 和 26.x 的 jar 分开放在卡片里，不要拿错版本。",
        "曲奇工具箱仍然分 Win7 兼容版和普通版，下载前看清楚系统。"
      ],
      ok: "知道了"
    },
    "tools.html": {
      id: "p-tools-2026-11-29-1",
      tag: "在线工具公告",
      date: "2026-11-29",
      title: "工具拆成 7 个独立页，MC 分析器升级",
      items: [
        "JSON、时间戳、Base64、URL、命名、二维码、MC 崩溃各占一页，页内不互跳，也不回入口。",
        "MC 分析器支持一次读 crash-report 和 latest.log，能直接点名抢同一个注入点的两个模组，并给出先禁哪一个。",
        "所有工具仍然全程本地计算：不联网、不上传、不留记录。"
      ],
      ok: "知道了"
    },
    "about.html": {
      id: "p-about-2026-11-29-1",
      tag: "关于页公告",
      date: "2026-11-29",
      title: "关于页的公告也独立了",
      items: [
        "这里只放关于本站和这套站点的说明，不再混入软件库、游戏资源、在线工具的更新。",
        "本站全部是单文件静态页，托管在 GitHub Pages；不收集账号，也不放统计脚本。",
        "各页公告互不影响，看过一个不会把别的页也一起消掉。"
      ],
      ok: "知道了"
    },
    "updates.html": {
      id: "p-updates-2026-12-19-2",
      tag: "站点公告",
      date: "2026-12-19",
      title: "时间线记下了这轮提速",
      items: [
        "新增一条：样式与脚本全部内联、手机端去毛玻璃、遮罩去模糊、触屏关过渡。",
        "改的是「看起来慢」和「滑起来卡」两件事，外观没动。"
      ],
      ok: "知道了"
    }
  };

  var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (!PAGES[file]) file = "index.html";
  var NOTICE = PAGES[file];
  var storeKey = "portal.notice." + NOTICE.id;
  try { if (localStorage.getItem(storeKey) === "1") return; } catch (e) {}

  var css = "" +
    ".pn-mask{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:18px;" +
    "background:rgba(10,14,24,.55);" +
    "opacity:0;transition:opacity .22s ease}" +
    ".pn-mask.on{opacity:1}" +
    ".pn-card{width:min(440px,100%);max-height:86vh;overflow:auto;background:var(--surface,#fff);color:var(--text,#141821);" +
    "border:1px solid var(--line,rgba(17,24,39,.1));border-radius:18px;padding:20px 20px 16px;" +
    "box-shadow:0 24px 70px rgba(10,14,24,.28);transform:translateY(14px) scale(.985);transition:transform .22s ease}" +
    ".pn-mask.on .pn-card{transform:none}" +
    ".pn-hd{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-3,#8a93a6);margin-bottom:8px}" +
    ".pn-tag{background:var(--primary-soft,rgba(79,99,232,.1));color:var(--primary,#4f63e8);border-radius:7px;" +
    "padding:2px 8px;font-weight:700;font-size:11.5px}" +
    ".pn-card h2{margin:0 0 10px;font-size:19px;line-height:1.35;font-weight:750}" +
    ".pn-list{margin:0;padding-left:18px;color:var(--text-2,#5b6478);font-size:13px;line-height:1.7}" +
    ".pn-list li{margin:0 0 7px}" +
    ".pn-bar{display:flex;justify-content:flex-end;margin-top:14px}" +
    ".pn-ok{border:0;border-radius:10px;padding:9px 18px;color:#fff;font-size:13px;font-weight:650;cursor:pointer;" +
    "background:linear-gradient(135deg,var(--primary,#4f63e8),var(--primary-2,#7c5cf5));" +
    "box-shadow:0 6px 18px rgba(79,99,232,.28)}" +
    "@media (prefers-reduced-motion:reduce){.pn-mask,.pn-card{transition:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var mask = document.createElement("div");
  mask.className = "pn-mask";
  mask.setAttribute("role", "dialog");
  mask.setAttribute("aria-modal", "true");
  mask.innerHTML =
    '<div class="pn-card">' +
      '<div class="pn-hd"><span class="pn-tag">' + NOTICE.tag + '</span><span>站点更新 · ' + NOTICE.date + '</span></div>' +
      '<h2>' + NOTICE.title + '</h2>' +
      '<ol class="pn-list">' + NOTICE.items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ol>' +
      '<div class="pn-bar"><button class="pn-ok" type="button">' + NOTICE.ok + '</button></div>' +
    '</div>';
  function close() {
    try { localStorage.setItem(storeKey, "1"); } catch (e) {}
    mask.classList.remove("on");
    setTimeout(function () { mask.remove(); }, 220);
  }
  mask.addEventListener("click", function (e) {
    if (e.target === mask || e.target.classList.contains("pn-ok")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  document.body.appendChild(mask);
  requestAnimationFrame(function () { mask.classList.add("on"); });
})();
