/* 工具页切换条 · 2026-12-12 (tools-nav-v1) · 2026-12-13 加返回 + 右缘渐隐 */
(function(){
  var ITEMS=[['JSON','json.html'],['时间戳','timestamp.html'],['Base64','base64.html'],['URL','url.html'],['命名','case.html'],['二维码','qrcode.html'],['MC 崩溃','mc.html']];
  var CSS='.tnav{display:flex;gap:7px;align-items:center;overflow-x:auto;padding:2px 0 12px;margin:0 0 6px;'
    +'-webkit-overflow-scrolling:touch;scrollbar-width:none;'
    +'-webkit-mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 28px),transparent 100%);'
    +'mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 28px),transparent 100%)}'
    +'.tnav::-webkit-scrollbar{display:none}'
    +'.tnav .tnav-t{flex:none;font-size:11.5px;color:var(--text-3);letter-spacing:.04em;margin-right:2px}'
    +'.tnav .tnav-c{flex:none;text-decoration:none;font-size:12.5px;line-height:1;padding:8px 12px;border-radius:999px;'
    +'border:1px solid var(--line);background:var(--surface);color:var(--text-2);white-space:nowrap;transition:.16s}'
    +'.tnav .tnav-c:hover{color:var(--text);border-color:var(--line-strong)}'
    +'.tnav .tnav-c.on{background:color-mix(in srgb,var(--primary) 12%,var(--surface));border-color:transparent;'
    +'color:var(--primary);font-weight:650}'
    +'.tnav .tnav-back{font-weight:600;color:var(--text);border-style:dashed}'
    +'.tnav .tnav-sep{flex:none;width:1px;height:18px;background:var(--line);margin:0 2px}'
    +'html[data-theme="dark"] .tnav .tnav-c{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.10)}'
    +'html[data-theme="dark"] .tnav .tnav-c.on{background:color-mix(in srgb,var(--primary) 22%,transparent);color:#cfd8ff}';
  function run(){
    if(document.querySelector('.tnav'))return;
    var cur=(location.pathname.split('/').pop()||'').split('?')[0];
    var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
    var bar=document.createElement('div');bar.className='tnav';
    bar.innerHTML='<a class="tnav-c tnav-back" href="../tools.html">← 全部工具</a><span class="tnav-sep"></span>'+'<span class="tnav-t">切换</span>'+ITEMS.map(function(p){
      return '<a class="tnav-c'+(p[1]===cur?' on':'')+'" href="'+p[1]+'">'+p[0]+'</a>';
    }).join('');
    var hero=document.querySelector('.hero');
    if(hero&&hero.parentNode){hero.parentNode.insertBefore(bar,hero.nextSibling);}
    else{document.body.insertBefore(bar,document.body.firstChild);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
