import {makeWorld,frame,YC,ZA} from './bow.js?v=5';

const hero=document.getElementById('hero'),cv=document.getElementById('bowcv');
const caps=[...hero.querySelectorAll('[data-a]')],bar=hero.querySelector('.prog i');
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const lin=(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a)));

let pT=0,pS=0,visible=true;
function readP(){const r=hero.getBoundingClientRect(),h=r.height-innerHeight;pT=h>0?Math.min(1,Math.max(0,-r.top/h)):0}
function setCaps(p){caps.forEach(c=>c.classList.toggle('on',p>=+c.dataset.a&&p<+c.dataset.b));if(bar)bar.style.transform='scaleX('+p+')';hero.classList.toggle('done',p>.72)}
addEventListener('scroll',()=>{readP();setCaps(pT)},{passive:true});readP();setCaps(pT);pS=pT;

const TX=innerWidth/innerHeight<.75?52:88,DMAX=12;
makeWorld(cv,TX).then(W=>{
  hero.classList.add('ready');
  const arrow=W.makeArrow();
  const xh=W.faceX+2.6-W.AL;
  function pose(p){
    const draw=sm(.06,.42,p),rel=lin(.42,.455,p),fl=lin(.455,.72,p);
    let sd=DMAX*draw;
    if(p>=.42){sd=DMAX*(1-rel*rel);if(p>.455){const t=p-.455;sd=-1.6*Math.exp(-t*30)*Math.sin(t*130)}}
    W.setString(sd);
    let nx,ny=YC,pitch=0;
    if(p<.42)nx=W.SX-sd;
    else if(p<.455)nx=W.SX-DMAX*(1-rel*rel);
    else{const A=3.5,f=fl;nx=W.SX+(xh-W.SX)*f;ny=YC+A*Math.sin(Math.PI*f);pitch=f<1?Math.atan2(A*Math.PI*Math.cos(Math.PI*f),xh-W.SX):0}
    let wob=0;if(p>.72){const t=p-.72;wob=Math.exp(-t*25)*Math.sin(t*160)*.06}
    arrow.position.set(nx,ny,ZA);arrow.rotation.set(0,0,Math.PI/2+pitch+wob);
    W.target.rotation.z=wob*-.12;
  }
  function loop(){requestAnimationFrame(loop);if(!visible)return;
    frame(W,-26,TX+14,.36);
    const dp=pT-pS;if(Math.abs(dp)>1e-4){pS+=dp*.18;W.dirty=true}else if(pS!==pT){pS=pT;W.dirty=true}
    if(!W.dirty)return;W.dirty=false;pose(pS);W.renderer.render(W.scene,W.cam)}
  new IntersectionObserver(e=>{visible=e[0].isIntersecting;W.dirty=true}).observe(hero);
  addEventListener('resize',()=>{W.dirty=true});
  loop();
}).catch(e=>{console.warn(e);hero.classList.add('nogl')});
