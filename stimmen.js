/* Sprachregie für die TV-Seite. Texte für die Anzeige und Ansage bleiben getrennt. */
const HOSTS=[
 {id:'robby',name:'Robby 3000',pitch:1.04,rate:1.01,prefer:/conrad|stefan|florian/i,
  hi:['Hallo! Ich bin Robby 3000. Wer knackt heute meinen Rekord?', 'System bereit. Willkommen bei Quizbuzz!'],
  ask:['Die nächste Frage ist geladen.', 'Und jetzt seid ihr dran!', 'Jetzt zählt die richtige Antwort.'],
  good:['Stark, {n}!', 'Gut erkannt, {n}!'],bad:['Die war knifflig!', 'Die nächste Chance kommt gleich.'],
  bye:['Das war die letzte Frage. Bis zum nächsten Mal!'],
  preview:'Hallo! Ich bin Robby 3000. Seid ihr bereit? Dann starten wir den Countdown.'},
 {id:'prof',name:'Prof. Plemplem',pitch:1.08,rate:.98,prefer:/hans|klaus|martin/i,
  hi:['Willkommen in meinem Labor des Wissens!', 'Die Brille sitzt, das Experiment kann beginnen!'],
  ask:['Jetzt wird geforscht.', 'Was meint ihr dazu?', 'Eine Aufgabe für kluge Köpfe.'],
  good:['Brillant, {n}!', 'Bravo, {n}!'],bad:['Das untersuchen wir noch mal.', 'Tja, auch ein Professor lernt dazu.'],
  bye:['Experiment beendet. Ihr wart ein fabelhaftes Team!'],
  preview:'Professor Plemplem hier. Was meint ihr, wie weit ist der Mond von der Erde entfernt?'},
 {id:'disco',name:'Disco Dieter',pitch:.97,rate:1.04,prefer:/florian|felix|markus/i,
  hi:['Licht an, Glitzerkugel an! Willkommen bei Disco Dieter!', 'Seid ihr bereit für die große Show?'],
  ask:['Jetzt kommt euer Einsatz!', 'Aufgepasst, ihr Stars!', 'Weiter geht’s.'],
  good:['Applaus für {n}!', 'Klasse, {n}!'],bad:['Das war knapp daneben.', 'Kurze Pause, dann geht’s weiter.'],
  bye:['Das war die Show! Bis zur nächsten Party!'],
  preview:'Und hier ist Disco Dieter! Licht an, Glitzerkugel an. Jetzt kommt euer Einsatz!'},
 {id:'bart',name:"Käpt'n Quizbart",pitch:.88,rate:.94,prefer:/stefan|hans|daniel/i,
  hi:['Ahoi, ihr Landratten! Die Schatzsuche beginnt!', 'Alle an Deck! Wir legen ab.'],
  ask:['Alle an Bord?', 'Jetzt heißt es Kurs halten.', 'Augen auf, ihr Landratten!'],
  good:['Gut gemacht, {n}!', 'Ahoi, {n}!'],bad:['Da sind wir vom Kurs abgekommen.', 'Die war stürmisch.'],
  bye:['Land in Sicht! Der Schatz ist verteilt. Ahoi!'],
  preview:'Ahoi, hier spricht Käpt’n Quizbart. Alle an Deck! Die Schatzsuche beginnt.'},
 {id:'zorg',name:'Zorg vom Mars',pitch:1.15,rate:.97,prefer:/petra|katja|anna/i,
  hi:['Grüße vom Mars! Ich bin Zorg. Zeigt mir, was ihr wisst!', 'Landung geglückt. Hallo, Erdlinge!'],
  ask:['Ich bin ganz Ohr.', 'Eine Frage vom Mars.', 'Was sagen die Erdlinge dazu?'],
  good:['Galaktisch, {n}!', 'Sehr gut, {n}!'],bad:['Die war außerirdisch schwer.', 'Das wusste auf dem Mars auch niemand.'],
  bye:['Zorg fliegt nach Hause. Danke fürs Quiz, Erdlinge!'],
  preview:'Hallo, Erdlinge! Ich bin Zorg vom Mars. Alle drei Augen sind auf euch gerichtet.'}
];
const Sprecher=(()=>{
 const key='qb3-stimmen';
 let prefs={};
 try{const p=JSON.parse(localStorage.getItem(key));if(p&&typeof p==='object'&&!Array.isArray(p))prefs=p}catch{}
 const settings=m=>{
  const p=prefs[m.id]||{};
  const mode=['all','short','off'].includes(p.mode)?p.mode:p.short?'short':'all';
  return {mode,voice:typeof p.voice==='string'?p.voice:'',speed:p.speed>=80&&p.speed<=120?Number(p.speed):100,
   level:p.level>=10&&p.level<=100?Number(p.level):90,short:mode==='short'||(mode==='off'&&!!p.short)};
 };
 function change(m,values){
  prefs[m.id]={...settings(m),...values};retry();
  return storage.set(key,JSON.stringify(prefs));
 }
 const id=v=>[v.lang,v.voiceURI||v.name].join('|');
 const german=v=>/^de(?:[-_]|$)/i.test(v.lang);
 function available(){
  try{return [...(window.speechSynthesis?.getVoices()||[])]}catch{return []}
 }
 function choose(m){
  const all=available(),p=settings(m);
  const score=v=>(v.localService?50:0)+(/natural|neural|premium|enhanced|multilingual/i.test(v.name)?22:0)+
   (m.prefer.test(v.name)?18:0)+(/^de[-_]DE/i.test(v.lang)?9:0)+(v.default?3:0);
  const list=all.filter(german).sort((a,b)=>score(b)-score(a)||id(a).localeCompare(id(b),'de'));
  const selected=list.find(v=>id(v)===p.voice);
  const usable=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance&&(list.length||!all.length));
  return {list,voice:selected||list[0],missing:!!p.voice&&!selected,usable};
 }
 const letters=s=>Array.from(s.toUpperCase()).join(' ');
 // Nach einer Ziffer mit Punkt lesen einzelne Stimmen eine Ordnungszahl.
 function count(n){
  const small='null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' ');
  if(n<20)return small[n];
  if(n===100)return 'einhundert';
  const unit=n%10,ten= ['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'][Math.floor(n/10)];
  return (unit?(unit===1?'ein':small[unit])+'und':'')+ten;
 }
 // Analysiere nur die gesprochenen Texte. Bei römischen Zahlen und
 // Elementsymbolen würden ausgeschriebene Bedeutungen die Antwort verraten.
 function clean(t){
  return String(t)
   .replace(/Robby 3000/g,'Robbi dreitausend').replace(/Quizbuzz/gi,'Quiz Bazz')
   .replace(/Käpt[’']n/g,'Käpten').replace(/Prof\. /g,'Professor ')
   .replace(/Leadsänger\(in\)/g,'Leadsänger oder Leadsängerin')
   .replace(/Bundeskanzler\(in\)/g,'Bundeskanzler oder Bundeskanzlerin')
   .replace(/(chemische Symbol|römischen Zahl|Abkürzung) ([a-zA-Z]+)(?=\?)/g,(_,label,s)=>label+' '+letters(s))
   .replace(/\b(USA|EU|DDR|BRD|ARD|ZDF|MTV|CD|DVD|TV|UK|DNA|DJ)\b/g,letters)
   .replace(/\bH[₂2]O\b/g,'H zwei O').replace(/\bCO[₂2]/g,'C O zwei')
   .replace(/bzw\./g,'beziehungsweise').replace(/z\. ?B\./g,'zum Beispiel')
   .replace(/(\d)\.(?=\d{3}(?:\D|$))/g,'$1').replace(/(^|[\s(])[−-](?=\d)/g,'$1minus ')
   .replace(/(\d)\s*[×·]\s*(?=\d)/g,'$1 mal ').replace(/(\d)\s*÷\s*(?=\d)/g,'$1 geteilt durch ')
   .replace(/(\d)\s*%/g,'$1 Prozent').replace(/°C\b/g,' Grad Celsius')
   .replace(/\bkm\/h\b/g,'Kilometer pro Stunde').replace(/\bkm²/g,'Quadratkilometer')
   .replace(/\bkm\b/g,'Kilometer').replace(/\s*&\s*/g,' und ')
   .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g,'').replace(/\s+/g,' ').trim();
 }
 function solution(q){
  if(q.type==='est')return [fm(q.ans,yearQuestion(q)),q.unit].filter(Boolean).join(' ');
  const a=answerText(q,q.a[q.c]);
  if(/in römischen Zahlen|chemische Symbol für/.test(q.q))return letters(a);
  return a;
 }
 function question(q,n,line,m){
  const intro=q.fin?'Finale! Doppelte Punkte. ':q.risk?'Risikorunde. ':'';
  const what=q.blitz?'Blitzfrage':q.type==='est'?'Schätzfrage':'Frage';
  const lead=settings(m).mode==='all'&&!intro&&!q.blitz&&q.type!=='est'&&n%3===0?line+' ':'';
  return intro+lead+what+' '+count(n)+'. '+questionText(q);
 }
 function result(q,line,m){
  const answer=solution(q);
  const first=(q.type==='est'?'Die Lösung ist: ':'Richtig ist: ')+answer+(/[?!.]$/.test(answer)?'':'.');
  return settings(m).short?first:first+' '+line;
 }
 // Eigene Aussagen je Figur. Namen werden als Text in die Moderation eingesetzt.
 const lines={
  robby:['Willkommen im System, @!', '@ übernimmt die Führung!', 'Sieg für @! Das war stark!', 'Diesmal war die Lösung gut versteckt.'],
  prof:['Verstärkung fürs Labor! Hallo, @!', '@ liegt jetzt vorn!', 'Ein glänzendes Ergebnis für @!', 'Manchmal braucht es zwei Versuche.'],
  disco:['Applaus für @!', '@ gibt jetzt den Takt vor!', 'Applaus für @!', 'Kurz durchatmen, dann geht’s weiter.'],
  bart:['Willkommen an Bord, @!', '@ hat das Steuer übernommen!', 'Der Schatz geht an @!', 'Kurs korrigieren, weiter geht’s!'],
  zorg:['Hallo, @! Grüße vom Mars!', '@ zieht an allen vorbei!', 'Galaktisch gespielt, @!', 'Die war selbst für den Mars schwer.']
 };
 function line(m,i,name=''){return lines[m.id][i].replace('@',()=>name)}
 // Browser liefern Wortgrenzen, aber keine Audiodaten. Die Lautfolge liefert
 // zwischen diesen Marken die geschätzte Mundöffnung und Lippenrundung.
 function articulation(text,rate){
  const frames=[];
  let offset=0;
  for(const match of text.toLowerCase().matchAll(/sch|ch|ie|eu|ei|au|äu|ph|[\s\S]/gu)){
   const ch=match[0],pause=/[.!?,:;"„“]/.test(ch),gap=/\s/.test(ch);
   const vowel=/^[aeiouäöüy]/.test(ch),round=/^[ouöü]|^(sch|eu|au|äu)/.test(ch);
   const open=(gap||pause||/^[bmp]/.test(ch)) ? .02 : vowel ? (/^[aä]/.test(ch)?1:.78) : .33;
   frames.push({index:match.index,offset,open,round:round?1:0});
   offset+=(pause?163:gap?38:vowel?102:58)/rate;
  }
  return frames;
 }
 let current=null;
 const failed=new Map();
 function retry(){failed.clear()}
 function blocked(key){return (failed.get(key)||0)>Date.now()}
 function stop(){
  if(!current)return;
  const task=current;
  task.finish('cancel');
  try{window.speechSynthesis.cancel()}catch{}
 }
 function speak(actor,m,text,preview=false){
  stop();
  if(!preview&&(muted||settings(m).mode==='off'))return Promise.resolve('silent');
  const {voice,list,usable}=choose(m);
  if(!usable)return Promise.resolve('unavailable');
  // Nur im Spiel auf eine weitere lokale deutsche Stimme ausweichen.
  // Eine Hörprobe soll immer die gerade ausgewählte Stimme testen.
  const keyOf=v=>v?id(v):'system';
  const choices=[voice];
  if(!preview)choices.push(...list.filter(v=>v.localService&&keyOf(v)!==keyOf(voice)));
  const candidates=choices.filter(v=>preview||!blocked(keyOf(v))).slice(0,2);
  if(!candidates.length)return Promise.resolve('unavailable');
  const p=settings(m);
  const str=clean(text);
  if(!str)return Promise.resolve('silent');
  return new Promise(resolve=>{
   let timer,u,started=false,selected;
   const task={finish(reason){
    if(current!==task)return;
    clearTimeout(timer);
    actor.talking=false;actor.lips=null;current=null;
    if(reason==='end')failed.delete(keyOf(selected));
    resolve(reason);
   }};
   current=task;
   // Ein nicht antwortender Dienst darf das Spiel nicht blockieren.
   function fault(allowFallback=false){
    if(current!==task)return;
    failed.set(keyOf(selected),Date.now()+30000);
    clearTimeout(timer);
    // Alte Abbruchereignisse dürfen keinen neuen Satz beenden.
    if(u)u.onstart=u.onboundary=u.onend=u.onerror=null;
    try{window.speechSynthesis.cancel()}catch{}
    if(!started&&allowFallback&&candidates.length)nextVoice();
    else task.finish('error');
   }
   function speaking(event){
    if(current!==task)return;
    const now=performance.now();
    if(!started)actor.lips={frames:articulation(str,u.rate),base:now,cursor:0};
    const track=actor.lips;
    if(Number.isInteger(event?.charIndex)){
     let i=track.frames.findIndex(v=>v.index>=event.charIndex);
     if(i>=0){track.cursor=i;track.base=now-track.frames[i].offset}
    }
    actor.word=now;
    if(started)return;
    started=actor.talking=true;
    clearTimeout(timer);
    timer=setTimeout(fault,Math.max(6500,4200+str.length*119/u.rate));
   }
   function nextVoice(){
    selected=candidates.shift();
    try{
     const active=u=new SpeechSynthesisUtterance(str);
     if(selected)u.voice=selected;
     u.lang=selected?.lang||'de-DE';u.pitch=m.pitch;u.rate=m.rate*p.speed/100;u.volume=p.level/100;
     u.onstart=u.onboundary=event=>{if(active===u)speaking(event)};
     u.onend=()=>{if(active===u)task.finish('end')};
     u.onerror=ev=>{if(active===u)fault(ev?.error!=='not-allowed')};
     // Manche TV-Browser melden kein Start-Ereignis. Eine laufende Ansage bekommt ihre volle Zeit.
     timer=setTimeout(()=>speechSynthesis.speaking?speaking():fault(),3600);
     if(speechSynthesis.paused)speechSynthesis.resume();
     speechSynthesis.speak(u);
    }catch{fault()}
   }
   nextVoice();
  });
 }
 function cue(actor,mood){
  actor.mood=mood;actor.since=performance.now();actor.until=actor.since+({ask:3000,good:2800,hi:2600,welcome:2350,champion:4800,lead:3000}[mood]||2300);
 }
 return {settings,change,id,choose,question,result,clean,stop,speak,cue,retry,line,articulation};
})();
