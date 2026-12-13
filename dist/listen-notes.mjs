// A listening cue follows the work, even if it was previously hidden behind a second beat.
const notes={
 'gesualdo-moro':['合唱的颜色突然变了','听“我死去”起句的半音转折；声部仍在一起，和弦却仿佛朝不同的方向倾斜。'],
 'vivaldi-spring':['让鸟鸣接过旋律','听独奏小提琴从合奏的主题里跳出来，几件弦乐互相模仿鸟叫。'],
 'schubert-linden':['树声藏在钢琴里','钢琴的细碎音型像风吹过树叶；人声把同一个地方唱成记忆、路标和诱惑。'],
 'modern:scriabin-ecstasy':['把音色烧到发亮','《狂喜之诗》从尾声的小号起奏切入；同样是管弦色彩，这里不再是德彪西的海面。'],
 'stravinsky-petrouchka':['两个和弦挤在一起','听彼得鲁什卡的怪诞棱角：清楚的节奏和彼此不让路的和声可以同时存在。'],
 'schoenberg-pierrot':['在说话和歌唱之间','听人声怎样碰到音高又滑开，器乐则在它周围把短句切得更清楚。'],
 'bartok-sonata3':['把舞步敲在琴键上','末乐章从急促的重复音和重音出发。留意手指的击打怎样变成舞蹈。'],
 'bartok-strings':['同一主题从不同方向进来','第一乐章是一首赋格：主题先独自出现，弦乐再从不同音高追进。'],
 'shosta7':['进行曲怎样累积重量','听第一乐章如何把短小的节奏材料反复交给不同音色。'],
 'nono-canto':['在沉默里找声音','听声音怎样零星出现、彼此让开。不要只数音符，也听两次进入之间的距离。'],
 'cage-changes':['用间隔组织时间','忽然响起的音和沉默都占据空间；音乐不急着把它们连成熟悉的旋律。'],
 'stockhausen-gesang':['一个人声，几种存在方式','听男童声音与电子声怎样互相接续，到有些地方已经很难分清哪一边是人声。'],
 'stockhausen-xi':['顺序不只有一种','谱面由分开的音群组成。听断开与接续本身怎样成为结构。'],
 'messiaen-turangalila':['鸟声之外的另一种颜色','开篇让重和弦与更轻的乐队声音交替，尺度比钢琴上的湿地突然大了许多。'],
 'ligeti-atmos':['听不清是谁在移动','《大气》里许多声部并行，结果听上去不是许多条旋律，而是一整片缓慢改色的音响。'],
 'ligeti-poeme':['拍点自己结成一团','一百台节拍器同时走动；当有些逐渐停下，原本密不透风的声音才露出个别拍点。'],
 'ligeti-lontano':['让和声像远景一样浮现','辨不清边缘的时候，留意音群整体变亮或变暗的速度。'],
 'reich-eighteen':['脉冲不是一只钟','规律的脉动之上，和弦按人的呼吸更替。听两种时间怎样叠在一起。'],
 'glass-einstein':['数拍也是旋律','重复的音型与数字人声一起组织时间；听小小的变化怎样重画整段轮廓。'],
 'riley-inc':['每个人走自己的进度','演奏者共享一组短句，重复的次数不同。相同材料叠起来反而变得不一样。'],
 'grisey-periodes':['让声音在膨胀后松下来','听变化的速度：同一类声音可以紧绷、松开，再回到近似呼吸的节奏。'],
 'murail-gondwana':['音色自己变成地形','像钟一样的声音逐渐发生变形。试着听它怎样变，而不只是听它停留在哪个音。'],
 'saariaho-licht':['把光留在声音后面','留意器乐与电子声的边界，以及一个音消失后周围还剩下什么。']
};
export function listeningNote(panel,work){
 const [composer,title,key]=work, index=panel.works.indexOf(work);
 const authored=notes[panel.id+':'+key]||notes[key];
 if(authored)return authored;
 const cue=panel.beats[index];
 return cue?.slice(0,2)??[title,''];
}
