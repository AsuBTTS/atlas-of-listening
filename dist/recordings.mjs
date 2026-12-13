const C='https://commons.wikimedia.org/wiki/File:';
const cc='https://creativecommons.org/';
const rights={pd:['公有领域',cc+'publicdomain/mark/1.0/'],zero:['CC0 1.0',cc+'publicdomain/zero/1.0/'],sa2:['CC BY-SA 2.0',cc+'licenses/by-sa/2.0/'],sa3:['CC BY-SA 3.0',cc+'licenses/by-sa/3.0/'],sa3de:['CC BY-SA 3.0 DE',cc+'licenses/by-sa/3.0/de/'],sa4:['CC BY-SA 4.0',cc+'licenses/by-sa/4.0/'],by3:['CC BY 3.0',cc+'licenses/by/3.0/'],by4:['CC BY 4.0',cc+'licenses/by/4.0/'],oal:['EFF 开放音频许可 v1','https://www.eff.org/eff-open-audio-license-v1.0']};
const extraCredits={
 'liszt-sonata':['Jean Dubé，钢琴 · 第 105 小节起，剪辑节选','https://imslp.org/wiki/Special:ReverseLookup/376100','CC BY-NC-SA 4.0',cc+'licenses/by-nc-sa/4.0/'],
};
const masters={
 'bach-g-fugue':['Formanavt，管风琴','J.S.Bach_–_BWV_578.oga','pd'],
 'bach-g-coda':['Formanavt，管风琴（尾段节选）','J.S.Bach_–_BWV_578.oga','pd'],
 'liszt-rhapsody2-coda':['Martha Goldstein，钢琴（尾声节选）','Franz_Liszt_-_Second_Hungarian_Rhapsody.ogg','sa2'],
 'schoenberg-quartet':['Carmel Quartet / Rona Israel-Kolatt（2007）','Schoenberg_Quartet_No._2_4th_movement.OGG','by3'],
 'ravel-water':['Anna Sutyagina，钢琴',"Ravel's_Jeux_d'eau,_M._30_-_Anna_Sutyagina.ogg",'by3'],
 'return-aria':['Kimiko Ishizaka，钢琴（全段）','Kimiko_Ishizaka_-_32_-_Aria_da_Capo_Fine.ogg','zero'],
 'liszt-rhapsody2':['Martha Goldstein，钢琴（全曲）','Franz_Liszt_-_Second_Hungarian_Rhapsody.ogg','sa2'],
 'debussy-faun':['Midwest Young Artists Symphony Orchestra / Allan Dennis（2024）','Debussy_-_Prelude_to_the_Afternoon_of_a_Faun_-_Symphony_Orchestra.webm','by3'],
 'bartok-dances':['Advent Chamber Orchestra / Roxanna Pavel Goldstein（2005–06）','Bartok_-_Romanian_Folk_Dances.ogg','sa2'],
 'beethoven7-finale':['John Michel（大提琴编演版）','JOHN_MICHEL_CELLO-BEETHOVEN_SYMPHONY_7_Finale.ogg','sa3'],
 'liszt-dream':['Martha Goldstein，钢琴','Franz_Liszt_-_Liebestraum,_Ab_Major.ogg','sa2'],
 'wagner-ride':['American Symphony Orchestra（1921 年 Edison 录音）','Richard_Wagner_-_Ride_of_the_Valkyries.ogg','pd'],
 'tchai-dance':['Musopen Symphony Orchestra',"Tchaikovsky,_Symphony_No._6_in_B_minor,_Op._74,_'Pathetique'_-_II._Allegro_con_gracia.ogg",'zero'],
 'tchai-finale':['Musopen Symphony Orchestra',"Tchaikovsky,_Symphony_No._6_in_B_minor,_Op._74,_'Pathetique'_-_IV._Finale_Adagio_lamentoso.ogg",'zero'],
 'mahler2-coda':['DuPage Symphony Orchestra / Barbara Schubert（2004）','Mahler_Symphony_no._2,_V._Im_Tempo_des_Scherzos.ogg','zero'],
 medieval:['Membeth','Dies.irae.ogg','pd'],
 renaissance:['European Archive Music / Musopen','Missa_Papae_Marcelli_-_II._Gloria.flac','zero'],
 'bach-fugue':['Kimiko Ishizaka，钢琴','Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier,_Book_1_-_04_Fugue_No._2_in_C_minor,_BWV_847.ogg','zero'],
 baroque:['Advent Chamber Orchestra；双簧管：Humbert Lucarelli、Edino Biaggi','Handel_-_Arrival_of_the_Queen_of_Sheba.ogg','sa2'],
 jupiter:['London Symphony Orchestra / Albert Coates（1927）','PDP-CH_-_London_Symphony_Orchestra_-_Albert_Coates_-_Symphony_No._41_in_C_major,_K._551_(Mozart)_-_1st_Movement_-_4th_Movement_-_Molto_allegro_(first_record)_-_Hmv-d1361-5-0647.flac','pd'],
 classical:['Fulda Symphonic Orchestra / Simon Schindler','Ludwig_van_Beethoven_-_Symphonie_5_c-moll_-_1._Allegro_con_brio.ogg','oal'],
 beethoven7:['John Michel（大提琴编演版）','JOHN_MICHEL_CELLO-BEETHOVEN_SYMPHONY_7_Allegretto.ogg','by3'],
 schubert:['Bernd Krueger（钢琴数字演奏）','Schubert\'s_Sonata_in_B-flat_major,_D._960_-_I._Molto_moderato_-_Bernd_Krueger.ogg','sa3de'],
 erlkonig:['Ernestine Schumann-Heink（历史录音）','Schubert_-_Schumann-Heink_-_Erlkönig.ogg','pd'],
 'chopin-ballade':['Frank Lévy，钢琴','Chopin_Ballade_no._1_in_G_minor,_Op._23_Frank_Lévy.mp3','by4'],
 'chopin-four':['录音演奏者见档案','Chopin,_Frédéric_-_Ballade_no._4_in_f_minor,_op._52.ogg','pd'],
 mahler:['Reinhold Behringer（Virtual Philharmonic 数字演奏）','Mahler_Symphony1_Movement3_VPO.oga','sa4'],
 'mahler-adagietto':['Peabody Symphony Orchestra','Mahler_Symphony_No._5,_IV._Adagietto.ogg','zero'],
 modern:['Laurens Goedhart，钢琴','Clair_de_lune_(Claude_Debussy)_Suite_bergamasque.ogg','by3']
};
const P='https://www.pentatonemusic.com/';
const court='https://www.court-circuit.fr/disque/les-espaces-acoustiques/';
const bmc='https://info.bmc.hu';
const lg=bmc+'/legacy/resources/mu/audiofiles/Ligeti/';
const externalAudio={
 "stravinsky-petrouchka":["皇家利物浦爱乐乐团","https://music.apple.com/us/album/petrushka-ballet-k-12-i-the-shrovetide-fair-1911-version/1536485047?i=1536485050","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/28/4e/89/284e89af-6d52-d48f-86a0-eb3763f7a38a/mzaf_13726571061131010730.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "boulez-structure":["Yvonne Loriod 与 Pierre Boulez，双钢琴","https://music.apple.com/us/album/structures-book-1-piece-no-1/1441850668?i=1441850670","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview128/v4/9e/49/a9/9e49a9a2-8046-0361-d6d9-0e25ce8702cf/mzaf_5386979307491788667.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "glass-einstein":["The Philip Glass Ensemble / Michael Riesman","https://music.apple.com/us/album/einstein-on-the-beach-knee-play-1/347496489?i=347496505","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/36/a2/0f/36a20f44-8826-14d7-f656-ee4b82c9c29c/mzaf_17633762274575750990.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "riley-inc":["Bang on a Can All-Stars","https://music.apple.com/us/album/in-c/410460575?i=410460715","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/83/75/f9/8375f9e2-3b4d-4fd1-a7c1-0170e0975118/mzaf_427671182466236221.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "shosta8-largo":["鲍罗丁四重奏","https://music.apple.com/us/album/string-quartet-no-8-in-c-minor-op-110-i-largo/696738283?i=696738629","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/81/06/57/810657ba-1d31-e2d8-d600-05a009699d7a/mzaf_17116026578486420424.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "nono-canto":["柏林爱乐乐团 / Claudio Abbado","https://music.apple.com/it/album/il-canto-sospeso-for-soprano-contralto-and-tenor/863318199?i=863318207","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/50/d6/07/50d607b7-491d-7447-0bcf-690c81f6cab9/mzaf_394442888341183616.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "saariaho-licht":["Hannu Lintu & Avanti! Chamber Orchestra","https://music.apple.com/us/album/lichtbogen/324789450?i=324789560","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b0/df/de/b0dfde63-e247-a32b-8edc-d98be18d3d69/mzaf_2498114835762927091.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "stockhausen-xi":["Sabine Liebner，钢琴","https://music.apple.com/us/album/klavierst%C3%BCck-xi-nr-7-version-1/1412097909?i=1412098619","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview128/v4/82/be/ea/82beea7b-1ba8-8cb4-0276-baebe8456041/mzaf_626080067665002755.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "haydn-joke":["Cuarteto Casals","https://music.apple.com/us/album/string-quartet-op-33-no-2-the-joke-iv-finale-presto/876635286?i=876635348","https://audio-ssl.itunes.apple.com/itunes-assets/Music6/v4/fd/41/47/fd4147bf-765f-9d2c-bc3e-36f3ddea1e53/mzaf_5355686786571873264.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "cage-changes":["David Tudor，钢琴","https://music.apple.com/us/album/music-of-changes-book-i/916144500?i=916144505","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d3/1f/5e/d31f5e86-f5e2-915b-8dc2-8b3512e05538/mzaf_2077503628191869884.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "messiaen-turangalila":["Yuja Wang, Cécile Lartigau, Boston Symphony Orchestra & Andris Nelsons","https://music.apple.com/us/album/turangal%C3%AEla-symphonie-i-introduction/1777784342?i=1777784583","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/aa/52/a3aa5272-b09a-e050-fca1-6743c754e002/mzaf_18332493043115215495.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "bartok-strings":["波士顿交响乐团 / 小泽征尔","https://music.apple.com/us/album/music-for-strings-percussion-and-celesta-sz-106-1/1452323461?i=1452323817","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/19/ba/fb/19bafbeb-0130-bea3-507f-6cb4bb333a60/mzaf_1138226430228847639.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "machaut-kyrie":["Oxford Camerata / Jeremy Summerly","https://music.apple.com/us/song/19640077","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e4/60/d5/e460d5ef-2b2d-41ce-f341-b07a5b7e82ab/mzaf_7429943763591641134.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "josquin-ave":["The Tallis Scholars / Peter Phillips","https://music.apple.com/us/song/128832989","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/20/c5/24/20c524e5-4b58-77f8-4049-6d1d83b2399d/mzaf_3697336679606111880.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "stockhausen-gesang":["施托克豪森原作 · 电子音乐","https://music.apple.com/us/song/666520628","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/2b/50/64/2b506418-8bc1-67d1-bc83-d257cae30c5b/mzaf_10373871693291913246.plus.aac.p.m4a","Apple Music 官方试听 · 节选"],
 "beethoven9-choral":["爱乐乐团与合唱团 / Benjamin Zander","https://www.benjaminzander.org/library/beethoven-symphony-no-9-3/","https://www.benjaminzander.org/uploads/2020/07/Beethoven%20-%20Symphony%20no.%209%20-%20LPO%20Commercial%20Recording.mp3#t=2801.18","指挥官网完整录音 · 从终乐章器乐赋格起播"],
 'wagner-liebestod':['Nina Stemme、柏林广播交响乐团 / Marek Janowski','https://www.pentatonemusic.com/product/richard-wagner-tristan-und-isolde/','5186404/track-21.mp3','PENTATONE 官方试听 · 第三幕〈爱之死〉'],
 'bartok-sonata3':['Andreas Bach，钢琴','https://haensslerprofil.de/shop/soloinstr-ohne-orchester/complete-bartok-piano/','https://real1.phononet.de/pmedien/016/240/403f8560550ddc3ed0fa551b4dd5ecd2.mp3','Hänssler Profil 官方试听'],
 'gesualdo-moro':['MIT Chamber Chorus','https://commons.wikimedia.org/wiki/File:Gesualdo-moro_lasso_al_mio_duolo.ogg','https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e3/Gesualdo-moro_lasso_al_mio_duolo.ogg/Gesualdo-moro_lasso_al_mio_duolo.ogg.mp3','CC BY-SA 2.0'],

 'schoenberg-pierrot':['Paula Robison 等（未改动原录音）','https://imslp.org/wiki/Special:ReverseLookup/315809','https://ks15.imslp.org/files/imglnks/usimg/4/43/IMSLP315809-PMLP09729-schoenberg_op21.mp3','CC BY-NC-ND 4.0 · 站内播放'],
 'schumann-dream':['《Diaries: Schumann》（PENTATONE）','diaries-schumann','5187128/PTC5187128_01_07_044k_2ch_60sec.mp3'],
 'schumann-arabeske':['《Diaries: Schumann》（PENTATONE）','diaries-schumann','5187128/PTC5187128_01_14_044k_2ch_60sec.mp3'],
 'rach2-first':['Musopen（原档未署演奏者）','https://commons.wikimedia.org/wiki/File:Sergei_Rachmaninoff_-_piano_concerto_no._2_in_c_minor,_op._18_-_i._moderato.ogg','https://upload.wikimedia.org/wikipedia/commons/transcoded/6/63/Sergei_Rachmaninoff_-_piano_concerto_no._2_in_c_minor%2C_op._18_-_i._moderato.ogg/Sergei_Rachmaninoff_-_piano_concerto_no._2_in_c_minor%2C_op._18_-_i._moderato.ogg.mp3#t=404.90','Musopen 公有领域录音 · 6:45 再现部'],
 'rach2-slow':['陈萨，钢琴（PENTATONE）','rachmaninov-piano-concerto-no-2-in-c-minor-op-18-sa-chen','5186944/track-3.mp3'],
 'ravel-dawn':['Orchestre symphonique de Montréal / Rafael Payare（PENTATONE）','ravel-daphnis-et-chloe-stravinsky-le-sacre-du-printemps','5187665/PTC5187665_01_11_044k_2ch_60sec.mp3'],
 'schoenberg-night':['Orchestre symphonique de Montréal / Rafael Payare（PENTATONE）','schoenberg-pelleas-und-melisande-verklarte-nacht','5187218/PTC5187218_01_13_044k_2ch_60sec.mp3'],
 'reich-eighteen':['Steve Reich and Musicians（Nonesuch）','https://www.nonesuch.com/albums/music-18-musicians','https://d2cstorage-a.akamaihd.net/nonesuch/music/603497092260/603497092260_01_30sec.mp3'],
 'ligeti-devils-staircase':['Pierre-Laurent Aimard，钢琴','https://music.apple.com/us/song/263084936','https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/13/f2/36/13f236ae-6f04-3a38-2035-f885a807abc5/mzaf_4084369811624881967.plus.aac.ep.m4a','Sony Classical 官方试听 · 节选'],
 'ligeti-clocks':['布达佩斯音乐中心档案试听',bmc+'/en/compositions/1112887729-clocks-and-clouds',lg+'clock_and_clouds/clock_and_clouds_1min.mp3','音乐中心试听'],
 'ligeti-atmos':['布达佩斯音乐中心档案试听',bmc+'/en/compositions/1112887721-atmosph232res',lg+'atmospheres/atmospheres_1min.mp3','音乐中心试听'],
 'ligeti-poeme':['布达佩斯音乐中心档案试听',bmc+'/en/compositions/1112887806-po232me-symphonique',lg+'poeme_symphonique/poeme_symphonique_1min.mp3','音乐中心试听'],
 'ligeti-lontano':['布达佩斯音乐中心档案试听',bmc+'/en/compositions/1112887763-lontano',lg+'lontano/lontano_1min.mp3','音乐中心试听'],
 'murail-gondwana':['Orchestre National de France / Yves Prin','https://www.tristanmurail.com/en/discographie.html','https://www.tristanmurail.com/audio/TR1572.mp3','作曲家官网试听'],
 'vivaldi-spring':['Arabella Steinbacher / Münchener Kammerorchester（PENTATONE）','four-seasons','5186746/track-3.mp3'],
 'schubert-linden':['Ian Bostridge / Thomas Adès（PENTATONE）','schubert-famous-pieces','5186931/track-16.mp3'],
 'scriabin-ecstasy':['JoAnn Falletta 指挥（GSI Artists）','https://www.gsiartists.com/joann-falletta-scriabin/','https://www.gsiartists.com/wp-content/uploads/2023/01/Scriabin-The-Poem-of-Ecstacy.wav#t=1033.86','经纪机构官方录音 · 17:14 小号起奏'],
 'shosta7':['Czech Philharmonic / Semyon Bychkov（PENTATONE）','shostakovich-symphonies-nos-5-7','5187660/PTC5187660_02_01_044k_2ch_60sec.mp3'],
 'messiaen-curlew':['Pierre-Laurent Aimard，钢琴（PENTATONE）','messiaen-catalogue-doiseaux','5186670/track-13.mp3'],
 schubert:['Francesco Piemontesi，钢琴（PENTATONE）','schubert-last-piano-sonatas','5186742/track-11.mp3'],
 'debussy-mer':['NBC Symphony Orchestra / Arturo Toscanini','https://taju.uniarts.fi/items/252e7a96-be63-4b5c-8212-c6e17ae4c698','https://taju.uniarts.fi/server/api/core/bitstreams/3b329e0a-2b40-4876-9f93-a8e1e0bf7fbf/content#t=464','芬兰艺术大学馆藏录音 · 7:44 切入高潮前'],
 'takemitsu-flock':['波士顿交响乐团 / 小泽征尔','https://music.apple.com/us/song/1452636975','https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c2/1b/01/c21b0126-3821-aeae-fcb8-fa02e4d1bace/mzaf_7592334190814741441.plus.aac.ep.m4a','Apple Music 正版发行试听 · 自乐队高潮起'],
 'sibelius5-climax':['波士顿爱乐乐团 / Benjamin Zander','https://www.benjaminzander.org/library/sibelius-symphony-no-5/','https://www.benjaminzander.org/uploads/2020/09/Sibelius-Symphony-no.-5-BPO-Live.mp3#t=1872','指挥官网现场录音 · 31:12 切入终章高潮'],
 'prokofiev2-storm':['Yefim Bronfman、纽约爱乐乐团 / Alan Gilbert','https://music.apple.com/us/song/362686909','https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/35/2c/1c/352c1c0e-c882-494c-d889-e645df575e33/mzaf_4583762536320774943.plus.aac.ep.m4a','Apple Music 官方试听 · 终乐章开头'],
 'haydn-surprise':['Christopher Hogwood / 古乐学会乐团','https://music.apple.com/us/song/1452165714','https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d2/46/f7/d246f794-573e-61a0-4435-73b815cc3385/mzaf_12642562065271324018.plus.aac.ep.m4a','Apple Music 官方试听 · 节选'],
 'elgar-nimrod':['DuPage Symphony Orchestra / Barbara Schubert（2012）','https://archive.org/details/dso20121118','https://archive.org/download/dso20121118/dso20121118-020-elgar-enigma-variations-IX-nimrod-adagio.mp3','CC BY-NC 3.0 US · 现场演奏','https://creativecommons.org/licenses/by-nc/3.0/us/'],
 'strauss-zarathustra':['芝加哥大学交响乐团 / Barbara Schubert（2000）','https://archive.org/details/uso20000527','https://ks15.imslp.org/files/imglnks/usimg/e/e8/IMSLP83001-PMLP12187-uso20000527-01-strauss-zarathustra-partI_vbr.mp3#t=26.66,110.35','CC BY-NC-ND 3.0 US · 从第一声小号听到序奏收束','https://creativecommons.org/licenses/by-nc-nd/3.0/us/'],
 'saintsaens3-organ':['Christopher Jacobson、瑞士罗曼德管弦乐团 / 山田和树','saint-saens-poulenc-widor-works-for-organ-and-orchestra','5186638/track-4.mp3#t=0.39','PENTATONE 官方试听 · 从终章管风琴和弦起'],
 'bruckner8-finale':['Marek Janowski / 瑞士罗曼德管弦乐团','anton-bruckner-symphony-no-8-in-c-minor','5186371/track-4.mp3','PENTATONE 官方试听 · 终乐章开头'],
 'mahler9-first':['捷克爱乐乐团 / Semyon Bychkov','gustav-mahler-symphonies-1-9','5187490/PTC5187490_11_01_044k_2ch_60sec.mp3#t=10.58','PENTATONE 官方试听 · 从开篇竖琴起奏'],
 jupiter:['Bruno Walter / 纽约爱乐乐团 · 终乐章再现部','https://commons.wikimedia.org/wiki/File:Wolfgang_Amadeus_Mozart_-_Symphony_No._41_4th_Movement_(Jupiter),_K.551.ogg','https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6b/Wolfgang_Amadeus_Mozart_-_Symphony_No._41_4th_Movement_%28Jupiter%29%2C_K.551.ogg/Wolfgang_Amadeus_Mozart_-_Symphony_No._41_4th_Movement_%28Jupiter%29%2C_K.551.ogg.mp3#t=192.45','CC BY-SA 3.0 · 自 3:12 起'],
 'beethoven7-finale':['NDR Radiophilharmonie / Andrew Manze（PENTATONE，2020 发行）','beethoven-symphonies-5-7','5186814/track-9.mp3'],
 classical:['NDR Radiophilharmonie / Andrew Manze（PENTATONE，2020 发行）','beethoven-symphonies-5-7','5186814/track-1.mp3'],
 'wagner-ride':['Rundfunk-Sinfonieorchester Berlin / Marek Janowski（PENTATONE）','richard-wagner-die-walkure','5186407/track-33.mp3'],
 'rite-augurs':['Frankfurt Radio Symphony / Andrés Orozco-Estrada（PENTATONE）','igor-stravinsky-the-rite-of-spring-the-firebird-suite-1919','5186556/track-2.mp3'],
 'shosta5-finale':['Czech Philharmonic / Semyon Bychkov（PENTATONE）','shostakovich-symphonies-nos-5-7','5187660/PTC5187660_01_04_044k_2ch_60sec.mp3'],
 'messiaen-warbler':['Pierre-Laurent Aimard，钢琴（PENTATONE）','messiaen-catalogue-doiseaux','5186670/track-7.mp3'],
 'reich-phase':['Nurit Tilles、Edmund Niemann，双钢琴（Nonesuch）','https://www.nonesuch.com/albums/early-works','https://d2cstorage-a.akamaihd.net/nonesuch/music/603497092062/603497092062_02_30sec.mp3'],
 'grisey-partiels':['Ensemble Court-Circuit / Pierre-André Valade',court,'https://www.court-circuit.fr/wp-content/uploads/2018/04/G.-Grisey-Les-Espaces-Acoustiques-periode-pour-18-musiciens.mp3','乐团官方音频'],
 'grisey-periodes':['Ensemble Court-Circuit / Pierre-André Valade',court,'https://www.court-circuit.fr/wp-content/uploads/2018/04/G.-Grisey-Les-Espaces-Acoustiques-p%C3%A9riode-pour-7-musiciens.mp3','乐团官方音频'],
};
const videos={
 'ligeti-devils-staircase':['Pierre-Laurent Aimard 官方演出','uoLam2O3gtY',0],
 'stockhausen-gesang':['施托克豪森 · 厂牌授权录音（The Orchard）','o0TIJ7d7lYY',0],

 'machaut-kyrie':['Oxford Camerata / Jeremy Summerly','RGVFOBI4UQ0',0],
 'josquin-ave':['The Tallis Scholars / Peter Phillips','Ca14d8rJp3M',0],
 'gesualdo-moro':['Calmus Ensemble（环球音乐发行）','FDypjUoaJBw',0],
 'haydn-joke':['Emerson String Quartet','9203GGcUnZI',0],
 'liszt-sonata':['Krystian Zimerman（Deutsche Grammophon）','GfgBORsUhW4',0],
 'schoenberg-pierrot':['Christine Schäfer（唱片发行录音）','41KmFzZeO-s',0],
 'stravinsky-petrouchka':['Frankfurt Radio Symphony / Tianyi Lu','qoQburV9hpU',0],
 'bartok-strings':['Orchestre Philharmonique de Radio France / Alan Gilbert','HGJcsTtJ188',0],
 'shosta8-largo':['Hagen Quartett（Universal Music Group）','Rz2rCAQX3s8',0],
 'boulez-structure':['陈必先等，双钢琴（唱片发行录音）','WWK1T3l3lWk',0],
 'nono-canto':['Berliner Philharmoniker / Claudio Abbado（Sony Classical）','06Wso30EUkY',0],
 'cage-changes':['David Tudor，钢琴（Hat Hut Records）','FRyb47cz5mo',0],
 'stockhausen-xi':['Sabine Liebner，钢琴（Wergo）','KiqJLKxyQlY',0],
 'messiaen-turangalila':['《图兰加利亚》第一乐章，厂牌发行录音','2-easfsrUzk',0],
 'ligeti-atmos':['Frankfurt Radio Symphony / Christoph Eschenbach','E-bemE-bCXQ',0],
 'ligeti-poeme':['100 台节拍器，演出记录','EZ3svyRqNd4',0],
 'ligeti-lontano':['WDR Sinfonieorchester / Roderick Cox','BBZxLqbRrPQ',0],
 'reich-eighteen':['《十八位音乐家的音乐》开篇〈Pulses〉，厂牌发行录音','ewRrkQq_mVU',0],
 'glass-einstein':['Philip Glass Ensemble，第一段 Knee Play','FowSeDVoV48',0],
 'riley-inc':['Bang on a Can All-Stars','-gCsDeL4WYA',0],
 'saariaho-licht':['Avanti Chamber Orchestra / Hannu Lintu（Ondine）','SZYx9X_N-RQ',0],
 'beethoven9-choral':['Singapore Symphony Orchestra、合唱团及青年合唱团（2024 年现场）','NDkj2df4pPI',0],
 'ligeti-clocks':['Frankfurt Radio Symphony / Alain Altinoglu（2023 年现场）','yS2ci3ovd24',2689],
};
const bandcamp={
 'stockhausen-gesang':['Other Minds / OTR · 电子原作','https://otrj.bandcamp.com/album/studie-i-studie-ii-gesang-der-juenglinge',1448958537],
 'beethoven9-choral':['伦敦交响乐团 · 官方录音','https://londonsymphonyorchestra.bandcamp.com/track/symphony-no-9-in-d-minor-op-125-choral-iv-presto-allegro-assai-choral-finale-o-freunde-nicht-diese-t-ne',1290563726],
 'riley-inc':['Bang on a Can All-Stars · 官方录音','https://bangonacan.bandcamp.com/album/terry-riley-in-c',4036789522],
 'boulez-structure':['Other Minds / OTR · 巴登-巴登录音','https://otrj.bandcamp.com/album/structures-the-complete-baden-baden-recordings',57137942],
};
export function film(key){
 if(bandcamp[key]){
  const [performer,source,track]=bandcamp[key];
  return {performer,source,url:'https://bandcamp.com/EmbeddedPlayer/track='+track+'/size=large/bgcol=ffffff/linkcol=333333/artwork=none/transparent=true/'};
 }

 if(!videos[key])return null;
 const [performer,id,start]=videos[key];
 return {performer,id,start,source:'https://www.youtube.com/watch?v='+id+(start?'&t='+start+'s':'')};
}
export function master(key){
 if(extraCredits[key]){const [performer,source,license,terms]=extraCredits[key];return {performer,source,license,terms,url:'music/'+key+'.mp3?v=12'};}
 if(externalAudio[key]){
  const [performer,rawSource,rawURL,kind='厂牌原始试听',rawTerms]=externalAudio[key];
  const source=rawSource.startsWith('https:')?rawSource:P+'product/'+rawSource+'/';
  const url=rawURL.startsWith('https:')?rawURL:P+'wp-content/uploads/samples/'+rawURL;
  return {performer,source,url,license:kind,terms:rawTerms||(kind.startsWith('CC BY-SA 3.0')?rights.sa3[1]:kind==='CC BY-SA 2.0'?rights.sa2[1]:source),remote:true};
 }
 const m=masters[key];
 if(!m)return null;
 const [performer,filename,k]=m,[license,terms]=rights[k];return {performer,source:C+encodeURIComponent(filename),license,terms,url:'music/'+key+'.mp3?v=12'};
}
export function media(box){
 let number=0,choice=null,ready='',cue=0,cueEnd=0,segmentFinished=false,blocked=false,manualPause=false;
 const player=box.audio;
 function set(label,mode){box.state(label,mode);box.button.dataset.state=mode;}
 const atCue=()=>cue===0||(player.readyState>=1&&!player.seeking&&player.currentTime>=cue-.025);
 function seekCue(){
  if(cue>0&&player.readyState>=1&&!player.seeking&&player.currentTime<cue-.025
     &&(!Number.isFinite(player.duration)||cue<player.duration))player.currentTime=cue;
 }
 function releaseCue(){
  if(!ready)return;
  player.muted=!atCue();
  if(!player.muted&&!player.paused&&player.readyState>=2&&box.button.dataset.state==='loading')set('正在播放','playing');
 }
 function play(){
  if(!ready)return;
  blocked=false;player.volume=1;
  if((player.ended||segmentFinished)&&(cue>0||cueEnd>0))player.currentTime=cue;
  segmentFinished=false;
  seekCue();player.muted=!atCue();
  const hit=number;
  player.play().then(()=>{if(hit===number&&!player.paused&&atCue())set('正在播放','playing')}).catch(e=>{
   if(hit!==number||e.name==='AbortError')return;
   if(e.name==='NotAllowedError'){blocked=true;set('点一次播放即可继续听','blocked');}
   else set('此录音暂时无法播放，可在曲目里打开来源','error');
  });
 }
 function select(track,auto=true){
  number++;choice=track;blocked=false;ready='';cue=0;cueEnd=0;segmentFinished=false;player.pause();
  if(!track){player.removeAttribute('src');player.load();set('点「播放」打开站内录音','external');return;}
  ready=track.url;
  const fragment=ready.match(/#t=(\d+(?:\.\d+)?)(?:,(\d+(?:\.\d+)?))?/);
  cue=Number(fragment?.[1]??0);cueEnd=Number(fragment?.[2]??0);
  player.muted=cue>0;
  set(manualPause&&auto?'已暂停':'录音载入中…',manualPause&&auto?'paused':'loading');
  if(player.getAttribute('src')===ready)player.load();
  else player.src=ready;
  if(!manualPause||!auto){manualPause=false;play();}
 }
 function start(){
  if(!choice){box.external();return;}
  manualPause=false;
  if(player.error) {
   if(box.external?.())return;
   select(choice,false);return;
  }
  play();
 }
 function quiet(){
  manualPause=true;blocked=false;player.pause();
  if(choice)set('已暂停','paused');
 }
 // Some browsers start the media request before honoring a fragment. Keep that pre-roll silent.
 player.addEventListener('loadedmetadata',()=>{seekCue();releaseCue();});
 player.addEventListener('seeking',()=>{if(ready&&cue>0)player.muted=true;});
 player.addEventListener('seeked',()=>{seekCue();releaseCue();});
 player.addEventListener('playing',()=>{seekCue();releaseCue();});
 function finish(){
  if(segmentFinished||!ready)return;
  segmentFinished=true;set('这段已播完','ended');box.ended?.();
 }
 function endFragment(){
  if(cueEnd>cue&&!manualPause&&player.readyState>=1&&player.currentTime>=cueEnd-.04){
   if(!player.paused)player.pause();finish();
  }
 }
 player.addEventListener('timeupdate',endFragment);
 player.addEventListener('pause',endFragment);
 player.addEventListener('ended',finish);
 player.addEventListener('error',()=>{if(player.getAttribute('src')&&player.error)set('录音暂时无法播放，点「重试播放」再试一次','error');});
 box.button.addEventListener('click',()=>{
  if(!player.paused&&!player.ended){quiet();return;}
  start();
 });
 document.addEventListener('click',e=>{if(blocked&&!manualPause&&!e.target.closest('button,a')&&ready)play();},{capture:true});
 return {select,start,quiet};
}
