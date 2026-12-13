import assert from 'node:assert/strict';
import {test} from 'node:test';
import {movements} from '../dist/movements.mjs';
import {master,film} from '../dist/recordings.mjs';
import {trackDestination} from '../dist/listening-nav.mjs';

const panels=movements.map(p=>({...p,works:p.works.filter(w=>master(w[2])||film(w[2]))}));
const idx=id=>panels.findIndex(p=>p.id===id);
test('the dock visits each playable track exactly once before restarting',()=>{
 let cursor={stage:0,beat:0,work:0},visited=[];
 for(let i=0;i<panels.flatMap(p=>p.works).length;i++){
  visited.push(panels[cursor.stage].works[cursor.work]);
  cursor=trackDestination(panels,cursor.stage,cursor.beat,cursor.work,1);
 }
 assert.deepEqual(visited,panels.flatMap(p=>p.works));
 assert.deepEqual(cursor,{stage:0,beat:0,work:0,kind:'restart'});
});
test('next and back do not skip tracks when a chapter has more tracks than beats',()=>{
 const stage=idx('classical'), after=trackDestination(panels,stage,1,1,1);
 assert.deepEqual(after,{stage,beat:1,work:2,kind:'track'});
 const previous=trackDestination(panels,idx('beethoven-choral'),0,0,-1);
 assert.deepEqual(previous,{stage,beat:1,work:3,kind:'chapter'});
});
test('the new chapters use native recordings, and La Mer uses the second beat',()=>{
 for(const id of ['bruckner','strauss']){
  const p=panels[idx(id)];
  assert.ok(p.works.length>0&&master(p.works[0][2])?.url);
 }
 assert.deepEqual(trackDestination(panels,idx('modern'),0,0,1),{stage:idx('modern'),beat:1,work:1,kind:'track'});
});
