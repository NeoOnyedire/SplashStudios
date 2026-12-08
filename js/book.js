(()=>{
const $=id=>document.getElementById(id),album=$('album'),box=$('box'),card=$('card'),form=$('booking');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const names={events:'Events',outdoor:'Outdoor',studio:'Studio'};
document.querySelectorAll('[data-slot]').forEach(f=>{
  const [type,i]=f.dataset.slot.split(':'),p=PHOTOS.filter(x=>x.type===type)[+i];
  if(!p)return;
  const img=new Image();img.src='images/'+p.file;img.alt=p.alt;
  const b=document.createElement('button');b.textContent='Enlarge';b.className='zoom';
  b.onclick=()=>{const big=box.querySelector('img');big.src=img.src;big.alt=img.alt;box.showModal()};
  f.append(img,b);f.insertAdjacentHTML('afterend',`<p class="caption">${names[type]}, no. ${+i+1}</p>`);
});
const pages=[...album.querySelectorAll('.page')],start={};
pages.forEach((p,i)=>{if(!(p.dataset.sec in start))start[p.dataset.sec]=i});
const book=new St.PageFlip(album,{width:430,height:580,size:'stretch',minWidth:280,maxWidth:520,minHeight:378,maxHeight:702,
  showCover:true,usePortrait:true,flippingTime:calm?1:900,maxShadowOpacity:.6,mobileScrollSupport:true,disableFlipByClick:true});
book.loadFromHTML(pages);
const last=pages.length-1;
let audio,sound=true;
function rustle(){
  if(!sound||!navigator.userActivation?.hasBeenActive)return;
  audio=audio||new AudioContext();
  const len=audio.sampleRate*.4,buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/len)**2*.25;
  const s=audio.createBufferSource(),f=audio.createBiquadFilter();f.type='bandpass';f.frequency.value=2500;f.Q.value=.6;
  s.buffer=buf;s.connect(f).connect(audio.destination);s.start();
}
function update(){
  const i=book.getCurrentPageIndex(),wide=book.getOrientation()==='landscape',sec=pages[i].dataset.sec;
  $('where').textContent=i===0?'Cover':i>=last?'Back cover':`Page ${i} of ${last-1}`;
  $('prev').disabled=i===0;$('next').disabled=i>=last;
  album.style.transform=wide&&i===0?'translateX(-25%)':wide&&i>=last?'translateX(25%)':'none';
  const shown=new Set([sec]);if(wide&&i>0&&pages[i+1])shown.add(pages[i+1].dataset.sec);
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',shown.has(b.dataset.secGo)&&i>0&&i<last));
}
function go(n){
  const i=book.getCurrentPageIndex();if(n===i)return;
  book.flip(n);
}
book.on('flip',()=>{update();const s=pages[book.getCurrentPageIndex()].dataset.sec;history.replaceState(null,'',s==='cover'?location.pathname:'#'+s)});
book.on('changeState',e=>{if(e.data==='flipping')rustle()});
book.on('changeOrientation',update);
document.querySelectorAll('[data-sec-go]').forEach(b=>b.onclick=()=>go(start[b.dataset.secGo]));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
$('prev').onclick=()=>book.flipPrev();$('next').onclick=()=>book.flipNext();
$('sound').onclick=e=>{sound=!sound;e.target.textContent=sound?'Sound on':'Sound off';e.target.setAttribute('aria-pressed',sound)};
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='ArrowLeft')book.flipPrev();if(e.key==='ArrowRight')book.flipNext()});
document.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{form.elements.type.value=b.dataset.book;form.elements.date.min=new Date().toLocaleDateString('en-CA');card.showModal()});
$('cancel').onclick=()=>card.close();
form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);
  location.href='https://wa.me/27679172612?text='+encodeURIComponent(`Hi Splash Studios, I'd like to book a shoot.\nName: ${d.get('name')}\nType: ${d.get('type')}\nDate: ${d.get('date')}\nLocation: ${d.get('place')}\nNotes: ${d.get('notes')}`)};
const h=location.hash.slice(1);if(h in start)book.turnToPage(start[h]);
update();
})();
