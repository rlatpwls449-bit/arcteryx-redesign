// 1920px 디자인을 브라우저 폭에 맞춰 그대로 축소/확대 (PC 전용)
(function(){
  function fit(){ var s=Math.min(window.innerWidth/1920, 1.25); document.documentElement.style.zoom = s; }
  fit(); window.addEventListener('resize', fit);
})();

// 메인 헤더: 스크롤하면 얇아짐
(function(){
  var g=document.querySelector('.gnb:not(.light)'); if(!g) return;
  function on(){ g.classList.toggle('small', window.scrollY>40); }
  on(); window.addEventListener('scroll', on, {passive:true});
})();

// 스크롤 등장: 화면에 들어오면 살짝 떠오르며 나타남 (같은 섹션 안에서는 시간차)
(function(){
  var sel='.new>*, .message .eyebrow, .message h2, .message .lead, .message .btn-pill, .message li, .category>*';
  var els=[].slice.call(document.querySelectorAll(sel)); if(!els.length) return;
  var last=null, i=0;
  els.forEach(function(el){
    var sec=el.closest('section'); i = (sec===last) ? i+1 : 0; last=sec;
    el.classList.add('reveal');
    var d=((i%5)*0.08)+"s"; el.style.transitionDelay = d+","+d+",0s,0s";
  });
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('in')}); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); }, {rootMargin:'0px 0px -10% 0px'});
  els.forEach(function(e){ io.observe(e); });
})();
