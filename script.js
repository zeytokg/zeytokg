const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.site-header nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));}

// A video becomes available as soon as its named MP4 is added to the folder.
document.querySelectorAll('.ugc-card video').forEach(video=>{
  const card=video.closest('.ugc-card');
  const ready=()=>card.classList.add('ready');
  video.addEventListener('loadedmetadata',ready);
  if(video.readyState>=1)ready();
});
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion-ready');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.editorial-tile,.reveal-card').forEach(el=>observer.observe(el));const counter=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;counter.unobserve(e.target);const el=e.target, original=el.textContent,m=original.match(/^([\d.]+)([MK])$/);if(!m)return;const n=Number(m[1]),d=m[1].includes('.')?1:0,start=performance.now();function tick(t){const f=Math.min(1,(t-start)/850);el.textContent=(n*(1-Math.pow(1-f,3))).toFixed(d)+m[2];if(f<1)requestAnimationFrame(tick);else el.textContent=original;}requestAnimationFrame(tick);}),{threshold:.3});document.querySelectorAll('.performance-grid strong').forEach(el=>counter.observe(el));}
