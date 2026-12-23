(function(global){'use strict';
let timers=[],active=false,loop=false,composition=null,onTick=()=>{},onEnd=()=>{};
let speed=1,leadVolume=.85,accompVolume=.55,withAccomp=true;
function clear(){timers.forEach(clearTimeout);timers=[];active=false;}
function tone(midi,when,duration,volume,technique,bendSemitones=1){
 // Karplus–Strong z dłuższym wybrzmieniem i obwiednią zależną od wartości rytmicznej.
 const ctx=audio(),sr=ctx.sampleRate,f=440*Math.pow(2,(midi-69)/12),period=Math.max(2,Math.round(sr/f));
 const seconds=Math.max(.12,Math.min(4,duration+.42));
 const length=Math.max(period*8,Math.ceil(sr*seconds));
 const buffer=ctx.createBuffer(1,length,sr),data=buffer.getChannelData(0);
 for(let i=0;i<period+2&&i<length;i++)data[i]=(Math.random()*2-1)*(i===0?1:.82);
 // Współczynnik bliski 1 daje słyszalny ton zamiast krótkiego kliknięcia.
 const damping=technique==='palm-mute'?.9994:.999985;
 for(let i=period+2;i<length;i++)data[i]=damping*.5*(data[i-period]+data[i-period+1]);
 const source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
 source.buffer=buffer;filter.type='lowpass';filter.frequency.value=technique==='palm-mute'?1450:5200;filter.Q.value=.55;
 const t=ctx.currentTime+Math.max(0,when),legato=technique==='hammer-on'||technique==='pull-off'||technique==='slide';
 if(technique==='bend'){
   const semitones=Number.isFinite(bendSemitones)?bendSemitones:1;
   const targetRate=Math.pow(2,semitones/12),rise=Math.max(.12,Math.min(.32,duration*.42));
   source.playbackRate.setValueAtTime(1,t);
   source.playbackRate.linearRampToValueAtTime(targetRate,t+rise);
   source.playbackRate.setValueAtTime(targetRate,t+duration);
 }
 else if(technique==='slide'){source.playbackRate.setValueAtTime(.90,t);source.playbackRate.linearRampToValueAtTime(1,t+Math.min(.22,duration*.55));}
 else if(technique==='vibrato'){
   const start=t+Math.max(.08,duration*.38),span=Math.max(.08,duration*.58);
   const curve=Float32Array.from({length:64},(_,i)=>1+.009*Math.sin(i/63*Math.PI*10));
   source.playbackRate.setValueCurveAtTime(curve,start,span);
 }
 const level=Math.max(.0001,volume)*(legato?.48:technique==='palm-mute'?.62:.72);
 const attack=legato?.003:.012,release=technique==='palm-mute'?.055:.16;
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(level,t+attack);
 gain.gain.setValueAtTime(level,t+attack+Math.max(.015,duration-attack));
 gain.gain.setTargetAtTime(.0001,t+duration,release/3);
 source.connect(filter).connect(gain).connect(ctx.destination);source.start(t);source.stop(t+duration+release*5+.03);
}
function play(comp,opts={}){
 stop();const ctx=audio();if(ctx.state==='suspended')ctx.resume();composition=comp;speed=opts.speed||1;loop=!!opts.loop;
 leadVolume=opts.leadVolume??.85;accompVolume=opts.accompVolume??.55;withAccomp=opts.withAccomp!==false;
 const position=opts.startBar||0,beats=comp.timeSignature[0],beatMs=60000/comp.bpm/speed,total=comp.bars*beats,start=position*beats;
 const tracks=comp.tracks.filter(t=>t.id==='lead'||(t.id==='accompaniment'&&withAccomp));
 const origin=performance.now();active=true;
 for(const tr of tracks){const vol=tr.id==='lead'?leadVolume:accompVolume;for(const ev of tr.events){if(ev.beat<start)continue;
  const delay=(ev.beat-start)*beatMs,duration=ev.duration*beatMs/1000;
  timers.push(setTimeout(()=>{if(active)tone(ev.midi,0,duration,vol*(ev.velocity||.7),ev.technique,ev.bendSemitones||1);},delay));
 }}
 const totalMs=(total-start)*beatMs;
 const tick=()=>{if(!active)return;const elapsed=performance.now()-origin,beat=start+elapsed/beatMs;
  onTick(Math.min(total-1e-4,beat),Math.floor(beat/beats));
  if(elapsed>=totalMs){if(loop){play(comp,{...opts,startBar:0,loop:true});}else{stop();onEnd();}return;}
  timers.push(setTimeout(tick,30));
 };
 timers.push(setTimeout(tick,0));
}
function stop(){clear();}
function setLoop(v){loop=!!v;}function isPlaying(){return active;}function setCallbacks(tick,end){onTick=tick||onTick;onEnd=end||onEnd;}
global.RiffyPlayer={play,stop,setLoop,isPlaying,setCallbacks};
})(window);
