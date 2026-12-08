(()=>{
const album=document.getElementById('album'),box=document.getElementById('box');
const names={events:'Events',outdoor:'Outdoor',studio:'Studio'},pages=[],start={};
for(const t in names){
  start[t]=pages.length;pages.push({title:names[t],type:t});
  PHOTOS.filter(p=>p.type===t).forEach(p=>pages.push({...p}));
  if(pages.length%2)pages.push({type:t});
}
const small=matchMedia('(max-width:680px)'),calm=matchMedia('(prefers-reduced-motion: reduce)');
let at=0,busy=false;
function page(i){
  const p=pages[i]||{},el=document.createElement('div');el.className='page';
  if(p.title){el.classList.add('cover');el.innerHTML=`<h2>${p.title}</h2><p>Chapter ${Object.keys(names).indexOf(p.type)+1}</p>`}
  else if(p.file){const b=document.createElement('button'),img=new Image();b.className='print';img.src='images/'+p.file;img.alt=p.alt;b.append(img);
    b.onclick=()=>{const big=box.querySelector('img');big.src=img.src;big.alt=img.alt;box.showModal()};el.append(b)}
  return el;
}
const size=()=>small.matches?1:2;
function paint(list){album.replaceChildren(...list.map(page));}
function render(){
  at-=at%size();paint(size()===1?[at]:[at,at+1]);
  document.getElementById('prev').disabled=at===0;
  document.getElementById('following').disabled=at+size()>=pages.length;
  document.getElementById('where').textContent=size()===1?`${at+1} / ${pages.length}`:`${at+1}-${at+2} / ${pages.length}`;
  document.querySelectorAll('[data-ch]').forEach(b=>b.setAttribute('aria-pressed',pages[at].type===b.dataset.ch));
}
function go(to){
  if(busy||to<0||to>=pages.length||to===at)return;
  if(calm.matches){at=to;render();return}
  busy=true;const fwd=to>at,two=size()===2,old=at;
  paint(two?(fwd?[old,to+1]:[to,old+1]):[to]);
  const leaf=document.createElement('div');leaf.className='leaf '+(two?(fwd?'right':'left'):'single');
  const front=page(two?(fwd?old+1:old):old);front.classList.add('face');leaf.append(front);
  if(two){const rear=page(fwd?to:to+1);rear.classList.add('face','rear');leaf.append(rear)}
  album.append(leaf);
  const end=two?(fwd?-180:180):-100;
  leaf.animate([{transform:'rotateY(0deg)'},{transform:`rotateY(${end}deg)`}],{duration:700,easing:'ease-in-out',fill:'forwards'})
    .onfinish=()=>{at=to;busy=false;render()};
}
document.getElementById('prev').onclick=()=>go(at-size());
document.getElementById('following').onclick=()=>go(at+size());
document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>go(start[b.dataset.ch]));
album.onkeydown=e=>{if(e.key==='ArrowLeft')go(at-size());if(e.key==='ArrowRight')go(at+size())};
let x=null;album.onpointerdown=e=>x=e.clientX;
album.onpointerup=e=>{if(x===null)return;const d=e.clientX-x;x=null;if(Math.abs(d)>50)go(at+(d<0?size():-size()))};
const big=box.querySelector('img');
const step=d=>{const f=PHOTOS.map(p=>'images/'+p.file),i=f.indexOf(big.getAttribute('src').replace(/^.*images\//,'images/'));const n=PHOTOS[(i+d+f.length)%f.length];big.src='images/'+n.file;big.alt=n.alt};
box.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step));
box.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};
small.onchange=render;render();
})();
