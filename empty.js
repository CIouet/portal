/* 搜索空态 · 2026-12-12 (empty-v1) */
(function(){
  function run(){
    var g=document.getElementById('grid');if(!g)return;
    var box=document.createElement('div');box.className='empty-hint';box.hidden=true;
    box.innerHTML='<span class="eh-ico"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.4 15.4l4.2 4.2"/></svg></span>'
      +'<b>没有匹配的内容</b><p>换个关键词，或者把搜索清空看看全部。</p>'
      +'<button class="eh-clear">清空搜索</button>';
    g.parentNode.insertBefore(box,g);
    function sync(){var n=g.querySelectorAll('.card,.toolcard,.item').length;box.hidden=n>0}
    new MutationObserver(sync).observe(g,{childList:true});
    box.addEventListener('click',function(e){
      if(!e.target.closest('.eh-clear'))return;
      var q=document.getElementById('q');if(q){q.value='';q.dispatchEvent(new Event('input'))}
    });
    window.addEventListener('input',function(e){if(e.target&&e.target.id==='q')setTimeout(sync,0)});
    sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
