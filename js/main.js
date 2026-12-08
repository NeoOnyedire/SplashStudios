const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
function draw(g,f){
  const list=PHOTOS.length?PHOTOS:['events','outdoor','studio','events','outdoor','studio'].map(type=>({type}));
  g.replaceChildren(...list.filter(p=>f==='all'||p.type===f).slice(0,+g.dataset.limit||999).map(p=>{
    const el=document.createElement(p.file?'button':'figure');el.className='shot';
    if(p.file){const i=new Image();i.src='images/'+p.file;i.alt=p.alt||p.type;i.loading='lazy';el.append(i);
      const box=document.getElementById('box');
      if(box)el.onclick=()=>{const b=box.querySelector('img');b.src=i.src;b.alt=i.alt;box.showModal()};}
    else el.textContent='Photo coming soon ('+p.type+')';
    return el}));
}
document.querySelectorAll('.gallery').forEach(g=>draw(g,'all'));
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  draw(document.querySelector('.gallery'),b.dataset.f)});
const form=document.getElementById('booking');
if(form){const t=new URLSearchParams(location.search).get('type');if(t)form.elements.type.value=t;
  const sets=[...form.querySelectorAll('fieldset')],back=form.querySelector('#back'),next=form.querySelector('#next');let n=0;
  const show=()=>{sets.forEach((s,i)=>s.hidden=i!==n);back.hidden=!n;next.textContent=n===2?'Continue to WhatsApp':'Next';form.querySelector('#bar').value=n+1};
  back.onclick=()=>{n--;show()};show();
  form.noValidate=true;
  form.onsubmit=e=>{e.preventDefault();
    if(![...sets[n].querySelectorAll('input,select,textarea')].every(x=>x.reportValidity()))return;
    if(n<2){n++;show();return}const d=new FormData(form);
    const msg=`Hi Splash Studios, I'd like to book a shoot.\nName: ${d.get('name')}\nType: ${d.get('type')}\nDate: ${d.get('date')}\nLocation: ${d.get('place')}\nNotes: ${d.get('notes')}`;
    location.href='https://wa.me/27679172612?text='+encodeURIComponent(msg)};}

form&&(form.elements.date.min=new Date().toLocaleDateString('en-CA'));
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sh=document.getElementById('shutter');
if(sh){let c=0;sh.onclick=()=>{c++;document.getElementById('count').textContent=c+(c>1?' shots':' shot')+' taken. Now book a real one.';
  if(!calm)sh.parentElement.animate([{filter:'brightness(4)'},{filter:'none'}],350)}}
const info={events:'Event photography',outdoor:'An outdoor photoshoot',studio:'A studio session'};
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const k=b.dataset.pick;document.getElementById('result').innerHTML=`<h3>${info[k]}</h3><a class="btn" href="book.html?type=${k}">Get a quote</a>`});
if(!calm)document.querySelectorAll('main section:not(.hero) h2, .grid>*, .shot').forEach(el=>{
  new IntersectionObserver(([e],o)=>{if(e.isIntersecting){el.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'});o.disconnect()}}).observe(el)});
const box=document.getElementById('box');
if(box&&!document.getElementById('album')){const move=d=>{const a=[...document.querySelectorAll('.gallery img')],img=box.querySelector('img');if(!a.length)return;
  const i=a.findIndex(x=>x.src===img.src),t=a[(i+d+a.length)%a.length];img.src=t.src;img.alt=t.alt};
  box.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>move(+b.dataset.step));
  box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)})}

if(!calm&&matchMedia('(hover: hover)').matches){
  document.querySelectorAll('.grid>article').forEach(el=>{
    el.onpointermove=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(700px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`};
    el.onpointerleave=()=>el.style.transform=''});
  const h=document.querySelector('.hero');
  if(h)h.onpointermove=e=>{const r=h.getBoundingClientRect();h.style.setProperty('--mx',e.clientX-r.left+'px');h.style.setProperty('--my',e.clientY-r.top+'px')};
}

const reel=document.querySelector('.reel div');
if(reel&&PHOTOS.length)reel.replaceChildren(...[...PHOTOS,...PHOTOS].map(p=>{const i=new Image();i.src='images/'+p.file;i.alt='';return i}));
