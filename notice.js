(function () {
  var NOTICE = {
    id: "p-2026-11-29-1",
    tag: "更新公告",
    date: "2026-11-29",
    title: "在线工具、MC 分析器和工具箱都更新了",
    items: [
      "在线工具拆成 7 个独立页：JSON、时间戳、Base64、URL、命名、二维码、MC 崩溃，各占一页，互不跳转。",
      "MC 崩溃分析器可以一次读 crash-report 和 latest.log，直接点名抢同一个注入点的两个模组，并给出先禁用哪一个。",
      "GitHub 工具箱更新到 v10.1：修掉 Windows 上「开始选路」的报错，主界面换成带动画的新版。"
    ],
    ok: "知道了"
  };
  try { if (localStorage.getItem("portal.notice.v1") === NOTICE.id) return; } catch (e) {}

  var css = "" +
    ".pn-mask{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:18px;" +
    "background:rgba(10,14,24,.46);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);" +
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
    try { localStorage.setItem("portal.notice.v1", NOTICE.id); } catch (e) {}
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
