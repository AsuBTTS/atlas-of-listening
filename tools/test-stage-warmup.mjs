import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import manifest from '../dist/portrait-manifest.mjs';
import {createStageWarmup} from '../dist/warmup.mjs';

test('legacy JSON and active manifest contain identical portrait credits',async ()=>{
 assert.deepEqual(manifest,JSON.parse(await readFile(new URL('../dist/portraits.json',import.meta.url),'utf8')));
});

test('adjacent beats and chapters predecode; urgent navigation uses the prepared node',async ()=>{
 const jobs=[], images=[], modelJobs=[], built=[];
 globalThis.requestIdleCallback=job=>{jobs.push(job);};
 globalThis.Image=class {
  decode(){return new Promise(resolve=>{this.complete=resolve;images.push(this);});}
 };
 const list=['a','b','c','d','e','f','g'].map(id=>({id,works:['opening','second']}));
 const warmup=createStageWarmup({
  panels:list,faceForWork:(p,j)=>j>=0&&j<p.works.length?p.id+j:null,portraitPath:id=>id+'.webp',
  art:p=>{built.push(p.id);return {id:p.id};},
  warm3D:p=>modelJobs.push(p.id),retain3D:()=>{},
 });
 function flush(){while(jobs.length)jobs.shift()();}
 warmup.art(list[0]);
 const first=warmup.portrait('a0',true);
 warmup.window(0,'a0',0);flush();
 assert.deepEqual(images.map(x=>x.src),['a0.webp','a1.webp','b0.webp']);
 assert.deepEqual(modelJobs,['b','c']);
 assert.equal(warmup.art(list[1]).id,'b');assert.deepEqual(built,['a','b','c']);
 images.forEach(img=>img.complete());
 await Promise.all([first.promise,warmup.portrait('b0').promise]);flush();
 const prepared=warmup.portrait('b0',true);
 assert.equal(prepared.ready,true);assert.equal(prepared.img,images[2]);
 assert.equal(images.some(img=>img.src==='g0.webp'),false);
 warmup.window(6,'g0',0);
 assert.notEqual(warmup.portrait('b0',true),prepared,'distant decoded assets should be released');
});
