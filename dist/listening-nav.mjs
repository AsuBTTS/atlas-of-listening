// The same flat timeline drives scroll, buttons, the cue, the portrait, and the player.
export function listeningTimeline(panels){
 const offsets=[],events=[];
 for(const [stage,panel] of panels.entries()){
  offsets.push(events.length);
  panel.works.forEach((_,work)=>events.push({stage,work,index:events.length}));
 }
 return {offsets,events};
}
export function trackDestination(timeline,current,delta){
 const {events}=timeline;
 const index=current+delta;
 if(index<0)return null;
 if(index>=events.length)return {...events[0],kind:'restart'};
 const target=events[index];
 return {...target,kind:target.stage===events[current]?.stage?'track':'chapter'};
}
const digits='零一二三四五六七八九';
export function ordinal(n){
 if(!Number.isInteger(n)||n<1||n>99)return String(n);
 if(n<10)return digits[n];
 const tens=Math.floor(n/10),ones=n%10;
 return (tens===1?'':digits[tens])+'十'+(ones?digits[ones]:'');
}
