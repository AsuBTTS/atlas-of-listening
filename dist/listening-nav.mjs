// Dock navigation follows the playable playlist. Scrolling still explores a chapter's beats.
export function trackDestination(panels,stage,beat,work,delta){
 const size=panels[stage].works.length, index=work+delta;
 if(work>=0&&index>=0&&index<size){
  const current=panels[stage], beatCount=current.beats.length;
  const mapped=current.workByBeat?.indexOf(index)??-1;
  const target=mapped>=0?mapped:Math.min(index,beatCount-1);
  return {stage,beat:target,work:index,kind:'track'};
 }
 const target=stage+delta;
 if(target<0)return null;
 if(target>=panels.length)return {stage:0,beat:0,work:0,kind:'restart'};
 const targetPanel=panels[target];
 return delta>0
  ?{stage:target,beat:0,work:0,kind:'chapter'}
  :{stage:target,beat:targetPanel.beats.length-1,work:Math.max(0,targetPanel.works.length-1),kind:'chapter'};
}
