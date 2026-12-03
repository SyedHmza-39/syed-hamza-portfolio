gsap.registerPlugin(ScrollTrigger);
const App={};const $$=s=>[...document.querySelectorAll(s)];
const pt=document.getElementById('pt');
function split(el){const t=el.textContent.trim();el.setAttribute('aria-label',t);
const wrap=n=>n.nodeType===3?n.textContent.split(/(\s+)/).map(w=>!w||/^\s+$/.test(w)?w:`<span class="w" aria-hidden="true">${[...w].map(c=>`<i>${c}</i>`).join('')}</span>`).join(''):`<${n.tagName.toLowerCase()} class="${n.className}">${[...n.childNodes].map(wrap).join('')}</${n.tagName.toLowerCase()}>`;
el.innerHTML=[...el.childNodes].map(wrap).join('');return el.querySelectorAll('i')}
/* Page transition: wipe in on link click, wipe out on load */
function transitions(){document.addEventListener('click',e=>{const a=e.target.closest('a[href*=".html"]');
if(!a||a.target||e.metaKey||e.ctrlKey)return;const [p,h]=a.getAttribute('href').split('#');
if(p===here&&!h)return;e.preventDefault();if(open)toggleMenu(false);
if(p===here){lenis?lenis.scrollTo('#'+h):document.getElementById(h).scrollIntoView();return}
gsap.fromTo(pt,{yPercent:100},{yPercent:0,duration:.55,ease:'power3.inOut',onComplete:()=>location.href=a.href})});
addEventListener('pageshow',e=>e.persisted&&gsap.set(pt,{yPercent:-100}))}
App.enter=()=>{const tl=gsap.timeline({defaults:{ease:'power4.out'}});
tl.to(pt,{yPercent:-100,duration:.7,ease:'power3.inOut'});
$$('[data-hero] [data-split]').forEach(el=>{const L=split(el);App.fit();tl.from(L,{yPercent:110,duration:1.1,stagger:.025},'-=.6')});
tl.from('[data-hero-in]',{y:24,opacity:0,stagger:.1,duration:.9},'-=.7');
if($$('[data-depth]').length)tl.from('[data-depth]',{scale:0,duration:1.4,stagger:.12,ease:'elastic.out(1,.6)'},'-=1.2')};
App.scroll=()=>{const _pv=document.getElementById('pv');_pv&&gsap.set(_pv,{autoAlpha:0,scale:.6});document.querySelector('.cursor')?.classList.remove('on');
$$('[data-split]').filter(el=>!el.closest('[data-hero]')).forEach(el=>gsap.from(split(el),{yPercent:110,duration:1,stagger:.02,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
$$('[data-fade]').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:1,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:el,start:'top 88%'}}));
$$('[data-clip]').forEach(el=>{const img=el.querySelector('.ph');
gsap.timeline({scrollTrigger:{trigger:el,start:'top 85%'}}).from(el,{clipPath:'inset(100% 0 0 0)',duration:1.3,ease:'power4.inOut'}).from(img,{scale:1.35,duration:1.6,ease:'power3.out',clearProps:'transform'},0)});
App.skills();App.journey();App.avatar();App.faq();App.marq();App.portfolio();App.process();App.stack();App.cta();App.aboutHero();$$('[data-parallax]').forEach(el=>gsap.to(el,{yPercent:+el.dataset.parallax,ease:'none',scrollTrigger:{trigger:el,scrub:true}}))};
App.skills=()=>{const pills=$$('.pill');if(pills.length)gsap.from(pills,{y:24,opacity:0,duration:.7,stagger:.06,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:pills[0].parentElement,start:'top 85%'}});
$$('.bar').forEach(b=>{const f=b.querySelector('.fill'),t=b.querySelector('.tip'),v=+f.dataset.level,o={n:0};
gsap.timeline({scrollTrigger:{trigger:b,start:'top 92%'},defaults:{duration:1.6,ease:'power3.out'}}).from(f,{width:0,clearProps:'width'}).from(t,{opacity:0,duration:.6},0).to(o,{n:v,onUpdate:()=>t.textContent=Math.round(o.n)+'%'},0)})};
App.journey=()=>{const tl=document.querySelector('.tl');if(!tl)return;
gsap.from(tl.querySelector('.tl-prog'),{scaleY:0,ease:'none',scrollTrigger:{trigger:tl,start:'top 70%',end:'bottom 70%',scrub:true}});
$$('.tl-item').forEach((it,i)=>{const c=it.querySelector('.tl-card'),m=matchMedia('(max-width:760px)').matches,s=m?0:(i%2?60:-60);
gsap.from(c,{x:s,y:s?0:40,opacity:0,duration:1,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:it,start:'top 85%'}});
ScrollTrigger.create({trigger:it,start:'top 65%',onEnter:()=>it.classList.add('on'),onLeaveBack:()=>it.classList.remove('on')})})};
App.avatar=()=>{const st=document.querySelector('.av-stage');if(!st)return;
const q=s=>[...st.querySelectorAll(s)],fig=st.querySelector('.av-fig'),chips=q('.chip');
gsap.timeline({scrollTrigger:{trigger:st,start:'top 80%'},defaults:{ease:'power4.out'}})
.from(st.querySelector('.av-glow'),{scale:.3,opacity:0,duration:1.6},0)
.from(q('.draw'),{strokeDashoffset:1,duration:2.2,ease:'power2.inOut'},0)
.from(fig,{y:90,opacity:0,scale:.9,duration:1.3},.2)
.from(chips,{scale:0,opacity:0,duration:1,ease:'elastic.out(1,.6)',stagger:.12},.8)
.from(st.querySelector('.av-base'),{scaleX:0,duration:1.4,ease:'power3.inOut'},.4);
if(!matchMedia('(hover:hover)').matches)return;
gsap.set(fig,{transformPerspective:900});
const rx=gsap.quickTo(fig,'rotationX',{duration:.8,ease:'power3'}),ry=gsap.quickTo(fig,'rotationY',{duration:.8,ease:'power3'}),
cq=chips.map(c=>[gsap.quickTo(c,'x',{duration:1,ease:'power3'}),gsap.quickTo(c,'y',{duration:1,ease:'power3'}),+c.dataset.d]);
st.onpointermove=e=>{const r=st.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;ry(nx*14);rx(-ny*10);cq.forEach(([x,y,d])=>{x(nx*d);y(ny*d)})};
st.onpointerleave=()=>{rx(0);ry(0);cq.forEach(([x,y])=>{x(0);y(0)})}};
App.faq=()=>{$$('.qa').forEach((q,i)=>{const b=q.querySelector('.q'),p=q.querySelector('.a');
if(i){q.classList.remove('open');b.setAttribute('aria-expanded','false');gsap.set(p,{height:0})}
b.onclick=()=>{const o=q.classList.toggle('open');b.setAttribute('aria-expanded',o);gsap.to(p,{height:o?'auto':0,duration:.5,ease:'power3.inOut'})}})};
App.marq=()=>{const t=document.querySelector('.mq2 .mq-track');if(App.mqf)gsap.ticker.remove(App.mqf);if(!t)return;t.style.animation='none';
const tw=gsap.to(t,{xPercent:-50,repeat:-1,duration:34,ease:'none'});let dir=1;
ScrollTrigger.create({onUpdate:s=>{dir=s.direction>0?1:-1;tw.timeScale(dir*(1+Math.min(Math.abs(s.getVelocity())/250,7)))}});
App.mqf=()=>{const c=tw.timeScale();tw.timeScale(c+(dir-c)*.06)};gsap.ticker.add(App.mqf)};
App.portfolio=()=>{const its=$$('.pf-item');if(!its.length)return;
const big=matchMedia('(min-width:900px) and (min-height:700px)').matches,dots=$$('.pf-dots a'),bar=document.querySelector('.pf-bar');
if(bar)gsap.to(bar,{scaleX:1,ease:'none',scrollTrigger:{trigger:'.pf',start:'top top',end:'bottom bottom',scrub:true}});
its.forEach((it,i)=>{const q=s=>it.querySelectorAll(s),inn=it.querySelector('.pf-in'),fr=it.querySelector('.frame'),zm=it.querySelector('.zoom'),img=it.querySelector('.ph'),h2=it.querySelector('[data-pfsplit]');
const tl=gsap.timeline({scrollTrigger:{trigger:it,start:big?'top 55%':'top 78%'},defaults:{ease:'power4.out'}});
tl.from(q('.pf-num span'),{yPercent:110,duration:1.3})
.from(split(h2),{yPercent:110,duration:1.1,stagger:.02},.15)
.from(q('.pf-tags li span'),{yPercent:110,duration:.9,stagger:.08},.35)
.from(q('.pf-fade'),{y:26,opacity:0,duration:.9,stagger:.1},.55)
.from(fr,{clipPath:'inset(100% 0 0 0)',duration:1.4,ease:'power4.inOut'},.1)
.from(zm,{scale:1.35,duration:1.7,clearProps:'transform'},.1);
gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:fr,start:'top bottom',end:'bottom top',scrub:true}});
if(big&&i<its.length-1)gsap.to(inn,{scale:.92,'--dim':.65,ease:'none',scrollTrigger:{trigger:its[i+1],start:'top bottom',end:'top top',scrub:true}});
ScrollTrigger.create({trigger:it,start:'top 50%',end:'bottom 50%',onToggle:s=>dots[i]&&dots[i].classList.toggle('on',s.isActive)});
if(matchMedia('(hover:hover)').matches){gsap.set(fr,{transformPerspective:1000});const rx=gsap.quickTo(fr,'rotationX',{duration:.7,ease:'power3'}),ry=gsap.quickTo(fr,'rotationY',{duration:.7,ease:'power3'}),L=it.querySelector('.pf-img');
L.onpointermove=e=>{const r=L.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*10);rx(-((e.clientY-r.top)/r.height-.5)*8)};L.onpointerleave=()=>{rx(0);ry(0)}}});
dots.forEach((d,i)=>d.onclick=e=>{e.preventDefault();lenis?lenis.scrollTo(its[i],{duration:1.4}):its[i].scrollIntoView({behavior:'smooth'})})};
App.process=()=>{const w=document.querySelector('.steps-wrap');if(!w)return;
if(matchMedia('(min-width:1024px)').matches)gsap.from(w.querySelector('.step-prog'),{scaleX:0,ease:'none',scrollTrigger:{trigger:w,start:'top 75%',end:'bottom 70%',scrub:true}});
$$('.step').forEach((s,i)=>{gsap.from(s.querySelector('.cc'),{y:50,opacity:0,duration:1,ease:'power3.out',clearProps:'transform,opacity',delay:i*.08,scrollTrigger:{trigger:s,start:'top 88%'}});
ScrollTrigger.create({trigger:s,start:'top 80%',onEnter:()=>s.classList.add('on'),onLeaveBack:()=>s.classList.remove('on')})})};
App.stack=()=>{const sec=document.getElementById('stack');if(!sec)return;
const mods=$$('#stack .mod'),cnt=document.getElementById('mcount'),grid={each:.07,grid:[2,4],from:'start'};
const tl=gsap.timeline({scrollTrigger:{trigger:'#stack .mods',start:'top 82%'},defaults:{ease:'power3.out'}});
tl.from(mods,{y:70,scale:.9,opacity:0,duration:1,stagger:grid,clearProps:'opacity'})
.from('#stack .mi',{scale:0,rotation:-90,duration:1.1,ease:'elastic.out(1,.6)',stagger:grid,clearProps:'transform'},.2);
const o={n:0};if(cnt){cnt.textContent='0';tl.to(o,{n:8,duration:1.4,ease:'none',onUpdate:()=>cnt.textContent=Math.round(o.n)},.1)}
if(matchMedia('(hover:hover)').matches)mods.forEach(c=>{gsap.set(c,{transformPerspective:800});
const rx=gsap.quickTo(c,'rotationX',{duration:.6,ease:'power3'}),ry=gsap.quickTo(c,'rotationY',{duration:.6,ease:'power3'}),y=gsap.quickTo(c,'y',{duration:.5,ease:'power3'});
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;ry(nx*12);rx(-ny*10);y(-6)});
c.addEventListener('pointerleave',()=>{rx(0);ry(0);y(0)})});
const rows=$$('#stack .mq3-track').map((t,i)=>{t.style.animation='none';return gsap.fromTo(t,{xPercent:i%2?-50:0},{xPercent:i%2?0:-50,repeat:-1,duration:i%2?42:34,ease:'none'})});
let dir=1;ScrollTrigger.create({onUpdate:s=>{dir=s.direction>0?1:-1;rows.forEach(tw=>tw.timeScale(dir*(1+Math.min(Math.abs(s.getVelocity())/250,7))))}});
if(App.mq3f)gsap.ticker.remove(App.mq3f);App.mq3f=()=>rows.forEach(tw=>{const c=tw.timeScale();tw.timeScale(c+(dir-c)*.06)});gsap.ticker.add(App.mq3f)};
App.cta=()=>{const p=document.querySelector('.cta');if(!p)return;const h=p.querySelector('.cta-h'),L=[...h.querySelectorAll('i')];
gsap.from(p,{y:60,opacity:0,duration:1.2,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:p,start:'top 85%'}});
gsap.from(p.querySelectorAll('.cta-row>*,.cta-links li'),{y:36,opacity:0,duration:.9,stagger:.1,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.cta-row',start:'top 90%'}});
gsap.from(p.querySelector('.hello'),{scale:0,rotation:-120,duration:1.4,ease:'elastic.out(1,.6)',clearProps:'transform',scrollTrigger:{trigger:'.cta-row',start:'top 90%'}});
ScrollTrigger.create({trigger:h,start:'top 88%',once:true,onEnter:()=>setTimeout(()=>h.classList.add('free'),1700)});
const b=p.querySelector('.copy');if(b)b.onclick=async()=>{const t=b.dataset.copy;try{await navigator.clipboard.writeText(t)}catch{const x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy')}catch{}x.remove()}
b.textContent='Copied ✓';b.classList.add('ok');setTimeout(()=>{b.textContent='Copy';b.classList.remove('ok')},1800)};
if(!matchMedia('(hover:hover)').matches)return;
const qs=L.map(i=>[gsap.quickTo(i,'x',{duration:.6,ease:'power3'}),gsap.quickTo(i,'y',{duration:.6,ease:'power3'}),gsap.quickTo(i,'rotation',{duration:.6,ease:'power3'})]);
p.addEventListener('pointermove',e=>{if(!h.classList.contains('free'))return;L.forEach((i,k)=>{const r=i.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),f=Math.max(0,1-Math.hypot(dx,dy)/240);qs[k][0](-dx*f*.38);qs[k][1](-dy*f*.38);qs[k][2](-dx*f*.04)})});
p.addEventListener('pointerleave',()=>qs.forEach(q=>q.forEach(f=>f(0))))};
/* fit-text: keeps a long name on ONE line by shrinking the font to the container width */
App.fit=()=>$$('[data-fit]').forEach(el=>{const max=+el.dataset.fit||240,p=el.parentElement,cs=getComputedStyle(p),w=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
el.style.whiteSpace='nowrap';el.style.fontSize=max+'px';const sw=el.scrollWidth;if(sw>w)el.style.fontSize=Math.floor(max*w/sw*.985)+'px'});
if(!App.fitR){App.fitR=1;addEventListener('resize',()=>{clearTimeout(App.ft);App.ft=setTimeout(App.fit,120)})}
App.aboutHero=()=>{const t=document.querySelector('.term');if(!t)return;
const lines=[...t.querySelectorAll('.ln')];lines.forEach(l=>gsap.set(l,{width:0}));
const tl=gsap.timeline({delay:1.6});lines.forEach(l=>{const n=l.textContent.length||1;tl.to(l,{width:n+'ch',duration:Math.max(.25,n*.03),ease:'steps('+n+')'})});
if(!matchMedia('(hover:hover)').matches)return;
const o=t.closest('.orbit');gsap.set(t,{transformPerspective:900});
const rx=gsap.quickTo(t,'rotationX',{duration:.8,ease:'power3'}),ry=gsap.quickTo(t,'rotationY',{duration:.8,ease:'power3'});
o.addEventListener('pointermove',e=>{const r=o.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*14);rx(-((e.clientY-r.top)/r.height-.5)*10)});
o.addEventListener('pointerleave',()=>{rx(0);ry(0)})};
App.magnetic=()=>$$('[data-magnetic]').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});
b.onmousemove=e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.3);y((e.clientY-r.top-r.height/2)*.3)};b.onmouseleave=()=>{x(0);y(0)}});
App.depth=()=>{const d=$$('[data-depth]');if(!d.length)return;
const q=d.map(el=>[gsap.quickTo(el,'x',{duration:1.2,ease:'power3'}),gsap.quickTo(el,'y',{duration:1.2,ease:'power3'}),+el.dataset.depth]);
addEventListener('mousemove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;q.forEach(([x,y,k])=>{x(nx*k);y(ny*k)})})};
/* Liquid warp on hover: SVG feTurbulence + feDisplacementMap, driven by GSAP (add data-warp to any heading) */
App.warp=()=>{const t=$$('[data-warp]')[0];if(!t||!matchMedia('(hover:hover)').matches)return;
if(!document.getElementById('warp'))document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="warp" x="-10%" y="-20%" width="120%" height="140%"><feTurbulence id="wt" type="fractalNoise" baseFrequency="0.01 0.03" numOctaves="2" seed="3" result="n"/><feDisplacementMap id="wd" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
const wt=document.getElementById('wt'),wd=document.getElementById('wd');
t.onmouseenter=()=>{App.wOn=true;t.style.filter='url(#warp)';gsap.to(wd,{attr:{scale:90},duration:.7,ease:'power3.out',overwrite:true})};
t.onmouseleave=()=>{App.wOn=false;gsap.to(wd,{attr:{scale:0},duration:1.1,ease:'elastic.out(1,.45)',overwrite:true,onComplete:()=>{if(!App.wOn)t.style.filter=''}})};
if(!App.wInit){App.wInit=1;gsap.ticker.add(s=>{if(App.wOn)wt.setAttribute('baseFrequency',(.008+.004*Math.sin(s*1.4))+' '+(.028+.012*Math.cos(s*1.1)))})}};
App.type=()=>{const el=document.getElementById('typed');if(!el)return;const w=el.dataset.words.split('|');
if(reduce){el.textContent=w[0];return}const id=App.tid=(App.tid||0)+1;let i=0,n=0,del=false;
(function tick(){if(id!==App.tid||!el.isConnected)return;const word=w[i];n+=del?-1:1;el.textContent=word.slice(0,n);let d=del?45:90;
if(!del&&n===word.length){del=true;d=1600}else if(del&&n===0){del=false;i=(i+1)%w.length;d=350}setTimeout(tick,d)})()};
App.spot=()=>{$$('.svc,.mod,.panel,.tl-card,.cc,.cta').forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});
const p=document.querySelector('.ah-photo');if(!p)return;const par=p.querySelector('.ah-par'),qx=gsap.quickTo(par,'x',{duration:1,ease:'power3'}),qy=gsap.quickTo(par,'y',{duration:1,ease:'power3'});
p.onpointermove=e=>{const r=p.getBoundingClientRect();p.style.setProperty('--mx',e.clientX-r.left+'px');p.style.setProperty('--my',e.clientY-r.top+'px');qx(-((e.clientX-r.left)/r.width-.5)*36);qy(-((e.clientY-r.top)/r.height-.5)*24)};
p.onpointerleave=()=>{qx(0);qy(0)}};
App.preview=()=>{const rows=$$('[data-pv]');if(!rows.length||!matchMedia('(hover:hover)').matches)return;
let pv=document.getElementById('pv');
if(!pv){pv=document.createElement('div');pv.id='pv';pv.setAttribute('aria-hidden','true');pv.innerHTML='<span class="pv-tag"></span>';document.body.appendChild(pv);
/* own follow loop (not quickTo) so show/hide tweens can never interrupt the tracking */
let tx=innerWidth/2,ty=innerHeight/2,cx=tx,cy=ty,rot=0,tr=0,lx=0,idle;
addEventListener('mousemove',e=>{tx=e.clientX+28;ty=e.clientY-120;tr=Math.max(-12,Math.min(12,(e.clientX-lx)*.5));lx=e.clientX;clearTimeout(idle);idle=setTimeout(()=>tr=0,90)},{passive:true});
gsap.ticker.add(()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;rot+=(tr-rot)*.12;gsap.set(pv,{x:cx,y:cy,rotation:rot})})}
const show=r=>{pv.className=r.dataset.pv;pv.style.backgroundImage=r.dataset.pvImg?'url('+r.dataset.pvImg+')':'';
pv.firstChild.textContent=(r.querySelector('.mono')?.textContent||'')+' · View project ↗';
gsap.to(pv,{autoAlpha:1,scale:1,duration:.45,ease:'power3.out',overwrite:'auto'})},
hide=()=>gsap.to(pv,{autoAlpha:0,scale:.6,duration:.3,overwrite:'auto'});
if(!App.pvScroll){App.pvScroll=1;addEventListener('scroll',()=>{if(+gsap.getProperty(pv,'opacity')>0)hide()},{passive:true})}
rows.forEach(r=>{r.onmouseenter=()=>show(r);r.onmousemove=()=>{if(+gsap.getProperty(pv,'opacity')<.05)show(r)};r.onmouseleave=hide})};
if(reduce){gsap.set(pt,{display:'none'});App.type()}
else{transitions();
document.fonts.ready.then(()=>{App.scroll();App.enter();App.type();ScrollTrigger.refresh();
if(matchMedia('(hover:hover)').matches){App.magnetic();App.depth();App.preview();App.warp();App.spot()}});addEventListener('load',()=>ScrollTrigger.refresh())}
