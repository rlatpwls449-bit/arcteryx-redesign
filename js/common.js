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
