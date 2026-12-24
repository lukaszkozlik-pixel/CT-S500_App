(function(){'use strict';const $=id=>document.getElementById(id);const roots=['C','C#','D','D#','E','F','F#','G','G#','A','B','H'];const state={composition:null,activeBeat:-1,activeBar:0,locked:new Set()};
function initTheme(){let t;try{t=['cts500_hub_theme_preference','cts500_dsp_theme','cts500_theme'].map(k=>localStorage.getItem(k)).find(v=>v==='light'||v==='dark')}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');$('themeBtn').onclick=()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;try{['cts500_hub_theme_preference','cts500_dsp_theme','cts500_theme'].forEach(k=>localStorage.setItem(k,n))}catch(e){}};}
function val(){const custom=$('fretRange').value==='custom',fretMin=custom?+$('fretMin').value:NaN,fretMax=custom?+$('fretMax').value:NaN;if(custom&&(!$('fretMin').value.trim()||!$('fretMax').value.trim()||!Number.isInteger(fretMin)||!Number.isInteger(fretMax)||fretMin<0||fretMax>22||fretMin>fretMax))throw new Error('Ustaw poprawny zakres: progi całkowite od 0 do 22, a „Od” nie może być większe niż „Do”.');return{partType:$('partType').value,mode:$('generationMode').value,style:$('style').value,mood:$('mood').value,difficulty:$('difficulty').value,key:$('key').value,scale:$('scale').value,bpm:Math.max(50,Math.min(220,+$('bpm').value||120)),meter:$('meter').value,bars:+$('bars').value,fretRange:custom?`${fretMin}-${fretMax}`:$('fretRange').value,fretRangeMode:custom?'custom':'preset',fretMin:custom?fretMin:undefined,fretMax:custom?fretMax:undefined,progression:$('progression').value};}
function syncFretRange(){const custom=$('fretRange').value==='custom';$('customFretRange').classList.toggle('hidden',!custom);if(!custom){const parts=$('fretRange').value.split('-').map(Number);$('fretMin').value=parts[0];$('fretMax').value=parts[1];}}

function updateBars(){if(!state.composition)return;const count=state.composition.bars;['barToRegenerate','startBar','endBar'].forEach(id=>{const el=$(id),keep=el.options.length===count?el.value:String(id==='endBar'?count-1:0);el.innerHTML=Array.from({length:count},(_,i)=>`<option value="${i}">${i+1}</option>`).join('');el.value=keep;});}
function renderTab(){
 const c=state.composition;
 if(!c){$('tab').innerHTML='<p class="empty">Najpierw wygeneruj kompozycję.</p>';return;}
 const beats=c.timeSignature[0], units=beats*4, lead=c.tracks.find(t=>t.id==='lead');
 const names={1:'e',2:'H',3:'G',4:'D',5:'A',6:'E'};
 let html='';
 for(let bar=0;bar<c.bars;bar++){
  const start=bar*beats, chord=c.progression[bar]||c.key;
  html+=`<div class="tab-bar" data-bar="${bar}"><div class="tab-bar-title"><strong>Takt ${bar+1}</strong><span>${chord}</span><span class="tab-meter">${beats}/${c.settings.meter.split('/')[1]}</span><button type="button" class="lock" data-lock="${bar}" aria-pressed="${state.locked.has(bar)}">${state.locked.has(bar)?'🔒':'🔓'}</button></div>`;
  for(let string=1;string<=6;string++){
   const events=lead.events.filter(e=>Math.floor(e.beat/beats)===bar&&e.string===string).sort((a,b)=>a.beat-b.beat);
   const cells=Array(units).fill(null);
   for(const e of events){const at=Math.max(0,Math.min(units-1,Math.round((e.beat-start)*4)));const span=Math.max(1,Math.min(units-at,Math.round(e.duration*4)));cells[at]={event:e,span};for(let k=1;k<span;k++)cells[at+k]={dash:true};}
   let row=`<div class="tab-string"><span class="tab-string-name">${names[string]}</span><div class="tab-cells" style="--units:${units}">`;
   for(let i=0;i<units;i++){
    const cell=cells[i];
    if(cell?.event){const e=cell.event,idx=events.indexOf(e),prev=idx>0?events[idx-1]:null;let notation=String(e.fret),techClass='';if(e.technique==='hammer-on'&&prev&&prev.string===e.string){notation=`${prev.fret}h${e.fret}`;techClass='legato';}else if(e.technique==='pull-off'&&prev&&prev.string===e.string){notation=`${prev.fret}p${e.fret}`;techClass='legato';}else if(e.technique==='slide'&&prev&&prev.string===e.string){notation=`${prev.fret}/${e.fret}`;techClass='slide';}else if(e.technique==='bend'){notation=`${e.fret}b${e.fret+(e.bendSemitones||1)}`;techClass='bend';}else if(e.technique==='vibrato'){notation=`${e.fret}~`;techClass='vibrato';}else if(e.technique==='palm-mute'){notation=`${e.fret}·`;techClass='palm-mute';}const target=e.bendTargetMidi?` → ${N[e.bendTargetMidi%12]}`:'';row+=`<span class="tab-cell tab-note ${techClass?'has-technique '+techClass:''} ${e.breathAfter?'has-breath':''}" style="grid-column:${i+1}/span ${cell.span}" data-beat="${e.beat}" data-string="${e.string}" data-fret="${e.fret}" data-duration="${e.duration}" title="${e.technique||'Nuta'}: ${notation}${target}${e.breathAfter?' · pauza oddechowa':''}"><span>${notation}</span>${e.breathAfter?'<sup class="breath-mark">∥</sup>':''}</span>`;i+=cell.span-1;}
    else row+=`<span class="tab-cell tab-dash">${cell?.dash?'—':'—'}</span>`;
   }
   row+='</div></div>';html+=row;
  }
  html+='</div>';
 }
 $('tab').innerHTML=html;
}
function renderNeck(){
 const c=state.composition, range=String(c?.settings?.fretRange||'0-17').split('-').map(Number), min=Number.isFinite(range[0])?range[0]:0, max=Number.isFinite(range[1])?range[1]:17, rootPc=roots.indexOf(c?.key||'E');
 const intervals=c?(RiffyEngine.INTERVALS[c.scale]||[]):[], scalePcs=new Set(intervals.map(i=>(rootPc+i)%12));
 const lead=c?.tracks.find(t=>t.id==='lead')?.events||[], accomp=c?.tracks.find(t=>t.id==='accompaniment')?.events||[];
 const currentChord=c?.progression[Math.min(c.bars-1,Math.max(0,Math.floor(Math.max(0,state.activeBeat)/(c.timeSignature[0]||4))))];
 let h='<thead><tr><th class="neck-string-head">Struna</th>'+Array.from({length:max-min+1},(_,i)=>`<th>${i===0?'0':i}</th>`).join('')+'</tr></thead><tbody>';
 for(let string=1;string<=6;string++){
  h+=`<tr><th class="neck-string-head">${string} · ${['','e','H','G','D','A','E'][string]}</th>`;
  for(let fret=min;fret<=max;fret++){
   const midi=OPEN[6-string]+fret, pc=midi%12, inScale=scalePcs.has(pc), isRoot=pc===rootPc;
   const leadHere=lead.some(e=>e.string===string&&e.fret===fret);
   const accompHere=accomp.some(e=>e.string===string&&e.fret===fret);
   const activeLead=lead.some(e=>e.string===string&&e.fret===fret&&state.activeBeat>=e.beat-.015&&state.activeBeat<e.beat+e.duration-.015);
   const activeAccomp=accomp.some(e=>e.string===string&&e.fret===fret&&state.activeBeat>=e.beat-.015&&state.activeBeat<e.beat+e.duration-.015);
   const cls=['fret'];if(inScale)cls.push('in-scale');if(isRoot)cls.push('root');if(leadHere)cls.push('lead-note');if(accompHere)cls.push('accomp-note');if(activeLead||activeAccomp)cls.push('active');
   h+=`<td><span class="${cls.join(' ')}" title="${N[pc]} · struna ${string}, próg ${fret}">${N[pc]}</span></td>`;
  }
  h+='</tr>';
 }
 h+='</tbody>';$('neck').className='neck';$('neck').innerHTML=h;
}
function render(){renderTab();renderNeck();updateBars();}
function generate(variant){try{
 const old=state.composition;let next;
 if(variant&&old)next=RiffyEngine.variant(old,state.locked);
 else{next=RiffyEngine.generate(val());
  if(old&&state.locked.size){
   if(old.bars!==next.bars||old.settings.meter!==next.settings.meter||old.settings.fretRange!==next.settings.fretRange)throw new Error('Odblokuj takty, żeby zmienić długość, metrum lub zakres progów.');
   const beats=next.timeSignature[0];
   next.tracks.forEach(t=>{const prev=old.tracks.find(x=>x.id===t.id).events,in_=e=>state.locked.has(Math.floor(e.beat/beats));t.events=t.events.filter(e=>!in_(e)).concat(prev.filter(in_)).sort((a,b)=>a.beat-b.beat);});
   state.locked.forEach(i=>next.progression[i]=old.progression[i]);
  }
 }
 stopAll();state.composition=next;state.activeBeat=-1;render();$('status').textContent=variant&&old?'Utworzono wariant.':`Wygenerowano: ${next.bars} taktów, ${next.key}, ${next.bpm} BPM.`;
}catch(e){$('status').textContent=e.message;}}
function stopAll(){RiffyPlayer.stop();$('playState').textContent='Gotowy';}
function tabText(){
 const c=state.composition,beats=c.timeSignature[0],lead=c.tracks.find(t=>t.id==='lead').events;
 let out=`${c.key} ${c.scale}, ${c.bpm} BPM, ${c.settings.meter}\nh hammer-on, p pull-off, / slide, b bend, ~ vibrato, . tłumione\n`;
 for(let bar=0;bar<c.bars;bar++){
  out+=`\nTakt ${bar+1}  ${c.progression[bar]}\n`;
  for(let s=1;s<=6;s++){const cells=Array(beats*4).fill('---');
   for(const e of lead)if(e.string===s&&Math.floor(e.beat/beats)===bar){const t=e.technique;
    const mark={'hammer-on':'h','pull-off':'p',slide:'/'}[t]||'',after=t==='vibrato'?'~':t==='palm-mute'?'.':t==='bend'?'b'+(e.fret+e.bendSemitones):'';
    cells[Math.round((e.beat-bar*beats)*4)]=(mark+e.fret+after).padEnd(3,'-');}
   out+=`${'eHGDAE'[s-1]}|${cells.join('')}|\n`;}
 }
 return out;
}
function exportTab(){if(!state.composition)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([tabText()],{type:'text/plain;charset=utf-8'}));a.download=($('soloName').value.trim()||'tabulatura').replace(/[\\/:*?"<>|]/g,'_')+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
// --- perkusja: sety z rytmomatu (pamięć przeglądarki lub plik) ---
const SIMPLE={name:'Prosty rockowy',meter:'4/4',swing:0,grid:{ch3:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],ch6:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],ch8:[1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0]}};
let fileSets=[];
function drumSets(){let own=[];try{own=JSON.parse(localStorage.getItem('cts500_hub_rytmomat_sets_v1')||'[]')}catch(e){}return[SIMPLE,...(Array.isArray(own)?own:[]),...fileSets].filter(x=>x&&x.grid);}
function refreshDrums(){const keep=$('drumSet').value,el=$('drumSet');el.innerHTML='';el.add(new Option('Bez perkusji',''));drumSets().forEach((x,i)=>el.add(new Option(`${x.name} (${x.meter})`,i)));el.value=keep;}
function drums(){
 const set=$('drumSet').value===''?null:drumSets()[+$('drumSet').value];if(!set)return null;
 if(set.meter!==state.composition.settings.meter)$('status').textContent=`Uwaga: set ma metrum ${set.meter}, a partia ${state.composition.settings.meter}.`;
 const base={ch1:'cowbell',ch2:'openhat',ch3:'hihat',ch4:'clap',ch5:'rim',ch6:'snare',ch7:'tom',ch8:'kick'};
 return{grid:set.grid,swing:set.swing||0,steps:Math.max(...Object.values(set.grid).map(a=>a.length)),sounds:{...base,...set.sounds},volumes:{ch1:.65,ch2:.72,ch3:.68,ch4:.8,ch5:.8,ch6:.85,ch7:.85,ch8:.95,...set.volumes},muted:Object.fromEntries(Object.keys(base).map(k=>[k,!!set.muted?.[k]]))};
}
$('drumFile').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text()),list=Array.isArray(data)?data:data.savedSets;if(!list?.length)throw 0;fileSets=list;refreshDrums();$('drumSet').value=String(drumSets().length-list.length);$('status').textContent=`Wczytano sety: ${list.length}.`;}catch(x){$('status').textContent='To nie jest plik z setami rytmomatu.';}};
$('drumSet').onfocus=refreshDrums;
const selectedSet=()=>$('drumSet').value===''?null:drumSets()[+$('drumSet').value];
function applyKey(set){const s=RiffyBand.suggest(set);if($('keySource').value==='set'){if(s.key)$('key').value=s.key;if(s.scale)$('scale').value=s.scale;}}
$('drumSet').onchange=()=>{
 const set=selectedSet();stopAll();if(!set)return;
 const s=RiffyBand.suggest(set),on=RiffyBand.defaults(set);
 if(s.meter)$('meter').value=s.meter;if(s.bpm)$('bpm').value=Math.max(50,Math.min(220,s.bpm));applyKey(set);
 $('bassOn').checked=on.bass;$('chordsOn').checked=on.chords;$('melodyOn').checked=on.melody;
 $('melodyOn').disabled=!set.melody?.steps?.some(v=>v>=0);
 generate(false);
};
$('keySource').onchange=()=>{const set=selectedSet();if(set&&$('keySource').value==='set'){applyKey(set);generate(false);}};
$('key').onchange=$('scale').onchange=()=>{$('keySource').value='own';if(selectedSet())generate(false);};
function band(){const set=selectedSet();return set?{set}:null;}
function syncMix(){
 const v=id=>+$(id).value/100,on=(id,vol)=>$(id).checked?v(vol):0;
 RiffyPlayer.setMix({lead:v('leadVolume'),accomp:on('accompaniment','accompVolume'),drums:v('drumVolume'),bass:on('bassOn','bassVolume'),chords:on('chordsOn','chordsVolume'),melody:on('melodyOn','melodyVolume'),metronome:$('metronome').checked});
}
document.querySelector('.mix').addEventListener('input',syncMix);
document.querySelector('.mix').addEventListener('change',syncMix);
const STORAGE_KEY='riffy_saved_solos_v1';
function readSaved(){try{const data=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');return Array.isArray(data)?data:[];}catch(e){return[];}}
function writeSaved(items){localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}
function refreshSaved(){const select=$('savedSolo');if(!select)return;const items=readSaved();select.innerHTML='<option value="">— wybierz zapis —</option>'+items.map(x=>`<option value="${x.id}">${String(x.name).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</option>`).join('');}
function saveSolo(){if(!state.composition){$('status').textContent='Najpierw wygeneruj partię.';return;}const name=$('soloName').value.trim();if(!name){$('status').textContent='Wpisz nazwę zapisu.';$('soloName').focus();return;}try{const items=readSaved();const id='solo_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);items.push({id,name,createdAt:new Date().toISOString(),composition:JSON.parse(JSON.stringify(state.composition))});writeSaved(items);refreshSaved();$('savedSolo').value=id;$('status').textContent=`Zapisano partię „${name}” lokalnie.`;}catch(e){$('status').textContent='Nie udało się zapisać. Pamięć przeglądarki może być niedostępna lub pełna.';}}
function loadSolo(){const id=$('savedSolo').value;if(!id)return;const item=readSaved().find(x=>x.id===id);if(!item)return;$('stop').click();state.composition=item.composition;state.locked.clear();state.activeBeat=-1;const s=state.composition.settings||{};for(const key of ['partType','generationMode','style','mood','difficulty','key','scale','bpm','meter','bars','progression']){const el=$(key);if(el&&s[key]!==undefined)el.value=s[key];}if(s.fretRangeMode==='custom'||(s.fretRange&& !$('fretRange').querySelector(`option[value="${s.fretRange}"]`))){$('fretRange').value='custom';const r=String(s.fretRange||'3-12').split('-').map(Number);$('fretMin').value=r[0];$('fretMax').value=r[1];}else $('fretRange').value=s.fretRange||'3-12';syncFretRange();if($('generationMode').value==='chords')$('progressionWrap').classList.remove('hidden');else $('progressionWrap').classList.add('hidden');render();$('soloName').value=item.name;$('status').textContent=`Wczytano partię „${item.name}”.`;$('playState').textContent='Gotowy';}
function deleteSolo(){const id=$('savedSolo').value;if(!id)return;const item=readSaved().find(x=>x.id===id);if(!item)return;if(!confirm(`Usunąć zapis „${item.name}” z tej przeglądarki?`))return;writeSaved(readSaved().filter(x=>x.id!==id));refreshSaved();$('status').textContent=`Usunięto zapis „${item.name}”.`;}
function playerOptions(){syncMix();return{speed:+$('speed').value,loop:$('loop').getAttribute('aria-pressed')==='true',startBar:Math.min(+$('startBar').value,+$('endBar').value),endBar:Math.max(+$('startBar').value,+$('endBar').value),countIn:$('countIn').checked,metronome:$('metronome').checked,ramp:$('ramp').checked,drums:drums(),band:band(),drumVolume:+$('drumVolume').value/100,withAccomp:$('accompaniment').checked,accompVolume:+$('accompVolume').value/100,leadVolume:+$('leadVolume').value/100};}
let lastScrolledBar=-1;
function scrollTabToBar(bar){const wrap=$('tab'),target=wrap.querySelector(`.tab-bar[data-bar="${bar}"]`);if(!target||bar===lastScrolledBar)return;lastScrolledBar=bar;const top=target.getBoundingClientRect().top-wrap.getBoundingClientRect().top+wrap.scrollTop;wrap.scrollTo({top:Math.max(0,top-8),behavior:'smooth'});}
RiffyPlayer.setCallbacks((beat,bar,speed)=>{state.activeBeat=beat;state.activeBar=bar;document.querySelectorAll('.tab-note').forEach(el=>{const start=+el.dataset.beat,duration=+el.dataset.duration;el.classList.toggle('active',beat>=start-.015&&beat<start+duration-.015);});scrollTabToBar(bar);renderNeck();$('playState').textContent=`Takt ${bar+1} · ${Math.round(speed*100)}%`;},()=>{$('playState').textContent='Gotowy';lastScrolledBar=-1;document.querySelectorAll('.tab-note').forEach(e=>e.classList.remove('active'));});
$('generationMode').onchange=()=>$('progressionWrap').classList.toggle('hidden',$('generationMode').value!=='chords');$('fretRange').onchange=syncFretRange;$('generate').onclick=()=>generate(false);$('variant').onclick=()=>generate(true);$('exportTab').onclick=exportTab;$('tab').onclick=e=>{const b=e.target.closest('[data-lock]');if(!b)return;const i=+b.dataset.lock;state.locked.has(i)?state.locked.delete(i):state.locked.add(i);b.setAttribute('aria-pressed',state.locked.has(i));b.textContent=state.locked.has(i)?'🔒':'🔓';};$('regenerateBar').onclick=()=>{if(!state.composition)return generate(false);if(state.locked.has(+$('barToRegenerate').value)){$('status').textContent='Ten takt jest zablokowany.';return;}try{stopAll();RiffyEngine.regenerateBar(state.composition,+$('barToRegenerate').value);render();$('status').textContent=`Wygenerowano ponownie takt ${+$('barToRegenerate').value+1}.`;}catch(e){$('status').textContent=e.message;}};
$('play').onclick=()=>{if(!state.composition)generate(false);if(state.composition){RiffyPlayer.play(state.composition,playerOptions());$('playState').textContent='Odtwarzanie';}};$('stop').onclick=()=>{RiffyPlayer.stop();$('playState').textContent='Zatrzymano';};$('loop').onclick=()=>{const on=$('loop').getAttribute('aria-pressed')!=='true';$('loop').setAttribute('aria-pressed',on);RiffyPlayer.setLoop(on);};
$('key').innerHTML=roots.map(r=>`<option>${r}</option>`).join('');$('key').value='E';syncFretRange();$('saveSolo').onclick=saveSolo;$('loadSolo').onclick=loadSolo;$('deleteSolo').onclick=deleteSolo;refreshSaved();refreshDrums();initTheme();$('generationMode').dispatchEvent(new Event('change'));generate(false);
})();
// zwijanie sekcji (stan zapamiętywany w przeglądarce)
(function(){
 let saved={};try{saved=JSON.parse(localStorage.getItem('riffy_folded'))||{}}catch(e){}
 document.querySelectorAll('.panel').forEach((panel,i)=>{
  const h=panel.querySelector('h2'),b=document.createElement('button');
  b.type='button';b.className='fold';b.textContent=h.textContent;h.textContent='';h.append(b);
  const set=folded=>{panel.classList.toggle('collapsed',folded);b.setAttribute('aria-expanded',!folded);};
  set(!!saved[i]);
  b.onclick=()=>{saved[i]=!panel.classList.contains('collapsed');set(saved[i]);try{localStorage.setItem('riffy_folded',JSON.stringify(saved))}catch(e){}};
 });
})();
