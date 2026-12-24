(function(global){'use strict';
let timer=null,active=false,loop=false,sources=[],onTick=()=>{},onEnd=()=>{};
const cache=new Map();
// mikser na żywo: gitary mają własne szyny, reszta czyta mix w chwili zagrania
const mix={lead:.85,accomp:.55,drums:.6,bass:0,chords:0,melody:0,metronome:false};
let buses=null;
function setMix(m){
 Object.assign(mix,m);
 if(buses){const t=audio().currentTime;for(const k in buses)buses[k].gain.setTargetAtTime(mix[k],t,.02);}
}
// Długa próbka Karplusa-Stronga dla danej wysokości; długość nuty nadaje obwiednia.
function string(midi,muted){
 const ctx=audio(),key=midi+(muted?'m':'');
 if(cache.has(key))return cache.get(key);
 const sr=ctx.sampleRate,f=440*2**((midi-69)/12),P=Math.round(sr/f+.5),len=sr*(muted?1:6);
 const buffer=ctx.createBuffer(1,len,sr),d=buffer.getChannelData(0),damp=muted?.965:.9995;
 for(let i=0;i<len;i++)d[i]=i<P?Math.random()*2-1:damp*.5*(d[i-P]+d[i-P+1]);
 const out={buffer,tune:f*(P-.5)/sr};cache.set(key,out);return out;
}
// Jedno szarpnięcie = jeden głos; hammer-on, pull-off i slide zmieniają tylko wysokość.
function voice(chain,t0,sec,volume,out){
 const ctx=audio(),first=chain[0],muted=first.technique==='palm-mute';
 const {buffer,tune}=string(first.midi,muted);
 const src=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter(),nodes=[src];
 src.buffer=buffer;filter.type='lowpass';filter.frequency.value=muted?1100:5000;
 const rate=midi=>tune*2**((midi-first.midi)/12),start=t0+first.beat*sec;
 const level=volume*(first.velocity||.7)*.6;let end=start;
 src.playbackRate.setValueAtTime(tune,start);
 gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(level,start+.004);
 chain.forEach((e,i)=>{
  const t=t0+e.beat*sec,dur=e.duration*sec,from=i?rate(chain[i-1].midi):tune,to=rate(e.midi);
  if(i){
   src.playbackRate.setValueAtTime(from,t);
   src.playbackRate.linearRampToValueAtTime(to,t+(e.technique==='slide'?Math.min(.12,dur*.6):.008));
   gain.gain.setValueAtTime(level*.8,t);gain.gain.linearRampToValueAtTime(level*(e.technique==='hammer-on'?1:.85),t+.012);
  }
  if(e.technique==='bend'){
   src.playbackRate.setValueAtTime(to,t+Math.min(.07,dur*.15));
   src.playbackRate.linearRampToValueAtTime(rate(e.bendTargetMidi),t+Math.min(.35,dur*.55));
  }
  if(e.technique==='vibrato'||(e.technique==='bend'&&dur>.6)){
   const lfo=ctx.createOscillator(),depth=ctx.createGain();lfo.frequency.value=5.6;
   const from2=t+Math.min(.25,dur*.35),amount=rate(e.technique==='bend'?e.bendTargetMidi:e.midi)*.025;
   depth.gain.setValueAtTime(0,t);depth.gain.setValueAtTime(0,from2);
   depth.gain.linearRampToValueAtTime(amount,from2+.15);depth.gain.setValueAtTime(0,t+dur);
   lfo.connect(depth).connect(src.playbackRate);lfo.start(from2);lfo.stop(t+dur);nodes.push(lfo);
  }
  end=t+dur;
 });
 gain.gain.setTargetAtTime(0,Math.max(start+.02,end-.02),.018);
 src.connect(filter).connect(gain).connect(out);src.start(start);src.stop(end+.15);
 sources.push(...nodes);
}
const LEGATO=['hammer-on','pull-off','slide'];
function chains(events){
 const out=[];
 for(const e of [...events].sort((a,b)=>a.beat-b.beat)){
  const c=out[out.length-1],p=c&&c[c.length-1];
  if(p&&LEGATO.includes(e.technique)&&p.string===e.string&&Math.abs(p.beat+p.duration-e.beat)<.01)c.push(e);else out.push([e]);
 }
 return out;
}
function stop(){
 if(window.RiffyBand&&window.Band)RiffyBand.stop();
 active=false;clearTimeout(timer);
 sources.forEach(n=>{try{n.stop();n.disconnect()}catch(e){}});sources=[];
 if(buses){Object.values(buses).forEach(b=>b.disconnect());buses=null;}
}
const METERS={'4/4':4,'3/4':4,'6/8':2}; // kroki perkusji na jeden beat
function click(t,accent,vol){
 const ctx=audio(),o=ctx.createOscillator(),g=ctx.createGain();
 o.frequency.setValueAtTime(accent?1600:1100,t);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);
 o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.06);sources.push(o);
}
function play(comp,opts={}){
 stop();const ctx=audio();loop=!!opts.loop;active=true;
 const beats=comp.timeSignature[0],from=(opts.startBar||0)*beats,to=((opts.endBar??comp.bars-1)+1)*beats;
 const drums=opts.drums,spb=METERS[comp.settings.meter]||4;
 if(drums){Drums.init();Drums.setMasterVolume(.7);Object.assign(Drums.channelSounds,drums.sounds);Object.assign(Drums.channelVolumes,drums.volumes);Object.assign(Drums.channelMuted,drums.muted);}
 let speed=opts.speed||1,queue=[],end=ctx.currentTime+.15;
 const passes=[];
 const live={bass:true,chords:true,melody:true,get bassVolume(){return mix.bass},get chordsVolume(){return mix.chords},get melodyVolume(){return mix.melody}};
 buses={};for(const k of ['lead','accomp']){buses[k]=ctx.createGain();buses[k].gain.value=mix[k];buses[k].connect(ctx.destination);}
 if(opts.band)RiffyBand.prepare(opts.band.set);
 function addPass(){
  const sec=60/comp.bpm/speed,start=end,t0=start-from*sec;end=start+(to-from)*sec;
  passes.push({start,end,sec,speed});
  for(const tr of comp.tracks){
   const lead=tr.id==='lead';
   const events=tr.events.filter(e=>e.beat>=from&&e.beat<to);
   (lead?chains(events):events.map(e=>[e])).forEach(c=>voice(c,t0,sec,lead?1:.6,buses[lead?'lead':'accomp']));
  }
  // perkusja i klik trafiają do kolejki, żeby Stop działał od razu
  for(let beat=from;beat<to;beat++){
   const t=t0+beat*sec;
   queue.push({t,run:()=>{if(mix.metronome)click(t,beat%beats===0,.25)}});
   if(!drums)continue;
   for(let k=0;k<spb;k++){
    const step=(beat%beats)*spb+k,i=step%drums.steps,sd=sec/spb,at=t+k*sd+(step%2?drums.swing/100*.34*sd:0);
    for(const ch in drums.grid){const v=drums.grid[ch][i];if(!v)continue;const n=v>=4?v-2:1,g=v===2?1.3:v===3?.5:1;
     for(let x=0;x<n;x++){const tt=at+x*sd/n;queue.push({t:tt,run:()=>Drums.trigger(ch,tt,false,g*mix.drums/.6)});}}
   }
  }
  if(opts.band)for(let n=from/beats;n<to/beats;n++)RiffyBand.bar(comp,n,opts.band.set,live,sec).forEach(e=>queue.push({t:t0+(n*beats+e.at)*sec,run:t=>e.run(t)}));
  queue.sort((a,b)=>a.t-b.t);
 }
 if(opts.countIn){const sec=60/comp.bpm/speed;for(let i=0;i<beats;i++)click(end+i*sec,i===0,.4);end+=beats*sec;}
 addPass();
 const tick=()=>{
  if(!active)return;const now=ctx.currentTime;
  if(loop&&now>end-.4){if(opts.ramp&&speed<1)speed=Math.min(1,speed+.05);addPass();}
  while(queue.length&&queue[0].t<now+.2){const q=queue.shift();q.run(Math.max(q.t,now));}
  while(passes.length>1&&now>=passes[1].start)passes.shift();
  if(now>=end){stop();onEnd();return;}
  const c=passes[0],beat=from+Math.max(0,now-c.start)/c.sec;
  onTick(beat,Math.floor(beat/beats),c.speed);timer=setTimeout(tick,30);
 };
 tick();
}
function setLoop(v){loop=!!v;}function isPlaying(){return active;}function setCallbacks(tick,end){onTick=tick||onTick;onEnd=end||onEnd;}
global.RiffyPlayer={setMix,play,stop,setLoop,isPlaying,setCallbacks};
})(window);
