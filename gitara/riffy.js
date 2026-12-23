(function(){'use strict';const $=id=>document.getElementById(id);const roots=['C','C#','D','D#','E','F','F#','G','G#','A','B','H'];const state={composition:null,activeBeat:-1,activeBar:0};
function initTheme(){let t;try{t=['cts500_hub_theme_preference','cts500_dsp_theme','cts500_theme'].map(k=>localStorage.getItem(k)).find(v=>v==='light'||v==='dark')}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');$('themeBtn').onclick=()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;try{['cts500_hub_theme_preference','cts500_dsp_theme','cts500_theme'].forEach(k=>localStorage.setItem(k,n))}catch(e){}};}
function val(){const custom=$('fretRange').value==='custom',fretMin=custom?+$('fretMin').value:NaN,fretMax=custom?+$('fretMax').value:NaN;if(custom&&(!$('fretMin').value.trim()||!$('fretMax').value.trim()||!Number.isInteger(fretMin)||!Number.isInteger(fretMax)||fretMin<0||fretMax>22||fretMin>fretMax))throw new Error('Ustaw poprawny zakres: progi całkowite od 0 do 22, a „Od” nie może być większe niż „Do”.');return{partType:$('partType').value,mode:$('generationMode').value,style:$('style').value,mood:$('mood').value,difficulty:$('difficulty').value,key:$('key').value,scale:$('scale').value,bpm:Math.max(50,Math.min(220,+$('bpm').value||120)),meter:$('meter').value,bars:+$('bars').value,fretRange:custom?`${fretMin}-${fretMax}`:$('fretRange').value,fretRangeMode:custom?'custom':'preset',fretMin:custom?fretMin:undefined,fretMax:custom?fretMax:undefined,progression:$('progression').value};}
function syncFretRange(){const custom=$('fretRange').value==='custom';$('customFretRange').classList.toggle('hidden',!custom);if(!custom){const parts=$('fretRange').value.split('-').map(Number);$('fretMin').value=parts[0];$('fretMax').value=parts[1];}}

function updateBars(){if(!state.composition)return;const count=state.composition.bars;['barToRegenerate','startBar'].forEach(id=>{$(id).innerHTML=Array.from({length:count},(_,i)=>`<option value="${i}">${i+1}</option>`).join('');});}
function renderTab(){
 const c=state.composition;
 if(!c){$('tab').innerHTML='<p class="empty">Najpierw wygeneruj kompozycję.</p>';return;}
 const beats=c.timeSignature[0], units=beats*4, lead=c.tracks.find(t=>t.id==='lead');
 const names={1:'e',2:'H',3:'G',4:'D',5:'A',6:'E'};
 let html='';
 for(let bar=0;bar<c.bars;bar++){
  const start=bar*beats, chord=c.progression[bar]||c.key;
  html+=`<div class="tab-bar" data-bar="${bar}"><div class="tab-bar-title"><strong>Takt ${bar+1}</strong><span>${chord}</span><span class="tab-meter">${beats}/4</span></div>`;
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
function generate(variant){try{const settings=val();if(!settings.bpm||!Number.isFinite(settings.bpm))throw new Error('Podaj prawidłowe tempo.');state.composition=RiffyEngine.generate(settings,variant?state.composition:null);state.activeBeat=-1;render();$('status').textContent=`Wygenerowano ${settings.partType==='riff'?'riff':'solówkę'}: ${settings.bars} taktów, ${settings.key}, ${settings.bpm} BPM.`;$('playState').textContent='Gotowy';}catch(e){$('status').textContent=e.message;}}
const STORAGE_KEY='riffy_saved_solos_v1';
function readSaved(){try{const data=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');return Array.isArray(data)?data:[];}catch(e){return[];}}
function writeSaved(items){localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}
function refreshSaved(){const select=$('savedSolo');if(!select)return;const items=readSaved();select.innerHTML='<option value="">— wybierz zapis —</option>'+items.map(x=>`<option value="${x.id}">${String(x.name).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</option>`).join('');}
function saveSolo(){if(!state.composition){$('status').textContent='Najpierw wygeneruj solówkę.';return;}if(state.composition.type!=='solo'){$('status').textContent='Zapis solówek jest dostępny dla partii „Solówka”. Zmień typ partii i wygeneruj ją ponownie.';return;}const name=$('soloName').value.trim();if(!name){$('status').textContent='Wpisz nazwę solówki.';$('soloName').focus();return;}try{const items=readSaved();const id='solo_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);items.push({id,name,createdAt:new Date().toISOString(),composition:JSON.parse(JSON.stringify(state.composition))});writeSaved(items);refreshSaved();$('savedSolo').value=id;$('status').textContent=`Zapisano solówkę „${name}” lokalnie.`;}catch(e){$('status').textContent='Nie udało się zapisać. Pamięć przeglądarki może być niedostępna lub pełna.';}}
function loadSolo(){const id=$('savedSolo').value;if(!id)return;const item=readSaved().find(x=>x.id===id);if(!item)return;$('stop').click();state.composition=item.composition;state.activeBeat=-1;const s=state.composition.settings||{};for(const key of ['partType','generationMode','style','mood','difficulty','key','scale','bpm','meter','bars','progression']){const el=$(key);if(el&&s[key]!==undefined)el.value=s[key];}if(s.fretRangeMode==='custom'||(s.fretRange&& !$('fretRange').querySelector(`option[value="${s.fretRange}"]`))){$('fretRange').value='custom';const r=String(s.fretRange||'3-12').split('-').map(Number);$('fretMin').value=r[0];$('fretMax').value=r[1];}else $('fretRange').value=s.fretRange||'3-12';syncFretRange();if($('generationMode').value==='chords')$('progressionWrap').classList.remove('hidden');else $('progressionWrap').classList.add('hidden');render();$('soloName').value=item.name;$('status').textContent=`Wczytano solówkę „${item.name}”.`;$('playState').textContent='Gotowy';}
function deleteSolo(){const id=$('savedSolo').value;if(!id)return;const item=readSaved().find(x=>x.id===id);if(!item)return;if(!confirm(`Usunąć zapis „${item.name}” z tej przeglądarki?`))return;writeSaved(readSaved().filter(x=>x.id!==id));refreshSaved();$('status').textContent=`Usunięto zapis „${item.name}”.`;}
function playerOptions(){return{speed:+$('speed').value,loop:$('loop').getAttribute('aria-pressed')==='true',startBar:+$('startBar').value,withAccomp:$('accompaniment').checked,accompVolume:+$('accompVolume').value/100,leadVolume:+$('leadVolume').value/100};}
let lastScrolledBar=-1;
function scrollTabToBar(bar){const wrap=$('tab'),target=wrap.querySelector(`.tab-bar[data-bar="${bar}"]`);if(!target||bar===lastScrolledBar)return;lastScrolledBar=bar;const top=target.getBoundingClientRect().top-wrap.getBoundingClientRect().top+wrap.scrollTop;wrap.scrollTo({top:Math.max(0,top-8),behavior:'smooth'});}
RiffyPlayer.setCallbacks((beat,bar)=>{state.activeBeat=beat;state.activeBar=bar;document.querySelectorAll('.tab-note').forEach(el=>{const start=+el.dataset.beat,duration=+el.dataset.duration;el.classList.toggle('active',beat>=start-.015&&beat<start+duration-.015);});scrollTabToBar(bar);renderNeck();$('playState').textContent=`Takt ${bar+1}`;},()=>{$('playState').textContent='Gotowy';lastScrolledBar=-1;document.querySelectorAll('.tab-note').forEach(e=>e.classList.remove('active'));});
$('generationMode').onchange=()=>$('progressionWrap').classList.toggle('hidden',$('generationMode').value!=='chords');$('fretRange').onchange=syncFretRange;$('generate').onclick=()=>generate(false);$('variant').onclick=()=>generate(false);$('regenerateBar').onclick=()=>{if(!state.composition)return generate(false);try{RiffyEngine.regenerateBar(state.composition,+$('barToRegenerate').value);render();$('status').textContent=`Wygenerowano ponownie takt ${+$('barToRegenerate').value+1}.`;}catch(e){$('status').textContent=e.message;}};
$('play').onclick=()=>{if(!state.composition)generate(false);if(state.composition){RiffyPlayer.play(state.composition,playerOptions());$('playState').textContent='Odtwarzanie';}};$('stop').onclick=()=>{RiffyPlayer.stop();$('playState').textContent='Zatrzymano';};$('loop').onclick=()=>{$('loop').setAttribute('aria-pressed',$('loop').getAttribute('aria-pressed')!=='true');};
$('key').innerHTML=roots.map(r=>`<option>${r}</option>`).join('');$('key').value='E';syncFretRange();$('saveSolo').onclick=saveSolo;$('loadSolo').onclick=loadSolo;$('deleteSolo').onclick=deleteSolo;refreshSaved();initTheme();$('generationMode').dispatchEvent(new Event('change'));generate(false);
})();
