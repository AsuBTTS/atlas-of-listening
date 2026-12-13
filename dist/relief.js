import * as T from './vendor/three.module.js';
const PI=Math.PI, TAU=2*PI;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const palettes=[
 {line:0x905123,dim:0xa57349,bright:0xffd286,face:0xd9aa66},
 {line:0x964c37,dim:0xa55c43,bright:0xfad18c,face:0xc97f59},
 {line:0xe8ba80,dim:0x974d57,bright:0xffe4af,face:0x8d3e44},
 {line:0x476d6d,dim:0x679087,bright:0xf6e9cd,face:0xc4bc9c},
 {line:0x6d5271,dim:0x90778d,bright:0xf5c2a9,face:0x81929e},
 {line:0x84dbc7,dim:0x456b82,bright:0xffaf82,face:0x318d90}
];
const rng=a=>{const t=Math.sin(a*127.1+311.7)*43758.5453;return t-Math.floor(t)};
function node(g,geo,mat,x=0,y=0,z=0){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o}
function basic(color,opacity=1){return new T.MeshBasicMaterial({color,opacity,transparent:opacity!==1,depthWrite:opacity===1,side:T.DoubleSide});}
function lite(color,more={}){return new T.MeshStandardMaterial({color,roughness:.55,metalness:.22,side:T.DoubleSide,...more});}
function poly(g,pts,color,opacity=.65,loop=false){const o=new (loop?T.LineLoop:T.Line)(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color,opacity,transparent:true,depthWrite:false}));g.add(o);return o;}
function pipe(g,pts,r,m,closed=false){return node(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts,closed,'centripetal'),Math.max(20,pts.length*2),r,7,closed),m);}
function box(g,x,y,z,w,h,d,m){return node(g,new T.BoxGeometry(w,h,d),m,x,y,z)}
function torus(g,x,y,z,r,w,m){return node(g,new T.TorusGeometry(r,w,8,60),m,x,y,z);}
function gem(g,x,y,z,s,m){return node(g,new T.OctahedronGeometry(s),m,x,y,z)}
function arched(cx,by,rx,h,z,point=false){
 const a=[];
 for(let i=0;i<=44;i++){
  const t=i/44;const x=-1+2*t;const yy=point?Math.pow(1-Math.abs(x),.64):Math.sqrt(1-x*x);
  a.push(V(cx+rx*x,by+h*yy,z));
 }
 return a;
}
function staff(g,scheme,style){
 const colors=[scheme.line,scheme.dim,scheme.line,scheme.dim,scheme.bright], out=[];
 for(let i=0;i<5;i++){
  const pts=[];
  for(let j=0;j<=88;j++){const x=-7.4+j*14.8/88;
   const y=(i-2)*.102-.75+.44*Math.sin(x*.75+style*.3)+.24*Math.sin(x*.45+i*.17);pts.push(V(x,y,1.2+i*.035));}
  out.push(poly(g,pts,colors[i],.53));
 }
 return out;
}
function rasterNotes(){
 const notes=['♪','♫','♩','♬','♭'],fonts=notes.map(n=>{
  const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');
  g.font='76px Georgia,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(n,48,48);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
 });return fonts;
}
function flow(g,scheme,tex,style){
 const sprites=[];
 for(let i=0;i<38;i++){
  const m=new T.SpriteMaterial({map:tex[i%tex.length],color:i%5===0?scheme.bright:scheme.line,opacity:.6,transparent:true,depthWrite:false});
  const o=new T.Sprite(m),t=.11+rng(i+11)*.25;o.scale.set(t,t,1);g.add(o);sprites.push(o);
 }
 return(t)=>{for(let i=0;i<sprites.length;i++){
  let x=((rng(i+83)*14.8+t*(.17+rng(i+91)*.67))%14.8)-7.4;
  let o=sprites[i];o.position.set(x,-.75+.44*Math.sin(x*.75+style*.3)+.24*Math.sin(x*.45+i*.17)+(rng(i+41)-.40)*2.25+Math.sin(t*.9+i)*.14,1.27+rng(i+15)*.45);
  o.material.opacity=(.21+.59*rng(i+27))*Math.sin(PI*(x+7.4)/14.8);
 }};
}
function medieval(g,p){
 const metal=lite(p.face);const dark=lite(p.line);const gold=lite(p.bright);
 const motif=new T.Group();g.add(motif);
 for(let i=0;i<4;i++){
  const rx=2.08-i*.26, h=2.56-i*.32,z=-.81+i*.29;
  pipe(motif,arched(0,-.69,rx,h,z,true),.052+i*.010,i%2?metal:gold);
  [-1,1].forEach(sign=>{box(motif,sign*rx,-1.49,z,.09,1.63,.135,metal);box(motif,sign*rx,-2.29,z,.28,.094,.22,dark);});
 }
 const r=1.02;
 torus(motif,0,.12,.58,r,.042,gold);torus(motif,0,.12,.61,.42,.040,metal);
 const glass=[0xbb534b,0x526c98,0x8d626b,0xf3c574,0x697f78];
 for(let i=0;i<12;i++){
   const a=i*TAU/12,x=.76*Math.cos(a),y=.12+.76*Math.sin(a);
   const pane=node(motif,new T.CircleGeometry(.205,6),basic(glass[i%glass.length],.75),x,y,.657);pane.rotation.z=a;
   torus(motif,x,y,.61,.22,.014,metal);
 }
 const rot=new T.Group();rot.position.set(0,.12,.79);motif.add(rot);
 for(let i=0;i<8;i++){const a=i*TAU/8;gem(rot,.33*Math.cos(a),.33*Math.sin(a),0,.064,gold);}
 for(let i=0;i<9;i++){let y=-2+i*.47;gem(motif,-2.49,y,-.67,.045,metal);gem(motif,2.49,y,-.67,.045,metal);}
 return t=>{rot.rotation.z=t*.21};
}
function renaissance(g,p){
 const ochre=lite(p.face),light=lite(p.bright),edge=lite(p.line), patina=lite(0x527e72);
 const recess=new T.Group();g.add(recess);
 for(let i=0;i<6;i++){
  const k=1-i*.118,z=.73-i*.39,cx=-i*.04, by=-.41+i*.075,rx=2.45*k;
  pipe(recess,arched(cx,by,rx,2.31*k,z),.081,i%2?edge:ochre);
  pipe(recess,arched(cx,by,rx+.11,2.39*k,z+.035),.039,light);
  for(const side of [-1,1]){
   const x=cx+side*rx;
   box(recess,x,-1.35+i*.15,z,.10,1.89-i*.17,.19,i%2?edge:ochre);
   box(recess,x,by,z+.03,.26,.11,.26,light);
  }
 }
 for(let j=-5;j<=5;j++)poly(recess,[V(j*.65,-2.52,.84),V(0,-.21,-2)],p.line,.42);
 for(let j=0;j<5;j++){let f=j/5;poly(recess,[V(-3.25*(1-f),-2.53+2*f,.84-2.2*f),V(3.25*(1-f),-2.53+2*f,.84-2.2*f)],p.line,.44);}
 const a=new T.Group();a.position.set(-.54,.28,.86);recess.add(a);
 torus(a,0,0,0,.64,.028,light);torus(a,0,0,0,.56,.025,edge).rotation.x=PI/2;torus(a,0,0,0,.59,.021,light).rotation.y=PI/2;
 node(a,new T.IcosahedronGeometry(.329,2),patina);gem(a,0,.67,0,.08,light);
 return t=>{a.rotation.set(.25, t*.42,.3)};
}
function baroque(g,p){
 const metal=lite(p.bright),red=lite(0x8e3c50);const stream=[];
 for(const side of [-1,1]){
  const verts=[];
  for(let i=0;i<17;i++){const f=i/16,x=side*(2.73-1.54*f);
   const a=[];for(let j=0;j<29;j++){let t=j/28;a.push(V(x+side*.79*Math.sin(PI*t),2.3-t*4.47,-.72+.24*Math.sin(f*TAU*3)+t*.38));}
   const w=pipe(g,a,.041+i%4*.009,i%3===0?metal:red);stream.push({w,i,side});
  }
  for(let i=0;i<4;i++){const a=[];for(let j=0;j<47;j++){const f=j/46,x=side*(.47+2.47*f);a.push(V(x,.58+.72*Math.sin(f*PI*2+i*.31)+i*.16, .49-i*.13));}pipe(g,a,.024+i*.004,metal);}
 }
 const rose=new T.Group();g.add(rose);
 for(let i=0;i<12;i++){const a=i*TAU/12;
  const r=torus(rose,.54*Math.cos(a),.54*Math.sin(a),.9,.41,.019,metal);r.scale.y=.63;r.rotation.z=a;
 }
 gem(rose,0,0,1.04,.18,metal);
 return t=>{rose.rotation.z=t*.085;for(const {w,i,side} of stream){w.position.z=.17*Math.sin(t*.72+i*.37+side);w.position.x=side*.05*Math.sin(t*.69+i*.21);}};
}
function classical(g,p){
 const stone=lite(p.face), gilt=lite(p.bright), blue=lite(p.line);
 box(g,0,-1.75,.04,5.62,.14,.34,blue);box(g,0,-1.6,.02,5.34,.12,.34,stone);
 for(const x of [-2.13,-.72,.72,2.13]){
  box(g,x,-1.49,.10,.66,.093,.38,gilt);box(g,x,1.11,.10,.69,.13,.38,gilt);
  node(g,new T.CylinderGeometry(.15,.22,2.45,24),stone,x,-.20,.15);
  for(let i=0;i<6;i++)box(g,x+(i-2.5)*.05,-.21,.352,.014,2.39,.037,blue);
  torus(g,x-.21,1.01,.45,.108,.02,blue);torus(g,x+.21,1.01,.45,.108,.02,blue);
 }
 pipe(g,[V(-2.68,1.28,.2),V(-1.36,1.68,.2),V(0,2.11,.2),V(1.36,1.68,.2),V(2.68,1.28,.2)],.053,gilt);
 poly(g,[V(-2.63,1.27,.4),V(0,2.14,.40),V(2.63,1.27,.40)],p.line,.9,true);
 const pro=new T.Group();g.add(pro);for(let i=0;i<4;i++){const x=(i-1.5)*.45;const o=gem(pro,x,-.31,.59,.139,blue);o.scale.y=.72;}
 return t=>{pro.children.forEach((o,i)=>{o.position.y=-.31+.13*Math.sin(t*1.6+i*.73);o.rotation.y=t*.65+i;});};
}
function romantic(g,p){
 const peaks=[];
 for(let n=0;n<5;n++){
  const s=new T.Shape(), y=.17-.46*n, z=-1.03+.37*n;
  s.moveTo(-3.97,-2.51);
  for(let i=0;i<=31;i++){
   const x=-3.97+i*7.94/31;
   const h=y+(1.54-.125*n)*Math.abs(Math.sin(x*.82+n*.82))+.2*Math.sin(x*3+n*.58);
   s.lineTo(x,h);
  }
  s.lineTo(3.97,-2.51);s.lineTo(-3.97,-2.51);
  const mat=lite([0x98869a,0x877b99,0x797998,0x60778a,0x53697d][n],{transparent:n<3,opacity:n<3?.76:1,depthWrite:n>=3});
  node(g,new T.ExtrudeGeometry(s,{depth:.16,bevelSize:.025,bevelThickness:.025,bevelSegments:2}),mat,0,0,z);
 }
 const moon=node(g,new T.CircleGeometry(.68,50),basic(p.bright,.95),1.33,1.51,-1.19);
 torus(g,1.33,1.51,-1.11,.82,.018,lite(p.bright));
 for(let i=0;i<5;i++) {
  const pts=[];for(let j=0;j<65;j++){const x=-4+j*8/64;pts.push(V(x,-.65+i*.20+.13*Math.sin(x*1.1+i*.74),.73+i*.057));}
  peaks.push(poly(g,pts,p.bright,.30));
 }
 return t=>{for(const [i,o] of peaks.entries()){o.position.x=.43*Math.sin(t*.30+i*.31);o.position.y=.071*Math.sin(t*.53+i);}};
}
function modern(g,p){
 const bars=[], hints=[],edge=lite(p.line), metal=lite(p.face);
 for(let i=0;i<17;i++){const x=-3.47+i*.43;poly(g,[V(x,-2.1,-.94),V(x,2.10,-.94)],p.line,.35);}
 for(let j=0;j<10;j++){const y=-2.1+j*.467;poly(g,[V(-3.47,y,-.94),V(3.44,y,-.94)],p.line,.30);}
 const core=node(g,new T.IcosahedronGeometry(.61,0),metal,-1.31,.34,1.01), wire=node(g,new T.OctahedronGeometry(.78,1),new T.MeshBasicMaterial({color:p.bright,wireframe:true,transparent:true,opacity:.57}),-1.31,.34,1.04);
 for(let i=0;i<35;i++){const x=(i-17)*.17,h=.52+1.17*rng(i);
  const m=lite(i%8===0?p.bright:new T.Color().setHSL(.39+i*.0043,.54,.46));
  const o=box(g,x,-1.86+h/2,.17,.112,h,.13,m);bars.push([o,h]);}
 for(let i=0;i<4;i++){
  const t=i*PI/4;const ring=torus(g,0,.31,.62-i*.27,1.44,.015,edge);ring.scale.x=1.48;ring.rotation.y=t;hints.push(ring);
 }
 return t=>{core.rotation.set(t*.18,t*.34,t*.27);wire.rotation.set(-t*.17,t*.33,.15);
 for(const [i,[o,h]] of bars.entries()){const a=.24+1.3*Math.pow(.5+.5*Math.sin(i*.34-t*2.1),4)*h;o.scale.y=a;o.position.y=-1.86+a/2;}
 hints.forEach((r,i)=>r.rotation.y=t*.13+i*PI/4);};
}
const builders=[medieval,renaissance,baroque,classical,romantic,modern];
export function makeRelief(mount){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.55));renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace;
 mount.append(renderer.domElement);
 const camera=new T.OrthographicCamera(-7,7,3.3,-3.3,.1,48);camera.position.z=11;camera.lookAt(0,0,0);
 const cache=[],textures=rasterNotes();let state,index=0,live=true, t=0,last=0,frame=0,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true;
 const pointer={x:0,y:0};
 function switchTo(i){
  if(!cache[i]){
   const s=new T.Scene();const light=new T.DirectionalLight(0xffebcf,2.5);light.position.set(-3,5,4);s.add(light,new T.HemisphereLight(0xfdf0d9,0x837d9e,2.2));
   const g=new T.Group();s.add(g);
   const motion=builders[i](g,palettes[i]),notes=flow(g,palettes[i],textures,i);staff(g,palettes[i],i);
   cache[i]={s,g,motion,notes};
  }
  index=i;state=cache[i];t=0;last=0;size();if(!reduced)renderer.domElement.animate([{opacity:.23},{opacity:1}],{duration:430});draw();queue();
  mount.dataset.layer=String(i);mount.dataset.renderer='three-parallax';
 }
 function size(){
  const w=mount.clientWidth,h=mount.clientHeight;
  if(!w||!h)return;
  renderer.setSize(w,h,false);
  const ar=w/h,mobile=w<721, v=mobile?4.2:3.75;
  camera.top=v;camera.bottom=-v;camera.left=-v*ar;camera.right=v*ar;camera.updateProjectionMatrix();
  if(state){
   const desktop=[[.43,.83,1.07],[.14,.0,1.26],[.02,-.04,1.04],[0,-.20,1.31],[-.19,-.62,1.36],[.26,-.34,1.38]];
   const narrow=[[.20,.67,.85],[.01,.12,.83],[.01,.08,.88],[0,-.35,.95],[-.27,-.51,.96],[.14,-.30,.92]];
   const [x,y,scale]=(mobile?narrow:desktop)[index];
   state.g.position.set(x*v*ar,y,0);state.g.scale.setScalar(scale);
  }
  draw();
 }
 function draw(){
  if(!state)return;
  state.g.rotation.y=pointer.x*.13;state.g.rotation.x=pointer.y*.085;
  state.motion(t);state.notes(t);
  renderer.render(state.s,camera);
 }
 function tick(now){frame=0;if(!visible||document.hidden||!live)return;
  t+=last?Math.min(now-last,46)/1000:.016;last=now;draw();queue();}
 function queue(){if(live&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(tick);}
 function pause(p){live=!p;last=0;if(!live){cancelAnimationFrame(frame);frame=0;}else queue();}
 mount.parentElement.addEventListener('pointermove',e=>{
  if(reduced||!live)return;let r=mount.getBoundingClientRect();pointer.x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));pointer.y=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));if(!frame)draw();
 });
 mount.parentElement.addEventListener('pointerleave',()=>{pointer.x=pointer.y=0;if(!frame)draw()});
 new ResizeObserver(size).observe(mount);
 new IntersectionObserver(x=>{visible=x[0].isIntersecting;last=0;if(visible)queue();},{rootMargin:'100px'}).observe(mount);
 document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){cancelAnimationFrame(frame);frame=0;}else queue();});
 renderer.domElement.addEventListener('webglcontextlost',()=>{pause(true);mount.dataset.renderer='fallback';});
 if(reduced)pause(true);
 return {switchTo,pause};
}
