(()=>{
const album=document.getElementById('album'),box=document.getElementById('box'),$=id=>document.getElementById(id);
const names={events:'Events',outdoor:'Outdoor',studio:'Studio'},start={},pages=[];
const add=(cls,html,hard)=>{const el=document.createElement('div');el.className='page '+cls;el.innerHTML=html;if(hard)el.dataset.density='hard';pages.push(el);return el};
add('cover','<img src="images/logo.png" alt="Splash Studios"><h2>The Album</h2><p>Open me</p>',true);
Object.keys(names).forEach((t,c)=>{
  start[t]=pages.length;
  add('title',`<p>Chapter ${c+1}</p><h2>${names[t]}</h2>`);
  PHOTOS.filter(p=>p.type===t).forEach((p,n)=>{
    const el=add('photo v'+n%3,`<figure><img><button type="button">Enlarge</button></figure><p class="caption">${names[t]}, no. ${n+1}</p>`),img=el.querySelector('img');
    img.src='images/'+p.file;img.alt=p.alt;
    el.querySelector('button').onclick=()=>{stop();const big=box.querySelector('img');big.src=img.getAttribute('src');big.alt=img.alt;box.showModal()};
  });
});
if(pages.length%2===0)add('title','<h2>More soon</h2>');
add('cover','<h2>Your story next?</h2><a class="btn" href="book.html">Book a shoot</a>',true);
pages.forEach(p=>album.append(p));

const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const book=new St.PageFlip(album,{width:430,height:540,size:'stretch',minWidth:280,maxWidth:480,minHeight:350,maxHeight:603,
  showCover:true,usePortrait:true,flippingTime:calm?1:900,maxShadowOpacity:.6,mobileScrollSupport:true});
book.loadFromHTML(pages);

let audio,sound=true,timer=null;
function rustle(){
  if(!sound||!navigator.userActivation?.hasBeenActive)return;
  audio=audio||new AudioContext();
  const len=audio.sampleRate*.4,buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/len)**2*.25;
  const src=audio.createBufferSource(),f=audio.createBiquadFilter();f.type='bandpass';f.frequency.value=2500;f.Q.value=.6;
  src.buffer=buf;src.connect(f).connect(audio.destination);src.start();
}
function update(){
  const i=book.getCurrentPageIndex(),last=pages.length-1,wide=book.getOrientation()==='landscape';
  $('where').textContent=i===0?'Front cover':i>=last?'Back cover':`Page ${i} of ${last-1}`;
  $('prev').disabled=i===0;$('following').disabled=i>=last;
  album.style.transform=wide&&i===0?'translateX(-25%)':wide&&i>=last?'translateX(25%)':'none';
  document.querySelectorAll('[data-ch]').forEach(b=>b.setAttribute('aria-pressed',i>=start[b.dataset.ch]&&i<start[b.dataset.ch]+4&&i<last));
}
book.on('flip',()=>{update();if(book.getCurrentPageIndex()>=pages.length-1)stop()});
book.on('changeState',e=>{if(e.data==='flipping')rustle()});
book.on('changeOrientation',update);
function stop(){clearInterval(timer);timer=null;$('auto').textContent='Play album';$('auto').setAttribute('aria-pressed',false)}
$('auto').onclick=()=>{
  if(timer)return stop();
  if(book.getCurrentPageIndex()>=pages.length-1)book.turnToPage(0),update();
  book.flipNext();timer=setInterval(()=>book.flipNext(),2600);
  $('auto').textContent='Pause';$('auto').setAttribute('aria-pressed',true);
};
$('sound').onclick=e=>{sound=!sound;e.target.textContent=sound?'Sound on':'Sound off';e.target.setAttribute('aria-pressed',sound)};
$('prev').onclick=()=>{stop();book.flipPrev()};
$('following').onclick=()=>{stop();book.flipNext()};
document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{stop();const t=start[b.dataset.ch];book.turnToPage(t);rustle();update()});
album.addEventListener('pointerdown',stop);
album.onkeydown=e=>{if(e.key==='ArrowLeft'){stop();book.flipPrev()}if(e.key==='ArrowRight'){stop();book.flipNext()}};
const big=box.querySelector('img');
const step=d=>{const f=PHOTOS.map(p=>'images/'+p.file),i=f.indexOf(big.getAttribute('src'));const n=PHOTOS[(i+d+f.length)%f.length];big.src='images/'+n.file;big.alt=n.alt};
box.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step));
box.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};
update();
})();
