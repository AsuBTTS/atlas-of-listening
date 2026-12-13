import * as T from './vendor/three.module.js';
import {idle} from './warmup.mjs?v=22';
const PI=Math.PI, tau=PI*2;
const vec=(x,y,z=0)=>new T.Vector3(x,y,z);
const pseudo=i=>{const t=Math.sin(i*318.123+1.11)*43758.5453;return t-Math.floor(t)};
function material(color){return new T.MeshStandardMaterial({color,metalness:.24,roughness:.39,side:T.DoubleSide,transparent:true,opacity:.94});}
function mesh(group,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);group.add(o);return o;}
function ring(g,r,w,m,x=0,y=0,z=0){
 return mesh(g,new T.TorusGeometry(r,w,8,72),m,x,y,z);
}
function strip(g,pts,w,m){
 const spline=new T.CatmullRomCurve3(pts);
 return mesh(g,new T.TubeGeometry(spline,Math.min(64,Math.max(12,pts.length*2)),w,7,false),m);
}
function sample(n,f){return Array.from({length:n},(_,i)=>f(i/(n-1),i));}
function sculpture(k,g,accent,second){
 const a=material(accent),b=material(second),c=material(new T.Color(accent).lerp(new T.Color('#f6ebcc'),.51));
 let anim=()=>{};
 if(k==='cathedral'){
  const ribs=[];
  for(let i=0;i<7;i++){
   const z=(i-3)*.28;
   const spine=new T.CatmullRomCurve3([vec(-1.04,-1.25,z),vec(-1.04,.05,z),vec(-.73,.66,z),vec(0,1.25,z),vec(.73,.66,z),vec(1.04,.05,z),vec(1.04,-1.25,z)]);
   ribs.push(mesh(g,new T.TubeGeometry(spine,48,.046+i*.002,6,false),i%3===0?b:i%2?a:c));
  }
  anim=(p,t)=>ribs.forEach((o,i)=>{
   o.position.set(Math.sin(i+t*.4)*.07*p,(i-3)*p*.045,(i-3)*.14*p);
   o.rotation.y=(i-3)*.06*p;
  });
 }else if(k==='sunrise'){
  const sun=mesh(g,new T.IcosahedronGeometry(.48,2),c);
  const discs=Array.from({length:5},(_,i)=>ring(g,.53+i*.17,.022,i%2?b:a));
  const horizon=mesh(g,new T.BoxGeometry(2.9,.035,.08),b,0,-.69,0);
  anim=(p,t)=>{
   const y=-.25+p*.69;
   sun.position.y=y;sun.rotation.y=t*.19;
   discs.forEach((o,i)=>{o.position.set(0,y,-.12*i);o.rotation.set(.16+i*.075,.1+Math.sin(t*.6+i*.7)*.16*p,.02*i);o.scale.setScalar(.76+p*.27);});
   horizon.scale.x=1+p*.11;
  };
 }else if(k==='script'||k==='arches'){
  const ribs=[];
  for(let i=0;i<7;i++){
   let o=strip(g,sample(35,t=>{let h=(t-.5)*PI;return vec((1.31+i*.05)*Math.sin(h),-.46+(k==='script'?Math.pow(Math.cos(h),.70):Math.cos(h))*1.61,0)}),.035+i*.006,i%2?a:c);
   ribs.push(o);
  }
  const emblem=new T.Group();g.add(emblem);
  ring(emblem,.52,.032,b);ring(emblem,.6,.025,c).rotation.x=1.31;
  mesh(emblem,new T.IcosahedronGeometry(.24,1),a);
  anim=(p,t)=>{ribs.forEach((o,i)=>{o.position.set((i-3)*.03*p,0,(i-3)*(.11+p*.15));o.rotation.y=(i-3)*p*.052});emblem.rotation.set(.25+p*.44,t*.29+p*2,0);emblem.position.set(0,-.19+p*.29,.50);};
 }else if(['lantern','bells','flame','fans','row'].includes(k)){
  const count=k==='row'?12:k==='flame'?14:7, pieces=[];
  for(let i=0;i<count;i++){
   const geo=k==='bells'?new T.CylinderGeometry(.17,.35,.65+i*.07,5,1,true):k==='fans'?new T.BoxGeometry(.06,.56+i*.18,.41):k==='row'?new T.BoxGeometry(.23,.13+(i%5)*.2,.35):k==='flame'?new T.TetrahedronGeometry(.28+pseudo(i)*.26):new T.OctahedronGeometry(.35+i*.036);
   const obj=mesh(g,geo,[a,b,c][i%3]);pieces.push(obj);
  }
  anim=(p,t)=>pieces.forEach((o,i)=>{
   const a=i/count*tau, u=i-(count-1)/2;
   if(k==='row'){o.position.set(u*.245,-.49+(i*3%7)*(.16+p*.11),.38*Math.cos(a));o.rotation.set(.33+p*.49,a+t*.12,.15*p);}
   else if(k==='fans'){o.position.set(Math.sin(u*.24)*(.72+p*.27),Math.cos(u*.32)*.40-.19,u*.12);o.rotation.set(.26,u*.37+t*.12,u*.24*(.3+p));}
   else if(k==='bells'){o.position.set(Math.sin(a)*(.83+p*.37),u*.29,Math.cos(a)*.57);o.rotation.set(.28+t*.13,a+p,Math.sin(a)*p*.4);}
   else if(k==='flame'){o.position.set((.86-i*.039)*Math.cos(a+t*.19),-.91+i*.135+p*.47,Math.sin(a)*.57);o.rotation.set(a*.6,t*.63+a,p*.46);}
   else {o.position.set(u*.33,Math.sin(a+t*.56)*(.27+p*.53),Math.cos(a)*.37);o.rotation.set(.51+a*.31,t*.25+a,u*.14);}
  });
 }else if(k==='coda'){
  const spans=[];for(let i=0;i<7;i++)spans.push(ring(g,.27+i*.17,.034,i%3?c:b));
  const seed=mesh(g,new T.IcosahedronGeometry(.12,0),a);
  anim=(p,t)=>{spans.forEach((o,i)=>{o.rotation.set(.18+i*.18*(1-p),.23+t*.10*[1,-1][i%2],i*.12+p*.15);o.position.z=(i-3)*.11*(1-p);o.scale.setScalar(1-p*.48);});seed.rotation.y=t*.26;};
 }else if(['choir','folk','pressure'].includes(k)){
  const cells=[];
  for(let i=0;i<(k==='pressure'?15:11);i++){
   const geo=k==='folk'?new T.OctahedronGeometry(.27+(i%4)*.055):k==='choir'?new T.CylinderGeometry(.095+(i%3)*.035,.14+(i%3)*.04,.48+(i%5)*.12,4,1):new T.BoxGeometry(.21,.56+(i%5)*.09,.25);
   cells.push(mesh(g,geo,[a,b,c][i%3]));}
  anim=(p,t)=>cells.forEach((o,i)=>{
   const a=i/cells.length*tau, u=i-5;
   if(k==='choir'){
    o.position.set(Math.sin(a)*(.56+p*.65),u*.16+(.14+p*.11)*Math.cos(a+t),Math.cos(a)*(.32+p*.42));o.rotation.set(.17,a+p,Math.sin(a)*p*.39);
   }else if(k==='folk'){
    o.position.set((i%4-1.5)*(.49+p*.18),.62-(i/4|0)*.62+.15*Math.sin(t*1.3+i),Math.cos(a+t)*(.2+p*.20));o.rotation.set(.32+p*.50,a+t*.22,a*.34);
   }else{
    o.position.set((i%5-2)*(.43-p*.14),1.05-(i/5|0)*.87,(i%5-2)*.098+p*.50*Math.sin(a));o.rotation.set(.28*p,u*.08+t*.14,-.35+p*.23);o.scale.y=.9+p*.31;
   }});
 }else if(['fold','theatre','pendulum','storm','birds','noct'].includes(k)){
  const solids=[], edge=new T.LineBasicMaterial({color:second,transparent:true,opacity:.43});
  const satin=material(new T.Color(accent).lerp(new T.Color('#f7ecdb'),.35));
  for(const m of [a,b,c,satin]){m.flatShading=true;m.transparent=false;m.opacity=1;m.metalness=.12;m.roughness=.42;}
  function facet(geo,m){
   const o=mesh(g,geo,m);const e=new T.LineSegments(new T.EdgesGeometry(geo,22),edge);
   o.add(e);solids.push(o);return o;
  }
  const poly=(r,n,depth)=>new T.CylinderGeometry(r,r,depth,n,1);
  if(k==='birds'){
   // Two-fold paper wings, each with a precise crease and a coloured reverse.
   for(let i=0;i<6;i++){
    const f=new T.BufferGeometry();
    f.setAttribute('position',new T.Float32BufferAttribute([0,0,.12,-.70,.35,-.14,-.21,-.23,0,0,0,.12,.21,-.23,0,.70,.35,-.14,0,0,.12,-.21,-.23,0,.21,-.23,0],3));
    f.computeVertexNormals();const o=facet(f,[a,c,b,satin][i%4]);o.scale.setScalar(i===2?1.35:.48+pseudo(i)*.40);
   }
   anim=(p,t)=>solids.forEach((o,i)=>{
    const x=(i%3-1)*.83, y=1.04-i*.37;
    o.position.set(x+.31*p+.14*Math.sin(t*.68+i),y+p*.53*(i%2?1:-1),.17*(i-2));
    o.rotation.set(.38+Math.sin(t*.71+i)*.18,-.29+p*.68+i*.12,-.42+i*.21+p*.38);
   });
  }else if(k==='theatre'){
   const tower=new T.Shape();tower.moveTo(-.97,-.91);tower.lineTo(-.97,.14);tower.lineTo(-.67,.66);tower.lineTo(0,1.00);tower.lineTo(.67,.66);tower.lineTo(.97,.14);tower.lineTo(.97,-.91);tower.lineTo(.71,-.91);tower.lineTo(.71,.09);tower.lineTo(.47,.49);tower.lineTo(0,.71);tower.lineTo(-.47,.49);tower.lineTo(-.71,.09);tower.lineTo(-.71,-.91);tower.closePath();
   for(let i=0;i<5;i++)facet(new T.ExtrudeGeometry(tower,{depth:.16,bevelEnabled:false}),[c,b,a,b,c][i]);
   anim=(p,t)=>solids.forEach((o,i)=>{o.position.set((i-2)*(.15+.15*p),.10+.07*i,(i-2)*(.19+.19*p));o.scale.setScalar(1.20-i*.085);o.rotation.y=.29+p*.32+Math.sin(t*.63+i*.24)*.105;});
  }else if(k==='pendulum'){
   for(let i=0;i<5;i++)facet(poly(.39+i*.075,5,.11+i*.03),[a,b,c,satin,b][i]);
   const pivot=facet(new T.OctahedronGeometry(.35),satin);
   anim=(p,t)=>{solids.slice(0,5).forEach((o,i)=>{const a=(i/5)*tau+t*.29;
    o.position.set(.85*Math.sin(a),.09+(1.00-p*.59)*Math.cos(a)-p*.31,i*.075-.2);o.rotation.set(1.08+p*.51+i*.20,.24+i*.64-t*.24,a*.13);});pivot.position.y=-.18+p*.26;pivot.rotation.set(p*.9,t*.51,0);};
  }else if(k==='storm'){
   for(let i=0;i<11;i++)facet(new T.BoxGeometry(.15+i*.024,.46+.13*(i%4),.19),[a,c,b,satin][i%4]);
   const peak=facet(new T.IcosahedronGeometry(.37,0),satin);
   anim=(p,t)=>{solids.slice(0,11).forEach((o,i)=>{const a=t*.19+i*.54+p*.35;const rise=p*(.33+i*.113);
    o.position.set((1.03-i*.041)*Math.cos(a),-1.21+i*.126+rise,(.69-i*.025)*Math.sin(a));o.rotation.set(.24+a*.10,a,-.1+p*.14);});peak.position.set(0,.59+p*.59,-.06);peak.scale.setScalar(.56+p*.67);peak.rotation.set(.44+p*.35,t*.30,.19);};
  }else{
   for(let i=0;i<7;i++)facet(i%3===0?new T.TetrahedronGeometry(.63):poly(.39+i*.061,3,.17+i*.036),[a,c,b,satin][i%4]);
   anim=(p,t)=>solids.forEach((o,i)=>{
    const row=i-3, ang=t*.25+i*.44;
    o.position.set(row*(.19+p*.11),row*.31+.20*Math.sin(ang),Math.cos(ang)*(.28+p*.28));
    o.rotation.set(.45+i*.48+p*.60,-.21+t*.28+i*.12,(-.45+p*.30)*row);
    o.scale.setScalar(1.02+.13*Math.cos(ang));
   });
  }
 }else if(['curtain','wander','cloud'].includes(k)){
  const n=k==='cloud'?20:12;
  const ribbons=[];
  for(let i=0;i<n;i++){
   let o=strip(g,sample(41,t=>{const x=t*3.85-1.93;const y=(i-(n-1)/2)*.09+.32*Math.sin(x*1.42+i*.26)+.13*Math.sin(x*2.8+i*.78);const z=.18*Math.sin(x*1.34+i*.41);return vec(x,y,z)}),i%4===0?.034:.018,i%4===0?c:i%3===0?b:a);
   ribbons.push(o);
  }
  const oz=k==='wander'||k==='storm'?ring(g,1.09,.029,b,.48,.36,-.46):null;
  const sparks=new T.Group();g.add(sparks);
  if(k==='birds'||k==='cloud'){
   for(let i=0;i<13;i++){const o=mesh(sparks,new T.OctahedronGeometry(.047+pseudo(i)*.085),i%2?a:b, (pseudo(i+11)-.5)*3.6,(pseudo(i+5)-.42)*1.9,(pseudo(i+94)-.5)*1.3);o.userData.y=o.position.y;}
  }
  anim=(p,t)=>{
   for(const [i,o] of ribbons.entries()){
    const x=i-(n-1)/2;
    o.scale.y=.69+(k==='cloud'?2.18:1.62)*p;
    o.position.y=x*(.015+p*.041)+.09*Math.sin(t*.73+i*.71);
    o.position.z=.045*x+p*.050*x+.086*Math.cos(t+i);
    o.rotation.z=(k==='curtain'?.9:k==='storm'?-.35:0)+p*(k==='noct'?.35:k==='storm'?-.21:.13);
   }
   if(oz){oz.rotation.set(.31+p*.52,t*.19,p*.28);oz.scale.setScalar(1-.21*p);}
   sparks.children.forEach((o,i)=>{o.position.y=o.userData.y+(.04+.17*p)*Math.sin(t*1.3+i*.56);o.rotation.y=t*.48+i;});
  };
 }else if(k==='order'||k==='matrix'||k==='shards'){
  const items=[];
  const ct=k==='order'?7:21;
  for(let i=0;i<ct;i++){
   const o=mesh(g,k==='order'?new T.BoxGeometry(.28,1.43,.32):new T.BoxGeometry(.19+pseudo(i)*.24,.12+pseudo(i+6)*.66,.17+pseudo(i+8)*.31),i%3?a:i%2?b:c);
   items.push(o);
  }
  if(k==='order'){strip(g,[vec(-1.86,.69,.24),vec(0,1.27,.24),vec(1.86,.69,.24)],.036,b);}
  anim=(p,t)=>items.forEach((o,i)=>{
   const ox=k==='order'?(i-3)*.53:((i%7)-3)*.49+(pseudo(i)-.5)*p*.63;
   const oy=k==='order'?-.15:((i/7|0)-1)*.61;
   o.position.set(ox,oy+Math.sin((i*.51-t*.61))*p*.34,p*(pseudo(i+1)-.5)*1.75);
   o.rotation.set(p*i*.05,t*.15+p*(k==='order'?0:.75)*pseudo(i+452),p*(pseudo(i+25)-.5)*1.40);
  });
 }else if(k==='phase'||k==='spectrum'){
  const bars=[];
  const count=k==='phase'?22:26;
  for(let i=0;i<count;i++)bars.push(mesh(g,new T.BoxGeometry(.11,1,.15),i%7===0?c:i%5===0?b:a));
  anim=(p,t)=>bars.forEach((o,i)=>{
   const phase=k==='phase'?(i>=11?2.4*p:0):t*1.5;
   const x=(k==='phase'?(i%11-5)*.31:(i-12.5)*.14), h=k==='phase'?.37+.39*Math.pow(.5+.5*Math.sin(i*.87+phase),2):.14+1.64*Math.pow(.5+.5*Math.sin(i*.37-phase),3)*p;
   o.position.set(x,k==='phase'?(i>=11?-.71:.57)+h*.31: -.99+h*.52,k==='phase'?(i>=11?.40:-.3): .17*Math.sin(i*.26));
   o.scale.set(1,h,1);o.rotation.z=(k==='phase'?0:.08)*p;
  });
 }else{
  const hoops=[];
  for(let i=0;i<7;i++)hoops.push(ring(g,.58+i*.124,.027,i%2?a:c,0,0,-.24+i*.085));
  const orb=mesh(g,new T.IcosahedronGeometry(.38,0),b,.13,-.06,.10);
  anim=(p,t)=>{hoops.forEach((o,i)=>o.rotation.set(.20+i*.12+p*.61,t*.23+i*.15,p*i*.11));orb.rotation.set(p*1.4,t*.55,0);};
 }
 return anim;
}
export function createFloat(host){
 const r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 const canvas=r.domElement;
 r.setClearColor(0,0);r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.outputColorSpace=T.SRGBColorSpace;
 canvas.style.visibility='hidden';host.append(canvas);
 const cam=new T.PerspectiveCamera(31,1,.1,40);cam.position.set(0,0,9.35);
 const scene=new T.Scene(),key=new T.DirectionalLight('#fff0d8',3.4),rim=new T.DirectionalLight('#bddefe',2.05);
 key.position.set(1.7,5,6);rim.position.set(-3,-1,-4);
 scene.add(key,rim,new T.HemisphereLight('#f1d7ba','#555f78',2.03));

 const cache=new Map(), pending=new Map();
 let keep=new Set(), wanted=null, active=null, force=false, transition=null;
 let raf=0,job=false,compiling=false,lost=false,userPaused=false,progress=0,target=0,clock=0,lastTime=0,lx=0,ly=0;
 let width=0,height=0,pixelRatio=0,needsReveal=false;
 function dispose(group){
  const materials=new Set();
  group.traverse(o=>{o.geometry?.dispose();if(o.material)materials.add(o.material);});
  materials.forEach(m=>m.dispose());
 }
 function retain(ids){
  keep=ids;
  for(const id of pending.keys())if(!ids.has(id)&&id!==wanted?.id)pending.delete(id);
  for(const [id,item] of cache)
   if(!ids.has(id)&&item!==active&&id!==wanted?.id&&!item.compiling){dispose(item.group);cache.delete(id);}
 }
 function queueBuild(){
  if(job||compiling||lost||!pending.size)return;
  job=true;
  idle(()=>{
   job=false;
   if(lost||compiling)return;
   const panel=pending.get(wanted?.id)||pending.values().next().value;if(!panel)return;
   pending.delete(panel.id);
   const group=new T.Group();
   const item={group,anim:sculpture(panel.plate,group,panel.colors[2],panel.colors[3]),compiling:true};
   cache.set(panel.id,item);compiling=true;
   const done=()=>{
    item.compiling=false;compiling=false;
    if(!lost&&wanted?.id===panel.id)activate(item);
    retain(keep);queueBuild();
   };
   try{r.compileAsync(group,cam,scene).then(done,done);}catch{done();}
  });
 }
 function prepare(panel){
  if(lost||cache.has(panel.id)||pending.has(panel.id))return;
  pending.set(panel.id,panel);queueBuild();
 }
 function queueRender(){if(!raf&&!document.hidden&&!lost)raf=requestAnimationFrame(loop);}
 function activate(item){
  active?.group.removeFromParent();
  active=item;scene.add(item.group);
  needsReveal=true;queueRender();
 }
 function show(panel,skipMotion=false){
  wanted=panel;force=skipMotion;needsReveal=false;
  transition?.cancel();
  canvas.style.visibility='hidden';
  host.dataset.renderer='svg-fallback';host.dataset.plate=panel.plate;
  if(lost)return;
  const item=cache.get(panel.id);
  if(item&&!item.compiling)activate(item);
  else{
   active?.group.removeFromParent();active=null;prepare(panel);
  }
 }
 function loop(now){
  raf=0;
  if(!active||lost||document.hidden)return;
  if(host.dataset.tight==='true'){lastTime=0;return;}
  const elapsed=lastTime?Math.min(40,now-lastTime):16.7;lastTime=now;
  if(userPaused)progress=target;
  else {clock+=elapsed*.001;progress+=(target-progress)*(1-Math.pow(.925,elapsed/16.67));}
  const {group,anim}=active;
  group.rotation.set(-.125+ly*.074, -.22+lx*.16+progress*.29, -.11+progress*.22);
  group.position.y=.06+.11*Math.sin(clock*.82);
  anim(progress,clock);r.render(scene,cam);
  if(needsReveal){
   needsReveal=false;canvas.style.visibility='';host.dataset.renderer='three-float';
   if(!userPaused&&!force)transition=canvas.animate([{opacity:.15,transform:'translateY(9px) scale(.98)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.23,.69,.19,1)'});
  }
  if(!userPaused)queueRender();
 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight,dpr=Math.min(devicePixelRatio,1.5);
  if(!w||!h)return;
  if(w!==width||h!==height||dpr!==pixelRatio){
   width=w;height=h;
   if(dpr!==pixelRatio){pixelRatio=dpr;r.setPixelRatio(dpr);}
   r.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(9.35,8.85/cam.aspect);cam.updateProjectionMatrix();
  }
  if(active)queueRender();
 }
 function input(p){target=p;if(userPaused&&active)queueRender();}
 function pause(p){
  userPaused=p;lastTime=0;
  if(raf){cancelAnimationFrame(raf);raf=0;}
  if(p)transition?.cancel();
  if(active)queueRender();
 }
 new ResizeObserver(resize).observe(host);
 // A layout can unmask the sculpture without changing its box size.
 new MutationObserver(()=>{if(active&&host.dataset.tight!=='true')queueRender();}).observe(host,{attributes:true,attributeFilter:['data-tight']});
 host.parentElement.addEventListener('pointermove',e=>{
  if(userPaused||e.pointerType==='touch')return;
  const b=host.getBoundingClientRect();if(!b.width||!b.height)return;
  lx=Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1));ly=Math.max(-1,Math.min(1,(e.clientY-b.top)/b.height*2-1));
 },{passive:true});
 host.parentElement.addEventListener('pointerleave',()=>{lx=0;ly=0});
 document.addEventListener('visibilitychange',()=>pause(userPaused));
 canvas.addEventListener('webglcontextlost',()=>{
  lost=true;canvas.style.visibility='hidden';host.dataset.renderer='svg-fallback';pause(userPaused);
 });
 return {show,input,pause,prepare,retain};
}
