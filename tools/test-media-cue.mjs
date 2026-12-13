import assert from 'node:assert/strict';
import {test} from 'node:test';
import {media} from '../dist/recordings.mjs';

class FixtureAudio extends EventTarget{
 paused=true;ended=false;muted=false;seeking=false;readyState=0;duration=60;url='';time=0;
 get currentTime(){return this.time;}
 set currentTime(t){this.time=t;this.seeking=true;}
 set src(s){this.url=s;this.readyState=0;this.time=0;}
 getAttribute(k){return k==='src'?this.url:null;}
 pause(){this.paused=true;}
 play(){this.paused=false;return Promise.resolve();}
}
test('an audio fragment is silent until the requested seek lands',async ()=>{
 globalThis.document=new EventTarget();
 const audio=new FixtureAudio(),button=Object.assign(new EventTarget(),{dataset:{}});
 const player=media({audio,button,state(){}});
 player.select({url:'https://example.com/recording.mp3#t=10.58'});
 assert.equal(audio.muted,true);
 audio.readyState=2;
 audio.dispatchEvent(new Event('playing'));
 assert.equal(audio.currentTime,10.58);
 assert.equal(audio.muted,true);
 audio.seeking=false;audio.dispatchEvent(new Event('seeked'));
 assert.equal(audio.muted,false);
 assert.equal(button.dataset.state,'playing');
 player.select({url:'https://example.com/aria.mp3'});
 assert.equal(audio.muted,false);
 await Promise.resolve();
 assert.equal(button.dataset.state,'playing');
});

test('a timed end stops the current piece once and replay returns to the start cue',async ()=>{
 globalThis.document=new EventTarget();
 const audio=new FixtureAudio(),button=Object.assign(new EventTarget(),{dataset:{}});
 let ended=0;const player=media({audio,button,state(){},ended(){ended++;}});
 player.select({url:'https://example.com/tone-poem.mp3#t=12,80'});
 audio.readyState=2;audio.duration=180;
 audio.time=80;audio.dispatchEvent(new Event('pause'));audio.dispatchEvent(new Event('timeupdate'));
 assert.equal(ended,1);assert.equal(button.dataset.state,'ended');
 player.start();assert.equal(audio.currentTime,12);
});
