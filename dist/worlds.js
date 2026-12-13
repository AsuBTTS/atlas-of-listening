import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/loaders/GLTFLoader.js';
const PI=Math.PI, TAU=2*PI;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const rand=x=>{const v=Math.sin(x*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const M=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.75,...options});
const B=(color,options={})=>new T.MeshBasicMaterial({color,...options});
const G=()=>new T.Group();
function put(g,geo,mat,x=0,y=0,z=0){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o}
function box(g,x,y,z,a,b,c,m){return put(g,new T.BoxGeometry(a,b,c),m,x,y,z)}
function cyl(g,x,y,z,r,b,h,m,n=18){return put(g,new T.CylinderGeometry(r,b,h,n),m,x,y,z)}
function ball(g,x,y,z,r,m,segments=18){return put(g,new T.SphereGeometry(r,segments,Math.max(8,segments/2)),m,x,y,z)}
function ring(g,x,y,z,r,width,m,tube=8){return put(g,new T.TorusGeometry(r,width,tube,64),m,x,y,z)}
function pipe(g,points,r,m,closed=false,detail=36){
 const c=new T.CatmullRomCurve3(points,closed,'centripetal');
 return put(g,new T.TubeGeometry(c,detail,r,7,closed),m);
}
function line(g,points,color,opacity=.7){const d=new T.BufferGeometry().setFromPoints(points);const o=new T.Line(d,new T.LineBasicMaterial({color,transparent:opacity<1,opacity}));g.add(o);return o}
function light(g,color,intensity,x,y,z){const l=new T.DirectionalLight(color,intensity);l.position.set(x,y,z);g.add(l)}
function stage(background,fog,hemi,intensity=1.8){
 const s=new T.Scene();s.background=new T.Color(background);s.fog=new T.FogExp2(background,fog);
 s.add(new T.HemisphereLight(hemi,0x41312d,intensity));return s;
}
let tex;
function glowTexture(){
 if(tex)return tex;
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const a=g.createRadialGradient(32,32,1,32,32,31);
 a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(.2,'rgba(255,255,255,.62)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,64,64);
 return tex=new T.CanvasTexture(c);
}
function glow(g,x,y,z,s,color,opacity=.78,blend=T.AdditiveBlending){
 const o=new T.Sprite(new T.SpriteMaterial({map:glowTexture(),color,opacity,depthWrite:false,blending:blend}));
 o.position.set(x,y,z);o.scale.set(s,s,1);g.add(o);return o;
}
function dust(g,n,color,boxSize,ymin,ymax,zmin,zmax,size){
 const geo=new T.BufferGeometry(), v=new Float32Array(n*3);
 for(let i=0;i<n;i++){v[i*3]=(rand(i+15)-.5)*boxSize;v[i*3+1]=ymin+(ymax-ymin)*rand(i+235);v[i*3+2]=zmin+(zmax-zmin)*rand(i+391);}
 geo.setAttribute('position',new T.BufferAttribute(v,3));
 const o=new T.Points(geo,new T.PointsMaterial({color,size,map:glowTexture(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.65}));g.add(o);return o;
}
function plaque(g,x,y,z,w,h,fill,ink,variant){
 const c=document.createElement('canvas');c.width=384;c.height=256;const ctx=c.getContext('2d');
 ctx.fillStyle=fill;ctx.fillRect(0,0,384,256);ctx.strokeStyle=ink;ctx.lineWidth=3;
 ctx.strokeRect(13,13,358,230);ctx.strokeRect(21,21,342,214);
 for(let row=0;row<3;row++){
  for(let j=0;j<4;j++){let y=52+row*75+j*10;ctx.beginPath();ctx.moveTo(36,y);ctx.lineTo(346,y);ctx.stroke();}
  ctx.fillStyle=ink;
  for(let j=0;j<13;j++){let x=39+j*24,y=61+row*75+(Math.floor(rand(j*13+row*7+variant)*4)-1)*6;ctx.fillRect(x,y,9,7);ctx.fillRect(x+7,y-15,2,15);}
 }
 const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
 return put(g,new T.PlaneGeometry(w,h),B(0xffffff,{map:texture,side:T.DoubleSide}),x,y,z);
}
function candles(g,where,candleHeight=.38){
 const wax=M(0xf5d3a9),brass=M(0xbd884a,{metalness:.54});const flame=B(0xffe8a8);const ts=[];
 where.forEach(([x,y,z],i)=>{
  cyl(g,x,y+.05,z,.125,.19,.10,brass);
  cyl(g,x,y+candleHeight/2+.08,z,.047,.056,candleHeight,wax,12);
  const y0=y+candleHeight+.14;
  const f=put(g,new T.SphereGeometry(.046,10,8),flame,x,y0,z);f.scale.set(.75,1.6,1);
  ts.push({f,h:glow(g,x,y0,z,.52,0xfeb054,.65),i});
 });
 return t=>ts.forEach(({f,h,i})=>{let w=1+.14*Math.sin(t*(4+i%4)+i*.8)+.10*Math.cos(t*11+i*2);f.scale.y=1.7*w;h.material.opacity=.58*w});
}
function pointedPoints(cx,base,z,r,h){
 const a=[];
 for(let i=0;i<=24;i++){const s=i/24;const x=(s*2-1)*r;const v=Math.pow(Math.max(0,1-Math.abs(x/r)),.55);a.push(V(cx+x,base+v*h,z));}
 return a;
}
function medieval(){
 const s=stage(0x14162c,.039,0x829ac7,1.45),g=G();s.add(g);light(s,0xffc18f,2.1,-3,7,7);light(s,0x7095f2,2.9,2,5,-10);
 const dark=M(0x3d4057), stone=M(0x7a7b8d), trim=M(0xa6a3aa), metal=M(0x825a3e,{metalness:.72});
 box(g,0,-.16,-3,13,.27,25,M(0x33364a));
 for(let j=0;j<16;j++)for(let i=-4;i<=4;i++){
  if(Math.abs(i)>3&&j%2)continue;
  const am=[0x394051,0x494a60,0x555261,0x746677][Math.floor(rand(i*17+j*12)*4)];
  box(g,i*1.13,-.026,7-j*1.13,1.115,.08,1.115,M(am));
 }
 box(g,0,3.9,-11,12.7,8,.45,dark);
 for(let i=0;i<5;i++){const z=4.45-i*3.62;
   for(const x of [-4.05,4.05]){
    box(g,x,.2,z,.96,.42,.96,dark);cyl(g,x,2.12,z,.23,.29,3.85,stone);
    for(let j=0;j<4;j++){const a=j*TAU/4;cyl(g,x+Math.cos(a)*.25,2.05,z+Math.sin(a)*.25,.082,.093,3.7,trim,10)}
    cyl(g,x,4.08,z,.40,.31,.29,trim);box(g,x,4.23,z,.91,.16,.7,dark);
   }
   pipe(g,pointedPoints(0,4.19,z,4.05,3.02),.17,stone);
   pipe(g,pointedPoints(0,4.19,z+.29,4.31,3.10),.066,trim, false,30);
 }
 const cx=0,cy=4.4,cz=-10.72;
 put(g,new T.CircleGeometry(1.54,64),B(0x191727),cx,cy,cz-.019);
 ring(g,cx,cy,cz,1.52,.07,trim);ring(g,cx,cy,cz+.05,.61,.038,metal);
 const glasses=[0x4c77ff,0xee6948,0xc03f72,0x66cacc,0xe8b955];
 for(let i=0;i<12;i++){let a=i*TAU/12;
  let q=put(g,new T.CircleGeometry(.257,6),B(glasses[i%glasses.length]),Math.cos(a)*1.08,cy+Math.sin(a)*1.08,cz+.028);q.rotation.z=a;
  ring(g,q.position.x,q.position.y,cz+.055,.274,.026,metal);
  const wedge=put(g,new T.CircleGeometry(.153,7),B(glasses[(i+2)%glasses.length]),Math.cos(a)*.47,cy+Math.sin(a)*.47,cz+.05);wedge.rotation.z=a;
 }
 ball(g,0,cy,cz+.1,.16,B(0xffcd7a));
 for(const x of [-2.55,2.55]) {
  let arm=pointedPoints(x,4.2,-10.65,.50,.75);pipe(g,arm,.035,trim);
  const q=box(g,x,3.08,-10.72,.78,2.12,.04,B(x<0?0x5556b4:0x9e415f));
  for(let j=0;j<4;j++){box(g,x,2.4+j*.46,-10.675,.77,.034,.03,metal);}box(g,x,3.02,-10.675,.032,2.00,.04,metal);
 }
 box(g,0,.18,-6.7,4.8,.34,2.15,stone);box(g,0,.74,-6.95,2.3,.83,.72,M(0x77717b));box(g,0,1.22,-6.95,2.63,.16,.86,trim);
 const score=plaque(g,0,1.50,-6.65,.88,.58,'#d8ac6b','#5c3a39',3);score.rotation.x=-.27;
 const flick=candles(g,[[-.93,1.3,-6.74],[.93,1.3,-6.74],[-1.43,.35,-5.82],[1.43,.35,-5.82],[-3.3,.1,-1],[3.3,.1,-1],[-3.35,.1,-4.8],[3.35,.1,-4.8]]);
 glow(g,0,cy,cz+.26,4,0x575bff,.21);
 const p=dust(g,410,0xe5aa84,10,.25,6.7,-11,6,.065);
 return {s,cam:[0,2.45,8.6],look:[0,3.10,-5.9],tick(t){flick(t);p.position.x=.23*Math.sin(t*.21);p.position.y=.1*Math.sin(t*.36);}};
}

function renaissance(){
 const s=stage(0xecc5a0,.013,0xffe4c3,2.15),g=G();s.add(g);
 light(s,0xffdeb8,3.45,-6,9,5);light(s,0x94c8e5,1.8,4,6,-9);
 const gold=M(0xcd8b46,{metalness:.58,roughness:.27}),lightGold=M(0xe9bc83,{metalness:.45}), lapis=M(0x267073), pale=M(0xe8bd82);
 const pedestal=cyl(g,0,.48,-9.74,.36,.48,.94,pale);
 cyl(g,0,1.01,-9.74,.62,.54,.15,lightGold); const globe=G();globe.position.set(0,1.74,-9.74);g.add(globe);
 const globeBody=ball(globe,0,0,0,.54,lapis); const circles=G();globe.add(circles);
 ring(circles,0,0,0,.695,.031,gold);ring(circles,0,0,0,.62,.022,lightGold).rotation.y=PI/2;
 ring(circles,0,0,0,.67,.023,lightGold).rotation.x=PI/2;
 let a=ring(circles,0,0,0,.77,.024,gold);a.rotation.y=.62;a.rotation.x=.74;
 ring(circles,0,0,0,.728,.014,lightGold).rotation.x=-.78;
 const base=box(g,0,-.21,-3,12,.30,27,M(0xb66c41));
 const fallback=G();g.add(fallback);
 const stone=M(0xc89b68), red=M(0x9d5132), ivory=M(0xd7b683);
 for(let i=0;i<4;i++){
  const z=-.25-i*2.85;
  for(const x of [-3.15,-1.05,1.05,3.15]){
   box(fallback,x,.15,z,.50,.30,.46,red);
   cyl(fallback,x,1.43,z,.14,.19,2.27,ivory);box(fallback,x,2.51,z,.51,.17,.49,stone);
  }
  for(const x of [-2.1,0,2.1]){
   let p=[];for(let j=0;j<=18;j++){let a=j*PI/18;p.push(V(x+1.05*Math.cos(a),2.58+1.05*Math.sin(a),z));}
   pipe(fallback,p,.11,red);pipe(fallback,p.map(v=>v.clone().add(V(0,0,.12))),.035,ivory);
  }
  box(fallback,0,3.82,z,6.85,.18,.36,red);
 }
 const tiled=new T.InstancedMesh(new T.BoxGeometry(.61,.032,.61),M(0xffffff),11*22), d=new T.Object3D();
 for(let i=0;i<11*22;i++){const a=i%11,b=Math.floor(i/11);d.position.set((a-5)*.62,-.04,3.5-b*.62);d.updateMatrix();tiled.setMatrixAt(i,d.matrix);tiled.setColorAt(i,new T.Color((a+b)%2?0x9e674b:0xe1bc95));}
 fallback.add(tiled);
 new GLTFLoader().load('models/renaissance-loggia.glb',asset=>{
  g.remove(fallback,pedestal);g.add(asset.scene);s.userData.asset='blender-glb';
 },undefined,()=>{s.userData.asset='procedural-fallback'});
 for(let i=0;i<5;i++){
  let x=(i-2)*1.65;
  ball(g,x,3.89,-10.6,.095,B(0xffd5a3),8);
 }
 return {s,cam:[0,2.15,9],look:[0,2.15,-7.7],tick(t){circles.rotation.y=t*.36;circles.rotation.z=.22+Math.sin(t*.37)*.14;globeBody.rotation.y=t*.16;}};
}

function baroque(){
 const s=stage(0x210d13,.042,0xde9a81,.90),g=G();s.add(g);light(s,0xffc689,4.45,2.7,7.2,5);light(s,0xc5495a,2.5,-5,3,-5);
 const dark=M(0x241120),wood=M(0x50263c),gold=M(0xba7840,{metalness:.57,roughness:.30}),edge=M(0xf0bd74,{metalness:.42});
 box(g,0,-.17,-3.3,15.6,.3,20,wood);
 for(let i=0;i<22;i++)box(g,(i-10.5)*.51,-.015,-2.42,.49,.019,12.10,M(i%2?0x41262b:0x503032));
 box(g,0,3.35,-8.75,14,7,.45,dark);
 let b=put(g,new T.PlaneGeometry(10,5.4),B(0x4d273c),0,2.7,-8.45);
 glow(g,0,4.1,-8.2,9,0xce5b65,.52);
 const velvet=M(0x722039,{roughness:.92,side:T.DoubleSide});let cloth=[];
 for(const sign of [-1,1]){
  let geom=new T.PlaneGeometry(1,1,30,30);let curtain=put(g,geom,velvet);
  cloth.push([curtain,sign]);
  box(g,sign*5.9,2.5,-5.38,.40,5,.55,gold);
  for(let j=0;j<7;j++)cyl(g,sign*(5.7+.052*j),2.66,-5.05,.028,.028,3.98,edge,8);
 }
 for(let i=0;i<6;i++){
  const x=(i-2.5)*2.0;
  const pts=[];for(let j=0;j<=16;j++){const v=j/16;pts.push(V(x-1+2*v,5.2-.72*Math.sin(v*PI),-5.1));}
  pipe(g,pts,.047,edge);
 }
 box(g,0,5.48,-5.35,12.2,.42,.53,gold);
 const chand=G();chand.position.set(0,4.28,-3.7);g.add(chand);
 ring(chand,0,0,0,.67,.065,gold).rotation.x=PI/2;
 cyl(chand,0,.37,0,.055,.11,.75,gold);
 const cw=[];
 for(let j=0;j<10;j++){let a=j*TAU/10,x=.95*Math.cos(a),z=.95*Math.sin(a);
  pipe(chand,[V(.10,0,.10),V(x*.59,-.31,z*.59),V(x,-.08,z),V(x,.09,z)],.036,edge,false,14);
  cw.push([x,.07,z]);
 }
 const fire=candles(chand,cw,.20);
 box(g,0,.19,-5.25,5,.39,2.78,wood);box(g,0,.405,-5.24,4.83,.06,2.71,edge);
 const instrument=G();instrument.position.set(-.50,.46,-5.08);instrument.rotation.y=-.27;g.add(instrument);
 const shape=new T.Shape();shape.moveTo(-1.11,-.49);shape.lineTo(1.15,-.49);shape.lineTo(1.00,.48);shape.bezierCurveTo(.88,1.2,.01,1.58,-.38,1.50);shape.lineTo(-1.11,.71);shape.closePath();
 const shell=put(instrument,new T.ExtrudeGeometry(shape,{depth:.30,steps:1,bevelEnabled:true,bevelSize:.042,bevelThickness:.041,bevelSegments:2}),M(0x653329),0,1.13,0);shell.rotation.x=-PI/2;
 for(const [x,z] of [[-.9,.35],[.90,.35],[-.35,-.98]])cyl(instrument,x,.58,z,.044,.10,1.13,gold);
 for(let i=0;i<25;i++){const x=(i-12)*.075;box(instrument,x,1.28,.59,.069,.034,.23,M(0xe5cda2));if(i%7!==2&&i%7!==6)box(instrument,x+.027,1.315,.52,.036,.042,.15,dark);}
 const spark=dust(g,420,0xf6af78,11,.09,5.6,-8,6,.064);
 return {s,cam:[0,2.03,8.5],look:[0,2.14,-5.9],tick(t){
  fire(t);chand.rotation.z=.055*Math.sin(t*.9);chand.rotation.x=.018*Math.cos(t*.6);spark.position.y=.18*Math.sin(t*.4);
  for(const [o,sign] of cloth){
   const a=o.geometry.attributes.position;
   for(let j=0;j<=30;j++)for(let i=0;i<=30;i++){
    const u=i/30,v=j/30;const reach=2.88-.89*Math.sin(PI*v)+.16*v;
    const x=sign*(5.85-reach*u);const y=(1-v)*5.20+.11*Math.sin(u*PI*8)*v;
    const z=-5.48+.24*Math.sin(u*TAU*7+v*.6)+.09*Math.sin(u*9-v*4+t*1.14);
    a.setXYZ(j*31+i,x,y,z);
   }
   a.needsUpdate=true;if(Math.floor(t*30)%3===0)o.geometry.computeVertexNormals();
  }
 }};
}
function classical(){
 const s=stage(0xc0cbd1,.016,0xe6f1ff,2.35),g=G();s.add(g);
 light(s,0xffe9c8,3.7,-4.3,8,3.0);light(s,0x83a5d3,1.9,5,4,2);
 const warm=M(0xf0d8b5),cool=M(0x8cabb4),tr=M(0xe0bb87),gold=M(0xcbb084,{metalness:.33}), pale=M(0xbecac9);
 const ts=M(0xc2bb9e);cyl(g,0,-.18,-2.4,5.9,5.9,.38,ts,72);
 cyl(g,0,-.009,-2.4,5.08,5.08,.03,pale,72);
 ring(g,0,.018,-2.4,4.0,.025,tr).rotation.x=PI/2;ring(g,0,.018,-2.4,2.97,.025,tr).rotation.x=PI/2;
 cyl(g,0,.15,-2.4,2.62,2.78,.30,warm,62);
 cyl(g,0,.315,-2.4,2.4,2.4,.036,cool,62);
 const roof=G();roof.position.set(0,4.23,-2.4);g.add(roof);
 ring(roof,0,0,0,4.42,.22,warm).rotation.x=PI/2;
 ring(roof,0,-.21,0,4.43,.064,tr).rotation.x=PI/2;
 ring(roof,0,.28,0,4.43,.075,tr).rotation.x=PI/2;
 const thetaRange=PI*.85;
 for(let j=0;j<11;j++){
  const a=-thetaRange+j*(2*thetaRange)/10;
  const x=4.40*Math.sin(a),z=-2.4-4.40*Math.cos(a);
  cyl(g,x,.15,z,.35,.40,.31,warm);cyl(g,x,1.95,z,.17,.27,3.4,warm);
  for(let k=0;k<10;k++){const a=k*TAU/10;cyl(g,x+.17*Math.cos(a),1.96,z+.17*Math.sin(a),.022,.03,3.33,tr,7);}
  cyl(g,x,3.67,z,.27,.225,.20,tr);box(g,x,3.88,z,.64,.24,.61,warm);
  for(const m of [-1,1])ring(g,x+m*.18,3.69,z+.31,.126,.032,gold,6);
  const ribs=[];for(let k=0;k<22;k++){const f=k/21;let r=4.42*Math.cos(f*PI*.418);ribs.push(V(r*Math.sin(a),4.33+2.85*Math.sin(f*PI*.50),-2.4-r*Math.cos(a)));}
  pipe(g,ribs,.043,tr,false,26);
 }
 ring(g,0,7.13,-2.4,1.12,.105,gold).rotation.x=PI/2;
 for(let j=0;j<4;j++){
  const a=(j-1.5)*.90,x=1.78*Math.sin(a),z=-2.4-1.45*Math.cos(a);const seat=G();seat.position.set(x,.32,z);seat.rotation.y=a;g.add(seat);
  const walnut=M(0x7e4232),velvet=M(0x4e777a);
  box(seat,0,.47,.2,.43,.10,.45,velvet);
  for(const x of [-.16,.16])for(const z of [.03,.37])cyl(seat,x,.23,z,.027,.036,.45,walnut,8);
  for(const x of [-.16,.16])cyl(seat,x,.67,.41,.023,.023,.52,walnut,8);
  box(seat,0,.89,.41,.42,.11,.047,walnut);
  cyl(seat,0,.53,-.39,.016,.027,1.04,gold,9);
  box(seat,0,1.07,-.39,.40,.27,.034,walnut).rotation.x=-.41;
  plaque(seat,0,1.07,-.365,.33,.22,'#eedfc1','#5b5547',j).rotation.x=-.41;
 }
 const mobile=G();mobile.position.set(0,5.02,-2.4);g.add(mobile);
 ring(mobile,0,0,0,.78,.030,gold).rotation.x=PI/2;
 for(let i=0;i<10;i++){const a=i*TAU/10;
  const x=.78*Math.sin(a),z=.78*Math.cos(a);
  cyl(mobile,x,.14,z,.034,.036,.30,warm,9);
  ball(mobile,x,.31,z,.052,B(0xffe5af),8);
 }
 const spark=dust(g,300,0xffe0a5,10,.2,6.8,-8,6,.059);
 return {s,cam:[0,2.65,8.50],look:[0,2.75,-2.9],tick(t){mobile.rotation.y=t*.14;spark.position.x=.22*Math.sin(t*.31);}};
}

function romantic(){
 const s=stage(0x32344e,.019,0x839ccb,1.55),g=G();s.add(g);
 light(s,0xf7cab3,2.15,-5,6,-11);light(s,0x7099ac,1.32,7,4,2);
 const horizon=new T.Color(0xaa7581), sky=new T.Color(0x1c2447);
 const backdrop=put(g,new T.SphereGeometry(55,36,22),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{top:{value:sky},horizon:{value:horizon}},
  vertexShader:'varying vec3 v; void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top; uniform vec3 horizon; varying vec3 v; void main(){ float g=smoothstep(-.22,.65,v.y); gl_FragColor=vec4(mix(horizon,top,g),1.); }'
 }));backdrop.frustumCulled=false;
 // Layered, genuinely sculpted mountain ranges, not planes facing the camera.
 function range(z,scale,base,col,seed){
  const geo=new T.PlaneGeometry(48,11,85,20);geo.rotateX(-PI/2);const a=geo.attributes.position;
  const peak=(x)=>Math.abs(Math.sin(x*.33+seed)*1.11+Math.sin(x*.89+seed*2)*.46+Math.sin(x*1.77)*.17);
  for(let i=0;i<a.count;i++){const x=a.getX(i),v=a.getZ(i);
   const envelope=Math.max(0,1-Math.abs(v)/5.51);
   const y=base+scale*Math.pow(envelope,1.2)*(.17+peak(x+v*.25))+.24*Math.sin(x*1.42+v*3.3)*envelope;
   a.setY(i,y);
  }
  geo.computeVertexNormals();put(g,geo,M(col,{roughness:.99,flatShading:true,side:T.DoubleSide}),0,0,z);
 }
 range(-34,6.8,-1.4,0x74637c,3);range(-24,5.0,-1.03,0x53576e,12);
 range(-15,3.7,-.7,0x3e505f,20);range(-8,2.65,-.64,0x343d56,8);
 const waterGeo=new T.PlaneGeometry(50,41,60,50);waterGeo.rotateX(-PI/2);
 const water=put(g,waterGeo,new T.ShaderMaterial({uniforms:{time:{value:0}},side:T.DoubleSide,
 vertexShader:'uniform float time; varying vec3 v; void main(){ v=position; vec3 p=position; p.y+=.06*sin(p.x*1.6+time)+.088*cos(p.z*2.2+time*.72); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
 fragmentShader:'uniform float time; varying vec3 v; void main(){float h=.5+.5*sin(v.z*22.+cos(v.x*3.+time)*.85-time*1.7);float gl=smoothstep(.93,1.,h)*exp(-abs(v.x+1.7)*.41); vec3 base=mix(vec3(.11,.17,.24),vec3(.31,.27,.34),smoothstep(-8.,18.,-v.z)); gl_FragColor=vec4(base+gl*vec3(.52,.30,.20),1.);}'
 }),0,-.73,-9);
 const moon=put(g,new T.CircleGeometry(.69,48),B(0xffd9b5),-2.7,7.8,-29);glow(g,-2.7,7.8,-28.8,9,0xffb5a7,.35);
 const fir=M(0x172b2e), bark=M(0x362e36);const land=M(0x394347,{flatShading:true});
 for(let j=0;j<17;j++){let side=j%2?1:-1;
  let x=side*(3+rand(j+18)*5.2),z=5-rand(j+244)*11,y=-.18+rand(j+35)*.6;
  const rock=put(g,new T.IcosahedronGeometry(.75+rand(j+91)*1.32,0),land,x,-.41,z);rock.scale.set(1.25,.59,1.24);
  const h=1.0+rand(j+1)*2.22;
  cyl(g,x,y+h*.32,z,.035,.064,h*.70,bark,7);
  for(let k=0;k<4;k++)cyl(g,x,y+h*(.39+.16*k),z,0,h*(.25-.044*k),h*.43,fir,8);
 }
 const mist=[];
 for(let i=0;i<15;i++){
  const x=(rand(i+335)-.5)*34,z=-4-rand(i+703)*26;
  const a=glow(g,x,.5+rand(i+30)*2.4,z,1,0xc2b7d0,.08+rand(i+27)*.075,T.NormalBlending);
  a.scale.set(15+rand(i+90)*15,1.22+rand(i+50)*1.4,1);mist.push({a,x,k:i});
 }
 const figure=G();figure.position.set(-3.26,.04,2.65);g.add(figure);
 cyl(figure,0,.36,0,.10,.18,.62,M(0x20232d),9);ball(figure,0,.735,0,.10,M(0x151a22),9);
 const stars=dust(g,160,0xc6cbea,35,5.4,14,-26,-13,.051);
 return {s,cam:[0,3.1,11.25],look:[0,2.25,-17],tick(t){water.material.uniforms.time.value=t;for(const {a,x,k} of mist)a.position.x=x+Math.sin(t*.27+k)*1.8;stars.material.opacity=.54+.08*Math.sin(t*.62);}};
}

function modern(){
 const s=stage(0x101824,.018,0x7abfdd,2),g=G();s.add(g);
 light(s,0xedb48b,2.3,5.9,6,3);light(s,0x3fa7be,3.0,-5.5,7,-10);
 const black=M(0x132933,{metalness:.40,roughness:.4}),bronze=M(0xb57755,{metalness:.84,roughness:.31});
 box(g,0,-.18,-3.0,18,.30,29,black);
 const grid=new T.GridHelper(28,55,0x6bc1bf,0x2e606b);grid.position.set(0,-.015,-3);grid.material.transparent=true;grid.material.opacity=.40;g.add(grid);
 const portals=[];
 for(let i=0;i<14;i++){const z=2.1-i*1.01, w=4.1+.36*Math.sin(i*.68), y=2.60;
  const pp=G();pp.position.set(0,y,z);g.add(pp);
  const m=B(new T.Color().setHSL(.44+i*.021,.65,.61),{transparent:true,opacity:.66});
  box(pp,-w/2,0,0,.028,3.1,.035,m);box(pp,w/2,0,0,.028,3.1,.035,m);box(pp,0,1.55,0,w,.028,.035,m);
  portals.push(pp);
 }
 const base=cyl(g,0,.11,-3.6,2.02,2.25,.22,bronze,50);
 ring(g,0,.24,-3.6,1.99,.026,B(0xdca67a)).rotation.x=PI/2;
 const core=G();core.position.set(0,2.51,-3.6);g.add(core);
 const meshes=[new T.IcosahedronGeometry(.78,1),new T.OctahedronGeometry(1.52,1),new T.DodecahedronGeometry(1.70,0)];
 meshes.forEach((geo,i)=>put(core,geo,i===0?M(0x308f9a,{metalness:.36,roughness:.22,emissive:0x10262a}):B(i===1?0x8addd1:0xe5ae80,{wireframe:true,transparent:true,opacity:i===1?.35:.51})));
 const bars=[],barMatrix=new T.Object3D(),barMesh=new T.InstancedMesh(new T.BoxGeometry(.105,1,.12),B(0xffffff,{transparent:true,opacity:.68}),12*26);
 g.add(barMesh);barMesh.frustumCulled=false;barMesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 for(let z=0;z<12;z++)for(let i=0;i<26;i++){const a=i*TAU/26,r=2.36+.135*z;
  barMesh.setColorAt(bars.length,new T.Color().setHSL(.47+.07*Math.sin(a+z*.24),.69,.47));bars.push({x:Math.cos(a)*r,pz:-3.60+Math.sin(a)*r,i,z});
 }
 const dustCloud=dust(g,1150,0x78d0d7,14,.15,6.1,-14,4,.077);
 glow(g,0,2.55,-4.24,5.2,0x62afbd,.21);
 return {s,cam:[0,3.95,9.2],look:[0,2.3,-4.7],tick(t){core.rotation.set(t*.36,t*.65,.18*Math.sin(t*.52));dustCloud.rotation.y=t*.11;
   for(let j=0;j<portals.length;j++){portals[j].rotation.z=Math.sin(t*.81+j*.30)*.12;portals[j].position.y=2.64+.11*Math.cos(j*.54+t);}
   bars.forEach(({x,pz,i,z},k)=>{let h=.09+Math.pow(.5+.5*Math.sin(i*.72+z*.43+t*(1.5+z*.025)),4)*(.72+.58*Math.sin(z*.25));barMatrix.scale.y=h;barMatrix.position.set(x,h/2+.06,pz);barMatrix.updateMatrix();barMesh.setMatrixAt(k,barMatrix.matrix);});barMesh.instanceMatrix.needsUpdate=true;
 }};
}
export const worlds=[medieval,renaissance,baroque,classical,romantic,modern];
