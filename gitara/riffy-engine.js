/* Generator muzyczny: dane nut zapisane w rytmie ćwierćnutowym. */
(function(global){
'use strict';
const INTERVALS={minor_pentatonic:[0,3,5,7,10],blues:[0,3,5,6,7,10],major_pentatonic:[0,2,4,7,9],major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],mixolydian:[0,2,4,5,7,9,10]};
const ROOTS={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:10,H:11,'H#':0};
const CHORD_QUALITIES={'':[0,4,7],m:[0,3,7],'5':[0,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],sus2:[0,2,7],sus4:[0,5,7],dim:[0,3,6],aug:[0,4,8]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function parseChord(token){const s=token.trim();const m=s.match(/^([A-GH](?:#|b)?)(maj7|m7|sus2|sus4|dim|aug|m|7|5)?$/i);if(!m)throw new Error(`Nieobsługiwany akord: „${s}”.`);let root=m[1];root=root[0].toUpperCase()+root.slice(1);const q=(m[2]||'').toLowerCase();if(ROOTS[root]===undefined||!CHORD_QUALITIES[q])throw new Error(`Nieobsługiwany akord: „${s}”.`);return{name:s,root:ROOTS[root],quality:q,tones:CHORD_QUALITIES[q].map(x=>(ROOTS[root]+x)%12)};}
function parseProgression(text,bars){const tokens=text.split(/[|,;]+/).map(x=>x.trim()).filter(Boolean);if(!tokens.length)throw new Error('Wpisz przynajmniej jeden akord.');const chords=tokens.map(parseChord);return Array.from({length:bars},(_,i)=>chords[i%chords.length]);}
function midiToPosition(midi,minF,maxF){let best=null;for(let s=0;s<6;s++){const f=midi-OPEN[s];if(f>=minF&&f<=maxF){const score=f+Math.abs(2.5-s)*.12;if(!best||score<best.score)best={string:6-s,fret:f,score};}}return best;}
function choose(arr){return arr[Math.floor(Math.random()*arr.length)];}
function makeEvent(midi,beat,duration,opts,minF,maxF){const p=midiToPosition(midi,minF,maxF);if(!p)return null;return{midi,beat,duration,string:p.string,fret:p.fret,technique:opts.technique||null,velocity:opts.velocity||.78,accent:!!opts.accent,chord:opts.chord||null};}
// --- Frazy: motyw A, odpowiedź A', powrót A, zakończenie B ---
// Komórki rytmiczne w beatach; liczba ujemna oznacza pauzę.
const CELLS={long:[[2],[1.5,.5],[-.5,1.5],[1,1]],mid:[[1],[.5,.5],[.75,.25],[.5,1,.5],[-.5,.5],[1.5,.5]],fast:[[.25,.25,.25,.25],[.5,.25,.25],[.25,.25,.5]]};
const DRIVE=[[.5,.5],[.25,.25,.5],[.5,.25,.25],[.75,.25],[1],[-.5,.5],[.25,.25,.25,.25]];
function rhythm(beats,s){
 const riff=s.partType==='riff',hard=s.difficulty==='hard',easy=s.difficulty==='easy';
 let fast=easy?0:hard?.35:.15,long=.3;
 if(s.mood==='calm'){fast=0;long=.6;}if(s.mood==='melodic'){fast*=.5;long=.45;}if(s.mood==='aggressive'||s.style==='thrash'){fast+=easy?0:.25;long=.1;}
 const out=[];let left=beats;
 while(left>.01){
  const x=Math.random(),pool=riff?DRIVE:x<fast?CELLS.fast:x<fast+long?CELLS.long:CELLS.mid;
  let cell=choose(pool.filter(c=>c.reduce((a,v)=>a+Math.abs(v),0)<=left+.01&&(!easy||c.every(v=>Math.abs(v)>=.5))));
  if(!cell)cell=[left];
  for(const v of cell){out.push(v);left-=Math.abs(v);}
 }
 return out;
}
// Ruch po stopniach skali: głównie kroki, czasem skok i powrót.
function motif(beats,s){
 let last=0;
 return rhythm(beats,s).map(d=>{const leap=Math.abs(last)>1;last=leap?-Math.sign(last):choose(s.mood==='melodic'?[-1,1,1,-1,2,-2,0]:[-1,1,1,-1,2,-2,3,-3,0]);return{d,move:last};});
}
// Pozycja blisko poprzedniej; preferuje tę samą strunę (możliwe legato).
function place(midi,prev,minF,maxF,riff){
 let best=null;
 for(let i=0;i<6;i++){const f=midi-OPEN[i];if(f<minF||f>maxF)continue;const string=6-i;
  let score=riff?string*-3+f*.4:prev?Math.abs(f-prev.fret)+Math.abs(string-prev.string)*1.6:Math.abs(f-(minF+4))+Math.abs(string-3);
  if(!best||score<best.score)best={string,fret:f,score};}
 return best;
}
function makeLead(s,progression,beats,root,scale,minF,maxF){
 const riff=s.partType==='riff',easy=s.difficulty==='easy',pcs=scale.map(i=>(root+i)%12);
 const all=[];for(let m=40;m<=88;m++)if(pcs.includes(m%12)&&midiToPosition(m,minF,maxF))all.push(m);
 if(!all.length)throw new Error(`W zakresie progów ${minF}–${maxF} nie ma dźwięków tej skali. Poszerz zakres.`);
 const range=riff?all.slice(0,Math.min(all.length,9)):all.filter(m=>m>=52).length>4?all.filter(m=>m>=52):all;
 const nearest=(i,tones)=>{for(let d=0;d<range.length;d++)for(const j of [i-d,i+d])if(range[j]!==undefined&&tones.includes(range[j]%12))return j;return i;};
 const A=motif(beats,s),B=motif(beats,s),events=[];
 let idx=Math.floor(range.length*(riff?0:.35)),prev=null;
 progression.forEach((chord,bar)=>{
  const phrase=bar%4;let notes=phrase===3?B:A;
  if(phrase===1)notes=A.slice(0,Math.ceil(A.length/2)).concat(motifTail(A,s));
  if(riff||phrase===0)idx=nearest(riff?0:idx,[chord.root]);
  let pos=0;
  notes.forEach((n,k)=>{
   const dur=Math.abs(n.d),beat=bar*beats+pos;pos+=dur;
   if(n.d<0){if(events.length)events[events.length-1].breathAfter=true;prev=null;return;}
   idx+=n.move;if(idx<0)idx=-idx;if(idx>=range.length)idx=Math.max(0,2*range.length-2-idx);
   const strong=beat%1===0&&(beat%beats)%2===0,last=k===notes.length-1;
   if(strong||last||dur>=1)idx=nearest(idx,chord.tones);
   let midi=range[Math.max(0,Math.min(range.length-1,idx))];
   // w riffie słabe szesnastki i ósemki wracają na tłumiony bas (pedal)
   const pedal=riff&&!strong&&dur<=.5&&k%2===1;
   if(pedal){const low=all.find(m=>m%12===chord.root);if(low!==undefined)midi=low;}
   const p=place(midi,prev,minF,maxF,riff);
   const e={midi,beat,duration:dur,string:p.string,fret:p.fret,technique:null,velocity:strong?1:.62+Math.random()*.2,accent:strong,chord:chord.name};
   if(pedal||(riff&&dur<=.5&&['metal','thrash','punk','hardrock'].includes(s.style)&&!strong))e.technique='palm-mute';
   else if(!easy){
    const same=prev&&prev.string===e.string&&Math.abs(e.fret-prev.fret)>0&&Math.abs(e.fret-prev.fret)<=4&&prev.technique!=='bend'&&prev.technique!=='palm-mute';
    const up=[1,2].find(n=>pcs.includes((midi+n)%12)&&e.fret+n<=maxF);
    if(dur>=.5&&up&&e.string<=3&&e.fret>0&&Math.random()<(s.style==='blues'?.75:.55)){e.technique='bend';e.bendSemitones=up;e.bendTargetMidi=midi+up;}
    else if(same&&dur<=1&&Math.random()<.65)e.technique=Math.abs(e.fret-prev.fret)>2&&prev.fret>0&&e.fret>0?'slide':e.fret>prev.fret?'hammer-on':'pull-off';
   }
   if(!e.technique&&dur>=1)e.technique='vibrato';
   events.push(e);prev=e;
  });
 });
 return events;
}
function motifTail(A,s){
 // druga połowa odpowiedzi: ten sam rytm, odwrócony kierunek i mocne zakończenie
 return A.slice(Math.ceil(A.length/2)).map(n=>({d:n.d,move:-n.move}));
}
function generate(settings){const bars=+settings.bars,beats=+(settings.meter.split('/')[0]),root=ROOTS[settings.key],scale=INTERVALS[settings.scale]||INTERVALS.minor_pentatonic;const range=String(settings.fretRange||'3-12').split('-').map(Number),minF=range[0],maxF=range[1];if(!Number.isInteger(minF)||!Number.isInteger(maxF)||minF<0||maxF>22||minF>maxF)throw new Error('Zakres progów musi mieścić się w przedziale 0–22, a próg „Od” nie może być większy niż „Do”.');const progression=settings.mode==='chords'?parseProgression(settings.progression,bars):Array.from({length:bars},(_,i)=>({name:settings.key+(scale.includes(4)?'':'m'),root,tones:[root,(root+(scale.includes(4)?4:3))%12,(root+7)%12]}));
const lead=[],accomp=[];
lead.push(...makeLead(settings,progression,beats,root,scale,minF,maxF));
for(let bar=0;bar<bars;bar++){const chord=progression[bar],barStart=bar*beats;
// Prosta, stylizowana partia akompaniująca: osobna ścieżka akordowa.
const pattern=settings.style==='metal'||settings.style==='thrash'?[0,.5,1,1.5,2,2.5,3,3.5]:settings.style==='blues'?[0,1,2,3]:settings.style==='punk'?[0,.5,1,1.5,2,2.5,3,3.5]:[0,1,2,3];
for(const p of pattern){if(p>=beats)continue;const muted=(settings.style==='metal'||settings.style==='thrash'||settings.style==='punk')&&p%1!==0;const dur=muted?.42:.85;const base=chord.root+36;const intervals=chord.quality==='5'?[0,7,12]:[0,7,12];const chordMidi=intervals.map(i=>base+i);for(const midi of chordMidi){const ev=makeEvent(midi,barStart+p,dur,{technique:muted?'palm-mute':null,velocity:p===0?.85:.58,accent:p===0,chord:chord.name},minF,maxF);if(ev)accomp.push(ev);}}
}
return{version:1,type:settings.partType,key:settings.key,scale:settings.scale,bpm:+settings.bpm,timeSignature:[beats,4],bars,progression:progression.map(c=>c.name),settings:{...settings},tracks:[{id:'accompaniment',role:'rhythm',instrument:'guitar',events:accomp},{id:'lead',role:'lead',instrument:'guitar',events:lead}]};}
function regenerateBar(comp,bar){const settings={...comp.settings,bars:1,progression:comp.progression[bar]||comp.settings.progression};const fresh=generate(settings);const beats=comp.timeSignature[0],start=bar*beats,end=start+beats;for(const id of ['lead','accompaniment']){const target=comp.tracks.find(t=>t.id===id),source=fresh.tracks.find(t=>t.id===id);target.events=target.events.filter(e=>e.beat<start||e.beat>=end).concat(source.events.map(e=>({...e,beat:e.beat+start,chord:comp.progression[bar]})));}return comp;}
// Wariant: ten sam rytm i zarys, około jedna trzecia nut przesunięta o stopień skali.
function variant(comp,locked){
 const out=JSON.parse(JSON.stringify(comp)),s=out.settings,beats=out.timeSignature[0];
 const [minF,maxF]=String(s.fretRange).split('-').map(Number),pcs=INTERVALS[out.scale].map(i=>(ROOTS[out.key]+i)%12);
 const events=out.tracks.find(t=>t.id==='lead').events;let prev=null;
 for(const ev of events){
  if(!locked.has(Math.floor(ev.beat/beats))&&ev.technique!=='palm-mute'&&Math.random()<.35){
   const dir=choose([-1,1]);let midi=ev.midi+dir;while(!pcs.includes(midi%12))midi+=dir;
   const same=midi-OPEN[6-ev.string],p=same>=minF&&same<=maxF?{string:ev.string,fret:same}:midiToPosition(midi,minF,maxF);
   if(p){Object.assign(ev,{midi,string:p.string,fret:p.fret,technique:ev.duration>=1?'vibrato':null});delete ev.bendTargetMidi;delete ev.bendSemitones;}
  }
  if(['hammer-on','pull-off','slide'].includes(ev.technique)){
   if(!prev||prev.string!==ev.string||prev.fret===ev.fret)ev.technique=null;
   else if(ev.technique!=='slide')ev.technique=ev.fret>prev.fret?'hammer-on':'pull-off';
  }
  prev=ev;
 }
 return out;
}
global.RiffyEngine={variant,generate,parseChord,parseProgression,regenerateBar,INTERVALS};
})(window);
