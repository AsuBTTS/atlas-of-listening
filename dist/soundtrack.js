const C='https://commons.wikimedia.org/wiki/File:';
const rights={
 zero:['CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 pd:['公有领域','https://creativecommons.org/publicdomain/mark/1.0/'],
 by:['CC BY 3.0','https://creativecommons.org/licenses/by/3.0/'],
 sa:['CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/'],
 oal:['EFF Open Audio License v1','https://www.eff.org/eff-open-audio-license-v1.0']
};
const tracks=[
 ['格里高利圣咏《末日经》','Membeth','Dies.irae.ogg','pd'],
 ['帕莱斯特里纳《马切洛教皇弥撒》· 荣耀经','European Archive Music / Musopen','Missa_Papae_Marcelli_-_II._Gloria.flac','zero'],
 ['亨德尔《示巴女王驾到》','Advent Chamber Orchestra（双簧管：Humbert Lucarelli、Edino Biaggi）','Handel_-_Arrival_of_the_Queen_of_Sheba.ogg','sa'],
 ['贝多芬《第五交响曲》· 第一乐章','Fulda Symphonic Orchestra / Simon Schindler','Ludwig_van_Beethoven_-_Symphonie_5_c-moll_-_1._Allegro_con_brio.ogg','oal'],
 ['肖邦《降 E 大调夜曲》Op. 9 No. 2','Membeth，钢琴','Chopin.Nocturne.Es-Dur.opus.9.2.ogg','zero'],
 ['德彪西《月光》','Laurens Goedhart，钢琴','Clair_de_lune_(Claude_Debussy)_Suite_bergamasque.ogg','by']
];
const get=id=>document.getElementById(id);
export function soundtrack(){
 const audio=get('chapter-audio'),button=get('sound-play'),status=get('sound-status');
 let pausedByVisitor=false,pending=false,sequence=0,epoch=0,trackName='',mediaURL='',fetching=null;
 const buffers=new Map();
 function load(era){
  if(!buffers.has(era)){
   const promise=fetch('music/'+era+'.mp3?v=7',{credentials:'same-origin'})
    .then(response=>{
     if(!response.ok||!response.headers.get('Content-Type')?.toLowerCase().startsWith('audio/'))
       throw Error('无法读取录音');
     return response.blob();
    }).then(blob=>URL.createObjectURL(blob)).catch(e=>{buffers.delete(era);throw e;});
   buffers.set(era,promise);
  }
  return buffers.get(era);
 }
 function update(mode){
  button.textContent=({playing:'暂停音乐',ended:'重播音乐',loading:'音乐加载中'})[mode]||'播放音乐';
  button.dataset.state=mode;
  button.setAttribute('aria-label',button.textContent+(trackName?'：'+trackName:''));
  status.textContent=({playing:'正在播放',blocked:'浏览器需要你点一次右上角「播放音乐」。',paused:'已暂停',ended:'片段已播完',error:'录音没能播放。可重试，或用手机浏览器打开本站。',loading:'正在读取录音…'})[mode]||'';
 }
 function play(){
  if(!mediaURL){fetching?.catch(()=>{});return;}
  const version=++sequence;
  pending=false;
  audio.muted=false;audio.volume=1;
  audio.play().then(()=>{if(version===sequence&&!audio.paused)update('playing')}).catch(e=>{
   if(version!==sequence)return;
   if(e.name==='NotAllowedError'){pending=true;update('blocked');}
   else if(e.name!=='AbortError')update('error');
  });
 }
 audio.addEventListener('playing',()=>{if(!audio.paused)update('playing')});
 audio.addEventListener('ended',()=>update('ended'));
 audio.addEventListener('error',()=>{if(audio.getAttribute('src')&&audio.error){pending=false;update('error')}});
 button.addEventListener('click',()=>{
  if(!audio.paused){
   sequence++;pending=false;pausedByVisitor=true;audio.pause();update('paused');
  } else {
   pausedByVisitor=false;
   if(mediaURL){if(audio.error)audio.load();play();}
   else if(button.dataset.state==='error')request(currentEra);
  }
 });
 document.addEventListener('click',e=>{
  if(!pending||pausedByVisitor||e.target.closest('#chapters,#sound-play,#next'))return;
  play();
 },{capture:true});
 let currentEra='';
 function request(era){
  const round=++epoch;sequence++;currentEra=era;
  audio.pause();audio.removeAttribute('src');audio.load();mediaURL='';pending=false;
  update(pausedByVisitor?'paused':'loading');
  fetching=load(era).then(url=>{
   if(round!==epoch)return;
   mediaURL=url;audio.src=url;
   if(!pausedByVisitor)play();
  }).catch(()=>{if(round===epoch)update('error')});
 }
 return function setTrack(i,era){
  const [name,performer,file,kind]=tracks[i], [license,terms]=rights[kind];
  trackName=name;get('sound-title').textContent=name;
  get('sound-artist').textContent=performer+' · 节选（调整音量和淡入淡出）';
  get('sound-source').href=C+encodeURIComponent(file);get('sound-license').href=terms;get('sound-license').textContent=license;
  request(era);
 };
}
