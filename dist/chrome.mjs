// Interface layer: counters, kinetic type, pointer light and the opening screen.
// It only decorates; playback, scrolling and layout stay in poster.mjs.
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const ease='cubic-bezier(.2,.8,.2,1)';

export function setupChrome({poster,field,sound,reduced}){
 const meta=document.querySelector('meta[name="theme-color"]');
 let lastStage=-1;
 let stageAnimations=[], cueAnimations=[];
 const play=(into,node,frames,opts)=>{if(node)into.push(node.animate(frames,opts));};
 const stop=list=>{for(const a of list)a.cancel();list.length=0;};

 // Pointer light: a soft highlight that follows the cursor across the plate.
 let raf=0,mx=.62,my=.3;
 field.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;
  const r=field.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;field.style.setProperty('--mx',(mx*100).toFixed(2)+'%');field.style.setProperty('--my',(my*100).toFixed(2)+'%');});
 },{passive:true});

 function stage(i,total,panel,era,motion){
  stop(stageAnimations);
  $('num').textContent=pad(i+1);
  $('count-now').textContent=pad(i+1);$('count-all').textContent=pad(total);
  $('edge-era').textContent=era+' — '+panel.tag;
  meta?.setAttribute('content',panel.colors[0]);
  for(const [j,b] of Array.from(document.querySelectorAll('#chapter-list button')).entries())b.setAttribute('aria-current',String(j===i));
  if(motion&&lastStage!==-1&&lastStage!==i){
   play(stageAnimations,$('stamp'),[{opacity:0,transform:'rotate(var(--stamp-angle,-13deg)) scale(.86)'},{opacity:1,transform:'rotate(var(--stamp-angle,-13deg)) scale(1)'}],{duration:1100,easing:ease});
   play(stageAnimations,poster.querySelector('.dock .progress'),[{filter:'brightness(1.6)'},{filter:'none'}],{duration:700});
  }
  lastStage=i;
 }

 // Each character is its own span so the title can rise one glyph at a time.
 function title(node,value){
  node.setAttribute('aria-label',value);
  const chars=Array.from(value);
  node.replaceChildren(...chars.map((c,k)=>{const s=document.createElement('span');s.className='ch';s.setAttribute('aria-hidden','true');s.style.setProperty('--k',k);s.textContent=c;return s;}));
 }

 function enter(){
  const chars=$('title').querySelectorAll('.ch');
  chars.forEach((c,k)=>play(stageAnimations,c,[{transform:'translateY(.62em) rotate(4deg)',opacity:0},{transform:'none',opacity:1}],{duration:760,delay:80+k*55,easing:ease,fill:'backwards'}));
  for(const [k,el] of [$('num').parentElement,$('period')].entries())play(stageAnimations,el,[{opacity:0,transform:'translateX(-14px)'},{opacity:1,transform:'none'}],{duration:620,delay:k*70,easing:ease,fill:'backwards'});
  play(stageAnimations,$('head').querySelector('.rule'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:900,delay:120,easing:ease,fill:'backwards'});
 }

 function beat(j,total,motion){
  stop(cueAnimations);
  const box=$('beat-ix');box.replaceChildren();
  const dots=document.createElement('span');dots.className='dots';
  for(let k=0;k<total;k++){const d=document.createElement('i');if(k===j)d.className='on';dots.append(d);}
  const label=document.createElement('span');label.textContent='第 '+(j+1)+' 拍';
  const of=document.createElement('span');of.className='of';of.textContent='共 '+total+' 拍';
  box.append(dots,label,of);
  if(motion)for(const [k,el] of [$('cue-title'),$('cue-copy')].entries())play(cueAnimations,el,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:560,delay:k*60,easing:ease,fill:'backwards'});
 }

 // Opening screen. Its button is a real user gesture, so it also unlocks audio on phones.
 const intro=$('intro');
 let seen=false;try{seen=sessionStorage.getItem('atlas-intro')==='1';}catch{}
 function closeIntro(wantSound){
  if(intro.hidden||intro.dataset.leaving)return;
  try{sessionStorage.setItem('atlas-intro','1');}catch{}
  const playing=sound.dataset.state==='playing';
  if(wantSound===true&&!playing)sound.click();
  if(wantSound===false&&playing)sound.click();
  intro.dataset.leaving='true';
  const done=()=>{intro.hidden=true;delete intro.dataset.leaving;document.documentElement.classList.remove('intro-open');};
  if(reduced())done();
  else intro.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:900,easing:'cubic-bezier(.7,0,.2,1)'}).finished.then(done,done);
 }
 if(!seen){
  intro.hidden=false;document.documentElement.classList.add('intro-open');
  $('intro-start').onclick=()=>closeIntro(true);
  $('intro-quiet').onclick=()=>closeIntro(false);
  addEventListener('keydown',e=>{if(!intro.hidden&&(e.key==='Enter'||e.key===' ')){e.preventDefault();closeIntro(true);}else if(!intro.hidden&&e.key==='Escape')closeIntro(false);});
  requestAnimationFrame(()=>$('intro-start').focus({preventScroll:true}));
 }

 return {stage,title,enter,beat};
}
