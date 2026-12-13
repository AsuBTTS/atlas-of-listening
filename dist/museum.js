import * as T from './vendor/three.module.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {worlds} from './worlds.js';
const $=id=>document.getElementById(id);
const opts=[
 ["MEDIEVAL","回声教堂","烛火沿石柱展开，玫瑰窗把唱诗班上方分成几层光。","从尖拱到玫瑰窗的夜间教堂","#1a2032"],
 ["RENAISSANCE","透视回廊","一步步看拱券和铺地走向消失点，尽头的黄铜浑仪缓慢旋转。","有透视拱廊、石板和浑仪的文艺复兴展厅","#644033"],
 ["BAROQUE","绒幕剧场","绒幕起伏，吊灯摇曳。灯火照亮舞台上的羽管键琴。","有绒幕、吊灯与羽管键琴的巴洛克剧场","#22111e"],
 ["CLASSICAL","柱式圆厅","柱列和穹顶肋骨围出均衡的空间；四把椅子和谱架等着四重奏。","柱式圆厅与弦乐四重奏谱架","#354752"],
 ["ROMANTIC","暮色山谷","雾从湖上横过，远山被分成一层层剪影；人只剩岸边的一点。","有月光、山峦、湖水和流雾的浪漫主义风景","#2c3549"],
 ["MODERN","频谱装置","线框在空间中转动，光柱按各自的相位起伏。你可以绕到它的另一面。","由动态光柱、门框和线框构成的现代装置","#151e2c"]
];
const panel=$('era-world'), mount=$('world-canvas'), pause=$('world-pause'), hint=$('world-hint');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let index=0,current,renderer,camera,controls,frame=0,last=0,clock=0,visible=false,paused=reduced.matches,failed=false;
const cache=[];
function caption(){
 const [code,name,txt,alt,back]=opts[index];
 $('world-title').textContent=name;$('world-text').textContent=txt;
 $('world-register').textContent='展厅 '+String(index+1).padStart(2,'0')+' / 06';
 $('world-kicker').textContent=code+' / '+String(index+1).padStart(2,'0');mount.setAttribute('aria-label',alt);
 panel.style.setProperty('--world-back',back);
 $('world-prev').disabled=index===0;$('world-next').disabled=index===opts.length-1;
}
function fail(){
 failed=true;const art=$('epoch-exhibit');panel.dataset.renderer='unavailable';
 art.parentNode.open=true;
 $('world-medium').textContent='静态备选';
 hint.textContent='浏览器没有可用的 WebGL，已展开本时代的美术示意图。';
 mount.setAttribute('aria-label',opts[index][3]+'（3D 不可用）');
}
function create(){
 try{
  renderer=new T.WebGLRenderer({antialias:!matchMedia('(max-width:700px)').matches,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(max-width:700px)').matches?1.25:1.65));
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
  camera=new T.PerspectiveCamera(48,1,.08,105);
  controls=new OrbitControls(camera,renderer.domElement);controls.enableZoom=false;controls.enablePan=false;controls.enableDamping=false;
  controls.minPolarAngle=.76;controls.maxPolarAngle=1.83;controls.rotateSpeed=.48;
  renderer.domElement.style.touchAction='pan-y';renderer.domElement.setAttribute('aria-hidden','true');
  controls.addEventListener('change',enqueue);
  mount.append(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);frame=0;renderer=null;fail()});
  new ResizeObserver(()=>{if(!renderer)return;resize();enqueue()}).observe(mount);
  resize();
 }catch{fail();}
}
function resize(){
 const w=mount.clientWidth,h=mount.clientHeight;
 if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h; camera.fov=w/h<1.0?54:48;camera.updateProjectionMatrix();}
}
function view(){
 if(!current||!renderer)return;
 camera.position.set(...current.cam);controls.target.set(...current.look);
 const theta=Math.atan2(camera.position.x-controls.target.x,camera.position.z-controls.target.z);
 controls.minAzimuthAngle=theta-.73; controls.maxAzimuthAngle=theta+.73;
 controls.update();current.tick(clock);enqueue();
}
function ensureWorld(){
 if(failed)return;
 if(!renderer)create();
 if(!renderer)return;
 try{
  current=cache[index]??(cache[index]=worlds[index]());clock=0;
  view();panel.dataset.renderer='webgl';panel.dataset.world=String(index);
  if(!reduced.matches){mount.classList.remove('arrive');mount.getBoundingClientRect();mount.classList.add('arrive');}
 }catch(e){console.warn('Could not create exhibit',e);fail();}
}
function switchWorld(i){
 if(i===index&&current)return;index=i;caption();
 if(failed){$('epoch-exhibit').parentNode.open=true;return;}
 if(renderer||visible)ensureWorld();
}
function enqueue(){if(!visible||document.hidden||failed||!renderer||frame)return;frame=requestAnimationFrame(loop);}
function loop(t){
 frame=0;if(!visible||document.hidden||!renderer||!current){last=0;return;}
 let dt=last?Math.min(t-last,50):16;last=t;
 if(!paused){clock+=dt/1000;current.tick(clock);}
 renderer.render(current.s,camera);
 if(index===1){
  const mode=current.s.userData.asset;
  $('world-medium').textContent=mode==='blender-glb'?'BLENDER + THREE.JS / 实时渲染':'THREE.JS / 实时渲染';
  if(mode)panel.dataset.model=mode;
 }else if($('world-medium').textContent!=='THREE.JS / 实时渲染'){$('world-medium').textContent='THREE.JS / 实时渲染';delete panel.dataset.model;}
 if(!paused)enqueue();else if(index===1&&!current.s.userData.asset){setTimeout(enqueue,150);}
}
function setPause(p){
 paused=p;pause.setAttribute('aria-pressed',String(paused));pause.textContent=p?'继续':'暂停';last=0;enqueue();
}
const navigate=i=>{const link=$('era-'+i);if(link)link.click()};
$('world-prev').onclick=()=>navigate(index-1);$('world-next').onclick=()=>navigate(index+1);
pause.onclick=()=>setPause(!paused);$('world-reset').onclick=view;
reduced.addEventListener('change',e=>setPause(e.matches));
document.addEventListener('atlas-era',e=>switchWorld(Number(e.detail)));
document.addEventListener('visibilitychange',()=>{if(document.hidden){last=0;cancelAnimationFrame(frame);frame=0;}else enqueue();});
caption();setPause(paused);
new IntersectionObserver(entries=>{
 visible=entries[0].isIntersecting;
 if(visible){if(!current)ensureWorld();else enqueue();}
 else{last=0;if(frame){cancelAnimationFrame(frame);frame=0;}}
},{rootMargin:'180px'}).observe(panel);
