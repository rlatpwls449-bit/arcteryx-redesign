const PRICE = 630000;
const won = n => '₩' + n.toLocaleString('ko-KR');
const $ = s => document.querySelector(s);
const state = { color:'BLACK', size:'MD', qty:1 };

function render(){
  $('#colorName').textContent = state.color;
  $('#selColor .v').textContent = state.color;
  $('#selSize .v').textContent = state.size;
  $('#optText').textContent = state.color + ' / ' + state.size;
  $('#qty').textContent = state.qty;
  $('#qtyText').textContent = '수량 ' + state.qty + '개';
  $('#lineSum').textContent = won(PRICE * state.qty);
  $('#total').textContent = won(PRICE * state.qty);
  document.querySelectorAll('.swatches button').forEach(b => b.classList.toggle('on', b.dataset.c === state.color));
}

// 썸네일 → 큰 이미지
document.querySelectorAll('.thumbs button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.thumbs button').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  const img = $('#mainImg'); img.style.opacity = 0;
  setTimeout(() => { img.src = btn.dataset.src; img.style.opacity = 1; }, 180);
}));

// 컬러 칩
document.querySelectorAll('.swatches button').forEach(b => b.addEventListener('click', () => { state.color = b.dataset.c; render(); }));

// 드롭다운
document.querySelectorAll('.select').forEach(sel => {
  sel.querySelector('.box').addEventListener('click', e => {
    e.stopPropagation();
    document.querySelectorAll('.select').forEach(o => o !== sel && o.classList.remove('open'));
    sel.classList.toggle('open');
  });
  sel.querySelectorAll('.list li:not(.off)').forEach(li => li.addEventListener('click', () => {
    if (sel.id === 'selColor') state.color = li.textContent; else state.size = li.textContent;
    sel.classList.remove('open'); render();
  }));
});
document.addEventListener('click', () => document.querySelectorAll('.select').forEach(s => s.classList.remove('open')));

// 수량
$('#plus').addEventListener('click', () => { state.qty = Math.min(state.qty + 1, 10); render(); });
$('#minus').addEventListener('click', () => { state.qty = Math.max(state.qty - 1, 1); render(); });

// 탭
document.querySelectorAll('.tabs a').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  document.querySelectorAll('.tabs a').forEach(x => x.classList.toggle('on', x === a));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('on', p.id === 'p-' + a.dataset.p));
  const top = document.querySelector('.tabs').getBoundingClientRect().top + window.scrollY - 117;
  if (window.scrollY > top) window.scrollTo({ top, behavior:'smooth' });
}));

// 장바구니 / 구매
const toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast);
document.querySelectorAll('.cta button').forEach(b => b.addEventListener('click', () => {
  toast.textContent = b.textContent + ' · ' + state.color + ' / ' + state.size + ' · ' + state.qty + '개 — 포트폴리오용 데모 페이지입니다';
  toast.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toast.classList.remove('on'), 2200);
}));
render();
