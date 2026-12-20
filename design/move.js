const b=document.querySelector('button'),audio=document.querySelector('audio');
function sync(){b.setAttribute('aria-pressed',String(!audio.paused));b.setAttribute('aria-label',(audio.paused?'Play':'Pause')+' music')}
audio.addEventListener('play',sync);audio.addEventListener('pause',sync);
b.addEventListener('click',()=>{if(audio.paused)audio.play().catch(sync);else audio.pause()});

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const effect=document.querySelector('.play-effect');
// Wait for actual playback, so a delayed audio start won't miss the beat.
audio.addEventListener('playing',()=>{
 b.classList.add('played');
 effect.classList.add('active');
 if(!reduced.matches){
  setTimeout(()=>{
   if(reduced.matches)return;
   document.body.classList.add('beat');
   setTimeout(()=>document.body.classList.remove('beat'),200);
  },750)
 }
 setTimeout(()=>effect.classList.remove('active'),1500)
},{once:true});

function night(){
const canvas=document.querySelector('.night'),g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
let seed=195;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const sky=g.createRadialGradient(297,236,0,297,236,459);
['#fff','#bbb','#737373','#242424','#000'].forEach((c,i)=>sky.addColorStop([0,.11,.34,.66,1][i],c));
g.fillStyle=sky;g.fillRect(0,0,w,h);
function line(x,y,u,v,r,c='#000'){
 g.strokeStyle=c;g.lineWidth=r;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
}
for(let j=0;j<140;j++){
 const x=rand()*w,y=rand()*h;
 g.fillStyle='rgba(0,0,0,.06)';g.filter='blur(13px)';
 g.beginPath();g.ellipse(x,y,rand()*200,rand()*27,-.13,0,7);g.fill()
}
g.filter='none';g.fillStyle='white';g.beginPath();g.arc(297,236,34,0,7);g.fill();
for(let j=0;j<3;j++){
 let d=0;
 for(let x=0;x<w;x++){
  d=d*.97+rand()*5-2.5;
  let y=329+j*59+Math.sin(x/79+j*4)*29+Math.sin(x/45)*10+Math.sin(x/24)*7+d-rand()*(4+6*j);
  line(x,y,x,h,2,['#333','#121212','#000'][j]);
  if(j>0&&rand()<.18)line(x,y+6,x-.5,y-rand()*17,2,'#000')
 }
}
for(let i=0;i<60;i++){
 const x=rand()*w,y=409+rand()*41;
 if(rand()<.7)line(x,y,x+rand()*8,y,rand()*3,'#ccc')
}
for(const [x,y,s] of [[165,284,.43],[510,61,1],[752,217,.52]]){
 g.save();g.translate(x,y);g.rotate(-.045);g.scale(s,s);
 line(0,0,0,740,18);
 for(let i=0;i<4;i++){
  let t=i*54+15,r=66-i*6;line(-r,t,r,t,7);line(-r+8,t,0,t+42,3);line(r-8,t,0,t+42,3);
  for(let j=-1;j<=1;j+=2){
   let xx=j*(r-6);line(xx,t,xx,t-17,6);line(xx-6,t-14,xx+6,t-14,6);
   g.lineWidth=2.3;g.beginPath();g.moveTo(xx,t-17);g.quadraticCurveTo(-310,228+i*27,-1160,260+i*22);g.moveTo(xx,t-17);g.quadraticCurveTo(280,115+i*41,870,-249+i*98);g.stroke()
  }
 }
 g.fillStyle='black';g.fillRect(-36,148,28,68);g.fillRect(12,114,34,55);
 for(let i=0;i<8;i++){g.beginPath();g.ellipse(rand()*37-10,164+rand()*80,rand()*23,rand()*49,0,0,7);g.stroke()}
 g.restore()
}
for(let i=0;i<5;i++){line(0,140+i*15,820,380+i*4,i===0?5:2)}
const pixels=g.getImageData(0,0,w,h),a=pixels.data;
for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 const k=(j*w+i)*4,fade=Math.min(1,(w-i)/90,i/120,j/70,(h-j)/90);
 const n=(rand()+rand()-1)*Math.min(92,a[k]*1.9);
 a[k]=a[k+1]=a[k+2]=(a[k]+n)*fade
}
g.putImageData(pixels,0,0)
}
night();

const knot=document.querySelector('.knot'),g=knot.getContext('2d'),echo=document.querySelector('.echo');
const {sin,cos,PI,hypot}=Math,points=[];
for(let i=0;i<210;i++){
 const t=2*PI*i/210,x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-sin(3*t);
 const ax=cos(t)+4*cos(2*t),ay=-sin(t)+4*sin(2*t),az=-3*cos(3*t),l=hypot(ax,ay,az),m=hypot(ax,ay);
 for(let j=0;j<84;j++){
  const a=2*PI*j/84, nx=-ay/m*cos(a)-az*ax/(m*l)*sin(a),ny=ax/m*cos(a)-az*ay/(m*l)*sin(a),nz=m/l*sin(a);
  points.push([x+nx*.59,y+ny*.59,z+nz*.59,nx,ny,nz])
 }
}
const zbuf=new Float32Array(knot.width*knot.height);
function draw(t){
 const n=knot.width,img=g.createImageData(n,knot.height),p=img.data, C=cos(t),S=sin(t),u=.5+.28*sin(t*2),D=cos(u),F=sin(u);
 zbuf.fill(-10);
 for(const [x,y,z,a,b,c] of points){
  const w=z*C-x*S,r=c*C-a*S,depth=y*F+w*D,nz=b*F+r*D;
  if(nz<0)continue;
  const i=Math.round(219+64*(x*C+z*S)),j=Math.round(267+76*(y*D-w*F));
  const shine=Math.pow(Math.abs(nz*.75-(b*D-r*F)*.66),10);
  const color=Math.min(255,26+195*Math.pow(1-nz,2)+shine*320+125*(.5+.5*sin(11*(b*D-r*F)+nz*4))**5);
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
   const k=i+dx+(j+dy)*n;
   if(depth<zbuf[k])continue;
   zbuf[k]=depth;p[k*4]=p[k*4+1]=p[k*4+2]=color;p[k*4+3]=255
  }
 }
 g.putImageData(img,0,0)
}
// Keep the heavy knot drawing on its own clock. The names follow every frame.
let angle=.33,knotFrame=0,lastDraw=0,visible=false;
function spin(now){
 if(now-lastDraw>48){
  angle+=Math.min(90,now-lastDraw)*.00029;
  draw(angle);
  lastDraw=now
 }
 knotFrame=requestAnimationFrame(spin)
}
function syncKnot(){
 cancelAnimationFrame(knotFrame);
 if(visible&&!reduced.matches)knotFrame=requestAnimationFrame(spin)
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncKnot()}).observe(knot);
draw(angle);

const layers=Array.from(echo.children);
const positions=layers.map(()=>({x:0,y:0,rot:0}));
let trailFrame=0,resetTimer;
function paintTrail(){
 layers.forEach((el,i)=>{
  const {x,y,rot}=positions[i];
  el.style.setProperty('--x',x);
  el.style.setProperty('--y',y);
  el.style.setProperty('--rot',rot+'deg')
 })
}
function follow(){
 trailFrame=0;
 let moving=false;
 // Read the previous frame's parent before it moves. Each copy adds a delay.
 for(let i=positions.length-1;i>0;i--){
  const parent=positions[i-1],p=positions[i],offset=(i+1)*5;
  const dx=parent.x-offset-p.x,dy=parent.y-offset-p.y,dr=parent.rot-p.rot;
  p.x+=dx*.15;
  p.y+=dy*.15;
  p.rot+=dr*.12;
  if(Math.abs(dx)+Math.abs(dy)+Math.abs(dr)>.001)moving=true
 }
 paintTrail();
 if(moving)trailFrame=requestAnimationFrame(follow)
}
function resetTrails(){
 clearTimeout(resetTimer);
 cancelAnimationFrame(trailFrame);
 trailFrame=0;
 positions.forEach((p,i)=>{
  p.x=p.y=reduced.matches?-5*(i+1)*(i+2)/2:-5*(i+1);
  p.rot=0
 });
 paintTrail();
 if(!reduced.matches)trailFrame=requestAnimationFrame(follow)
}
document.addEventListener('pointermove',e=>{
 if(reduced.matches)return;
 const x=2*e.clientX/innerWidth-1,y=2*e.clientY/innerHeight-1;
 positions[0].x=-5+x*10;
 positions[0].y=-5+y*12;
 positions[0].rot=x*2;
 if(!trailFrame)trailFrame=requestAnimationFrame(follow);
 clearTimeout(resetTimer);
 resetTimer=setTimeout(resetTrails,500)
},{passive:true});
document.addEventListener('mouseleave',resetTrails);
reduced.addEventListener('change',()=>{
 document.body.classList.remove('beat');
 resetTrails();
 syncKnot()
});
resetTrails();
