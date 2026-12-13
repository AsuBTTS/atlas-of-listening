import {makeRelief} from './relief.js?v=6';
import {portraitsByEra,listening} from './composers.js';
import {soundtrack} from './soundtrack.js?v=7';
const $=id=>document.getElementById(id);
const textBlocks=[
 ['medieval','中世纪','MONOPHONY / POLYPHONY','约 800–1400','光从一条线开始','圣咏只有一条旋律，但可以由许多人同唱。当第二条声部出现，声音便开始在纸面上交错。','尖拱 · 彩饰手稿 · 线谱','#ead8b2','#92572e','持续音上的圣咏',
  [['纽姆记谱','最初的记号提醒唱者旋律怎么走，并不总写明准确音高。'],['圣母院复调','听佩罗坦：把原来的圣咏音拉长，其他声部就在上方移动。']]],
 ['renaissance','文艺复兴','IMITATION / PERSPECTIVE','约 1400–1600','像拱券那样接话','同一段旋律由几个声部错开唱出，像一排拱券沿透视线后退。到杰苏阿尔多，和声又会为了一个词突然变色。','透视线 · 石拱 · 青铜浑仪','#ecd3b5','#944d38','同一个动机，三次进入',
  [['若斯坎的模仿','先听每次由谁唱出开头，再听各条线何时合到一起。'],['晚期牧歌','杰苏阿尔多用半音的突转改变歌词的光线；这与整齐的模仿不是一回事。']]],
 ['baroque','巴洛克','BASSO CONTINUO / CONTRAST','约 1600–1750','低音下沉，舞台亮起','通奏低音铺好和声地板，歌剧让人声承担叙事。独奏与合奏轮流走到灯光里。','卷纹 · 明暗法 · 起伏谱线','#422831','#efbb8e','四段低音循环',
  [['通奏低音','演奏者既看到写下的低音，也可以根据数字或风格在它上面补出和声。'],['全奏的回归','听维瓦尔第《四季·春》第一乐章。每次全奏回来，像是舞台换景的路标。']]],
 ['classical','古典主义','THEME / RETURN','约 1750–1820','对称里藏着一个停顿','从海顿到贝多芬，主题的对比和回归变得可辨。形式设定预期，作曲家也会故意让你猜错。','柱式比例 · 线描檐口 · 四声部','#e1e6d9','#52736d','加入一拍假结尾',
  [['海顿的玩笑','弦乐四重奏 Op.33 No.2 终乐章的停顿，让你总以为它已经结束。'],['贝多芬的扩张','《英雄》的第一乐章把冲突维持得更久。回归的分量因此不同。']]],
 ['romantic','浪漫主义','MEMORY / THE SUBLIME','约 1810–1900','主题是会走远的','钢琴一件乐器也能讲很长的故事。乐队变大之后，作曲家还可以让同一个主题以另一种配器回来。','暮色 · 远山剪影 · 雾中谱线','#e8d8dd','#87536b','同一个主题的两次出现',
  [['肖邦的叙事','听《第一叙事曲》里主题何时回来。它不是从原地重新开始，而是带回了途中积累的张力。'],['马勒的记忆','《第一》的葬礼把儿歌改成小调；《第九》的结尾几乎只剩呼吸与停顿。']]],
 ['modern','现代与当代','SPECTRUM / PROCESS','约 1890–至今','声音本身开始变形','现代音乐不是一个流派。从达姆施塔特的参数组织，到格里塞的泛音、赖希的相位，再到利盖蒂的音云，改变的是不同东西。','几何网格 · 音谱柱 · 非同步脉冲','#1d343b','#78bfb2','让两个同样的音型错开',
  [['达姆施塔特','战后暑期班既有布列兹的序列和诺诺的戏剧，也有凯奇带来的机遇，并不是一份共同的风格宣言。'],['频谱主义','听格里塞《Partiels》：从长号低音里提取泛音，再让不同乐器把它们合成一种新音色。'],['极简主义','赖希把相同音型逐渐错开；格拉斯常让音型增减。两种重复不是同一回事。'],['梅西安与利盖蒂','《鸟鸣集》把湿地的日出、鸟与黑夜放进钢琴。利盖蒂让能数清的拍点融成音云。']]]
];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduce.matches, layer=null, active=0, portraits=[], shown=null;
const setTrack=soundtrack();
try{layer=makeRelief($('relief'));}catch{$('relief').dataset.renderer='fallback';}
function b(txt,cb,host,cls){const n=document.createElement('button');n.type='button';if(cls)n.className=cls;n.textContent=txt;n.onclick=cb;host.append(n);return n;}
function syncMotion(){$('motion').textContent=paused?'继续动效':'暂停动效';$('motion').setAttribute('aria-pressed',String(paused));layer?.pause(paused);if(paused)settle();}
$('motion').onclick=()=>{paused=!paused;syncMotion()};reduce.addEventListener('change',e=>{paused=e.matches;syncMotion()});
const dialog=$('portrait-pop');
function resetPortrait(){shown=null;for(const p of $('face-cards').children)p.setAttribute('aria-expanded','false');}
function closePortrait(){if(dialog.open)dialog.close();resetPortrait();}
$('portrait-close').onclick=closePortrait;
dialog.addEventListener('close',resetPortrait);
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePortrait();}});
function showPortrait(p,from){
 if(shown===p.id&&dialog.open){closePortrait();return}
 const [piece,note]=listening[p.id]||['',''];
 shown=p.id;const holder=$('portrait-content');holder.replaceChildren();
 const image=document.createElement('img');image.src='portraits/'+p.id+'.webp';image.alt=p.name+'肖像';
 const copy=document.createElement('div');
 const title=document.createElement('h2');title.id='portrait-title';title.textContent=p.name;
 const dates=document.createElement('p');dates.className='dates';dates.textContent=p.life;
 const work=document.createElement('h3');work.textContent=piece;
 const detail=document.createElement('p');detail.textContent=note;
 const link=document.createElement('a');link.href=p.source;link.target='_blank';link.rel='noopener noreferrer';link.textContent=p.artist+' · '+p.license+' · 肖像来源';
 copy.append(dates,title,work,detail,link);holder.append(image,copy);
 for(const n of $('face-cards').children)n.setAttribute('aria-expanded',String(n===from));
 if(!dialog.open)dialog.showModal();
}
const arrangement=[
 ['machaut'],['josquin','gesualdo'],['bach','handel'],['mozart','haydn','beethoven'],
 ['mahler','chopin'],['ligeti','messiaen','boulez','grisey','glass','reich']
];
function paintPortraits(){
 const dom=$('face-cards');dom.replaceChildren();
 for(const [slot,id] of (arrangement[active]||portraitsByEra[active]).entries()){
  const p=portraits.find(x=>x.id===id);if(!p)continue;
  const btn=b('',()=>showPortrait(p,btn),dom,'person');
  btn.dataset.slot=String(slot);btn.dataset.person=id;btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-label','打开档案肖像：'+p.name);
  const pic=document.createElement('img');pic.src='portraits/'+p.id+'.webp';pic.alt='';pic.draggable=false;
  const n=document.createElement('b');n.textContent=p.name;btn.append(pic,n);
 }
 paintSpaces();
}
// In the shared composition, leave small pockets of real negative space around the faces.
const faceWindows={
 machaut:[.58,.57,.29,.23],josquin:[.55,.48,.32,.36],gesualdo:[.52,.39,.31,.32],
 bach:[.46,.28,.29,.27],handel:[.51,.34,.29,.28],
 mozart:[.55,.40,.29,.29],haydn:[.45,.36,.30,.30],beethoven:[.54,.38,.30,.30],
 mahler:[.53,.28,.33,.28],chopin:[.52,.39,.30,.30],
 ligeti:[.51,.47,.35,.37],messiaen:[.54,.45,.34,.35],
 boulez:[.52,.39,.32,.35],grisey:[.50,.40,.31,.34],
 glass:[.50,.36,.30,.34],reich:[.35,.43,.34,.27]
};
function paintSpaces(){
 const art=$('relief'),bounds=art.getBoundingClientRect();
 if(!bounds.width||!bounds.height)return;
 const windows=[...$('face-cards').children].map(p=>{
  const [x,y,rx,ry]=faceWindows[p.dataset.person]||[.5,.42,.32,.34];const r=p.getBoundingClientRect();
  return 'radial-gradient(ellipse '+Math.round(r.width*rx)+'px '+Math.round(r.height*ry)+'px at '+Math.round(r.left-bounds.left+r.width*x)+'px '+Math.round(r.top-bounds.top+r.height*y)+'px,transparent 44%,#000 97%)';
 });
 for(const name of ['relief','score-veil']){
  const el=name==='relief'?art:document.querySelector('.score-veil');
  el.style.setProperty('--face-windows',windows.length?', '+windows.join(', '):'');
 }
}
new ResizeObserver(paintSpaces).observe($('face-cards'));

const board=$('spread');
function settle(){board.style.setProperty('--px','0px');board.style.setProperty('--py','0px');}
board.addEventListener('pointermove',e=>{
 if(paused||e.pointerType==='touch')return;
 const r=board.getBoundingClientRect();
 board.style.setProperty('--px',((e.clientX-r.left)/r.width*2-1)*11+'px');
 board.style.setProperty('--py',((e.clientY-r.top)/r.height*2-1)*8+'px');
});
board.addEventListener('pointerleave',settle);
function change(i,hash){
 active=(i+6)%6;closePortrait();settle();
 const [id,name,code,years,strap,lead,art,bg,ink,sound,topics]=textBlocks[active];
 document.body.style.setProperty('--chapter',bg);document.body.style.setProperty('--accent',ink);
 $('spread').dataset.theme=String(active);$('spread').setAttribute('aria-labelledby','edition-era-'+active);$('chapter-mark').textContent=years+'  /  '+code;
 $('chapter-title').textContent=name;$('chapter-strap').textContent=strap;$('chapter-lead').textContent=lead;$('art-caption').textContent=art;
 setTrack(active,id);$('topic-answer').hidden=true;
 for(const [j,e] of [...$('chapters').children].entries()){e.setAttribute('aria-selected',String(j===active));e.tabIndex=j===active?0:-1;}
 const host=$('topic-buttons');host.replaceChildren();
 for(const [name,copy] of topics){
  const n=b(name,()=>{
   let wasOpen=n.getAttribute('aria-pressed')==='true';
   for(const e of host.children)e.setAttribute('aria-pressed','false');
   $('topic-answer').hidden=wasOpen;n.setAttribute('aria-pressed',String(!wasOpen));
   $('topic-answer').textContent=copy;
  },host);n.setAttribute('aria-pressed','false');
 }
 if(hash)history.replaceState(null,'','#'+id);
 paintPortraits();layer?.switchTo(active);
}
const hashIndex=()=>{const i=textBlocks.findIndex(t=>t[0]===location.hash.slice(1));return Math.max(0,i)};
textBlocks.forEach((x,i)=>{
 const n=b('',()=>change(i,true),$('chapters'),'era');n.setAttribute('role','tab');n.setAttribute('aria-controls','spread');
 n.id='edition-era-'+i;n.textContent=x[1];
 n.onkeydown=e=>{let to=i;if(e.key==='ArrowRight')to=(i+1)%6;else if(e.key==='ArrowLeft')to=(i+5)%6;else return;e.preventDefault();change(to,true);$('chapters').children[to].focus();};
});
$('chapters').setAttribute('role','tablist');window.addEventListener('hashchange',()=>change(hashIndex(),false));
$('next').onclick=()=>{change(active+1,true);document.querySelector('header').scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});};
change(hashIndex(),false);syncMotion();
fetch('portraits.json').then(r=>r.ok?r.json():Promise.reject()).then(data=>{portraits=data;paintPortraits()}).catch(()=>{$('face-flag').textContent='肖像档案暂未加载'});
