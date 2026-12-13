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
 assert.equal(back.kind,'chapter');assert.equal(back.stage,idx('classical'));assert.equal(back.work,3);
 assert.equal(trackDestination(timeline,0,-1),null);
 assert.equal(ordinal(1),'一');assert.equal(ordinal(4),'四');assert.equal(ordinal(12),'十二');
 for(const id of ['bruckner','strauss']){
  const stage=idx(id), i=timeline.offsets[stage];
  assert.equal(timeline.events[i].work,0);assert.equal(trackDestination(timeline,i,1).kind,'chapter');
 }
});
