// ── Cursor
const cur = document.getElementById('cur');
let mx=0,my=0,cx=0,cy=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
(function loop(){cx+=(mx-cx)*.15;cy+=(my-cy)*.15;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,.chapter-tile,.info-card,.battle-card,.accordion-head,.pg-nav-btn').forEach(el=>{
  el.addEventListener('mouseenter',()=>cur.classList.add('big'));
  el.addEventListener('mouseleave',()=>cur.classList.remove('big'));
});

// ── Navigation between pages
const pages = {
  home:'page-home',
  origins:'page-origins',
  ashanti:'page-ashanti',
  colonial:'page-colonial',
  independence:'page-independence',
  modern:'page-modern'
};

let currentPage = 'home';

function goPage(id){
  if(id===currentPage) return;
  const overlay = document.getElementById('overlay');
  overlay.classList.add('show');
  setTimeout(()=>{
    // Hide all pages
    document.querySelectorAll('.page').forEach(p=>{p.classList.remove('active');});
    // Show target
    const target = document.getElementById(pages[id]);
    if(target){target.classList.add('active');}
    // Update nav buttons
    document.querySelectorAll('.nav-btn[data-page]').forEach(b=>{
      b.classList.toggle('active', b.dataset.page===id);
    });
    currentPage = id;
    window.scrollTo({top:0,behavior:'instant'});
    overlay.classList.remove('show');
    // Trigger scroll reveals
    setTimeout(initReveal, 100);
  }, 450);
}

// ── Nav scroll effect
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('solid',window.scrollY>60);
});

// ── Accordion
function toggleAcc(head){
  const item = head.parentElement;
  const isOpen = item.classList.contains('open');
  // Close all in same container
  head.closest('div').querySelectorAll('.accordion-item').forEach(i=>i.classList.remove('open'));
  if(!isOpen) item.classList.add('open');
}

// ── Scroll reveal
function initReveal(){
  const els = document.querySelectorAll('.page.active .rev, .page.active .tl-item');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('vis'); obs.unobserve(e.target); }
    });
  },{threshold:0.12});
  els.forEach(el=>{ if(!el.classList.contains('vis')) obs.observe(el); });
}
initReveal();

// ── Re-init on page change
const pageObserver = new MutationObserver(()=>{ setTimeout(initReveal,200); });
document.querySelectorAll('.page').forEach(p=>pageObserver.observe(p,{attributes:true,attributeFilter:['class']}));

// ── Keyboard navigation
document.addEventListener('keydown',e=>{
  const order = ['home','origins','ashanti','colonial','independence','modern'];
  const idx = order.indexOf(currentPage);
  if(e.key==='ArrowRight'&&idx<order.length-1) goPage(order[idx+1]);
  if(e.key==='ArrowLeft'&&idx>0) goPage(order[idx-1]);
});


