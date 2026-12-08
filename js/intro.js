(()=>{
const d=document.getElementById('carpet'),cv=d.querySelector('canvas'),c=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,raf,flashes=[],next=0,boost=0,seen=false;
try{seen=sessionStorage.getItem('carpet')}catch(e){}
const rnd=n=>{const x=Math.sin(n*99.7)*43758.5;return x-Math.floor(x)};
function size(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;c.setTransform(r,0,0,r,0,0)}
const horizon=()=>H*.46;
// z runs from 0 (far end) to 1 (at your feet)
const pt=(side,z)=>({x:W/2+side*(W*.05+z*z*W*.52),y:horizon()+z*z*(H-horizon()),s:.2+z*z*1.3});
function people(){const out=[];for(let i=0;i<14;i++){const side=i%2?1:-1,z=.2+(i>>1)*.1,p=pt(side,z);out.push({x:p.x+side*55*p.s,y:p.y-95*p.s-rnd(i)*20,s:p.s})}return out}
function draw(t){
  c.fillStyle='#0b0c10';c.fillRect(0,0,W,H);
  const crowd=people();
  crowd.forEach(p=>{c.fillStyle='#1d212b';c.beginPath();c.arc(p.x,p.y,17*p.s,0,7);c.fill();c.fillRect(p.x-24*p.s,p.y+16*p.s,48*p.s,85*p.s);
    c.fillStyle='#454c5e';c.fillRect(p.x-14*p.s,p.y-4*p.s,28*p.s,17*p.s)});
  const g=c.createLinearGradient(0,horizon(),0,H);g.addColorStop(0,'#3d0710');g.addColorStop(1,'#a3162c');
  c.fillStyle=g;c.beginPath();[[-1,0],[1,0],[1,1],[-1,1]].forEach(([s,z])=>{const p=pt(s*.82,z);c.lineTo(p.x,p.y)});c.fill();
  for(const side of [-1,1]){let last=null;for(let z=.2;z<=1.01;z+=.2){const p=pt(side,z),top=p.y-70*p.s;
      c.strokeStyle='#e6c673';c.lineWidth=5*p.s;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x,top);c.stroke();
      c.fillStyle='#e6c673';c.beginPath();c.arc(p.x,top,6*p.s,0,7);c.fill();
      if(last){c.strokeStyle='#7a1022';c.lineWidth=7*p.s;c.beginPath();c.moveTo(last.x,last.y);c.quadraticCurveTo((last.x+p.x)/2,(last.y+top)/2+28*p.s,p.x,top);c.stroke()}
      last={x:p.x,y:top}}}
  // camera flashes: small, and never more than about 2 per second
  if(!calm&&t>next){const p=crowd[Math.floor(Math.random()*crowd.length)];flashes.push({x:p.x,y:p.y,t,r:Math.min(W,H)*.11});next=t+450+Math.random()*450}
  flashes=flashes.filter(f=>t-f.t<380);
  flashes.forEach(f=>{const a=1-(t-f.t)/380,rg=c.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);
    rg.addColorStop(0,`rgba(255,255,255,${a*.95})`);rg.addColorStop(.2,`rgba(255,248,225,${a*.45})`);rg.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=rg;c.fillRect(f.x-f.r,f.y-f.r,f.r*2,f.r*2)});
  if(!calm)raf=requestAnimationFrame(draw);
}
function open(){size();d.className='';d.showModal();document.getElementById('enter').focus();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}
function done(){cancelAnimationFrame(raf);if(d.open)d.close();try{sessionStorage.setItem('carpet','1')}catch(e){}}
document.getElementById('enter').onclick=()=>{if(calm)return done();d.className='leaving';setTimeout(done,900)};
document.getElementById('skipin').onclick=done;
d.addEventListener('cancel',e=>{e.preventDefault();done()});
addEventListener('resize',()=>{if(d.open){size();if(calm)draw(0)}});
addEventListener('DOMContentLoaded',()=>{const r=document.getElementById('replay');r&&(r.onclick=open)});
if(!seen)open();
})();
