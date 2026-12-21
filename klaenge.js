/* Geräusche, Melodien und Instrumente.
   Alle Klänge werden live im Browser per WebAudio erzeugt: keine Audiodateien, keine Rechte Dritter.
   Melodien: nur gemeinfreie Volks-/Kinderlieder und klassische Werke.
   Dieses Skript muss NACH fragen.js geladen werden. */
CATS.ger="Geräusche";CATS.mel="Melodien";CATS.inst="Instrumente";

let _ACX=null;
const getAC=()=>{if(!_ACX)_ACX=new(window.AudioContext||window.webkitAudioContext)();if(_ACX.state==='suspended')_ACX.resume();return _ACX};
const _rnd=(a,b)=>a+Math.random()*(b-a);
const _B=c=>c.__b||0;

/* Ton mit Hüllkurve. dec:true = klingt aus wie eine angeschlagene Saite/Glocke */
function _tone(c,o,t,f,d,{type='sine',vol=.2,a=.008,f2=null,dec=false}={}){
 t+=_B(c);const os=c.createOscillator(),g=c.createGain();os.type=type;os.frequency.setValueAtTime(f,t);
 if(f2)os.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);
 if(dec)g.gain.exponentialRampToValueAtTime(.0005,t+d);
 else{g.gain.setValueAtTime(vol,Math.max(t+a,t+d-.03));g.gain.linearRampToValueAtTime(0,t+d)}
 os.connect(g);g.connect(o);os.start(t);os.stop(t+d+.05);
}
const _nbuf=new WeakMap();
function _noiseBuf(c){let b=_nbuf.get(c);if(!b){b=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;_nbuf.set(c,b)}return b}
/* gefiltertes Rauschen; pts = [[Sekunde, Lautstärke],…] für eigene Hüllkurven */
function _noise(c,o,t,d,{ft='lowpass',f=1000,f2=null,q=1,vol=.2,a=.01,r=.05,pts=null}={}){
 t+=_B(c);const s=c.createBufferSource();s.buffer=_noiseBuf(c);s.loop=true;
 const fl=c.createBiquadFilter();fl.type=ft;fl.frequency.setValueAtTime(f,t);fl.Q.value=q;
 if(f2)fl.frequency.linearRampToValueAtTime(f2,t+d);
 const g=c.createGain();g.gain.setValueAtTime(0,t);
 if(pts)pts.forEach(([x,v])=>g.gain.linearRampToValueAtTime(v,t+x));
 else{g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setValueAtTime(vol,Math.max(t+a,t+d-r));g.gain.linearRampToValueAtTime(0,t+d)}
 s.connect(fl);fl.connect(g);g.connect(o);s.start(t,Math.random()*1.5);s.stop(t+d+.05);return g;
}
const _bell=(c,o,t,f,v)=>[[1,1],[2,.45],[2.76,.3],[5.4,.12]].forEach(([m,a])=>_tone(c,o,t,f*m,1.7,{vol:v*a,dec:true,a:.003}));

/* ---------- Geräusche: id -> {n: Name, f: (ctx,ziel)=>Dauer in Sekunden} ---------- */
const SOUNDS={
wecker:{v:3.4,n:"Wecker",f:(c,o)=>{for(let g=0;g<4;g++)for(let i=0;i<4;i++)_tone(c,o,g*1.15+i*.13,2300,.07,{type:'square',vol:.1});return 4.6}},
martinshorn:{v:1.8,n:"Martinshorn",f:(c,o)=>{for(let i=0;i<8;i++)_tone(c,o,i*.55,i%2?392:523,.55,{type:'square',vol:.09,a:.02});return 4.4}},
tuerklingel:{v:1.3,n:"Türklingel",f:(c,o)=>{[0,2.2].forEach(t=>{_bell(c,o,t,659,.3);_bell(c,o,t+.7,523,.3)});return 4.6}},
kuckucksuhr:{v:0.9,n:"Kuckucksuhr",f:(c,o)=>{for(let i=0;i<3;i++){const t=i*1.1;_tone(c,o,t,784,.3,{vol:.25,a:.02});_tone(c,o,t+.38,659,.4,{vol:.25,a:.02})}return 3.6}},
regen:{v:2,n:"Regen",f:(c,o)=>{_noise(c,o,0,5,{ft:'highpass',f:1800,vol:.14,a:.4,r:.5});_noise(c,o,0,5,{ft:'bandpass',f:5000,q:.7,vol:.06,a:.4,r:.5});for(let i=0;i<70;i++)_noise(c,o,_rnd(.2,4.7),.012,{ft:'bandpass',f:_rnd(2500,6000),q:2,vol:_rnd(.05,.12),a:.002,r:.006});return 5}},
donner:{v:0.6,n:"Donner",f:(c,o)=>{_noise(c,o,0,4,{ft:'lowpass',f:220,q:.7,pts:[[.05,3],[.5,2],[1.2,2.6],[2.4,.9],[4,0]]});_noise(c,o,.1,2,{ft:'lowpass',f:700,pts:[[.05,.6],[1,.25],[2,0]]});return 4}},
applaus:{v:1.1,n:"Applaus",f:(c,o)=>{for(let i=0;i<700;i++){const t=_rnd(0,4.6),dens=Math.sin(Math.PI*t/4.6);if(Math.random()<dens*.55)_noise(c,o,t,_rnd(.012,.03),{ft:'bandpass',f:_rnd(1200,3500),q:1.2,vol:_rnd(.25,.6),a:.002,r:.008})}return 4.8}},
telefon:{v:2.4,n:"Telefon",f:(c,o)=>{[0,2].forEach(s=>{for(let i=0;i<32;i++)_tone(c,o,s+i*.04,i%2?1300:1050,.03,{vol:.16,a:.003})});return 4}},
uhr:{v:1,n:"Tickende Uhr",f:(c,o)=>{for(let i=0;i<10;i++){const t=i*.55;_noise(c,o,t,.03,{ft:'bandpass',f:i%2?2200:3200,q:3,vol:1,a:.001,r:.02});_tone(c,o,t,i%2?900:1200,.03,{vol:.15,a:.001,dec:true})}return 5.5}},
wind:{v:0.9,n:"Wind",f:(c,o)=>{_noise(c,o,0,5,{ft:'bandpass',f:500,f2:900,q:.8,pts:[[1,.9],[2,.3],[3.2,1],[4.2,.35],[5,0]]});_noise(c,o,0,5,{ft:'bandpass',f:1500,q:.6,pts:[[1.2,.3],[2.4,.08],[3.6,.45],[5,0]]});return 5}},
hubschrauber:{v:0.6,n:"Hubschrauber",f:(c,o)=>{const d=4.5,g=_noise(c,o,0,d,{ft:'lowpass',f:500,pts:[[.8,1.2],[d-.8,1.2],[d,0]]});const l=c.createOscillator(),ld=c.createGain();l.frequency.value=13;ld.gain.value=.55;l.connect(ld);ld.connect(g.gain);l.start(_B(c));l.stop(_B(c)+d+.1);_tone(c,o,0,55,d,{type:'sawtooth',vol:.06,a:.8});return d}},
herzschlag:{v:1.2,n:"Herzschlag",f:(c,o)=>{for(let i=0;i<5;i++){const t=i*.95;_tone(c,o,t,70,.14,{vol:.7,f2:40,dec:true,a:.004});_tone(c,o,t+.27,60,.12,{vol:.5,f2:35,dec:true,a:.004})}return 4.8}},
lagerfeuer:{v:1.1,n:"Lagerfeuer",f:(c,o)=>{_noise(c,o,0,5,{ft:'lowpass',f:400,vol:.5,a:.3,r:.3});for(let i=0;i<110;i++)_noise(c,o,_rnd(0,4.9),_rnd(.004,.025),{ft:'highpass',f:_rnd(1500,5000),vol:_rnd(.1,.45),a:.001,r:.003});return 5}},
meer:{v:0.55,n:"Meeresrauschen",f:(c,o)=>{_noise(c,o,0,7,{ft:'lowpass',f:900,f2:1300,q:.5,pts:[[2,1.4],[3.5,.3],[5.5,1.5],[7,0]]});return 7}},
laser:{v:3,n:"Laserstrahl",f:(c,o)=>{for(let i=0;i<3;i++)_tone(c,o,i*.5,2200,.3,{type:'sawtooth',vol:.12,f2:200,a:.005});return 1.8}},
hupe:{v:1.8,n:"Autohupe",f:(c,o)=>{[0,1.2].forEach(t=>{_tone(c,o,t,440,.55,{type:'square',vol:.08,a:.02});_tone(c,o,t,349,.55,{type:'square',vol:.08,a:.02})});return 2.4}}
};

/* ---------- Melodien (gemeinfrei). s = "Note:Schläge …", b = Sekunden pro Schlag ---------- */
const MELODIEN={
entchen:{v:2.3,n:"Alle meine Entchen",b:.42,s:"C4:1 D4:1 E4:1 F4:1 G4:2 G4:2 A4:1 A4:1 A4:1 A4:1 G4:4 A4:1 A4:1 A4:1 A4:1 G4:4 F4:1 F4:1 F4:1 F4:1 E4:2 E4:2 D4:1 D4:1 D4:1 D4:1 C4:4"},
haenschen:{v:2.3,n:"Hänschen klein",b:.4,s:"G4:1 E4:1 E4:2 F4:1 D4:1 D4:2 C4:1 D4:1 E4:1 F4:1 G4:1 G4:1 G4:2"},
ode:{v:2.3,n:"Ode an die Freude",b:.42,s:"E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:.5 D4:2"},
elise:{v:2.3,n:"Für Elise",b:.4,s:"E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5"},
geburtstag:{v:2.3,n:"Happy Birthday",b:.42,s:"C4:.75 C4:.25 D4:1 C4:1 F4:1 E4:2 C4:.75 C4:.25 D4:1 C4:1 G4:1 F4:2 C4:.75 C4:.25 C5:1 A4:1 F4:1 E4:1 D4:1 A#4:.75 A#4:.25 A4:1 F4:1 G4:1 F4:2"},
stille:{v:2.3,n:"Stille Nacht",b:.42,s:"G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3"},
jakob:{v:2.3,n:"Bruder Jakob",b:.4,s:"C4:1 D4:1 E4:1 C4:1 C4:1 D4:1 E4:1 C4:1 E4:1 F4:1 G4:2 E4:1 F4:1 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 C4:1 G3:1 C4:2 C4:1 G3:1 C4:2"},
weihnachtsmann:{v:2.3,n:"Morgen kommt der Weihnachtsmann",b:.42,s:"C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2"},
fuenfte:{v:2.3,n:"Beethovens Fünfte",b:.4,s:"G4:.5 G4:.5 G4:.5 D#4:3 F4:.5 F4:.5 F4:.5 D4:3"}
};
const _nf=n=>{const m=n.match(/^([A-G])([#b]?)(\d)$/),b={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return 261.6256*Math.pow(2,(b+12*(m[3]-4))/12)};
function _mel(c,o,m){let t=0;m.s.split(' ').forEach(x=>{const[n,d]=x.split(':'),dd=+d*m.b;if(t>8.5)return;_tone(c,o,t,_nf(n),dd*.95,{type:'triangle',vol:.3,a:.01,dec:true});t+=dd});return t}

/* Klang in beliebigen AudioContext (auch OfflineAudioContext) bauen; liefert die Dauer */
const soundVol=id=>(id.startsWith('mel:')?MELODIEN[id.slice(4)]:SOUNDS[id]).v||1;
function buildSound(id,c,o){return id.startsWith('mel:')?_mel(c,o,MELODIEN[id.slice(4)]):SOUNDS[id].f(c,o)}
/* Live abspielen. Rückgabe: {dur, stop()} */
function playSound(id){
 const c=getAC(),m=c.createGain();m.gain.value=.85*soundVol(id);m.connect(c.destination);
 c.__b=c.currentTime+.05;const dur=buildSound(id,c,m);c.__b=0;
 return{dur,stop(){try{m.gain.cancelScheduledValues(c.currentTime);m.gain.setTargetAtTime(0,c.currentTime,.03);setTimeout(()=>m.disconnect(),500)}catch(e){}}};
}

/* ---------- Fragen daraus erzeugen ---------- */
const INSTRUMENTE=[["🎸","Gitarre"],["🎹","Klavier"],["🎺","Trompete"],["🥁","Schlagzeug"],["🎻","Geige"],["🎷","Saxofon"]];
(function(){
 const pick=(arr,not)=>{const o=arr.filter(x=>x!==not);for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}return o.slice(0,3)};
 const sn=Object.values(SOUNDS).map(s=>s.n),mn=Object.values(MELODIEN).map(m=>m.n),inn=INSTRUMENTE.map(x=>x[1]);
 Object.entries(SOUNDS).forEach(([id,s])=>ALLQ.push(["ger","Was ist das für ein Geräusch?",s.n,...pick(sn,s.n),"🔊",id]));
 Object.entries(MELODIEN).forEach(([id,m])=>ALLQ.push(["mel","Welches Lied wird gespielt?",m.n,...pick(mn,m.n),"🎵","mel:"+id]));
 INSTRUMENTE.forEach(([e,n])=>ALLQ.push(["inst","Welches Instrument ist das?",n,...pick(inn,n),e]));
})();
