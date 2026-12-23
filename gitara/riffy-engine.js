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
function generate(settings,previous){const bars=+settings.bars,beats=+(settings.meter.split('/')[0]),root=ROOTS[settings.key],scale=INTERVALS[settings.scale]||INTERVALS.minor_pentatonic;const range=String(settings.fretRange||'3-12').split('-').map(Number),minF=range[0],maxF=range[1];if(!Number.isInteger(minF)||!Number.isInteger(maxF)||minF<0||maxF>22||minF>maxF)throw new Error('Zakres progów musi mieścić się w przedziale 0–22, a próg „Od” nie może być większy niż „Do”.');const progression=settings.mode==='chords'?parseProgression(settings.progression,bars):Array.from({length:bars},(_,i)=>({name:settings.key+(settings.scale.includes('major')?'':'m'),root,tones:[root,(root+3)%12,(root+7)%12]}));
const lead=[],accomp=[];const riff=settings.partType==='riff';const reusablePrevious=previous&&previous.settings?.fretRange===settings.fretRange?previous:null;const subdivisions=settings.difficulty==='hard'?4:settings.difficulty==='medium'?2:2;const step=1/subdivisions;
for(let bar=0;bar<bars;bar++){const chord=progression[bar],barStart=bar*beats;const available=scale.map(i=>(root+i)%12);const chordNotes=chord.tones;let candidates=[];for(let oct=3;oct<=6;oct++)for(let pc of available){const midi=12*(oct+1)+pc;if(midi>=40&&midi<=84&&midiToPosition(midi,minF,maxF))candidates.push(midi);}if(settings.mode==='chords')candidates=candidates.filter(m=>chordNotes.includes(m%12)||Math.random()>.25);if(!candidates.length)throw new Error(`W zakresie progów ${minF}–${maxF} nie ma dostępnych dźwięków dla wybranej skali. Poszerz zakres progów.`);
let prev=reusablePrevious?.tracks?.find(t=>t.id==='lead')?.events?.filter(e=>Math.floor(e.beat/beats)===bar)||[];let events=[];
if(prev.length){events=prev.map(e=>({...e,beat:e.beat-barStart}));}
else{let pos=0,phrase=[];const count=riff?Math.ceil(beats*(settings.style==='thrash'?3:2)):Math.ceil(beats*(settings.difficulty==='hard'?3:1.5));for(let n=0;n<count&&pos<beats;n++){if(!riff&&Math.random()<.12){pos+=step;continue;}const strong=(Math.abs(pos-Math.round(pos))<.001&&(Math.round(pos)%2===0));const pool=strong?candidates.filter(m=>chordNotes.includes(m%12)):candidates;let noteMidi=choose(pool.length?pool:candidates);if(phrase.length){const near=pool.filter(m=>Math.abs(m-phrase[phrase.length-1])<=(riff?12:7));if(near.length)noteMidi=choose(near);}let dur=riff?(Math.random()<.65?step:step*2):(Math.random()<.45?step:step*2);dur=Math.min(dur,beats-pos);let technique=null;const ev=makeEvent(noteMidi,barStart+pos,dur,{technique,velocity:strong?.95:.72,accent:strong,chord:chord.name},minF,maxF);if(ev)events.push(ev);phrase.push(noteMidi);pos+=dur;if(riff&&Math.random()<.2)pos+=step;}
// Świadome prowadzenie frazy solowej: stabilne cele harmoniczne,
 // krótkie pauzy oddechowe, legato i ozdobniki tylko w odpowiednich miejscach.
 if(!riff && events.length){
   // Koniec frazy ląduje na składniku aktualnego akordu.
   const last=events[events.length-1];
   const targetPool=candidates.filter(m=>chordNotes.includes(m%12));
   if(targetPool.length){
     const target=targetPool.sort((a,b)=>Math.abs(a-last.midi)-Math.abs(b-last.midi))[0];
     const targetPos=midiToPosition(target,minF,maxF);
     if(targetPos){last.midi=target;last.string=targetPos.string;last.fret=targetPos.fret;}
   }
   last.technique='vibrato';
   // Pauza oddechowa na końcu części taktów; nie skracamy krótkich taktów nadmiernie.
   if(beats>=3 && (bar%2===1 || bars===1) && last.duration>.42){
     last.duration=Math.max(.22,last.duration-.35);
     last.breathAfter=true;
   }
   // Bend ma konkretny cel: podciągnięcie o półton lub cały ton do nuty skali/akordu.
   if(settings.difficulty!=='easy' && events.length>=3){
     const bendCandidates=events.slice(0,-1).filter(e=>e.fret<maxF && (available.includes((e.midi+1)%12)||chordNotes.includes((e.midi+1)%12)));
     if(bendCandidates.length && Math.random()<(settings.difficulty==='hard'?.48:.28)){
       const bend=choose(bendCandidates), canWhole=bend.fret+2<=maxF && (available.includes((bend.midi+2)%12)||chordNotes.includes((bend.midi+2)%12));
       const semitones=canWhole&&Math.random()<.55?2:1,targetMidi=bend.midi+semitones;
       bend.technique='bend';bend.bendTargetMidi=targetMidi;bend.bendSemitones=semitones;
       bend.duration=Math.max(bend.duration,.24);
     }
   }
   // Legato tylko przy logicznym połączeniu na tej samej strunie i bliskich progach.
   if(settings.difficulty!=='easy'){
     for(let i=1;i<events.length;i++){
       const prev=events[i-1],next=events[i],gap=next.beat-(prev.beat+prev.duration),delta=next.fret-prev.fret;
       if(prev.string===next.string && gap>=-.03 && gap<=.10 && Math.abs(delta)>=1 && Math.abs(delta)<=3 &&
          !prev.technique && !next.technique && Math.random()<(settings.difficulty==='hard'?.58:.38)){
         next.technique=delta>0?'hammer-on':'pull-off';
       }
     }
   }
   // Vibrato zostaje na końcu frazy; nie nadpisujemy go legato.
 }
 }
 lead.push(...events);
// Prosta, stylizowana partia akompaniująca: osobna ścieżka akordowa.
const pattern=settings.style==='metal'||settings.style==='thrash'?[0,.5,1,1.5,2,2.5,3,3.5]:settings.style==='blues'?[0,1,2,3]:settings.style==='punk'?[0,.5,1,1.5,2,2.5,3,3.5]:[0,1,2,3];
for(const p of pattern){if(p>=beats)continue;const muted=(settings.style==='metal'||settings.style==='thrash'||settings.style==='punk')&&p%1!==0;const dur=muted?.42:.85;const base=chord.root+36;const intervals=chord.quality==='5'?[0,7,12]:[0,7,12];const chordMidi=intervals.map(i=>base+i);for(const midi of chordMidi){const ev=makeEvent(midi,barStart+p,dur,{technique:muted?'palm-mute':null,velocity:p===0?.85:.58,accent:p===0,chord:chord.name},minF,maxF);if(ev)accomp.push(ev);}}
}
return{version:1,type:settings.partType,key:settings.key,scale:settings.scale,bpm:+settings.bpm,timeSignature:[beats,4],bars,progression:progression.map(c=>c.name),settings:{...settings},tracks:[{id:'accompaniment',role:'rhythm',instrument:'guitar',events:accomp},{id:'lead',role:'lead',instrument:'guitar',events:lead}]};}
function regenerateBar(comp,bar){const settings={...comp.settings,bars:1,progression:comp.progression[bar]||comp.settings.progression};const fresh=generate(settings);const beats=comp.timeSignature[0],start=bar*beats,end=start+beats;for(const id of ['lead','accompaniment']){const target=comp.tracks.find(t=>t.id===id),source=fresh.tracks.find(t=>t.id===id);target.events=target.events.filter(e=>e.beat<start||e.beat>=end).concat(source.events.map(e=>({...e,beat:e.beat+start,chord:comp.progression[bar]})));}return comp;}
global.RiffyEngine={generate,parseChord,parseProgression,regenerateBar,INTERVALS};
})(window);
