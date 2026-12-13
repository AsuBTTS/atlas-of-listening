const times=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const path=(d,cls='inkline',args='')=>'<path class="'+cls+'" d="'+d+'" '+args+'/>';
const dash=' fill="none" ';
const line=(x,y,x2,y2,cls='inkline')=>path('M'+x+' '+y+'L'+x2+' '+y2,cls);
const oval=(x,y,a,b,cls='inkline',k=0)=>'<ellipse class="'+cls+'" cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" transform="rotate('+k+' '+x+' '+y+')"/>';
const dot=(x,y,s,cls='accentfill')=>'<circle class="'+cls+'" cx="'+x+'" cy="'+y+'" r="'+s+'"/>';
const rect=(x,y,w,h,cls='inkline',k=0)=>'<rect class="'+cls+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" transform="rotate('+k+' '+(x+w/2)+' '+(y+h/2)+')"/>';
const octave=(f,x)=>Math.sin(x*f);
export function plate(kind){
 const arts={
 script:()=>times(11,i=>path('M90 '+(440+i*16)+' Q335 '+(395+i*19)+' 590 '+(488+i*10)+' T1330 '+(385+i*17),i>2?'echo':'inkline'))+times(18,i=>rect(590+i*28,482+Math.sin(i*.83)*47,10,9,i%2?'accentfill echo':'accentfill',-10))+times(4,i=>rect(936+i*22,75+i*25,289-i*44,306-i*51,'inkline'))+path('M71 185V90H205M96 145V111H160','accentline'),
 arches:()=>times(9,i=>path('M'+(600-i*29)+' 624 V'+(300+i*4)+' A'+(137+i*29)+' '+(169+i*17)+' 0 0 1 '+(874+i*29)+' '+(300+i*4)+' V624',i%2?'accentline echo':'inkline'))+times(13,i=>line(735,393,105+i*100,720,'hairline'))+oval(734,370,118,118,'accentline',20),
 curtain:()=>times(21,i=>path('M'+(110+i*13)+' -20 C'+(690+i*12)+' 210 '+(140-i*5)+' 380 '+(940+i*18)+' 670',i%5===0?'accentline':'inkline'))+times(6,i=>oval(900,300,162+i*22,78+i*15,'echo inkline',-35))+path('M870 150L1130 166 1040 415 781 471Z','solidwash'),
 order:()=>times(10,i=>rect(530+i*28,48+i*26,610-56*i,540-36*i,'inkline'))+times(12,i=>line(400+i*72,40,400+i*72,675,'hairline'))+times(6,i=>rect(355+i*139,454+(i%2)*65,64,91,i%2?'accentfill echo':'accentoutline',i%2?0:45)),
 wander:()=>times(10,i=>path('M-30 '+(640+i*8)+' C140 '+(425+i*6)+' 340 '+(603-i*13)+' 500 '+(430-i*5)+' S740 '+(275+i*19)+' 828 '+(378+i*9)+' S1040 '+(495-i*18)+' 1320 '+(225+i*17),i%3===1?'accentline echo':'inkline'))+oval(890,250,131,131,'inkline')+oval(890,250,96,96,'accentline'),
 noct:()=>times(13,i=>path('M-35 '+(467+i*16)+' C225 '+(610-i*15)+' 450 '+(88+i*41)+' 717 '+(257+i*15)+' S950 '+(671-i*21)+' 1310 '+(299+i*6),i%4===0?'accentline':'inkline'))+times(6,i=>oval(610,350,155+i*42,65+i*21,'inkline echo',-18)),
 fold:()=>times(8,i=>path('M'+(390+i*32)+' 553L'+(738+i*18)+' '+(88+i*29)+'L'+(1076-i*12)+' '+(493-i*17)+'Z',i%3?'inkline':'accentline echo'))+times(12,i=>line(451+i*37,563,991+i*18,625,'hairline')),
 theatre:()=>times(7,i=>path('M'+(76+i*36)+' 648V'+(296+i*13)+'A'+(466-i*36)+' '+(294-i*22)+' 0 0 1 '+(1008-i*36)+' '+(296+i*13)+'V648',i%3?'inkline':'accentline'))+path('M63 655H1240M83 644H1170','hairline'),
 pendulum:()=>times(11,i=>oval(789,351,94+i*20,133+i*16,i%3?'inkline':'accentline echo',26))+times(18,i=>line(717+i*16,540,722+i*18,551+(i%5===0?18:4),'hairline')),
 cathedral:()=>times(8,i=>path('M'+(448-i*35)+' 652V'+(352-i*11)+'Q'+(453-i*36)+' '+(167-i*8)+' 678 '+(125-i*13)+'Q'+(904+i*36)+' '+(167-i*8)+' '+(908+i*35)+' '+(352-i*11)+'V652',i%3===0?'accentline echo':'inkline'))+times(15,i=>line(395+i*39,650,422+i*33,532,'hairline'))+path('M325 650H1006M365 666H998','accentline'),
 sunrise:()=>times(15,i=>line(720,527,180+i*83,84+Math.abs(i-7)*17,i%4?'hairline':'inkline'))+times(7,i=>path('M'+(663-i*30)+' 519A'+(57+i*30)+' '+(68+i*29)+' 0 0 1 '+(777+i*30)+' 519',i%3?'inkline echo':'accentline'))+path('M155 517H1220M244 546H1172M346 568H1079','accentline'),
 storm:()=>times(23,i=>path('M-40 '+(158+i*16)+' C250 '+(280+i*23)+' 330 '+(50+i*19)+' 582 '+(205+i*12)+' S1010 '+(650-i*13)+' 1320 '+(240+i*13),i%5===0?'accentline echo':'inkline'))+oval(840,235,180,171,'accentoutline echo',-12)+oval(840,235,117,112,'accentline',-12),
 prism:()=>times(15,i=>oval(878-i*19,326+i*5,238-i*4,122+i*4,i%5===0?'accentline':'inkline',-38+i*4))+path('M845 52L1172 549 519 497Z','accentoutline echo')+path('M318 680L862 182 1280 346','accentline'),
 shards:()=>times(13,i=>rect(445+i*66,68+(i*137)%466,62+(i*9)%105,44+(i*33)%153,i%4===1?'accentfill echo':'inkline',i%2?19:-24))+times(8,i=>line(450+i*102,20,20+i*132,700,'hairline')),
 choir:()=>times(16,i=>line(442+i*42,160+(i%4)*22,442+i*42,565-(i%3)*15,i%4?'hairline':'accentline'))+times(6,i=>oval(778,353,90+i*54,55+i*33,i%2?'echo inkline':'accentline',i*3)),
 folk:()=>times(23,i=>rect(395+(i%8)*102,98+Math.floor(i/8)*191,61+(i%4)*4,70,i%4===0?'accentfill echo':'accentoutline',45))+times(9,i=>line(438+i*75,41,506+i*75,689,'hairline')),
 pressure:()=>times(18,i=>rect(436+i*32,78+(i%5)*53,136+(i%4)*17,483-(i%9)*21,i%4===0?'solidwash':'inkline',-14))+path('M410 622L1208 127M444 673L1230 190','accentline'),
 matrix:()=>times(14,i=>line(388+i*59,75,388+i*59,660,'hairline'))+times(11,i=>line(325,75+i*58,1240,75+i*58,'hairline'))+times(38,i=>rect(409+(i*97)%757,98+(i*61)%530,i%6===0?38:10,i%3===0?21:9,i%4?'accentfill echo':'secondfill')),
 birds:()=>times(28,i=>path('M'+(348+(i*109)%860)+' '+(63+(i*79)%550)+'q13 -26 25 0q12 -27 28 -12',i%4?'inkline echo':'accentline'))+oval(825,316,139,139,'accentoutline echo')+times(6,i=>path('M770 '+(452+i*12)+'Q950 '+(437+i*13)+' 1190 '+(486+i*14),'inkline')),
 cloud:()=>times(39,i=>path('M'+(470+(i*119)%470)+' '+(126+(i*59)%350)+'q'+(i%3?51:29)+' '+(31+Math.sin(i)*80)+' '+(127+i*4)+' '+(0+Math.cos(i)*100),i%5?'inkline echo':'accentline'))+times(9,i=>oval(978,343,161+i*14,56+i*7,'inkline',-13+i*3)),
 phase:()=>times(24,i=>{let x=525+i*28,y=155+Math.sin(i*.53)*88;return rect(x,y,17,92,'accentfill')+rect(x,392+Math.sin(i*.53+.7)*89,17,96,'secondfill shift echo')})+times(9,i=>line(475,113+i*61,1240,113+i*61,'hairline')),
 lantern:()=>times(10,i=>oval(693+i*32,275+i*13,140-i*4,122-i*5,i%3?'inkline':'accentline',21+i*3))+times(7,i=>line(395+i*61,429,625+i*88,626,'hairline')),
 bells:()=>times(9,i=>rect(552+i*42,109+i*33,223-i*14,525-i*30,i%3?'inkline':'accentline',17))+path('M364 548L1139 611','accentline'),
 flame:()=>times(18,i=>path('M'+(367+i*39)+' 670Q'+(936-i*20)+' '+(548-i*12)+' '+(631+i*22)+' '+(34+i*22),i%5?'inkline':'accentline'))+times(7,i=>oval(811,414,110+i*25,124+i*17,'echo inkline',-28)),
 fans:()=>times(24,i=>line(824,622,395+i*35,93+(i%3)*29,i%4?'hairline':'accentline'))+times(9,i=>oval(800,360,135+i*21,84+i*20,'inkline echo',8)),
 row:()=>times(12,i=>rect(434+i*59,118+(i*127)%380,38,83,i%3?'inkline':'accentfill echo',i%2?11:-17))+times(11,i=>line(400,68+i*54,1234,68+i*54,'hairline')),
 coda:()=>times(8,i=>oval(769,374,56+i*40,40+i*30,i%3?'inkline echo':'accentline'))+times(5,i=>path('M190 '+(412+i*18)+' C450 '+(373+i*17)+' 760 '+(442+i*10)+' 1150 '+(383+i*19),'hairline'))+dot(769,374,4,'accentfill'),
 spectrum:()=>times(36,i=>{const x=489+i*21,h=38+325/(.92+i*.09)*(Math.sin(i*.82)**2);return rect(x,571-h,9,h,i%4?'accentfill echo':'secondfill')+dot(x+4.5,571-h-8,i%5===0?3:1.8,'secondfill echo')})+times(10,i=>line(440,94+i*52,1270,94+i*52,'hairline'))
 };
 return (arts[kind]||arts.script)();
}
