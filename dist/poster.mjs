import {movements as allPanels,eras,creatorNames} from './movements.mjs?v=27';
import {setupChrome} from './chrome.mjs?v=22';
import {plate} from './plates.mjs?v=21';
import {master,media,film} from './recordings.mjs?v=27';
import {fitRelief} from './layout.mjs?v=12';
import {createFloat} from './poster-space.mjs?v=22';
import portraitManifest from './portrait-manifest.mjs?v=27';
import {listeningTimeline,trackDestination} from './listening-nav.mjs?v=22';
import {listeningNote} from './listen-notes.mjs?v=26';
import {createStageWarmup} from './warmup.mjs?v=22';

// Native recordings and authorised embedded players share the main playlist.
const panels=allPanels.map(panel=>{
 const works=panel.works.filter(w=>master(w[2])||film(w[2]));
 const references=panel.works.filter(w=>!master(w[2])&&!film(w[2]));
 return {...panel,works,references};
}).filter(p=>p.works.length);
const $=id=>document.getElementById(id), post=$('poster'), ink=$('ink'), controls=$('spacer');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let motion=!reduced.matches, stage=-1, step=1, field=null, currentWork=-1, portraitID='', frame=0, tickMark=-1;
const folk=new Map(portraitManifest.map(p=>[p.id,p]));
let float;
const chrome=setupChrome({poster:post,field:$('field'),reduced:()=>!motion,play:()=>sound.start(),quiet:()=>sound.quiet()});
let continuous=false, queueStage=-1, movieSequence=0, ytAPI=null, ytCurrent=null;
const sound=media({audio:$('audio'),button:$('sound-play'),ended:()=>advanceTrack(),external:()=>{const w=field?.works[currentWork],movie=w&&film(w[2]);if(movie){openPerformance(w,movie);return true;}if(!w||!hasClip(w))openListening(false);return false;},state(copy,mode){
 $('audio-status').textContent=copy;
 $('sound-play').textContent=({playing:'暂停音乐',ended:'重播音乐',external:'听录音',loading:'载入音乐…',error:'重试播放'})[mode]||'播放音乐';
}});
try{float=createFloat($('relief'));}catch{$('relief').dataset.renderer='svg-fallback';}
function syncMotion(){post.dataset.motion=motion?'on':'off';$('motion').textContent=motion?'暂停动效':'开启动效';$('motion').setAttribute('aria-pressed',String(!motion));float?.pause(!motion);}
$('motion').onclick=()=>{motion=!motion;syncMotion()};
reduced.addEventListener('change',e=>{motion=!e.matches;syncMotion()});
syncMotion();

let layoutRAF=0;
const relief=$('relief'), fieldElement=$('field'), poseCSS=['left','top','width','height'];
function reflowRelief(){
 layoutRAF=0;
 for(const k of poseCSS)relief.style.removeProperty(k);
 relief.removeAttribute('data-tight');
 const b=fieldElement.getBoundingClientRect();
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left-b.left,y:r.top-b.top,width:r.width,height:r.height};};
 const face=$('face'), blockers=[$('head'),fieldElement.querySelector('.cue'),...(face.hidden?[]:[face]),...($('chorus-art').hidden?[]:[$('chorus-art')])].map(rect);
 const safe=fitRelief(b,rect(relief),blockers);
 if(!safe){relief.dataset.tight='true';return;}
 for(const [i,value] of [safe.x,safe.y,safe.width,safe.height].entries())relief.style[poseCSS[i]]=value+'px';
}
function queueLayout(){if(!layoutRAF)layoutRAF=requestAnimationFrame(reflowRelief);}
const boxWatch=new ResizeObserver(queueLayout);
for(const box of [fieldElement,$('face'),$('head'),fieldElement.querySelector('.cue')])boxWatch.observe(box);
document.fonts?.ready?.then(queueLayout);
const timeline=listeningTimeline(panels), {events,offsets}=timeline;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const closestHash=()=>{
 const h=location.hash.slice(1);
 const i=panels.findIndex(p=>p.id===h);
 return Math.max(0,i);
};
const nm=id=>folk.get(id)?.name||creatorNames[id]||({machaut:'马肖',josquin:'若斯坎',gesualdo:'杰苏阿尔多',bach:'巴赫',handel:'亨德尔',beethoven:'贝多芬',mozart:'莫扎特',haydn:'海顿',chopin:'肖邦',mahler:'马勒',boulez:'布列兹',messiaen:'梅西安',ligeti:'利盖蒂',reich:'史蒂夫·赖希',glass:'菲利普·格拉斯',grisey:'格里塞',cage:'凯奇'}[id]||id);
const text=(node,value)=>{if(node.textContent!==value)node.textContent=value;};
function link(label,url){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;return a;}
function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b;}
function hasClip(w){return master(w[2]);}
function website(w){return typeof w[2]==='string'&&w[2].startsWith('https:')?w[2]:null;}
const face=$('face'), faceName=$('face-name'), faceAttribution=$('face-attribution'), progressNode=post.querySelector('.dock .progress');
const portraitPath=id=>{
 const p=folk.get(id);
 return p?(p.asset||'portraits/'+id+'.'+(p.format==='svg'?'svg':'webp')+'?v='+(p.cacheVersion??12)):null;
};
const workFace=(p,w)=>w&&w[0]!=='chant'?w[0]:p.face;
const warmup=createStageWarmup({
 panels,faceForWork:(p,i)=>p.works[i]&&workFace(p,p.works[i]),portraitPath,
 art(p){const svg=document.createElementNS(ink.namespaceURI,'svg');svg.innerHTML=plate(p.plate);return svg;},
 warm3D:p=>float?.prepare(p),retain3D:ids=>float?.retain(ids),
});
let faceSequence=0, faceMotion;
function renderFace(id){
 if(portraitID===id&&face.dataset.state)return;
 portraitID=id;const p=folk.get(id), seq=++faceSequence;
 faceMotion?.cancel();
 // Disconnect the old image before changing the caption or chapter.
 face.querySelector('img')?.remove();
 face.hidden=!p;
 faceAttribution.hidden=!p?.inlineCredit;
 text(faceAttribution,p?.inlineCredit?p.artist:'');
 if(!p){delete face.dataset.person;delete face.dataset.format;delete face.dataset.state;return;}
 face.dataset.person=id;face.dataset.format=p.format==='svg'?'svg':'webp';
 face.dataset.state='loading';
 face.setAttribute('aria-label','查看'+p.name+'的肖像和曲目');
 text(faceName,p.name+' · '+p.life);
 const entry=warmup.portrait(id,true);
 const commit=img=>{
  if(seq!==faceSequence)return;
  if(!img){face.hidden=true;delete face.dataset.state;queueLayout();return;}
  face.prepend(img);
  face.dataset.state='ready';
  if(motion)faceMotion=img.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
 };
 if(entry?.ready)commit(entry.img);
 else entry?.promise.then(commit);
}
function selectTrack(i,explicitPlay=false){
 const w=field?.works[i];if(!w)return;
 if(currentWork!==i)closeFilm();
 currentWork=i;
 const chorus=w[2]==='beethoven9-choral';
 if($('chorus-art').hidden===chorus){$('chorus-art').hidden=!chorus;queueLayout();}
 renderFace(workFace(field,w));
 warmup.window(stage,portraitID,currentWork);
 const m=hasClip(w);text($('now-title'),nm(w[0])+' · '+w[1]);sound.select(m,!explicitPlay);
 if(!m&&film(w[2])){
  $('sound-play').textContent='播放录音';text($('audio-status'),'点一下，用站内播放器打开录音');
  if(explicitPlay)openPerformance(w,film(w[2]));
 }
 const [title,copy]=listeningNote(field,w);
 text($('cue-title'),title);text($('cue-copy'),copy);
 chrome.track(i,field.works.length,motion);
 syncDock(offsets[stage]+i);
 if($('listening').open)paintListening();
}
function paintListening(){
 const host=$('work-list');host.replaceChildren();
 for(const [i,w] of field.works.entries()){
  const row=document.createElement('div');row.className='work';
  const chip=button('',()=>{
   $('listening').close();
   go(offsets[stage]+i,true);
  });
  chip.setAttribute('aria-current',String(i===currentWork));
  const name=document.createElement('span');name.textContent=nm(w[0])+' · '+w[1];
  const label=document.createElement('small');label.textContent=hasClip(w)?(hasClip(w).remote?hasClip(w).license:'站内听录音'):film(w[2])?'在站内播放器收听':'切换作曲家';
  chip.append(name,label);row.append(chip);
  const dest=hasClip(w)?.source||film(w[2])?.source||website(w);
  if(dest)row.append(link(hasClip(w)||film(w[2])?'演出来源':'打开来源',dest));
  else row.append(link('找演出录音','https://www.youtube.com/results?search_query='+encodeURIComponent(nm(w[0])+' '+w[1])));
  host.append(row);
 }
 const notes=$('listening-references'), list=$('listening-reference-list');
 list.replaceChildren();notes.hidden=!field.references.length;notes.open=false;
 for(const w of field.references){
  const f=film(w[2]), source=f?.source||website(w);
  if(source){const item=document.createElement('li');item.append(link(nm(w[0])+' · '+w[1],source));list.append(item);}
 }
 const w=field.works[currentWork], clip=w&&hasClip(w), credit=$('audio-credit');credit.replaceChildren();
 if(clip){
  credit.append(clip.performer+(clip.remote?' · ':' · 音频转码，部分为节选 · '),link(clip.license,clip.terms));
  const alt=film(w[2]);
  if(alt)credit.append(' · ',button('站内备选录音',()=>{$('listening').close();openPerformance(w,alt);}));
  if(w[2]==='beethoven9-choral')credit.append(' · ',link('滕斯泰特版 · 伦敦爱乐唱片', 'https://lpo.org.uk/recording/beethoven-symphony-no-9/'));
 }
 else if(w&&film(w[2]))credit.append(film(w[2]).performer+' · ',link('原始演出',film(w[2]).source));
 else credit.textContent='这首没有站内录音。可以打开曲目右侧的来源。';
 const face=$('portrait-credit'), f=folk.get(portraitID);face.replaceChildren();
 if(f){face.append('肖像：'+f.name+' · '+f.artist+(f.illustration?'（'+f.illustration+'）':f.format==='svg'?'（据原照重新构图、绘制为 SVG）':'')+' · ');if(f.terms)face.append(link(f.license,f.terms),' · ');face.append(link(f.terms?'原始资料':f.license+' · 资料来源',f.source));}
}
function setContinuous(on){
 continuous=on;queueStage=on?stage:-1;
 $('queue-stop').hidden=!on;
 $('play-all').textContent=on?'取消连播':'从头连播本幕';
 $('play-all').setAttribute('aria-pressed',String(on));
}
function startTrack(i){
 const w=field.works[i];if(!w)return;
 go(offsets[stage]+i,true);
}
function closeFilm(){
 const d=$('performance');
 if(d.open)d.close();
 clearFilm();
}
function advanceTrack(){
 if(!continuous||queueStage!==stage)return;
 const i=currentWork+1;
 if(i>=field.works.length){setContinuous(false);text($('audio-status'),'本幕曲目已播完');return;}
 closeFilm();startTrack(i);
}
function loadYouTube(){
 if(window.YT?.Player)return Promise.resolve(window.YT);
 if(ytAPI)return ytAPI;
 ytAPI=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';
  window.onYouTubeIframeAPIReady=()=>resolve(window.YT);
  script.onerror=()=>{ytAPI=null;script.remove();reject(Error('YouTube API unavailable'));};
  document.head.append(script);
 });
 return ytAPI;
}
function clearFilm(){
 movieSequence++;
 if(ytCurrent){try{ytCurrent.destroy();}catch{}ytCurrent=null;}
 $('performance-player').replaceChildren();
}
function openPerformance(work,movie){
 const dialog=$('performance'),player=$('performance-player'), f=document.createElement('iframe');
 clearFilm();
 const seq=movieSequence;
 text($('performance-title'),nm(work[0])+' · '+work[1]);
 $('performance-credit').replaceChildren(movie.performer+' · ',link('如果不能播放，在原站打开',movie.source));
 f.id='performance-embed-'+seq;f.title=work[1]+'的录音';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 f.referrerPolicy='strict-origin-when-cross-origin';
 $('audio').pause();
 f.src=movie.url||'https://www.youtube-nocookie.com/embed/'+movie.id+'?autoplay=1&rel=0&enablejsapi=1&origin='+encodeURIComponent(location.origin)+(movie.start?'&start='+movie.start:'');
 f.setAttribute('allowfullscreen','');player.replaceChildren(f);if(!dialog.open)dialog.showModal();
 if(continuous&&movie.id)loadYouTube().then(YT=>{
  if(seq!==movieSequence||!dialog.open)return;
  ytCurrent=new YT.Player(f,{events:{onStateChange:event=>{
   if(seq===movieSequence&&event.data===YT.PlayerState.ENDED)advanceTrack();
  },onError:()=>{if(seq===movieSequence)$('performance-credit').prepend('播放器在当前网络或地区不可用。');}}});
 }).catch(()=>{});
}
$('performance').addEventListener('close',()=>{if(!$('performance').open&&$('performance-player').childElementCount){clearFilm();setContinuous(false);}});
$('play-all').onclick=()=>{
 if(continuous){setContinuous(false);return;}
 setContinuous(true);$('listening').close();startTrack(0);
};
$('queue-stop').onclick=()=>setContinuous(false);
$('recording-next').onclick=()=>{
 if(!continuous){closeFilm();return;}
 if(currentWork+1>=field.works.length){closeFilm();setContinuous(false);return;}
 advanceTrack();
};
function openListening(focusPortrait){
 if(!field)return;
 if(focusPortrait)$('listening-title').textContent=nm(portraitID)+'与本幕曲目';
 else $('listening-title').textContent='本幕曲目';
 paintListening();
 if(!$('listening').open)$('listening').showModal();
}
$('listen-open').onclick=()=>openListening(false);$('face').onclick=()=>openListening(true);
for(const dlg of document.querySelectorAll('dialog')){
 dlg.querySelector('[data-close]').onclick=()=>dlg.close();
 dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();}});
}
function renderStage(i){
 if(stage!==i){if(continuous)setContinuous(false);closeFilm();}
 stage=i;field=panels[i];const [bg,fg,accent,second]=field.colors;
 post.dataset.plate=field.plate;post.dataset.era=String(field.era);post.dataset.chapter=field.id;
 for(const [key,val] of Object.entries({paper:bg,'ink-color':fg,accent,second,fx:field.pose[0]+'%',fy:field.pose[1]+'%',fw:field.pose[2]+'%',fh:field.pose[3]+'%'}))post.style.setProperty('--'+key,val);
 for(const [key,val] of Object.entries({paper:bg,'ink-color':fg,accent,second}))document.documentElement.style.setProperty('--'+key,val);
 chrome.stage(i,panels.length,field,eras[field.era],motion);
 text($('stamp'),field.mark);text($('code'),field.tag);text($('period'),field.id==='coda'?field.period:eras[field.era]+' · '+field.period);chrome.title($('title'),field.title);
 ink.replaceChildren(...warmup.art(field).cloneNode(true).childNodes);
 if(motion)chrome.enter();
 for(const [j,b] of Array.from($('rail').children).entries())b.setAttribute('aria-current',String(j===field.era));
 float?.show(field,!motion);queueLayout();
 currentWork=-1;
 if(panels[stage-1]&&!$('index').open)history.replaceState(null,'','#'+field.id);
 else if(location.hash&&location.hash!=='#'+field.id)history.replaceState(null,'','#'+field.id);
}
function syncDock(index){
 const ahead=trackDestination(timeline,index,1),behind=trackDestination(timeline,index,-1);
 const next=$('next'),back=$('back');
 text(next,ahead.kind==='track'?'下一首':ahead.kind==='restart'?'从头再听':'下一幕');
 text(back,behind?.kind==='chapter'?'上一幕':'上一首');
 back.disabled=!behind;
 const label=(where,el)=>{
  const w=where&&panels[where.stage].works[where.work];
  el.setAttribute('aria-label',el.textContent+(w?'：'+nm(w[0])+' · '+w[1]:''));
 };
 label(ahead,next);label(behind,back);
 post.dataset.work=String(currentWork+1);
 post.dataset.workCount=String(field.works.length);
}
function navigateTrack(delta){
 const dest=trackDestination(timeline,tickMark,delta);if(dest)go(dest.index);
}
let lastFlow='';
function readScroll(forced,explicitPlay=false){
 frame=0;const u=clamp(window.scrollY/step,0,events.length-1);
 const ix=forced??clamp(Math.floor(u+.32),0,events.length-1), {stage:i,work}=events[ix];
 if(i!==stage)renderStage(i);
 if(currentWork!==work)selectTrack(work,explicitPlay);
 else if(explicitPlay)sound.start();
 const trackPosition=forced===undefined?u-offsets[i]:work;
 const amount=clamp(.12+.82*trackPosition/Math.max(1,field.works.length-1),.06,.99);
 const flow=amount.toFixed(3);
 if(flow!==lastFlow){lastFlow=flow;ink.style.setProperty('--flow',flow);relief.style.setProperty('--flow',flow);float?.input(amount);}
 if(tickMark!==ix){tickMark=ix;post.dataset.step=String(ix);progressNode.style.setProperty('--progress',(events.length>1?ix/(events.length-1):1).toFixed(4));}
}
function queue(){if(!frame)frame=requestAnimationFrame(()=>readScroll())}
window.addEventListener('scroll',queue,{passive:true});
function go(ix,explicitPlay=false){
 const cell=clamp(ix,0,events.length-1);
 scrollTo({top:cell*step,behavior:'instant'});
 if(frame){cancelAnimationFrame(frame);frame=0;}
 readScroll(cell,explicitPlay);
}
function size(){
 const keep=tickMark<0?offsets[closestHash()]:tickMark;
 step=Math.max(165,Math.round(post.getBoundingClientRect().height*.40));
 controls.style.height=((events.length-1)*step+4)+'px';go(keep);
}
let viewportWidth=innerWidth,viewportHeight=innerHeight;
window.addEventListener('resize',()=>{if(Math.abs(innerWidth-viewportWidth)>12||Math.abs(innerHeight-viewportHeight)>95){viewportWidth=innerWidth;viewportHeight=innerHeight;size();}});
window.addEventListener('hashchange',()=>go(offsets[closestHash()]));
$('back').onclick=()=>navigateTrack(-1);$('next').onclick=()=>navigateTrack(1);
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||e.target.closest('button,a,input'))return;
 if(e.key==='ArrowRight'||e.code==='Space'){e.preventDefault();navigateTrack(1);}
 if(e.key==='ArrowLeft'){e.preventDefault();navigateTrack(-1);}
});
eras.forEach((era,i)=>{$('rail').append(button(era,()=>go(offsets[panels.findIndex(p=>p.era===i)])));});
panels.forEach((p,i)=>{
 const n=button('',()=>{$('index').close();go(offsets[i])}), title=document.createElement('b'),period=document.createElement('small');
 const no=document.createElement('span');no.className='no';no.textContent=String(i+1).padStart(2,'0');
 title.textContent=p.title;period.textContent=eras[p.era]+' · '+p.period;n.append(no,title,period);n.style.setProperty('--c',p.colors[2]);$('chapter-list').append(n);
});
$('index-open').onclick=()=>$('index').showModal();
size();
