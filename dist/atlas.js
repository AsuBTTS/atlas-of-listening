"use strict";
const epochs=[
 ["中世纪","约 800–1400","900","从一条线，到彼此独立的声音","格里高利圣咏通常以单声部演唱，旋律贴着拉丁文走。随后若干写作传统把声部叠起来：巴黎圣母院乐派的奥尔加农可以把原来的圣咏音延长，让上方声部活动起来。音乐不只是被记下来，开始能在纸面上安排多个声音。",["单声部不等于单人演唱。","听复调时，先找最慢的那条线。"],[["《Dies irae》圣咏","听词句的重复怎样稳定旋律轮廓。"],["佩罗坦《Viderunt omnes》","听下方拉长的音怎样托住上方的活动。"]]],
 ["文艺复兴","约 1400–1600","1500","声部开始像人一样交谈","作曲家让短主题在几个声部间相继出现，听众可以辨认它们怎样接话。宗教复调之外，世俗牧歌把发声的细节交给词意：同一首作品里，和声有时能在一个词上忽然转色。",["模仿：同一个动机错开出现。","晚期牧歌与早期巴洛克重叠，不是整齐的断代。"],[["若斯坎《Ave Maria…virgo serena》","第一句从高处传到低处，跟着听每次进入。"],["杰苏阿尔多《Moro, lasso》","先听开头和弦的突转，再和《Tenebrae factae sunt》的幽暗对照。"]]],
 ["巴洛克","约 1600–1750","1680","低音给世界装上地板","早期歌剧让独唱承担人物行动；通奏低音给上方的旋律提供和声骨架。协奏曲让独奏与乐队交替，赋格则在越来越复杂的声部中维持同一个主题的可识别性。",["找低音方向，再听上声部如何装饰。","同一时期既有清晰的独唱，也有严密的对位。"],[["蒙特威尔第《奥菲欧》","比较宣叙和舞曲怎样改变叙事速度。"],["巴赫《平均律键盘曲集》第一卷：C 小调赋格","三次主题进入，不妨每次都指给自己看。"]]],
 ["古典主义","约 1750–1820","1780","形式开始和你玩预期","海顿、莫扎特和贝多芬把动机、调性对比与回归做成可听见的事件。奏鸣曲式不是逐项打勾的公式：一个主题回到主调时，可以像回家，也可以让整个回归都显得可疑。",["先听对比，再辨主题以什么状态回来。","贝多芬并不止于古典，也为浪漫主义打开了门。"],[["海顿《第九十四交响曲》第二乐章","听突强之前，音乐怎样刻意让你放松警惕。"],["贝多芬《第五交响曲》第一乐章","听同一个节奏如何改变位置和分量。"]]],
 ["浪漫主义","约 1810–1900","1870","乐队变大，记忆也变长","音乐会体裁与演奏家文化拓展了作品的规模和表达。柏辽兹让一个主题随叙事改头换面；肖邦用钢琴独奏处理同样长距离的期待与回返；晚期交响曲则常把葬礼、舞曲与歌曲放进一个结构。",["听同一个主题变装之后，你还能不能认出它。","调性扩张并不等于调性消失。"],[["肖邦《第一叙事曲》","慢引子与终段速度相差极大，听中间的主题如何一路把它们连起来。"],["柏辽兹《幻想交响曲》","跟着固定乐思走，看它在最后一乐章变成什么。"]]],
 ["现代与当代","约 1890–至今","1900+","谱面上，不再只有一种秩序","晚期调性继续存在，勋伯格却探索另一套组织音高的办法；斯特拉文斯基把重音变成冲突，梅西安把节奏、色彩和鸟的时间放进同一个作品。战后从音响团块、磁带到频谱与极简，又从不同方向改造聆听。",["不是所有现代作品都无调性。","听不见主旋律时，试着听密度、空间、重音和音色怎样变化。"],[["马勒《第九交响曲》第四乐章","听最后弦乐怎样把速度、音量和呼吸一起放轻。"],["利盖蒂《大气》","别追旋律，听一片声音的边缘和亮度如何变化。"]]]
];
const modern=[
 ["余晖","1909 / 1910","马勒九与马勒十：停在半空","在《第九》的终乐章，音型越来越像残余呼吸；《第十》的柔板却让极紧张的和弦突然刺出。两种写法都能把一个瞬间拉得很长，听感并不相同。","先听《第九》的最后一页，再听《第十》柔板的高点。"],
 ["余晖","1908 / 1948","斯克里亚宾与梅西安：狂喜的两种尺度","《狂喜之诗》让主题和管弦音色一波一波推向高处；《图兰加利亚交响曲》则把钢琴、马特诺电子琴与乐队放在一起，巨大的声响之间也有很慢的时间。","把《图兰加利亚》的〈星辰之血的欢愉〉与〈爱情睡眠之园〉连听。"],
 ["裂缝","1909 / 1913","勋伯格与斯特拉文斯基：先翻哪一条规则","勋伯格《三首钢琴曲》Op.11 探索自由无调性，并非已经在写十二音序列。斯特拉文斯基《春之祭》则让同一个和弦因重音错位而变得不可预测。两条路都能打破预期，作用的位置不同。","《春之祭》开场不久，跟着拍手，试试你能不能提前猜中下一次重击。"],
 ["裂缝","1905 / 1918","从海面到行星：管弦乐的色彩","德彪西《大海》可听波动怎样从小片段聚成海面；霍尔斯特《行星组曲》里，《火星》的五拍与《海王星》远去的人声，展示同一个乐队如何发明完全不同的尺度。","《火星》数 5 拍，《海王星》留意合唱怎样从可辨到几不可闻。"],
 ["鸟与云","1956–58","梅西安《鸟鸣集》：湖畔的二十七小时","梅西安把自己听到的鸟鸣写进钢琴，也写林地、天空、湖与一天的进程。第七首《芦苇莺》从午夜开始，跨越 27 小时；它不是把鸟声录下来播放，而是让一个地方在演奏里逐渐显形。","留意日出的和弦，和后来怎么回到黑暗。","https://www.laphil.com/works/catalogue-d-oiseaux","作曲家节目说明"],
 ["鸟与云","1961 / 1962 / 1972–73","利盖蒂：当节拍与旋律变成气象","《大气》用密集而彼此错开的声部形成音响织体。《交响诗》让 100 个机械节拍器各自走到停下。《Clocks and Clouds》写给女声合唱与乐队，让可辨的节律与团块不断互渗。卡尔·波普尔的标题隐喻在这里变成了可听的对比。","从《交响诗》末尾听起：声音变少时，你会突然重新听见单个节拍。","https://ressources.ircam.fr/en/work/clocks-and-clouds","IRCAM 作品资料"],
 ["记忆","1971 / 1980–82","肖斯塔科维奇十五与西尔维斯特罗夫五","肖十五里，引用罗西尼和瓦格纳的片段像别人的声音进入眼前；西尔维斯特罗夫第五的旋律有时像记忆正在远去。两首作品都可以从「现在响起的是谁的过去？」这个问题听进去。","肖十五从第一乐章听辨《威廉·退尔》片段；西五留意远处般的回声。"],
 ["记忆","1975 / 1976 / 1967","频谱、极简与星群：形式也能是声音的过程","格里塞《Partiels》把声音内部的频谱带进配器；赖希《为十八位音乐家而作的音乐》让细微变化在周期中浮现；武满彻《星群》（Asterism）则把独奏钢琴与乐队分布成彼此回应的色彩。这里不是三个等同的流派，而是三种听持续变化的方式。","挑一段先不问「主题是什么」，只问自己「哪一层刚亮起来？」","https://ressources.ircam.fr/fr/flora/gerard-grisey-and-spectral-music-54390","IRCAM：频谱音乐资料"],
 ["今日","1952 / 2000 / 2009–12","声音、录音和人在场的方式","凯奇《4′33″》让空间中的声音进入听众注意力；萨里亚霍《远方的爱》用乐队与电子音响塑造距离感；卡罗琳·肖《八声部组曲》让说话、呼吸与歌唱同台。传统没有消失，它换了材料，也换了对听众的提问。","听卡罗琳·肖〈Allemande〉，辨认口语何时开始具有节拍和音高。"],
 ["今日","从谱面走向互动","从利盖蒂回到《All Clouds are Clocks》","在你的 UE 原型里，玩家不是放置节拍器，而是像风一样拨动已经存在的节拍器。玩家的走动改变了听见什么、什么时候听，节拍也就成了可以探索的空间。","用下方示意听密度，再问：游戏里是否能让玩家不读解释也听出这个变化？"]
];
const programmes=[
 ["第一夜","柔板与回声",["上半场：马勒《第十交响曲》柔板","下半场：西尔维斯特罗夫《第五交响曲》"],"一个把不安推到前景，另一个让声音像是从记忆深处传来。"],
 ["第二夜","狂喜之后",["上半场：斯克里亚宾《狂喜之诗》","下半场：梅西安《图兰加利亚交响曲》"],"把两种巨大的感官世界并置；留意它们各自怎样使用安静。"],
 ["第三夜","空气、星群、行星",["上半场：利盖蒂《大气》、武满彻《星群》","下半场：霍尔斯特《行星组曲》"],"同样听乐队，先辨它是弥散的空气、离散的亮点，还是一整块有分量的实体。"]
];
const refs=[["大都会博物馆｜文艺复兴的音乐","https://www.metmuseum.org/essays/music-in-the-renaissance"],["洛杉矶爱乐｜《鸟鸣集》节目说明","https://www.laphil.com/works/catalogue-d-oiseaux"],["IRCAM｜《Clocks and Clouds》","https://ressources.ircam.fr/en/work/clocks-and-clouds"],["IRCAM｜格里塞与频谱音乐","https://ressources.ircam.fr/fr/flora/gerard-grisey-and-spectral-music-54390"],["IRCAM｜武满彻《星群》","https://resources.ircam.fr/en/work/asterism"],["普利策奖｜卡罗琳·肖《八声部组曲》","https://www.pulitzer.org/winners/caroline-shaw"],["ECM｜杰苏阿尔多《圣周应答圣咏》","https://ecmrecords.com/product/carlo-gesualdo-tenebrae-the-hilliard-ensemble/"]];
// Extended guide. Dates are landmarks rather than strict period boundaries.
const historical=[
[
 ["约 9 世纪","圣咏与纽姆：声音如何留下","在法兰克王国，罗马与地方礼仪传统逐渐汇合，形成后称格里高利圣咏的重要曲库。早期纽姆多提示旋律走向和演唱姿态，并不总能独立给出准确音高。聆听〈Veni Creator Spiritus〉时先顺着词句，不急着寻找现代拍号。"],
 ["约 11 世纪","圭多与谱线：从记忆到可读","阿雷佐的圭多推广用谱线定位音高，也用〈Ut queant laxis〉辅助记忆音阶级进。这不是记谱的一次性发明，而是从口传走向书写的关键一步。"],
 ["约 1200","巴黎：固定声部与节奏模式","在圣母院传统中，拉长的圣咏可成为下方的 tenor；上声部有时按节奏模式组织。佩罗坦的四声部《Viderunt omnes》是很好的听觉入口。"],
 ["14 世纪","新艺术：复杂节奏与法语歌","马肖的《圣母弥撒》让常规弥撒的多段乐章进入同一作品；世俗歌曲并行发展。对比弥撒与他的〈Douce dame jolie〉，同一个作曲家的声音在礼仪里和在世俗诗歌里不同。"]
],[
 ["15 世纪","跨地域的声部传统","迪费在勃艮第与意大利等地工作，法—佛兰德作曲家也活跃于欧洲各处的宫廷与教堂。听《Nuper rosarum flores》，感受段落间较稀与较密的对照。"],
 ["约 1500","若斯坎：让动机穿过声部","《Ave Maria…virgo serena》里，声部错开进入，随后又能合成更齐整的句子。复调不是每个人永远唱自己的，它的动作之一是分开再会合。"],
 ["16 世纪","印刷、宗教改革与不同礼仪","1501 年佩特鲁奇出版复调音乐印本；印刷改变了曲谱的传播。路德宗众赞歌与天主教礼仪音乐并行，帕莱斯特里纳《马尔切洛教皇弥撒》可用来听清晰的分句，但不要把它当成「一曲拯救复调」的史实。"],
 ["约 1600","杰苏阿尔多与蒙特威尔第：歌词先行","听〈Moro, lasso〉中的变化音，再听〈Cruda Amarilli〉里不协和怎样被歌词推到前面。所谓第二实践并不是结束复调，而是重新安排词与声部的优先级。"]
],[
 ["1607","歌剧：声乐也能推进事件","蒙特威尔第《奥菲欧》把独唱、合唱、器乐与舞蹈组在同一个戏剧空间。听奥菲欧独唱时，比较连接剧情的语调和经过装饰、停留以争取说服力的唱段。"],
 ["17 世纪","通奏低音与舞曲组曲","通奏低音是一种写作和演奏惯例：低音线之上的和声可由演奏者实现。听库普兰键盘曲，留意舞步型的重音、乐句和装饰怎样共同确定气质。"],
 ["约 1700","协奏曲：独奏怎么从群体中走出来","科雷利的合奏协奏曲让一组独奏者与合奏相对；维瓦尔第常用反复出现的全奏段落标出结构。听《四季·春》第一乐章，每当全奏回归，不妨用手记一个路标。"],
 ["约 1720–50","巴赫与亨德尔：两种公共性","巴赫的教堂康塔塔与亨德尔在伦敦的剧场、清唱剧事业面对不同场合。对比《马太受难曲》开头与《弥赛亚》的〈And the Glory of the Lord〉，听人声如何集成不同的群体。"]
],[
 ["约 1750","从低音惯例到清晰句法","以 C. P. E. 巴赫的键盘音乐为例，突变、停顿和动态反差可以像说话。《Württemberg》奏鸣曲里可以听出巴洛克和古典之间的连续与不连续。"],
 ["1760–90","海顿：由小动机建起长结构","交响曲与弦乐四重奏不是海顿凭空发明的，但他深刻扩展了它们的写法。《弦乐四重奏》Op.33 No.2 终乐章的停顿把听众对「结束」的预期变成了材料。"],
 ["1786","莫扎特：同一拍里有好几种意图","《费加罗的婚礼》第二幕终曲从几个人的争辩逐步扩展成群体场景。跟住其中一个人物，听其他人加入以后，原来的话还剩多少分量。"],
 ["1803–24","贝多芬：动机、冲突与公共空间","《英雄》扩张的是交响曲的篇幅，也是解决冲突所需的时间；《第九》又把人声放进终曲。听《英雄》第一乐章发展部，注意紧张不是通过越来越响一招完成的。"]
],[
 ["1820–40","舒伯特与肖邦：小编制的长时间","舒伯特艺术歌曲让钢琴承担风景、动作或未说出口的内心活动；肖邦叙事曲则用独奏钢琴安排主题的远距离回返。对照《冬之旅》〈菩提树〉与《第一叙事曲》。"],
 ["1830","柏辽兹：固定乐思与管弦叙事","《幻想交响曲》的固定乐思不是给每段都贴同一张标签：它会变形，配器和上下文会改变意义。末乐章把早期主题改造成失真的回忆。"],
 ["1850–80","勃拉姆斯与瓦格纳：形式之争不只是阵营","勃拉姆斯的交响与室内乐擅长让小动机持续生长；瓦格纳的乐剧以反复变化的动机织起戏剧。两者都依靠记忆，区别在于记忆由什么线索引导。"],
 ["约 1890","马勒：交响曲容纳彼此冲突的声音","舞曲、葬礼进行曲、歌唱与破碎的群众声响可以连在一起。《第一交响曲》第三乐章把熟悉儿歌转进小调，再让不同风格闯进同一个行进队伍。晚期延伸见现代回廊。"]
],[
 ["1890–1914","调性、重音和音色分别松动","德彪西的和声与配器、勋伯格的自由无调性、斯特拉文斯基的节奏实验不是同一套思想。现代音乐不等于十二音，更不是把能听懂的旋律统一取消。"],
 ["1920–45","两战之间并不存在一条主线","十二音写作、斯特拉文斯基式新古典主义、巴托克从民间音乐抽取的节奏与调式，都能组织大形式。对照《普尔钦奈拉》和巴托克《乐队协奏曲》，会听到完全不同的现代性。"],
 ["1946–70","战后作曲转向参数、媒介和演出行为","达姆施塔特暑期班是交流的现场；音乐也在巴黎的录音室、科隆的电子工作室和实验演出里改变。梅西安既影响战后技法，也写《鸟鸣集》这类无法用序列主义概括的音乐。"],
 ["1970–至今","从频谱、重复到混合的听觉地图","格里塞的音响过程与赖希的相位错移都关心时间，却并不是同一道方法。萨里亚霍、卡罗琳·肖以及现场与数字声音的交叉，继续让声源、技术和曲式互相渗透。"]
]];
const additions=[
 ["达姆施塔特","1946 / 1951–52","暑期班不是一个流派：谁在达姆施塔特相遇？","1946 年开办的达姆施塔特新音乐暑期班逐渐成为战后交流枢纽。布列兹、施托克豪森、诺诺在那里共享过问题，却没有写同一种音乐。布列兹《Structures I》让音高、时值、力度与发音方式进入组织；诺诺作品中的历史、政治和文本不能只靠同一套序列技术解释。","听两架钢琴的《Structures Ia》，把音与音之间的间隔和力度当作结构，而不只数旋律。","https://internationales-musikinstitut.de/content/uploads/imd-1946-66chronikdarmstaedterferienkurse.pdf","达姆施塔特官方课程档案"],
 ["达姆施塔特","1949–50 / 1958","梅西安是支流的源头之一，凯奇让房间里有了异议","梅西安《时值与力度的模式》将音高、时值、力度等绑定，启发了年轻作曲家，但不能简单等同于布列兹式的总体序列。凯奇 1958 年在达姆施塔特讲课，又把机遇操作与演奏自由带进讨论。","先听梅西安的规律如何藏在细节里，再听凯奇《钢琴与乐队协奏曲》里什么交给了演奏者。"],
 ["达姆施塔特","1948 / 1955–56","两间工作室：从火车到童声","谢弗的具体音乐从录下来的声响出发，切割和重新排列；施托克豪森《少年之歌》把录制童声与电子生成的声音结合，逐渐模糊二者的界线。电子音乐不是把现代钢琴换成了合成器。","比较《铁路练习曲》的可辨声源与《少年之歌》里声音由语言滑向音色的段落。","https://ressources.ircam.fr/fr/work/etude-n-2-imposee-ou-etude-aux-chemins-de-fer","IRCAM｜谢弗作品档案"],
 ["频谱主义","1973 / 1975","格里塞：音色为何能成为和声？","在法国，格里塞、缪莱等人与 L’Itinéraire 的演奏实践一起发展。格里塞《Partiels》开头从长号低音的频谱出发，把泛音交给不同乐器；你听到的不一定是一叠独立的音，它们会聚成一个会呼吸、会变浑浊的整体。","先听低音，再听上方乐器如何像从低音里长出来。","https://ressources.ircam.fr/fr/flora/gerard-grisey-and-spectral-music-54390","IRCAM｜格里塞与频谱音乐"],
 ["频谱主义","1980 / 1986","从缪莱到萨里亚霍：频谱是参照，不是配方","缪莱《Gondwana》把钟与铜管式的音色关系处理成缓慢转换。萨里亚霍《Lichtbogen》把乐器与实时电子并置；弓弦在清音和噪音之间的变化，也可以承担曲式。","给自己一个任务：只辨认哪一段正在融合、哪一段正分解成独立声源。"],
 ["极简主义","1964 / 1967","赖利与赖希：重复为什么不会原地打转？","特里·赖利《In C》的短型按规定顺序推进，但演奏者可以自行决定重复次数。史蒂夫·赖希《Piano Phase》让相同音型通过速度微差逐渐错位。前一首的开放性不等于后一首的相位过程。","保持注意力在两层合出来的节奏，别只跟其中一架钢琴。","https://stevereich.com/composition/piano-phase/","史蒂夫·赖希｜作品资料"],
 ["极简主义","1969 / 1976","格拉斯：加法构成时间，戏剧可以不讲故事","《Music in Similar Motion》用逐次增减音型、加入声部来推进。与罗伯特·威尔逊合作的《Einstein on the Beach》把数数、音节、重复图像和长时段放到一座不靠线性剧情运转的歌剧里。你在交响曲记录里听过格拉斯一和十一；这里从他更早的过程音乐回看。","对比格拉斯的增减法和赖希的错位，问是哪一个参数变了。","https://philipglass.com/compositions/einstein_on_the_beach/","菲利普·格拉斯｜作品资料"]
];
const filterOrder=['全部','余晖','裂缝','达姆施塔特','鸟与云','频谱主义','极简主义','记忆','今日'];
const focusLeads={
 "达姆施塔特":"1946 年起的课程、讲演与演出，把音乐家带到同一个地方；别把那个地方误当成一种作曲法。",
 "频谱主义":"从听到的声音与它内部的构成出发。重点是音响怎样随时间转变，而不只是用计算得到一组泛音。",
 "极简主义":"把「重复」当作观察工具：速度微差、音型增减、开放重复的次数，都会改变你听见的结构。"
};

const $=id=>document.getElementById(id);
function drawScore(){
 const g=$('score-lines'),ns='http://www.w3.org/2000/svg';
 for(let i=0;i<54;i++){
  const path=document.createElementNS(ns,'path');let d='';
  for(let x=10;x<=510;x+=5){
   const t=x/520, k=(i-26.5)/26.5;
   const y=263+(15+165*Math.pow(Math.sin(t*Math.PI*.88),2))*k+29*Math.sin(t*8+k*2.4)+13*Math.cos(t*15+i*.22)+10*Math.sin(t*27+i*.65)*t;
   d+=(x===10?'M':'L')+x+' '+y.toFixed(2)+' ';
  }
  path.setAttribute('d',d);path.setAttribute('fill','none');path.setAttribute('stroke',i%5===0?'#e5a287':'#c9c6a8');path.setAttribute('stroke-opacity',i%5===0?'.65':'.30');path.setAttribute('stroke-width',i%5===0?'1.1':'.65');g.append(path);
 }
}
const exhibits=[
 ["手抄本 · 羊皮纸与朱砂","谱线、首字母装饰与金边，取意自中世纪彩饰手稿。",
  `<rect x="20" y="18" width="560" height="208" rx="5" fill="none" stroke="#a38b5c"/><rect x="32" y="30" width="536" height="184" fill="none" stroke="#963d32"/><g opacity=".65" stroke="#9f452f"><path d="M186 72H544m-358 22h358m-358 22h358m-358 22h358m-358 22h358"/></g><path d="M62 61H154V177H62Z" fill="#742c28"/><path d="M77 147Q119 99 137 151M72 84H144M75 162H143" fill="none" stroke="#ebc779" stroke-width="2"/><text x="103" y="145" text-anchor="middle" font-family="Georgia" font-size="74" fill="#edd298">M</text><path d="M220 103l15-9 13 9-13 9zM271 126l15-9 13 9-13 9zM342 107l15-9 13 9-13 9zM420 107l15-9 13 9-13 9zM477 143l15-9 13 9-13 9z" fill="#592d23"/>`],
 ["透视 · 拱券与古典比例","从文艺复兴建筑与绘画取意：对称的拱券、一个消失点、由远及近的石板。",
  `<path d="M30 223V80a270 120 0 0 1 540 0v143M98 223v-107a202 79 0 0 1 404 0v107M163 223v-74a137 46 0 0 1 274 0v74M221 223v-46a79 25 0 0 1 158 0v46" fill="none" stroke="#8c482e" stroke-width="3"/><g fill="none" stroke="#9b5e41" opacity=".72"><path d="M300 159L13 243m287-84L107 243m193-84L214 243m86-84L386 243m-86-84L493 243m-193-84L589 243M17 231h566M58 217h484M98 201h404m-350-15h296"/></g><path d="M300 135l10 12-10 12-10-12z" fill="#a44535"/><circle cx="300" cy="145" r="12" stroke="#af763b" fill="none"/>`],
 ["舞台 · 明暗与曲线","取意于巴洛克剧场与明暗法，而非某一幅原画：轮廓从深色里浮出来。",
  `<defs><radialGradient id="baroque-light" cx=".75" cy=".1"><stop stop-color="#f2d297"/><stop offset="1" stop-color="#36211e" stop-opacity="0"/></radialGradient></defs><path d="M0 0H600V240H0z" fill="url(#baroque-light)"/><path d="M0-4Q108 99 278 0Q229 153 0 166ZM600 0Q551 102 434 65Q476 160 600 198Z" fill="#66342c"/><g fill="none" stroke="#e2ba7f"><path d="M20 226Q113 156 230 200Q366 252 531 151" stroke-width="2"/><path d="M86 212Q102 154 161 165T240 194M355 218Q446 218 499 171" opacity=".6"/><path d="M48 31Q120 77 220 37M542 96q29 52 54 63" opacity=".65"/></g>`],
 ["均衡 · 柱式与清晰句法","这里借新古典主义的柱式和理性比例，回应古典时期音乐的对比与回归。",
  `<g stroke="#555f55" fill="none" stroke-width="2"><path d="M96 87L300 27l204 60H96zm24 12h360m-355 8h350M72 200h456M59 214h482M40 230h520"/><path d="M147 110h37v87h-37zm90 0h37v87h-37zm90 0h37v87h-37zm90 0h37v87h-37z"/><path d="M155 115v77m9-77v77m10-77v77m71-77v77m9-77v77m10-77v77m71-77v77m9-77v77m10-77v77m71-77v77m9-77v77m10-77v77" opacity=".45"/><circle cx="300" cy="66" r="12"/></g>`],
 ["崇高 · 远山、雾与偏心构图","从浪漫主义风景画取意：地平线被雾分层，人物只是远景前极小的尺度。",
  `<path d="M0 153L59 130l85-57 95 69 56-23 54 20 88-81 54 62 109-21v145H0Z" fill="#a87e86" opacity=".55"/><path d="M0 188l86-33 72 23 82-9 115 30 94-69 51 31 100-15v98H0Z" fill="#68687a"/><path d="M0 174c90 8 128 29 207 17s137-46 242-25 123 3 151-10v42c-96 24-103 13-174 4s-138-15-219 5S45 189 0 202Z" fill="#efd9cd" fill-opacity=".48"/><path d="M0 213Q93 185 175 213T338 218L600 235v9H0Z" fill="#333e49"/><circle cx="114" cy="194" r="5" fill="#2b343c"/><path d="M113 199l-3 17h7l-1-17z" fill="#2b343c"/>`],
 ["实验 · 几何、网格与频谱","现代不是一种画风。这里用抽象几何和频谱图，提示材料可以被重新组织。",
  `<g fill="none" stroke="#95beb0" opacity=".42"><path d="M28 32H572V214H28ZM28 71H572M28 109H572M28 147H572M28 185H572M105 32V214m78-182v182m78-182v182m78-182v182m78-182v182m78-182v182"/></g><circle cx="271" cy="118" r="71" fill="none" stroke="#d7caa4" stroke-width="2"/><path d="M141 162L332 67L469 150L392 190Z" fill="#308475" fill-opacity=".7"/><path d="M128 189V103m36 86v-66m36 66v-108m36 108v-127m36 127V56m36 133V85m36 104v-98m36 98v-71m36 71v-53m36 53v-34" stroke="#f3a886" stroke-width="3"/>`]
];
function installExhibit(i){
 const [title,desc,art]=exhibits[i], section=$('timeline');
 section.dataset.era=i;
 $('epoch-exhibit').innerHTML=`<figure class="eraArtwork"><svg viewBox="0 0 600 244" role="img" aria-label="${title}">${art}</svg><figcaption><b>${title}</b><span>${desc} 站内原创示意。</span></figcaption></figure>`;
}

function selectEra(i,focus=false){
 const [name,years,y,title,body,notes,list]=epochs[i];
 for(const [j,t] of [...$('tabs').children].entries()){t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1;}
 $('chapter').setAttribute('aria-labelledby','era-'+i);
 $('chapter').innerHTML=`<div class="bodycopy"><p class="label">${name} / ${years}</p><h3>${title}</h3><p>${body}</p><ul>${notes.map(n=>'<li>'+n+'</li>').join('')}</ul></div><div><p class="label">两段聆听入口</p>${list.map(([track,hint])=>`<div class="listen"><b>${track}</b><span>${hint}</span></div>`).join('')}${i===5?'<a href="#modern">进入现代回廊</a>':''}</div>`;
 $('erastatus').textContent='当前章节：'+name;
 $('era-notes').innerHTML='<p class="label">展开四个历史节点</p><div class="historyNodes">'+historical[i].map(([y,t,p])=>`<details><summary><time>${y}</time><span>${t}</span></summary><p>${p}</p></details>`).join('')+'</div>';
 installExhibit(i);
 if(window.setAtlasScene) window.setAtlasScene(i);
 document.dispatchEvent(new CustomEvent('atlas-era',{detail:i}));
 if(focus)$('tabs').children[i].focus();
}
function filterModern(group){
 for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.dataset.group===group));
 $('modernList').innerHTML=(focusLeads[group]?`<p class="focusLead">${focusLeads[group]}</p>`:'')+(group==='全部'?filterOrder.slice(1).flatMap(k=>[...modern,...additions].filter(x=>x[0]===k)):[...modern,...additions].filter(x=>x[0]===group)).map(([tag,t,title,body,listen,href,link])=>`<article class="case"><p class="kicker">${tag} / ${t}</p><h3>${title}</h3><p>${body}</p><p class="listenline"><b>怎么听：</b>${listen}</p>${href?`<a href="${href}" target="_blank" rel="noopener noreferrer">${link}</a>`:''}</article>`).join('');
}
drawScore();
epochs.forEach(([name,years],i)=>{
 const b=document.createElement('button');b.type='button';b.id='era-'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','chapter');b.innerHTML='<b>'+name+'</b><span>'+years+'</span>';b.onclick=()=>selectEra(i);
 b.onkeydown=e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%epochs.length;else if(e.key==='ArrowLeft')j=(i+epochs.length-1)%epochs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=epochs.length-1;else return;e.preventDefault();selectEra(j,true)};
 $('tabs').append(b);
});
selectEra(0);
filterOrder.forEach(label=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.group=label;b.onclick=()=>filterModern(label);$('filters').append(b)});
filterModern('全部');
$('programList').innerHTML=programmes.map(([n,title,works,hint])=>`<article><span class="label">${n}</span><h3>${title}</h3><ul>${works.map(x=>'<li>'+x+'</li>').join('')}</ul><p><small>${hint}</small></p></article>`).join('');
$('sources').innerHTML=refs.map(([name,href])=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${name}</a>`).join('');

let context, pulseTimers=[], enabled=Array.from({length:12},(_,i)=>i===0), playing=false;
const density=$('density'), voices=[];
function updateVoices(){
 voices.forEach((b,i)=>b.setAttribute('aria-pressed',String(enabled[i])));
 $('densityVal').textContent=enabled.filter(Boolean).length+'/12 声部';
}
function updateDensity(){const n=1+Math.round(Number(density.value)*11/100);enabled=enabled.map((_,i)=>i<n);updateVoices()}
for(let i=0;i<12;i++){const b=document.createElement('button');b.type='button';b.className='pulse';b.textContent=String(i+1).padStart(2,'0');b.setAttribute('aria-label','脉冲声部 '+(i+1));b.onclick=()=>{enabled[i]=!enabled[i];updateVoices()};voices.push(b);$('pulseGrid').append(b)}
density.oninput=updateDensity;updateDensity();
function ping(i){
 const t=context.currentTime,osc=context.createOscillator(),gain=context.createGain();
 osc.type='sine';osc.frequency.setValueAtTime(270+((i*7)%12)*37,t);
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.055/Math.sqrt(enabled.filter(Boolean).length||1),t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+.13);
 osc.connect(gain).connect(context.destination);osc.start(t);osc.stop(t+.14);osc.onended=()=>{osc.disconnect();gain.disconnect()};
 voices[i].classList.add('flash');setTimeout(()=>voices[i].classList.remove('flash'),115);
}
function schedule(i,delay){
 pulseTimers[i]=setTimeout(()=>{if(!playing)return;if(enabled[i])ping(i);
 const amount=Number(density.value)/100;const period=900-amount*(230+((i*7)%12)*39);schedule(i,Math.max(125,period));
 },delay);
}
function stop(){playing=false;pulseTimers.forEach(clearTimeout);voices.forEach(b=>b.classList.remove('flash'));$('play').textContent='播放声音';$('play').setAttribute('aria-pressed','false');$('audioStatus').textContent='声音已停止。'}
$('play').onclick=async()=>{
 if(playing){stop();return}
 try{context??=new(window.AudioContext||window.webkitAudioContext)();await context.resume();playing=true;$('play').textContent='停止声音';$('play').setAttribute('aria-pressed','true');$('audioStatus').textContent='正在播放原创脉冲示意。';voices.forEach((_,i)=>schedule(i,Math.round(i*19*Number(density.value)/100)))}
 catch{$('audioStatus').textContent='浏览器未允许声音播放。'}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});

async function portraits(){
 try{
  const response=await fetch('portraits.json');if(!response.ok)throw Error('archive');
  const figures=await response.json();
  const host=$('portrait-list');
  const node=(tag,contents)=>{const e=document.createElement(tag);if(contents)e.textContent=contents;return e};
  figures.forEach(p=>{
   const slide=node('div');slide.className='swiper-slide';
   const f=node('figure');f.className='portraitCard';
   const im=node('img');im.src='portraits/'+p.id+'.webp';im.alt=p.name+'肖像';im.decoding='async';im.loading='lazy';im.width=480;im.height=528;
   const cap=node('figcaption'), name=node('b',p.name+' · '+p.life), tag=node('small',p.tag), credit=node('small',p.artist);
   const link=node('a','档案 / '+p.license);link.href=p.source;link.target='_blank';link.rel='noopener noreferrer';
   cap.append(name,tag,credit,link);
   if(p.terms){const terms=node('a',' · 授权');terms.href=p.terms;terms.target='_blank';terms.rel='noopener noreferrer';cap.append(terms);}
   const frame=node('div');frame.className='portraitFrame';frame.dataset.person=p.id;frame.append(im);f.append(frame,cap);slide.append(f);host.append(slide);
  });
  let caption=$('portrait-count');
  if(window.Swiper){
   const gallery=new window.Swiper('#portrait-swiper',{
    slidesPerView:1.20,spaceBetween:11,watchOverflow:true,a11y:{enabled:true,prevSlideMessage:'上一位作曲家',nextSlideMessage:'下一位作曲家'},
    keyboard:{enabled:true,onlyInViewport:true},navigation:{prevEl:'#portrait-prev',nextEl:'#portrait-next'},
    pagination:{el:'#portrait-pagination',clickable:true,dynamicBullets:true},
    speed:matchMedia('(prefers-reduced-motion: reduce)').matches?0:400,
    breakpoints:{530:{slidesPerView:2.20},775:{slidesPerView:3.22},1040:{slidesPerView:4.20}},
    on:{init(sw){caption.textContent='1 / '+figures.length;},slideChange(sw){caption.textContent=(sw.activeIndex+1)+' / '+figures.length;}}
   });
  }else{caption.textContent=figures.length+' 位';for(const id of ['portrait-prev','portrait-next'])$(id).hidden=true}
 }catch{$('portrait-count').textContent='肖像档案暂未加载。'}
}
portraits();
