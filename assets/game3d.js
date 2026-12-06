import {makeWorld,THREE,YC,R,ZA} from './bow.js?v=6';

const box=document.getElementById('g3'),cv=document.getElementById('g3cv'),msg=document.getElementById('gmsg');
const $=i=>document.getElementById(i);
const T={kz:{start:'Нысанаға қараған сәтте басыңыз',pts:['Ұшып кетті. Нұсқаушы үйретеді','Тиді! Залда одан да жақсы','Жақсы оқ!','Керемет! Мергенге аз қалды','Дәл 10! Нағыз мерген'],end:'Нәтиже: ',endT:' / 30 · Тағы бір рет?'},
         ru:{start:'Нажмите, когда лук смотрит в мишень',pts:['Мимо. Инструктор научит','Попали! В зале будет лучше','Хороший выстрел!','Отлично! Почти мерген','Ровно 10! Настоящий мерген'],end:'Итог: ',endT:' / 30 · Ещё раз?'}};
const lang=()=>window.L||'ru';
let G={s:0,a:3,b:0};try{G.b=+(localStorage.getItem('mb')||0)}catch(e){}
function hud(){$('gs').textContent=G.s;$('ga').textContent=G.a;$('gb').textContent=G.b}
function say(t){msg.textContent=t}
say(T[lang()].start);hud();
document.addEventListener('lang',()=>{if(G.a==3&&!flying)say(T[lang()].start)});

let visible=false,flying=null,stuck=[],t0=performance.now(),relT=-1;
const narrow=()=>box.clientWidth/box.clientHeight<1.1;
let W=null,arrow=null,TX=0;
function build(){
  TX=narrow()?52:76;
  makeWorld(cv,TX,{trot:.18}).then(w=>{W=w;arrow=W.makeArrow();box.classList.add('ready');loop()}).catch(()=>box.classList.add('nogl'));
}
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible&&!W&&!build.done){build.done=1;build()}},{rootMargin:'200px'}).observe(box);

const GX=-5.5,DRAW=11;                 // bow pivots around the grip
const rot=(x,y,a)=>{const dx=x-GX,dy=y-YC,c=Math.cos(a),s=Math.sin(a);return[GX+dx*c-dy*s,YC+dx*s+dy*c]};
function aim(t){const dist=W.faceX-GX,A=Math.atan(R*1.55/dist),k=t/1000*(1.5+.25*(3-G.a));return A*(Math.sin(k*1.9)*.85+Math.sin(k*4.7)*.15)}

function shoot(){
  if(!W||flying||G.a<=0)return;
  const now=performance.now(),a=aim(now-t0);
  const [nx,ny]=rot(W.SX-DRAW,YC,a);
  const dir=[Math.cos(a),Math.sin(a)];
  const s=(W.faceX+2.8-nx)/dir[0]-W.AL;   // nock travel until tip reaches the face
  const hitY=ny+dir[1]*(s+W.AL);
  const r=Math.abs(hitY-YC)/R;
  const pts=r<=.1?10:r<=.28?8:r<=.46?6:r<=.64?4:r<=.82?2:r<=1?1:0;
  flying={t:now,nx,ny,dir,s:pts?s:s+90,a,pts,hitY};
  relT=now;G.a--;
}
box.addEventListener('pointerdown',e=>{if(e.target.closest('.again'))return;shoot()});
$('gagain').onclick=()=>{G.s=0;G.a=3;stuck.forEach(o=>W.scene.remove(o.m));stuck=[];say(T[lang()].start);hud()};

function land(f){
  const L=T[lang()];G.s+=f.pts;
  if(f.pts){const m=W.makeArrow();const tx=f.nx+f.dir[0]*(f.s+W.AL),ty=f.ny+f.dir[1]*(f.s+W.AL);W.placeByTip(m,tx,ty,f.a);stuck.push({m,t:performance.now(),a:f.a,tx,ty})}
  say((f.pts?'+'+f.pts+' · ':'')+L.pts[f.pts>=10?4:f.pts>=8?3:f.pts>=4?2:f.pts>0?1:0]);
  if(G.a==0){if(G.s>G.b){G.b=G.s;try{localStorage.setItem('mb',G.b)}catch(e){}}setTimeout(()=>say(L.end+G.s+L.endT),900)}
  hud();
}
function gameCam(){const cv2=W.renderer.domElement,w=cv2.clientWidth,h=cv2.clientHeight;if(!w)return;
  if(W._w!==w||W._h!==h){W.renderer.setSize(w,h,false);W._w=w;W._h=h}
  const cam=W.cam,a=w/h,t=2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2)),L=TX+34;
  cam.aspect=a;cam.updateProjectionMatrix();
  const d=Math.max(L*.95/(t*a),62/t),yaw=-.42,look=new THREE.Vector3(TX*.5-4,YC-1,ZA);
  cam.up.set(0,1,0);cam.position.set(look.x+d*Math.sin(yaw),look.y+d*.13,look.z+d*Math.cos(yaw));cam.lookAt(look)}
function loop(){requestAnimationFrame(loop);if(!visible||!W)return;
  gameCam();
  const now=performance.now(),a=aim(now-t0);
  W.bow.rotation.z=0;W.bow.position.set(0,0,0);
  // rotate bow around grip
  W.bow.rotation.z=a;const [bx,by]=rot(0,0,a);W.bow.position.set(bx,by,0);
  // string: drawn while aiming, snaps after release
  let sd=DRAW;if(relT>0){const t=(now-relT)/1000;sd=t<.05?DRAW*(1-t/.05):-1.4*Math.exp(-(t-.05)*12)*Math.sin((t-.05)*45);if(t>.6&&!flying){relT=-1}}
  if(relT<0&&!flying&&G.a<=0)sd=0;
  W.setString(sd);
  if(flying){const t=(now-flying.t)/1000,dur=flying.pts?.42:.7,f=Math.min(1,t/dur),ss=flying.s*f;
    arrow.position.set(flying.nx+flying.dir[0]*ss,flying.ny+flying.dir[1]*ss-(flying.pts?0:t*t*40),ZA);arrow.rotation.z=Math.PI/2+flying.a;
    if(f>=1){const fl=flying;flying=null;land(fl)}}
  else if(G.a>0){const [nx,ny]=rot(W.SX-sd,YC,a);arrow.visible=true;arrow.position.set(nx,ny,ZA);arrow.rotation.z=Math.PI/2+a}
  else arrow.visible=false;
  stuck.forEach(o=>{const t=(now-o.t)/1000;W.placeByTip(o.m,o.tx,o.ty,o.a+Math.exp(-t*6)*Math.sin(t*40)*.045)});
  
  W.renderer.render(W.scene,W.cam)}
