// Largest useful rectangle near the art direction, excluding protected print elements.
export function fitRelief(bounds,desired,blocks){
 const clamp=(v,lo,hi)=>Math.min(Math.max(v,lo),hi);
 const room=8, gap=12;
 const W=bounds.width,H=bounds.height;
 if(W<120||H<110)return null;
 const area={x:room,y:room,r:W-room,b:H-room};
 const stop=blocks.map(({x,y,width,height})=>({x:clamp(x-gap,area.x,area.r),y:clamp(y-gap,area.y,area.b),r:clamp(x+width+gap,area.x,area.r),b:clamp(y+height+gap,area.y,area.b)})).filter(p=>p.r>p.x&&p.b>p.y);
 const xs=[...new Set([area.x,area.r,...stop.flatMap(o=>[o.x,o.r])])].sort((a,b)=>a-b);
 const ys=[...new Set([area.y,area.b,...stop.flatMap(o=>[o.y,o.b])])].sort((a,b)=>a-b);
 const cx=desired.x+desired.width/2,cy=desired.y+desired.height/2;
 let best=null,top=-Infinity;
 for(let i=0;i<xs.length-1;i++)for(let j=i+1;j<xs.length;j++)for(let k=0;k<ys.length-1;k++)for(let l=k+1;l<ys.length;l++){
  const [x,y,r,b]=[xs[i],ys[k],xs[j],ys[l]],width=r-x,height=b-y;
  if(width<68||height<78||stop.some(o=>x<o.r&&r>o.x&&y<o.b&&b>o.y))continue;
  const w=Math.min(width,Math.max(110,desired.width)),h=Math.min(height,Math.max(112,desired.height));
  const xx=clamp(cx-w/2,x,r-w),yy=clamp(cy-h/2,y,b-h);
  const d=Math.hypot((xx+w/2-cx)/W,(yy+h/2-cy)/H);
  const score=Math.min(w,h)*.65+Math.sqrt(w*h)*.35-d*Math.min(W,H)*.18;
  if(score>top){top=score;best={x:xx,y:yy,width:w,height:h};}
 }
 return best;
}
