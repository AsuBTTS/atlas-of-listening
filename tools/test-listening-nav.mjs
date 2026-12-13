import assert from 'node:assert/strict';
import {test} from 'node:test';
import {movements} from '../dist/movements.mjs';
import {master} from '../dist/recordings.mjs';
import {listeningTimeline,trackDestination,ordinal} from '../dist/listening-nav.mjs';
import {listeningNote} from '../dist/listen-notes.mjs';

const timeline=listeningTimeline(movements);
const idx=id=>movements.findIndex(p=>p.id===id);
test('one scene per track, no extra beats, no omitted recordings, and continuous dock navigation',()=>{
 let position=0,seen=[];
 for(let i=0;i<timeline.events.length;i++){
  const {stage,work}=timeline.events[position], entry=movements[stage].works[work];
  assert.ok(master(entry[2])?.url,entry[2]);
  assert.ok(listeningNote(movements[stage],entry)[0],entry[2]);
  seen.push(entry);
  position=trackDestination(timeline,position,1).index;
 }
 assert.deepEqual(seen,movements.flatMap(p=>p.works));
 assert.equal(position,0);
});
test('back crosses to the previous chapter’s last track; all counts come from actual tracks',()=>{
 const first=timeline.offsets[idx('beethoven-choral')];
 const back=trackDestination(timeline,first,-1);
 assert.equal(back.kind,'chapter');assert.equal(back.stage,idx('classical'));assert.equal(back.work,1);
 assert.equal(trackDestination(timeline,0,-1),null);
 assert.equal(ordinal(1),'一');assert.equal(ordinal(4),'四');assert.equal(ordinal(12),'十二');
 const stage=idx('strauss'),j=timeline.offsets[stage];
 assert.equal(timeline.events[j].work,0);
 assert.equal(trackDestination(timeline,j,1).kind,'track');
 assert.equal(trackDestination(timeline,j+1,1).kind,'chapter');
});

test('the revised Classical, Beethoven and Mahler playlists are exact',()=>{
 const keys=id=>movements[idx(id)].works.map(w=>w[2]);
 assert.deepEqual(keys('classical'),['jupiter','haydn-surprise']);
 assert.deepEqual(keys('beethoven-choral'),['beethoven7-finale','beethoven9-choral']);
 assert.equal(idx('romantic-late'),12);
 assert.deepEqual(keys('romantic-late'),['mahler2-coda','mahler9-first']);
 assert.deepEqual(keys('rachmaninoff'),['rach2-first','sibelius5-climax']);
 assert.ok(keys('shostakovich').includes('prokofiev2-storm'));
 assert.deepEqual(keys('wagner'),['wagner-ride','wagner-liebestod']);
 assert.deepEqual(keys('messiaen'),['messiaen-warbler','messiaen-turangalila','takemitsu-flock']);
 assert.deepEqual(keys('ligeti'),['ligeti-clocks','ligeti-devils-staircase']);
 assert.deepEqual(keys('bruckner'),['bruckner8-finale','saintsaens3-organ']);
 assert.deepEqual(keys('scriabin'),['scriabin-ecstasy']);
 assert.equal(movements.flatMap(p=>p.works).filter(w=>w[0]==='scriabin').length,1);
 assert.deepEqual(keys('strauss'),['strauss-zarathustra','elgar-nimrod']);
 assert.deepEqual(keys('spectral'),['grisey-partiels','murail-gondwana']);
});
