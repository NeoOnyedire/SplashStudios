(()=>{
const d=document.getElementById('carpet'),cv=d.querySelector('canvas'),c=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,raf,timers=[],flashes=[],next=0,began=0,seen=false;
try{seen=sessionStorage.getItem('carpet')}catch(e){}
function size(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;c.setTransform(r,0,0,r,0,0)}
function glow(x,y,r,stops){const g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach(s=>g.addColorStop(...s));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function draw(t){
  began=began||t;
  c.globalCompositeOperation='source-over';c.fillStyle='#050506';c.fillRect(0,0,W,H);
  c.globalCompositeOperation='lighter';
  // distant, out-of-focus lights
  for(let i=0;i<26;i++){const x=(i*197.3)%W,y=H*.2+(i*131.7)%(H*.65),r=14+(i*7)%34;
    glow(x,y,r,[[0,'rgba(255,205,140,.10)'],[.75,'rgba(255,205,140,.07)'],[1,'rgba(255,205,140,0)']])}
  // camera flashes: kept apart so there are never three in a second
  if(!calm&&t>next){const left=Math.random()<.5;
    flashes.push({t,x:W*(left?.05+Math.random()*.25:.7+Math.random()*.25),y:H*(.15+Math.random()*.7),r:Math.min(W,H)*(.14+Math.random()*.08)});
    next=t+520+Math.random()*260}
  flashes=flashes.filter(f=>t-f.t<600);
  flashes.forEach(f=>{const a=Math.exp(-(t-f.t)/130);
    glow(f.x,f.y,f.r*1.8,[[0,`rgba(190,210,255,${a*.35})`],[1,'rgba(190,210,255,0)']]);
    glow(f.x,f.y,f.r*.45,[[0,`rgba(255,255,255,${a})`],[.25,`rgba(255,250,240,${a*.7})`],[1,'rgba(255,255,255,0)']]);
    c.save();c.translate(f.x,f.y);
    [[0,2.6],[Math.PI/2,1.1],[.8,.7],[-.8,.7]].forEach(([ang,len])=>{c.save();c.rotate(ang);c.scale(1,.018);glow(0,0,f.r*len,[[0,`rgba(255,255,255,${a*.9})`],[1,'rgba(255,255,255,0)']]);c.restore()});
    c.restore()});
  if(!calm)raf=requestAnimationFrame(draw);
}
function clear(){cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[]}
function done(){clear();if(d.open)d.close();try{sessionStorage.setItem('carpet','1')}catch(e){}}
function open(){clear();size();flashes=[];next=0;began=0;d.className='';d.showModal();raf=requestAnimationFrame(draw);
  timers=[setTimeout(()=>d.className='leaving',calm?900:3200),setTimeout(done,calm?1500:3900)]}
document.getElementById('skipin').onclick=done;
d.addEventListener('cancel',e=>{e.preventDefault();done()});
addEventListener('resize',()=>{if(d.open){size();if(calm)draw(0)}});
addEventListener('DOMContentLoaded',()=>{const r=document.getElementById('replay');r&&(r.onclick=open)});
if(!seen)open();
})();
