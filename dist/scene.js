import * as T from './vendor/three.module.js';
import {OrbitControls} from './vendor/OrbitControls.js';

const mount=document.querySelector('#score3d'), parent=mount.parentElement;
const toggle=document.querySelector('#scene-toggle'), next=document.querySelector('#scene-next'), label=document.querySelector('#scene-label');
const names=['单声线','模仿复调','对位与低音','主题与回归','和声膨胀','音云与颗粒'];
const colors=['#efbc68','#dfbd79','#ff9f71','#a8cbcc','#e694ae','#8dc8db'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let renderer,controls,camera,scene,cloud,lines,frame=0,active=0,parts=0,visible=true,paused=reduced.matches,time=0,last=0,swatch=new T.Color(colors[0]),to=new T.Color(colors[0]);
const small=matchMedia('(max-width:600px)').matches, rings=small?26:44, steps=small?64:88, stars=small?650:1300;
const rand=(x)=>{const r=Math.sin(x*127.1+311.7)*43758.5453;return r-Math.floor(r)};
function labelMode(){
 label.textContent=String(active+1).padStart(2,'0')+' / '+names[active];
 parent.dataset.form=active;parent.style.setProperty('--scene-accent',colors[active]);to.set(colors[active]);
}
window.setAtlasScene=(i)=>{if(Number.isInteger(i)){active=(i+6)%6;labelMode();drawSoon()}};
next.onclick=()=>window.setAtlasScene(active+1);
function setPaused(p){paused=p;toggle.setAttribute('aria-pressed',String(p));toggle.textContent=p?'继续动效':'暂停动效';parent.classList.toggle('motion-off',p);drawSoon()}
toggle.onclick=()=>setPaused(!paused);
reduced.addEventListener('change',e=>setPaused(e.matches));
function markProgress(){
 const max=document.documentElement.scrollHeight-innerHeight;
 document.querySelector('#reading-progress').style.width=(max>0?scrollY/max*100:0)+'%';
}
addEventListener('scroll',markProgress,{passive:true});addEventListener('resize',markProgress,{passive:true});
function drawSoon(){if(renderer&&!frame&&visible&&!document.hidden)frame=requestAnimationFrame(render);}
function resize(){
 const w=mount.clientWidth,h=mount.clientHeight;
 if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();drawSoon();
}
function create(){
 renderer=new T.WebGLRenderer({alpha:true,antialias:!small,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,small?1.25:1.65));
 scene=new T.Scene();camera=new T.PerspectiveCamera(36,1,.1,90);
 camera.position.set(0,1.35,8.9);
 controls=new OrbitControls(camera,renderer.domElement);
 controls.enablePan=false;controls.enableZoom=false;controls.enableDamping=false;
 controls.rotateSpeed=.55;controls.minPolarAngle=.8;controls.maxPolarAngle=2.45;
 controls.addEventListener('change',drawSoon);
 renderer.domElement.style.touchAction='pan-y';renderer.domElement.setAttribute('aria-hidden','true');
 mount.append(renderer.domElement);parent.classList.add('three');
 lines=[];
 for(let j=0;j<rings;j++){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(steps*3),3).setUsage(T.DynamicDrawUsage));
  const line=new T.Line(g,new T.LineBasicMaterial({color:swatch,transparent:true,opacity:.48}));
  line.frustumCulled=false;lines.push(line);scene.add(line);
 }
 const geo=new T.BufferGeometry(), arr=new Float32Array(stars*3);
 for(let i=0;i<stars;i++){arr[i*3]=(rand(i+11)-.5)*7.2;arr[i*3+1]=(rand(i+712)-.5)*4.8;arr[i*3+2]=(rand(i+199)-.5)*4.1;}
 geo.setAttribute('position',new T.BufferAttribute(arr,3));
 const sprite=document.createElement('canvas');sprite.width=sprite.height=32;const c=sprite.getContext('2d');
 const glow=c.createRadialGradient(16,16,0,16,16,15);
 glow.addColorStop(0,'rgba(255,255,255,1)');glow.addColorStop(.24,'rgba(255,255,255,.57)');glow.addColorStop(1,'rgba(255,255,255,0)');
 c.fillStyle=glow;c.fillRect(0,0,32,32);
 cloud=new T.Points(geo,new T.PointsMaterial({color:swatch,opacity:.54,transparent:true,depthWrite:false,blending:T.AdditiveBlending,map:new T.CanvasTexture(sprite),size:.085}));
 scene.add(cloud);mount.dataset.renderer='three-webgl';renderer.domElement.addEventListener('webglcontextlost',()=>{parent.classList.remove('three');mount.dataset.renderer='fallback';cancelAnimationFrame(frame);frame=0;renderer=null});
 new ResizeObserver(()=>{if(renderer)resize()}).observe(mount);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)drawSoon()},{rootMargin:'50px'}).observe(parent);
 resize();
}
function render(now){
 frame=0;if(!renderer||!visible||document.hidden){last=0;return}
 const dt=last?Math.min(now-last,40):16;last=now;
 if(!paused){time+=dt*.001;parts+=(active-parts)*.072;swatch.lerp(to,.095)}else{parts=active;swatch.copy(to)}
 const q=time,spread=.075+parts*.065,orbit=parts*.04;
 for(let j=0;j<rings;j++){
  const l=lines[j], f=(j/(rings-1)-.5)*2, a=l.geometry.attributes.position;
  for(let i=0;i<steps;i++){
   const s=i/(steps-1),x=(s-.5)*5.75, a0=s*7+f*2+q*.28;
   const envelope=Math.sin(s*Math.PI);
   const sweep=Math.sin(a0)*.26+Math.sin(x*1.8-f*2+q*.55)*spread;
   const y=sweep+f*(.08+parts*.25)*(.22+.78*envelope)+Math.sin(x*3.0+f*13+q*.9)*orbit;
   const z=.48*Math.sin(x*.7+f*2+q*.32)+(parts*.22)*f*Math.cos(x*1.5)+orbit*Math.cos(q*.42+f*14+x);
   a.setXYZ(i,x,y,z);
  }
  a.needsUpdate=true;l.material.color.copy(swatch);const width=Math.min(1,.055+parts*.19);const prominence=Math.max(0,1-Math.max(0,Math.abs(f)-width)*7);
  l.material.opacity=(j%6===0?.7:.31)*(.55+.4*Math.abs(f))*(.08+.92*prominence);
 }
 cloud.rotation.y=q*.071;cloud.rotation.x=Math.sin(q*.2)*.15;cloud.material.color.copy(swatch);cloud.material.opacity=.13+.085*parts;
 renderer.render(scene,camera);
 if(!paused||Math.abs(active-parts)>.02)drawSoon();else last=0;
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=0;drawSoon()}});
try{if(!window.WebGL2RenderingContext)throw Error('WebGL2 unavailable');create()}catch{parent.classList.remove('three');mount.dataset.renderer='fallback';}
labelMode();setPaused(paused);markProgress();
