{
const g=document.getElementById('gal');
const step=d=>g.scrollBy({left:d*(g.firstElementChild.offsetWidth+18),behavior:'smooth'});
document.getElementById('gp').onclick=()=>step(-1);
document.getElementById('gn').onclick=()=>step(1);
g.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});

const hd=document.getElementById('top'),fab=document.getElementById('fab');
const onS=()=>{const y=scrollY;hd.classList.toggle('solid',y>40);fab.classList.toggle('on',y>innerHeight*.7)};
addEventListener('scroll',onS,{passive:true});onS();


const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// gallery figures reveal
const gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');gio.unobserve(e.target)}}),{threshold:.25});
g.querySelectorAll('figure').forEach((f,i)=>{f.style.transitionDelay=(i*.08)+'s';gio.observe(f)});
// manifesto words
const mh=document.querySelector('.mani h2');
const wrapW=n=>{if(n.nodeType===3){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(t=>{if(/^\s+$/.test(t)||!t)f.append(t);else{const sp=document.createElement('span');sp.className='w';sp.textContent=t;f.append(sp)}});n.replaceWith(f)}else [...n.childNodes].forEach(wrapW)};
[...mh.childNodes].forEach(wrapW);
const mw=[...mh.querySelectorAll('.w')];
mh.classList.remove('rv');mh.classList.add('in');
// count up
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const b=e.target,n=+b.dataset.n,d=+(b.dataset.d||0),f=b.dataset.f;if(RM)return;const t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/1400),v=n*(1-(1-k)**3);b.textContent=k<1?(d?v.toFixed(d).replace('.',','):Math.round(v)):f;if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.6});
document.querySelectorAll('.stat b[data-n]').forEach(b=>cio.observe(b));
// scroll-linked
const pr=document.getElementById('prog'),hero=document.querySelector('.hero'),arch=document.querySelector('.hero .arch'),pb=document.querySelector('.petal-bg'),ms=document.querySelector('.mani .petal-sm'),fin=document.querySelector('.final'),gi=document.querySelector('.giant');
let last=0,tk=false;
const frame=()=>{tk=false;const y=scrollY,vh=innerHeight,max=document.documentElement.scrollHeight-vh;
 pr.style.setProperty('--p',max>0?y/max:0);
 hd.classList.toggle('hide',y>last&&y>300);last=y;
 if(RM)return;
 if(y<hero.offsetHeight){arch.style.setProperty('--hy',(y*.12)+'px');pb.style.setProperty('--py',(y*.35)+'px');pb.style.setProperty('--pr',(y*.04)+'deg')}
 const r=mh.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.85-r.top)/(vh*.5)));
 mw.forEach((w,i)=>w.classList.toggle('on',i<p*mw.length+.5));
 const mr=ms.getBoundingClientRect();ms.style.setProperty('--mr',((mr.top-vh/2)*-.08)+'deg');ms.style.setProperty('--my',((mr.top-vh/2)*.15)+'px');
 const fr=gi.getBoundingClientRect(),q=Math.min(1,Math.max(0,(vh-fr.top)/(fr.height*1.2)));const e=1-(1-q)**3;
 gi.style.setProperty('--gx',(-60*(1-e))+'%');gi.style.setProperty('--gr',(-40*(1-e))+'deg');gi.style.setProperty('--gy',(40*(1-e))+'%');gi.style.setProperty('--go',Math.min(1,e*1.4));
};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});
addEventListener('resize',frame);frame();
if(RM)gi.style.setProperty('--go',1);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

// destaca o item do menu da seção visível
const navL=[...document.querySelectorAll('nav a[href^="#"]:not(.btn)')];
const sio=new IntersectionObserver(es=>es.forEach(e=>{const a=navL.find(l=>l.getAttribute('href')==='#'+e.target.id);if(a)a.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-45% 0px -50% 0px'});
navL.forEach(l=>{const t=document.querySelector(l.getAttribute('href'));if(t)sio.observe(t)});
}
