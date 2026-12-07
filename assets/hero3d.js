import {makeWorld,THREE,YC,ZA} from './bow.js?v=7';

const hero=document.getElementById('hero'),cv=document.getElementById('bowcv');
const caps=[...hero.querySelectorAll('[data-a]')],bar=hero.querySelector('.prog i');
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const lin=(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
const mix=(a,b,t)=>a+(b-a)*t;

let pT=0,pS=0,visible=true;
function readP(){const r=hero.getBoundingClientRect(),h=r.height-innerHeight;pT=h>0?Math.min(1,Math.max(0,-r.top/h)):0}
function setCaps(p){caps.forEach(c=>c.classList.toggle('on',p>=+c.dataset.a&&p<+c.dataset.b));if(bar)bar.style.transform='scaleX('+p+')';hero.classList.toggle('done',p>.8)}
addEventListener('scroll',()=>{readP();setCaps(pT)},{passive:true});readP();setCaps(pT);pS=pT;

const portrait0=innerWidth/innerHeight<.9;
const TX=118,DMAX=12.5;
makeWorld(cv,TX,{trot:portrait0?.5:-.12}).then(W=>{
  hero.classList.add('ready');
  if(portrait0)W.legs.forEach(l=>l.visible=false);
  const arrow=W.makeArrow(),cam=W.cam,look=new THREE.Vector3();
  const hitX=W.faceX+3.0;                       // tip ends 3 units inside the face
  let w0=0,h0=0,portrait=portrait0;
  function resize(){const w=cv.clientWidth,h=cv.clientHeight;if(w==w0&&h==h0)return;w0=w;h0=h;W.renderer.setSize(w,h,false);cam.aspect=w/h;portrait=w/h<.9;cam.updateProjectionMatrix();W.dirty=true}
  function pose(p){
    const draw=sm(.16,.5,p),rel=lin(.5,.535,p),fl=lin(.535,.78,p),cf=sm(.535,.86,p);
    let sd=DMAX*draw;
    if(p>=.5){sd=DMAX*(1-rel*rel);if(p>.535){const t=p-.535;sd=-1.8*Math.exp(-t*35)*Math.sin(t*140)}}
    W.setString(sd);
    // arrow is driven by its TIP; after the hit the tip stays put and the tail shakes
    const tip0=W.SX+W.AL;let tx,ty=YC,ang=0;
    if(p<.5)tx=tip0-sd;
    else if(p<.535)tx=tip0-DMAX*(1-rel*rel);
    else{const A=5,dx=hitX-tip0;tx=tip0+dx*fl;ty=YC+A*Math.sin(Math.PI*fl);ang=Math.atan2(A*Math.PI*Math.cos(Math.PI*fl),dx)}
    if(p>.78){const t=p-.78;ang+=Math.exp(-t*26)*Math.sin(t*170)*.05;W.target.rotation.z=Math.exp(-t*26)*Math.sin(t*120)*-.012}else W.target.rotation.z=0;
    W.placeByTip(arrow,tx,ty,ang);
    // camera (unchanged path)
    const across=portrait?62:58,vis=2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2))*(portrait?cam.aspect:1);
    const d0=across/vis;
    const yaw=mix(mix(.85,.12,sm(0,.18,p)),-.5,cf)*(portrait?.75:1);
    const dist=d0*(1+.75*Math.sin(Math.PI*Math.min(1,cf*1.05)))*mix(1,.92,sm(.86,1,p))*mix(1.12,1,sm(0,.18,p));
    const x0=portrait?-10:-9,follow=mix(tx-12,TX-18,sm(.78,.9,p));
    look.set(mix(x0,Math.max(x0,follow),sm(.535,.6,p)),YC+(portrait?0:-5)*(1-cf),ZA);
    cam.up.set(portrait?1:0,portrait?0:1,0);
    cam.position.set(look.x+dist*Math.sin(yaw),look.y+dist*.14,look.z+dist*Math.cos(yaw));
    cam.lookAt(look);
  }
  function loop(){requestAnimationFrame(loop);if(!visible)return;resize();
    const dp=pT-pS;if(Math.abs(dp)>1e-4){pS+=dp*.14;W.dirty=true}else if(pS!==pT){pS=pT;W.dirty=true}
    if(!W.dirty)return;W.dirty=false;pose(pS);W.renderer.render(W.scene,cam)}
  new IntersectionObserver(e=>{visible=e[0].isIntersecting;W.dirty=true}).observe(hero);
  addEventListener('resize',()=>{W.dirty=true});
  loop();
}).catch(e=>{console.warn(e);hero.classList.add('nogl')});
