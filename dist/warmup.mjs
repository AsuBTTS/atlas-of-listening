// Prepare only nearby chapters: skip distant assets and cap concurrent background decodes.
const idle=(work)=>typeof requestIdleCallback==='function'
 ?requestIdleCallback(work,{timeout:260})
 :setTimeout(work,40);
export {idle};

export function createStageWarmup({panels,faceForBeat,faceForWork,portraitPath,art:makeArt,warm3D,retain3D}){
 const portraits=new Map(), plates=new Map();
 let desired=[], nearby=[], busy=0, queued=false, lastKey='';
 function portrait(id,urgent=false){
  const src=portraitPath(id);if(!src)return;
  let entry=portraits.get(id);
  if(entry){
   if(urgent&&!entry.ready)entry.img.fetchPriority='high';
   if(!entry.failed||!urgent)return entry;
   portraits.delete(id);
  }
  const img=new Image();img.id='face-image';img.alt='';img.decoding='async';
  img.fetchPriority=urgent?'high':'low';
  entry={img,ready:false,failed:false};portraits.set(id,entry);
  if(!urgent)busy++;
  img.src=src;
  entry.promise=img.decode().then(()=>{entry.ready=true;return img;},()=>{
   entry.failed=true;return null;
  }).finally(()=>{if(!urgent){busy--;schedule();}});
  return entry;
 }
 function art(panel){
  if(!plates.has(panel.id))plates.set(panel.id,makeArt(panel));
  return plates.get(panel.id);
 }
 function schedule(){
  if(queued)return;
  queued=true;
  idle(()=>{
   queued=false;
   if(busy<2){
    const next=desired.find(id=>!portraits.has(id));
    if(next)portrait(next);
   }
   const panel=nearby.find(p=>!plates.has(p.id));
   if(panel){art(panel);warm3D(panel);}
   if(nearby.some(p=>!plates.has(p.id))||(busy<2&&desired.some(id=>!portraits.has(id))))schedule();
  });
 }
 function window(stage,beat,active,work=-1){
  const key=[stage,beat,active,work].join(':');if(lastKey===key)return;lastKey=key;
  const current=panels[stage], next=panels[(stage+1)%panels.length], prev=panels[stage-1];
  const neighbors=[next,prev,panels[stage+2]].filter(Boolean);
  nearby=[...new Set(neighbors)].filter(p=>p!==current);
  const candidates=[active,faceForWork?.(current,work+1),faceForBeat(next,0),
   faceForWork?.(current,work-1),faceForBeat(current,beat===0?1:0),
   prev&&faceForBeat(prev,prev.beats.length-1),faceForBeat(next,1),
   panels[stage+2]&&faceForBeat(panels[stage+2],0)];
  desired=[...new Set(candidates.filter(id=>id&&portraitPath(id)))].slice(0,8);
  for(const id of portraits.keys())if(!desired.includes(id))portraits.delete(id);
  const keep=new Set([current,...nearby].map(p=>p.id));
  for(const id of plates.keys())if(!keep.has(id))plates.delete(id);
  retain3D(keep);
  schedule();
 }
 return {portrait,art,window};
}
