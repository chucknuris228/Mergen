import * as THREE from 'three';
import {GLTFLoader} from '../vendor/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from '../vendor/addons/RoomEnvironment.js';
export {THREE};

/* shared assets (loaded once per page) */
const TL=new THREE.TextureLoader();
const listeners=new Set();const ping=()=>listeners.forEach(f=>f());
const tex=(n,srgb)=>{const t=TL.load('3d/tex/'+n+'.jpg',ping);t.flipY=false;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
let M=null;
function mats(){if(M)return M;M={};
  ['arrow_mt','wing_mt','bow_wood_mt','bow_metal_mt'].forEach(n=>{const o={map:tex(n+'_albedo',1),normalMap:tex(n+'_normal'),roughnessMap:tex(n+'_roughness'),metalnessMap:tex(n+'_metallic'),aoMap:tex(n+'_AO'),metalness:1,roughness:1};
    if(n=='wing_mt'){o.alphaMap=tex('wing_mt_opacity');o.alphaTest=.45;o.side=THREE.DoubleSide;o.metalness=0}
    M[n]=new THREE.MeshStandardMaterial(o)});
  return M}
let gltfP=null;
const loadGLB=()=>gltfP||(gltfP=new GLTFLoader().loadAsync('3d/bow.glb'));

function faceTex(){const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d'),C=512;
  [[1,'#f6eedd'],[.82,'#1b1310'],[.64,'#1f4d47'],[.46,'#8a241b'],[.28,'#c8902f'],[.1,'#e8c35a']].forEach(([r,col])=>{g.beginPath();g.arc(C,C,r*C*.995,0,7);g.fillStyle=col;g.fill();g.lineWidth=4;g.strokeStyle='rgba(27,19,16,.55)';g.stroke()});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}

export const YC=20.35,R=11.5,ZA=1.7,TROT=1.0;
const FACE=2.52;

/* builds a renderer + scene with bow, arrow factory and target at x=TX */
export async function makeWorld(canvas,TX,opt={}){
  const trot=opt.trot??TROT;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene=new THREE.Scene();
  const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.75;
  const key=new THREE.DirectionalLight(0xfff0dc,2.4);key.position.set(-20,60,60);scene.add(key);
  const rim=new THREE.DirectionalLight(0xffcf8f,1.2);rim.position.set(60,30,-50);scene.add(rim);
  const cam=new THREE.PerspectiveCamera(30,1,.5,4000);
  const W={renderer,scene,cam,TX,dirty:true};
  listeners.add(()=>{W.dirty=true});

  /* target: face turned toward the camera, face centre sits at z=ZA */
  const target=new THREE.Group(),straw=new THREE.MeshStandardMaterial({color:0xc6a46c,roughness:1,metalness:0});
  const boss=new THREE.Mesh(new THREE.CylinderGeometry(R,R,5,72),straw);boss.rotation.z=Math.PI/2;target.add(boss);
  const face=new THREE.Mesh(new THREE.CircleGeometry(R*.985,72),new THREE.MeshStandardMaterial({map:faceTex(),roughness:.95,metalness:0}));face.rotation.y=-Math.PI/2;face.position.x=-FACE;target.add(face);
  const wood=new THREE.MeshStandardMaterial({color:0x6b4a2e,roughness:.9});
  [[1,1],[-1,1]].forEach(([s])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,30,1.1),wood);m.position.set(1.5,-10,s*5);m.rotation.x=s*.22;target.add(m)});
  target.rotation.y=trot;target.position.set(TX,YC,ZA-FACE*Math.sin(trot));scene.add(target);
  W.target=target;W.faceX=TX-FACE*Math.cos(trot);W.legs=target.children.slice(2);


  const g=await loadGLB();const MM=mats();g.scene.updateMatrixWorld(true);
  const bow=new THREE.Group(),ap=[];W.bow=bow;scene.add(bow);
  W.SX=-9.05;W.S=null;
  g.scene.traverse(o=>{if(!o.isMesh)return;const geo=o.geometry.clone().applyMatrix4(o.matrixWorld);const mm=MM[o.material.name]||MM.bow_wood_mt;
    if(o.name.startsWith('bow')){bow.add(new THREE.Mesh(geo,mm));
      const p=geo.attributes.position,idx=[],x0=[];let sx=0;
      for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);if(x<-8.6&&y>5&&y<35.6){idx.push(i);x0.push(x);sx+=x}}
      if(idx.length>40){W.S={p,idx,x0};W.SX=sx/idx.length}}
    else if(/^arrow_\d$/.test(o.name))ap.push([geo,mm])});
  const bb=new THREE.Box3();ap.forEach(([gg])=>{gg.computeBoundingBox();bb.union(gg.boundingBox)});
  const c=bb.getCenter(new THREE.Vector3());W.AL=bb.max.y-bb.min.y;
  ap.forEach(([gg])=>gg.translate(-c.x,-bb.max.y,-c.z));
  /* arrow: nock at local origin, tip along +x after rotation.z=PI/2 */
  W.makeArrow=()=>{const a=new THREE.Group();ap.forEach(([gg,mm])=>a.add(new THREE.Mesh(gg,mm)));scene.add(a);return a};
  W.placeByTip=(a,tx,ty,ang)=>{a.position.set(tx-W.AL*Math.cos(ang),ty-W.AL*Math.sin(ang),ZA);a.rotation.set(0,0,Math.PI/2+ang)};
  W.setString=d=>{const S=W.S;if(!S)return;const{p,idx,x0}=S;for(let k=0;k<idx.length;k++){const i=idx[k],w=Math.max(0,1-Math.abs(p.getY(i)-YC)/15.95);p.setX(i,x0[k]-d*w)}p.needsUpdate=true};
  return W;
}

/* side-view camera: frames x in [x0,x1] (and bow height); in portrait the shot runs bottom→top */
export function frame(W,x0,x1,capFrac){
  const cv=W.renderer.domElement,w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  if(W._w!==w||W._h!==h){W.renderer.setSize(w,h,false);W._w=w;W._h=h;W.dirty=true}
  const cam=W.cam,a=w/h,portrait=a<.75&&capFrac>0,t=2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2));
  cam.aspect=a;cam.updateProjectionMatrix();
  const L=x1-x0,cx=(x0+x1)/2;let d,look=new THREE.Vector3();
  if(portrait){const F=1-capFrac-.13;d=Math.max(L/F/t,58/(t*a));const VH=d*t;look.set(cx-(capFrac+.04+F/2-.5)*VH,YC,ZA);cam.up.set(1,0,0)}
  else{const needW=L*1.18;d=Math.max(needW/(t*a),(capFrac?70:52)/t);const VH=d*t;const F=1-capFrac-.12;look.set(cx,capFrac?YC-(capFrac+F/2-.5)*VH:YC-3,ZA);cam.up.set(0,1,0)}
  cam.position.set(look.x+d*.08,look.y+d*.06,look.z+d);cam.lookAt(look);
  W.portrait=portrait;
}
