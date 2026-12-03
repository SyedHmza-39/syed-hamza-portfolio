/* EDIT YOUR INFO HERE (shows in nav, footer) */
const SITE={name:'[YOUR NAME]',email:'[YOUR EMAIL]',formEndpoint:''/* e.g. 'https://formspree.io/f/xxxx' */};
const NAV=[['About','about.html'],['Projects','portfolio.html'],['Contact','contact.html']];
const ini=SITE.name.replace(/[^A-Za-z ]/g,'').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const here=location.pathname.split('/').pop()||'index.html';
const links=c=>NAV.map(([t,h])=>`<a href="${h}" class="${c}" ${h===here?'aria-current="page"':''}>${t}</a>`).join('');
document.getElementById('site-header').innerHTML=`<header class="hdr" id="hdr"><a href="index.html" class="mono-logo" aria-label="${SITE.name} — home">${ini}</a>
<nav class="dnav flex gap-8" aria-label="Main">${links('ul nl')}</nav>
<div class="flex items-center gap-3"><button class="tg" id="tg" aria-label="Toggle light/dark theme"></button><a class="btn dnav rs" href="#">Resume</a>
<button class="menu-btn" id="mb" aria-expanded="false" aria-controls="mob">Menu</button></div></header>
<div class="mob" id="mob" aria-label="Menu">${links('display lg')}<a class="btn" style="width:max-content" href="#">Resume</a></div>`;
document.getElementById('site-footer').innerHTML=`<footer class="wrap rule py-10 flex flex-wrap justify-between gap-4 text-sm">
<span class="mono" style="color:var(--mute)">© ${new Date().getFullYear()} ${SITE.name}</span><span class="flex gap-6"><a class="ul" href="mailto:${SITE.email}">${SITE.email}</a><a class="ul" href="#">GitHub</a><a class="ul" href="#">LinkedIn</a></span></footer>`;
/* theme toggle (dark default, remembered) */
const root=document.documentElement,tg=document.getElementById('tg');
try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch{root.dataset.theme='dark'}
const SUN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',MOON='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>';
const paint=()=>tg.innerHTML=root.dataset.theme==='dark'?SUN:MOON;paint();
tg.onclick=()=>{root.classList.add('tt');setTimeout(()=>root.classList.remove('tt'),600);root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch{}paint()};
let lenis=null,open=false;
if(!reduce){lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const hd=document.getElementById('hdr');
const onScroll=()=>hd.classList.toggle('shrunk',scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();
const mb=document.getElementById('mb'),mob=document.getElementById('mob');
function toggleMenu(s){open=s;mb.setAttribute('aria-expanded',s);mb.textContent=s?'Close':'Menu';
lenis&&(s?lenis.stop():lenis.start());
if(s){gsap.set(mob,{visibility:'visible'});gsap.to(mob,{clipPath:'inset(0 0 0% 0)',duration:.7,ease:'power4.inOut'});
gsap.from(mob.children,{y:60,opacity:0,stagger:.07,delay:.3,duration:.6,ease:'power3.out'})}
else gsap.to(mob,{clipPath:'inset(0 0 100% 0)',duration:.5,ease:'power4.inOut',onComplete:()=>gsap.set(mob,{visibility:'hidden'})})}
mb.onclick=()=>toggleMenu(!open);addEventListener('keydown',e=>e.key==='Escape'&&open&&toggleMenu(false));
/* Contact form: validates; set SITE.formEndpoint to actually send */
const f=document.getElementById('form');
if(f){f.onsubmit=async e=>{e.preventDefault();let ok=true;
f.querySelectorAll('[required]').forEach(i=>{const m=i.nextElementSibling;let msg='';
if(!i.value.trim())msg='Please fill this in.';else if(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value))msg='Enter a valid email address.';
m.textContent=msg;i.setAttribute('aria-invalid',!!msg);if(msg)ok=false});
const s=document.getElementById('status');if(!ok){s.textContent='Fix the highlighted fields and try again.';return}
if(!SITE.formEndpoint){s.textContent='Form is valid, but no email service is connected yet. Set SITE.formEndpoint in js/main.js.';return}
try{const r=await fetch(SITE.formEndpoint,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});
s.textContent=r.ok?'Message sent. Thank you!':'Sending failed. Please email me directly.';if(r.ok)f.reset()}
catch{s.textContent='Network error. Please email me directly.'}}}
