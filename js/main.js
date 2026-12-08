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
  form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);
    const msg=`Hi Splash Studios, I'd like to book a shoot.\nName: ${d.get('name')}\nType: ${d.get('type')}\nDate: ${d.get('date')}\nLocation: ${d.get('place')}\nNotes: ${d.get('notes')}`;
    location.href='https://wa.me/27679172612?text='+encodeURIComponent(msg)};}
