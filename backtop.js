/* 回到顶部 · 2026-12-12 (backtop-v1) */
(function(){
  var b=null,t=false;
  function mk(){
    if(b||!document.body)return;
    b=document.createElement('button');b.className='to-top';b.type='button';
    b.setAttribute('aria-label','回到顶部');b.textContent='↑';
    b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
    document.body.appendChild(b);
  }
  function sync(){mk();var on=window.scrollY>520;if(on!==t){t=on;b.classList.toggle('show',on);}}
  window.addEventListener('scroll',sync,{passive:true});
  window.addEventListener('load',sync);
  if(document.readyState!=='loading')sync();else document.addEventListener('DOMContentLoaded',sync);
})();
