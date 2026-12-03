/* Custom cursor: desktop (fine pointer) only, skipped for reduced motion */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
const c=document.createElement('div');c.className='cursor';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
const x=gsap.quickTo(c,'x',{duration:.25,ease:'power3'}),y=gsap.quickTo(c,'y',{duration:.25,ease:'power3'});
addEventListener('mousemove',e=>{x(e.clientX);y(e.clientY)});
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-cursor]');c.classList.toggle('on',!!t);c.textContent=t?t.dataset.cursor:''})}
