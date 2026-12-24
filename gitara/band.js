// Bas, akordy i melodia z setu rytmomatu, przełożone na tonację i akordy generatora.
(function(global){
'use strict';
const SRC={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],pentMinor:[0,3,5,7,10],pentMajor:[0,2,4,7,9],dorian:[0,2,3,5,7,9,10],mixolydian:[0,2,4,5,7,9,10]};
const SCALE_MAP={major:'major',minor:'minor',pentMinor:'minor_pentatonic',pentMajor:'major_pentatonic',dorian:'dorian',mixolydian:'mixolydian'};
const KEYS=['C','C#','D','D#','E','F','F#','G','G#','A','B','H'];
const nearest=(list,x)=>list.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a);
// metrum, tempo i tonacja proponowane przez set
function suggest(set){
 const m=set.melody||{};
 return{meter:['4/4','3/4','6/8'].includes(set.meter)?set.meter:null,bpm:set.bpm,key:KEYS[m.root],scale:SCALE_MAP[m.scale]};
}
// stopień skali setu -> interwał w skali gitary
function degree(i,from,to){
 const src=SRC[from]||SRC.minor,oct=Math.floor(i/src.length),d=i%src.length;
 return 12*oct+(src.length===7&&to.length===7?to[d]:nearest([...to,12],src[d]));
}
function defaults(set){
 const c=set.config||{};
 return{bass:!!(c.bass?.cfg?.enabled||(c.harm?.bass&&c.harm.bass!=='off')),chords:!!c.harm?.enabled,melody:!!(set.melody?.enabled&&!set.melody.muted)};
}
function prepare(set){
 const c=set.config||{},h=c.harm||{},m=set.melody||{};
 Drums.init();Band.ensureRouting();
 for(const k of ['smooth','tone','chorusOn','delayDiv','delayFb','octave'])if(c[k]!==undefined)Band[k]=c[k];
 Object.assign(Band,{enabled:true,muted:false,voice:m.voice||'pad',gate:m.gate||'half'});
 Band.harm.voice=h.voice||'pad';Band.setDelayEnabled(m.delayEnabled!==false);Band.applyCfg();
}
// zdarzenia jednego taktu: at = pozycja w beatach, run(t) = zagraj
function bar(comp,n,set,opts,sec){
 const beats=comp.timeSignature[0],spb=comp.settings.meter==='6/8'?2:4,steps=beats*spb,sd=sec/spb,out=[];
 const chord=RiffyEngine.parseChord(comp.progression[n]),scale=RiffyEngine.INTERVALS[comp.scale];
 const key=KEYS.indexOf(comp.key),tones=chord.tones.map(p=>(p-chord.root+12)%12);
 const c=set.config||{},h=c.harm||{},m=set.melody||{};
 const at=s=>(s+(s%2?(set.swing||0)/100*.34:0))/spb;
 if(opts.chords){
  const notes=tones.map(i=>48+chord.root+i);
  if(h.sevenths&&tones.length===3&&!tones.includes(10)&&scale.includes((chord.root-key+22)%12))notes.push(58+chord.root);
  const play=(beat,len,list=notes)=>out.push({at:beat,run:t=>{Band.harm.volume=opts.chordsVolume;Band.playChord(list,t,len*sec)}});
  if(h.comp==='stabs'||h.comp==='offbeat'||h.comp==='arp')for(let b=0;b<beats;b++){
   if(h.comp==='stabs')play(b,.55);else if(h.comp==='offbeat')play(b+.5,.4);else[0,1].forEach(k=>play(b+k/2,.6,[notes[(b*2+k)%notes.length]]));
  }else play(0,beats);
 }
 if(opts.bass){
  const own=c.bass?.steps,use=own?.some(v=>v>=0);
  const third=tones.find(i=>i===3||i===4)??7,iv=[0,7,12,third,10,-5];
  for(let s=0;s<steps;s++){
   const v=use?own[s%own.length]:(s%spb===0&&(spb===4||s%6===0)?0:-1);
   if(!(v>=0))continue;
   const midi=36+chord.root+iv[v];
   out.push({at:at(s),run:t=>Band.playBass(midi,t,Math.min(sd*1.8,1.2),opts.bassVolume,c.bass?.cfg?.voice)});
  }
 }
 if(opts.melody&&m.steps&&m.pattern!=='off'){
  const low=['bass','subbass','cello'].includes(m.voice),gate={'16th':1,'8th':2,quarter:4,half:8,bar:steps}[m.gate]||4;
  for(let s=0;s<steps;s++){
   const d=m.steps[s%m.steps.length];if(!(d>=0))continue;
   let iv=degree(d,m.scale,scale),midi=(low?36:60)+key+iv+12*(Band.octave||0);
   // na mocnych częściach taktu melodia ląduje na składniku akordu
   if(s%(spb*2)===0){const around=[];for(let x=midi-6;x<=midi+6;x++)if(chord.tones.includes(x%12))around.push(x);if(around.length)midi=nearest(around,midi);}
   out.push({at:at(s),run:t=>{Band.volume=opts.melodyVolume;Band.triggerNote(midi,t,gate*sd,[...scale,12],key)}});
  }
 }
 return out;
}
function stop(){ // odcina wybrzmiewające pady i echo
 if(Band.bus){Band.bus.disconnect();Band.toneFilter.disconnect();Band.chorusWet.disconnect();Band.delayWet.disconnect();Band.bus=Band.delayNode=null;}
}
global.RiffyBand={suggest,degree,defaults,prepare,bar,stop};
})(window);
