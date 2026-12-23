// motyw (wspólne klucze ze stroną główną i metronomem), nazwy nut i dźwięk
const $=id=>document.getElementById(id);
const N=['C','C#','D','D#','E','F','F#','G','G#','A','B','H'];
const OPEN=[40,45,50,55,59,64];
const KEYS=['cts500_hub_theme_preference','cts500_dsp_theme','cts500_theme'];
function setTheme(t,save){
  document.documentElement.dataset.theme=t;
  $('themeBtn').textContent=t==='dark'?'☀️ Jasny motyw':'🌙 Ciemny motyw';
  if(save)KEYS.forEach(k=>{try{localStorage.setItem(k,t)}catch(e){}});
}
let theme;
try{theme=KEYS.map(k=>localStorage.getItem(k)).find(v=>v==='light'||v==='dark')}catch(e){}
setTheme(theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('themeBtn').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true);
let ac;
function audio(){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();return ac;}
function pluck(midi,when=0){ // synteza Karplusa-Stronga
  const a=audio(),sr=a.sampleRate,f=440*2**((midi-69)/12),len=sr*2,P=Math.round(sr/f-.5);
  const b=a.createBuffer(1,len,sr),d=b.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=i<=P?Math.random()-.5:.498*(d[i-P]+d[i-P-1]);
  const s=a.createBufferSource(),g=a.createGain(),t=a.currentTime+when;
  s.buffer=b;g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+2);
  s.connect(g).connect(a.destination);s.start(t);
}
