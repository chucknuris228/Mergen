import * as THREE from 'three';
import {GLTFLoader} from '../vendor/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from '../vendor/addons/RoomEnvironment.js';

const hero=document.getElementById('hero'),cv=document.getElementById('bowcv');
const caps=[...hero.querySelectorAll('[data-a]')],bar=hero.querySelector('.prog i');
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){hero.classList.add('nogl')}

const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const lin=(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
const mix=(a,b,t)=>a+(b-a)*t;

let pT=0,pS=0,dirty=true,visible=true;
function readP(){const r=hero.getBoundingClientRect(),h=r.height-innerHeight;pT=h>0?Math.min(1,Math.max(0,-r.top/h)):0}
function setCaps(p){caps.forEach(c=>c.classList.toggle('on',p>=+c.dataset.a&&p<+c.dataset.b));if(bar)bar.style.transform='scaleX('+p+')';hero.classList.toggle('done',p>.8)}
addEventListener('scroll',()=>{readP();setCaps(pT)},{passive:true});readP();setCaps(pT);pS=pT;

if(renderer){
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene();
const pm=new THREE.PMREMGenerator(renderer);
scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.75;
const key=new THREE.DirectionalLight(0xfff0dc,2.4);key.position.set(-20,60,60);scene.add(key);
const rim=new THREE.DirectionalLight(0xffcf8f,1.4);rim.position.set(60,30,-50);scene.add(rim);
const cam=new THREE.PerspectiveCamera(30,1,.5,3000);

const TL=new THREE.TextureLoader();
const tex=(n,srgb)=>{const t=TL.load('3d/tex/'+n+'.jpg',()=>{dirty=true});t.flipY=false;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
const mat=n=>{const o={map:tex(n+'_albedo',1),normalMap:tex(n+'_normal'),roughnessMap:tex(n+'_roughness'),metalnessMap:tex(n+'_metallic'),aoMap:tex(n+'_AO'),metalness:1,roughness:1};
  if(n=='wing_mt'){o.alphaMap=tex('wing_mt_opacity');o.alphaTest=.45;o.side=THREE.DoubleSide;o.metalness=0}
  return new THREE.MeshStandardMaterial(o)};
const M={};['arrow_mt','wing_mt','bow_wood_mt','bow_metal_mt'].forEach(n=>M[n]=mat(n));

/* target */
const TX=118,R=11.5;
function faceTex(){const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d'),C=512;
  [[1,'#f6eedd'],[.82,'#1b1310'],[.64,'#1f4d47'],[.46,'#9a2419'],[.28,'#c8902f'],[.1,'#f0c56d']].forEach(([r,col])=>{g.beginPath();g.arc(C,C,r*C*.995,0,7);g.fillStyle=col;g.fill();g.lineWidth=4;g.strokeStyle='rgba(27,19,16,.55)';g.stroke()});
  g.fillStyle='rgba(27,19,16,.6)';g.font='600 34px "IBM Plex Mono",monospace';g.textAlign='center';g.fillText('MERGEN',C,C*1.93-0);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const target=new THREE.Group();
const straw=new THREE.MeshStandardMaterial({color:0xc6a46c,roughness:1,metalness:0});
const boss=new THREE.Mesh(new THREE.CylinderGeometry(R,R,5,72),straw);boss.rotation.z=Math.PI/2;target.add(boss);
const face=new THREE.Mesh(new THREE.CircleGeometry(R*.985,72),new THREE.MeshStandardMaterial({map:faceTex(),roughness:.95,metalness:0}));face.rotation.y=-Math.PI/2;face.position.x=-2.52;target.add(face);
const wood=new THREE.MeshStandardMaterial({color:0x6b4a2e,roughness:.9});
const legs=[];const leg=(z,lean)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,34,1.1),wood);m.position.set(2.6+lean*3,-8,z);m.rotation.z=-lean*.18;m.rotation.x=z>0?-.25:.25;target.add(m);legs.push(m)};
leg(6.5,1);leg(-6.5,1);
scene.add(target);

/* bow + arrow */
const bow=new THREE.Group(),arrow=new THREE.Group();scene.add(bow,arrow);
let S=null,SX=-9.05,YC=20.35,H=15.95,AL=28.5;
new GLTFLoader().load('3d/bow.glb',g=>{
  g.scene.updateMatrixWorld(true);
  const ap=[];
  g.scene.traverse(o=>{if(!o.isMesh)return;const geo=o.geometry.clone().applyMatrix4(o.matrixWorld);const mm=M[o.material.name]||M.bow_wood_mt;
    if(o.name.startsWith('bow')){const mesh=new THREE.Mesh(geo,mm);bow.add(mesh);
      const p=geo.attributes.position,idx=[],x0=[];let sx=0;
      for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);if(x<-8.6&&y>5&&y<35.6){idx.push(i);x0.push(x);sx+=x}}
      if(idx.length>40){S={p,idx,x0};SX=sx/idx.length}}
    else if(/^arrow_\d$/.test(o.name))ap.push([geo,mm])});
  const bb=new THREE.Box3();ap.forEach(([g])=>{g.computeBoundingBox();bb.union(g.boundingBox)});
  const c=bb.getCenter(new THREE.Vector3());AL=bb.max.y-bb.min.y;
  ap.forEach(([geo,mm])=>{geo.translate(-c.x,-bb.max.y,-c.z);arrow.add(new THREE.Mesh(geo,mm))});
  hero.classList.add('ready');dirty=true;
},undefined,()=>hero.classList.add('nogl'));

function setString(d){if(!S)return;const{p,idx,x0}=S;for(let k=0;k<idx.length;k++){const i=idx[k],y=p.getY(i),w=Math.max(0,1-Math.abs(y-YC)/H);p.setX(i,x0[k]-d*w)}p.needsUpdate=true}

let W=0,Hh=0,portrait=false;
function resize(){const w=cv.clientWidth,h=cv.clientHeight;if(w==W&&h==Hh)return;W=w;Hh=h;renderer.setSize(w,h,false);cam.aspect=w/h;portrait=w/h<.9;cam.updateProjectionMatrix();dirty=true}

const DMAX=12.5,ZA=1.7,look=new THREE.Vector3();
function pose(p){
  const draw=sm(.16,.5,p),rel=lin(.5,.535,p),fl=sm(.535,.8,p),cf=sm(.5,.86,p);
  let sd=DMAX*draw;
  if(p>=.5){sd=DMAX*(1-rel*rel);if(p>.535){const t=p-.535;sd=-1.8*Math.exp(-t*35)*Math.sin(t*140)}}
  setString(sd);
  bow.position.x=-sd*.06; // tiny limb flex feel
  const x0=SX-DMAX,xh=TX-2.52+3.2-AL;
  let nx,ny=YC,pitch=0;
  if(p<.5)nx=SX-sd;
  else if(p<.535)nx=SX-DMAX*(1-rel*rel);
  else{nx=mix(SX,xh,fl);const A=5.5;ny=YC+A*Math.sin(Math.PI*fl);pitch=Math.atan2(A*Math.PI*Math.cos(Math.PI*fl),(xh-SX)||1)*(fl<1?1:0)}
  let wob=0;if(p>.8){const t=p-.8;wob=Math.exp(-t*28)*Math.sin(t*170)*.07}
  arrow.position.set(nx,ny,ZA);arrow.rotation.set(0,wob*.6,Math.PI/2+pitch+wob);
  target.position.set(TX,YC,ZA);target.rotation.set(0,(portrait?.85:-.12)+wob*-.15,0);legs.forEach(l=>l.visible=!portrait);
  // camera
  const across=portrait?62:58,vis=2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2))*(portrait?cam.aspect:1);
  const d0=across/vis;
  const yaw=mix(mix(.85,.12,sm(0,.18,p)),-.5,cf)*(portrait?.75:1);
  const dist=d0*(1+.75*Math.sin(Math.PI*Math.min(1,cf*1.05)))*mix(1,.92,sm(.86,1,p))*mix(1.12,1,sm(0,.18,p));
  look.set(mix(portrait?-10:-9,TX-6,cf),YC+(portrait?0:-5)*(1-cf),ZA);
  cam.up.set(portrait?1:0,portrait?0:1,0);
  cam.position.set(look.x+dist*Math.sin(yaw),look.y+dist*.14,look.z+dist*Math.cos(yaw));
  cam.lookAt(look);
}
function loop(){requestAnimationFrame(loop);if(!visible)return;resize();
  const dp=pT-pS;if(Math.abs(dp)>1e-4){pS+=dp*.14;dirty=true}else if(pS!==pT){pS=pT;dirty=true}
  if(!dirty)return;dirty=false;pose(pS);renderer.render(scene,cam)}
new IntersectionObserver(e=>{visible=e[0].isIntersecting;dirty=true}).observe(hero);
addEventListener('resize',()=>{dirty=true});
loop();
}
