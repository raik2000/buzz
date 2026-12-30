'use strict';

/* Spielstände gehören nur zur aktuellen Website und zu diesem TV-Browser. */
const ROOM_KEY='qb2-room', SAVE_KEY='qb2-save', PID_KEY='qb2-pid', NAME_KEY='qb2-name';
const storage={
 get(key){try{return localStorage.getItem(key)}catch{return null}},
 set(key,value){try{localStorage.setItem(key,value);return true}catch{return false}},
 remove(key){try{localStorage.removeItem(key)}catch{}}
};
const codeOK=s=>typeof s==='string'&&/^[A-Z]{4}$/.test(s);
const pidOK=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(s);
const uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(36)).join('-');
const teamOK=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
const hasCat=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(CATS,k);
const statusText=t=>$('#status').textContent=t;
const buzz=v=>{try{navigator.vibrate?.(v)}catch{}};
const scoreRank=(items,score,get=x=>x.score)=>1+items.filter(p=>get(p)>score).length;
const fmtGuess=(n,u,year=false)=>fm(n,year)+(u?' '+u:'');
const fmtPoints=n=>fm(n)+(n===1?' Punkt':' Punkte');
const fmtDelta=n=>(n>0?'+':'')+fm(n);
const yearQuestion=q=>/^In welchem Jahr\b/i.test(q.q);
function answerText(q,a){
 // Alle vier Antworten müssen Zahlen sein, damit Werktitel wie „1984“ erhalten bleiben.
 if(yearQuestion(q)||!q.a.every(v=>/^-?(?:0|[1-9]\d*)(?:,\d{1,3})?$/.test(v)))return a;
 const n=Number(a.replace(',','.'));
 return validGuess(n)?fm(n):a;
}
function questionText(q){
 return q.q.replace(/^Wie schreibt man (\d{4,}) in römischen Zahlen\?$/,(_,n)=>'Wie schreibt man '+fm(Number(n))+' in römischen Zahlen?');
}
const validGuess=n=>Number.isFinite(n)&&Math.abs(n)<=999999999999.999&&Math.round(n*1000)/1000===n;
function parseGuess(raw){
 // Tausenderpunkte oder gruppierte Leerzeichen, Komma für Nachkommastellen.
 const s=raw.trim().replace(/^−/,'-').replace(/[\u00a0\u202f]/g,' ');
 if(!/^[+-]?(?:\d+|\d{1,3}(?:\.\d{3})+|\d{1,3}(?: \d{3})+)(?:,\d{1,3})?$/.test(s))return null;
 const n=Number(s.replace(/[ .]/g,'').replace(',','.'));
 return validGuess(n)?(n===0?0:n):null;
}

/* Beim Tippen nur Gruppierungszeichen verschieben. Komma, Dezimalnullen und Cursor erhalten.
   Eingefügte oder von Hand gesetzte Trennzeichen zuerst strikt prüfen. */
function groupInput(input,year,previous,event){
 if(event?.isComposing)return;
 const raw=input.value;
 const edit=event?.inputType||'';
 const normalEdit=edit.startsWith('delete')||(edit==='insertText'&&/^[0-9,]$/.test(event.data));
 const auto=normalEdit&&previous.includes('.')&&parseGuess(previous)!==null;
 if(!auto&&parseGuess(raw)===null&&!/^[+-]?\d+,$/.test(raw))return;
 const parts=/^([+−-]?)([\d. \u00a0\u202f]+)(,\d{0,3})?$/.exec(raw);
 if(!parts)return;
 const digits=parts[2].replace(/\D/g,'');
 if(!digits||digits.length>12)return;
 const grouped=year?digits:digits.replace(/\B(?=(\d{3})+(?!\d))/g,'.');
 const value=parts[1]+grouped+(parts[3]||'');
 if(raw===value)return;
 // Die Anzahl der sichtbaren Ziffern bestimmt die Cursorposition auch bei Änderungen in der Mitte.
 const before=raw.slice(0,input.selectionStart);
 let offset=before.replace(/[. \u00a0\u202f]/g,'').length;
 let caret=0;
 while(offset>0&&caret<value.length){
  if(value[caret]!=='.')offset--;
  caret++;
 }
 if(edit==='deleteContentForward'&&value[caret]==='.')caret++;
 input.value=value;
 input.setSelectionRange(caret,caret);
}
function readSave(code){
 try{
  const s=JSON.parse(storage.get(SAVE_KEY));
  if(!s||s.version!==2||s.code!==code||!codeOK(code)||
     !['lobby','read','q','r','end'].includes(s.phase)||!Array.isArray(s.players)||
     !Array.isArray(s.deck)||s.deck.length>100||!Number.isInteger(s.qi))return null;
  if(!Array.isArray(s.cfg.cats)||!s.cfg.cats.length||!s.cfg.cats.every(hasCat)||
     ![0,2,3,4].includes(s.cfg.teams)||!Number.isInteger(s.cfg.n)||s.cfg.n<1||s.cfg.n>100)return null;
  s.pack=s.pack?Extras.packData(s.pack):null;
  s.cfg.pack=Extras.meta(s.pack);
  if(s.pack&&s.phase!=='lobby'&&s.deck.length!==s.pack.fragen.length)return null;
  if(!s.players.every(p=>pidOK(p.pid)&&typeof p.name==='string'&&Number.isSafeInteger(p.score)&&p.score>=0&&
     (!s.cfg.teams||p.waiting||teamOK(p.team,s.cfg.teams))))return null;
  if(s.phase!=='lobby'&&(!s.deck[s.qi]||!s.players.some(p=>!p.waiting)))return null;
  for(const q of s.deck){
   if(typeof q.q!=='string')return null;
   if(q.type==='est'){if(!validGuess(q.ans))return null}
   else if((s.pack?q.k!=='eigene'||typeof q.category!=='string':!hasCat(q.k))||!Array.isArray(q.a)||q.a.length!==4||!q.a.every(v=>typeof v==='string')||!teamOK(q.c,4))return null;
   // Nur Bilder aus dem mitgelieferten Fragenkatalog als SVG einsetzen.
   delete q.img;
   if(q.k==='flag'||q.k==='tier'){
    q.img=ALLQ.find(r=>r[0]===q.k&&r[2]===q.a[q.c])?.[6];
    if(!q.img)return null;
   }
  }
  return s;
 }catch{return null}
}
function forgetRoom(){storage.remove(ROOM_KEY);storage.remove(SAVE_KEY)}
function newRoom(){forgetRoom();location.reload()}

/* Stumm und abgebrochen dürfen den Fragenstart nicht blockieren. */
let muted=false;
const silence=()=>Sprecher.stop();

/* Symbole und Layout für beide Geräte */
const shapes=[
 '<path d="M29 8Q32 3 35 8L62 55Q64 59 59 59H5Q0 59 2 55Z"/>',
 '<circle cx="32" cy="32" r="28"/>',
 '<rect x="6" y="6" width="52" height="52" rx="4"/>',
 '<rect x="10" y="10" width="44" height="44" rx="4" transform="rotate(45 32 32)"/>'
];
const shapeNames=['Blaues Dreieck','Oranger Kreis','Grünes Quadrat','Gelbe Raute'];
const paths={
 check:'m4 12 5 5L20 6',cross:'m5 5 14 14M19 5 5 19',
 tv:'M2 4h20v14H2zM8 21h8m-4-3v3',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 19h2',
 arrow:'M3 12h17m-7-7 7 7-7 7',
 users:'M14 21v-2a6 6 0 0 0-12 0v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a3 3 0 0 1 0 6m5 10v-2a5 5 0 0 0-5-5',
 geo:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-6 0a4 10 0 1 0-8 0 4 10 0 1 0 8 0ZM2 12h20M4 6q8 3 16 0M4 18q8-3 16 0',
 music:'M9 17V5l12-3v13M9 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm12-2a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
 flag:'M5 22V3q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 tier:'M3 9a1.7 2.2 0 1 0 3.4 0A1.7 2.2 0 1 0 3 9Zm5-4a1.5 2 0 1 0 3 0 1.5 2 0 1 0-3 0Zm6 0a1.5 2 0 1 0 3 0 1.5 2 0 1 0-3 0Zm4 4a1.7 2.2 0 1 0 3.4 0A1.7 2.2 0 1 0 18 9ZM6 16q6-10 12 0 4 7-6 4-10 3-6-4Z',
 wissen:'M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4Zm1 4h4',
 sch:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-5 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 12h.1',
 bolt:'M13 2 3 14h8l-1 8 11-13h-9Z',
 spark:'M10 3q1 8 9 10-8 1-9 9-1-8-9-9 8-2 9-10ZM19 2v6m-3-3h6',
 cup:'M6 3h12v5a6 7 0 1 1-12 0ZM6 5H2q0 8 6 8m10-8h4q0 8-6 8m-4 2v5m-5 1h10',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 timer:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 8v5l3 2M9 1h6',
 tune:'M3 7h3m5 0h10M3 17h10m5 0h3M6 4h5v6H6ZM13 14h5v6h-5Z',
 cards:'M5 5l-3 13 4 1M9 3h12v18H9ZM13 12h4m-2-2v4',
 upload:'M4 15v5h16v-5M12 16V3m-5 5 5-5 5 5',
 stats:'M4 20v-6h3v6ZM10.5 20V4h3v16ZM17 20V9h3v11Z',
 replay:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 cube:'M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5m-10 5v10'
};
function icon(k){
 if(typeof k==='number')return `<svg aria-hidden="true" viewBox="0 0 64 64" fill="currentColor">${shapes[k]||''}</svg>`;
 return `<svg class=icon aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]||paths.spark}"/></svg>`;
}
const brand='<div class=logo aria-label="Quizbuzz">QUIZ<i>BUZZ</i></div>';
const portrait=i=>`<div class="portrait face${i}" aria-hidden="true"></div>`;
const playersText=n=>fm(n)+' Spieler';
const pip='<i class=pip aria-hidden="true"></i>';
function fitBoard(){
 const labels=Array.from(document.querySelectorAll('[data-fit]'));
 labels.forEach(label=>label.style.removeProperty('font-size'));
 // Die Schrift der Antwortfelder gemeinsam skalieren, damit die richtige Antwort unauffällig bleibt.
 for(const group of new Set(labels.map(x=>x.dataset.fit))){
  const items=labels.filter(x=>x.dataset.fit===group);
  const tooLarge=()=>items.some(x=>x.scrollHeight>x.clientHeight+1||x.scrollWidth>x.clientWidth+1);
  if(!tooLarge()||!items[0].clientWidth)continue;
  const set=size=>items.forEach(x=>x.style.fontSize=size+'px');
  let hi=parseFloat(getComputedStyle(items[0]).fontSize),lo=hi*.36;
  for(let i=0;i<8;i++){
   const mid=(lo+hi)/2;set(mid);if(tooLarge())hi=mid;else lo=mid;
  }
  set(lo);
 }
}
let resizeJob=0;
window.addEventListener('resize',()=>{
 cancelAnimationFrame(resizeJob);
 resizeJob=requestAnimationFrame(fitBoard);
});
document.fonts?.ready.then(fitBoard);

function landing(){
 document.body.className='start';
 const code=storage.get(ROOM_KEY),sv=codeOK(code)?code:null,saved=sv&&readSave(sv);
 const active=saved&&saved.phase!=='lobby';
 app.innerHTML=`<section class=welcome>
  <div class=cast aria-hidden=true>${[1,3,0,2,4].map(i=>'<div class=frame>'+portrait(i)+'</div>').join('')}</div>
  <h1 class=logo>QUIZ<i>BUZZ</i></h1>
  <p>Ein Fernseher, eure Handys und jede Menge Quizfragen.</p>
  <div class=entry>
   <div class=startHost>
    <button class=btn id=h>${icon('tv')}${sv?'Raum '+sv+' fortsetzen':'Am Fernseher starten'}</button>
    ${active?'<small>'+ (saved.phase==='end'?'Endstand gespeichert':'Spielstand bei Frage '+(saved.qi+1)+' von '+saved.deck.length)+'</small>':''}
    ${sv?'<button class=link id=hn>Neuen Raum anlegen</button>':''}
   </div>
   <div class=or>oder</div>
   <form id=join><label for=c>${icon('phone')} Am Handy mitspielen</label>
    <div><input id=c maxlength=4 placeholder="Code" aria-label="Raumcode" autocomplete=off autocapitalize=characters required pattern="[a-zA-Z]{4}">
    <button class="btn alt" id=j>Beitreten ${icon('arrow')}</button></div>
   </form>
  </div>
 </section>`;
 $('#h').onclick=()=>host(sv,saved);
 if(sv)$('#hn').onclick=()=>{forgetRoom();host(null,null)};
 $('#join').onsubmit=e=>{
  e.preventDefault();
  const s=$('#c').value.trim().toUpperCase();
  if(codeOK(s))location.search='?r='+s;
 };
}

function host(previous,saved){
 document.body.className='tv';
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ';
 const rnd=()=>Array.from({length:4},()=>alphabet[Math.random()*alphabet.length|0]).join('');
 let code=previous||rnd(),peer,attempts=0,retryTimer,opened=false,stopped=false;
 const people=new Map();
 let leader=null,phase=saved?.phase||'lobby',qi=saved?.qi??-1,game=uid();
 let historyId=typeof saved?.historyId==='string'?saved.historyId:game;
 let hold=!!saved&&!['lobby','end'].includes(phase),elapsed=saved?.elapsed||0;
 let started=0,deadline=0,tm,progress,nx,epoch=0,storageProblem=false;
 let notice='',hiDone=false,greetTimer;
 const welcomed=new Set(),arrivals=new Map();
 let pack=saved?.pack||null;
 const cfg={n:10,cats:Object.keys(CATS),mini:true,blitz:true,teams:0,jokers:false,series:false,...saved?.cfg,pack:Extras.meta(pack)};
 Q=saved?.deck||[];
 muted=!!saved?.muted;
 for(const p of saved?.players||[]){
  if(!p.stats)Extras.reset(p);
  people.set(p.pid,{...p,conn:null,on:false});
 }
 const getAll=()=>Array.from(people.values());
 const roster=()=>getAll().filter(p=>!p.waiting);
 const online=()=>roster().filter(p=>p.on);
 const rank=()=>roster().sort((a,b)=>b.score-a.score);
 const qkey=()=>game+':'+qi;
 const isLeader=p=>p.on&&leader===p;
 const hostRow=()=>'<div id=hostslot class=host></div>';
 let M=HOSTS.find(m=>m.name===saved?.moderator)||HOSTS.find(m=>m.id===storage.get('qb3-host'))||HOSTS[Math.random()*HOSTS.length|0];
 muted=muted||Sprecher.settings(M).mode==='off';
 const say=k=>M[k][Math.random()*M[k].length|0];
 const box=document.createElement('div');box.className='hostbox';
 box.innerHTML=`<div class=frame role=img><div class=portrait></div>
  <div class=stage><canvas width=480 height=480></canvas></div></div>
  <div class=bubble><small></small><span id=btxt></span></div><div class=pic hidden></div>`;
 const S={mood:'idle',since:0,until:0,talking:false,word:0};
 let stage=null,in3d=false,unavailable=false,studio=null;
 const modeLabel=()=>icon('cube')+(unavailable?'3D nicht verfügbar':in3d?'Porträt anzeigen':'3D anzeigen');
 function modeButtons(){
  for(const el of document.querySelectorAll('#mode,#previewMode')){
   el.innerHTML=modeLabel();el.disabled=unavailable;
  }
 }
 function fallback(){
  stage?.dispose();stage=null;in3d=false;unavailable=true;
  box.classList.remove('use3d');modeButtons();
 }
 function setMode(enable){
  const i=HOSTS.indexOf(M);
  box.querySelector('.frame').setAttribute('aria-label',M.name);
  box.querySelector('.portrait').className='portrait face'+i;
  box.querySelector('small').textContent=M.name;
  in3d=enable&&!unavailable;
  if(in3d)try{
   stage=stage||Studio3D.create(box.querySelector('canvas'),fallback);
   stage.show(i,box,S);
  }catch{fallback()}
  box.classList.toggle('use3d',in3d);
  modeButtons();
 }
 function toggleMode(){
  setMode(!in3d);
  if(!unavailable)storage.set('qb2-host-style',in3d?'3d':'portrait');
 }
 setMode(storage.get('qb2-host-style')!=='portrait');
 function talk(shown,mood,spoken=shown){
  box.querySelector('#btxt').textContent=shown;
  Sprecher.cue(S,mood);
  const speech=Sprecher.speak(S,M,spoken);
  speech.then(status=>{
   if(status==='error'||status==='unavailable'){
    mb.classList.add('soundError');
    mb.title='Sprachausgabe nicht verfügbar. In der Lobby unter Moderation eine Stimme testen.';
    mb.setAttribute('aria-label',mb.title);
   }else if(status==='end')audioLabel();
  });
  return speech;
 }
 function mountHost(){
  const slot=studio?$('#modelView'):$('#hostslot');
  if(slot&&box.parentElement!==slot)slot.appendChild(box);
  if(in3d)stage.refresh();
 }
 function showStudio(){
  if(studio||phase!=='lobby')return;
  clearWelcome();silence();
  const dialog=document.createElement('dialog');studio=dialog;
  dialog.className='director';
  dialog.setAttribute('aria-labelledby','studioTitle');
  dialog.innerHTML=`<header><div><div class=eyebrow>Quizbuzz Studio</div><h2 id=studioTitle>Moderation</h2></div>
   <button class=btn id=done>Fertig ${icon('check')}</button></header>
   <div class=castList>${HOSTS.map((m,i)=>`<button data-actor=${i}><span class=frame>${portrait(i)}</span>${esc(m.name)}</button>`).join('')}</div>
   <div class=mixer><section class=talent><div id=modelView></div><strong id=actorLabel></strong>
    <button class=hostSwitch id=previewMode></button></section>
   <section class=soundDesk>
    <label for=voicePick>Deutsche Stimme</label><select id=voicePick></select>
    <div class=slider><label for=speed>Tempo</label><output for=speed id=rateLabel></output></div>
    <input id=speed type=range min=80 max=120 step=5>
    <div class=slider><label for=level>Lautstärke</label><output for=level id=levelLabel></output></div>
    <input id=level type=range min=10 max=100 step=5>
    <div class=voiceModes role=radiogroup aria-label="Sprachausgabe">
     <label><input type=radio name=narration value=all><span>Alles</span></label>
     <label><input type=radio name=narration value=short id=brief><span>Kurz</span></label>
     <label><input type=radio name=narration value=off><span>Aus</span></label>
    </div>
    <button class="btn alt" id=listen>${icon('sound')} Stimme testen</button>
    <p id=soundNote role=status></p>
   </section></div>`;
  document.body.appendChild(dialog);
  const pick=$('#voicePick'),speed=$('#speed'),level=$('#level'),listen=$('#listen'),note=$('#soundNote');
  let sample=0,playing=false;
  function stopSample(){
   ++sample;playing=false;silence();
   listen.innerHTML=icon('sound')+' Stimme testen';
  }
  function voices(){
   if(studio!==dialog)return;
   const {list,voice,missing,usable}=Sprecher.choose(M),p=Sprecher.settings(M);
   pick.replaceChildren(new Option(voice?'Automatisch · '+voice.name:'Automatisch · Deutsch',''));
   for(const v of list)pick.add(new Option(v.name+' · '+v.lang+(v.localService?'':' · online'),Sprecher.id(v)));
   pick.value=missing?'':p.voice;pick.disabled=!list.length;listen.disabled=!usable;
   if(!playing)note.textContent=!usable?'Keine deutsche Sprachausgabe verfügbar.':missing?'Gespeicherte Stimme fehlt. Die automatische Auswahl ist aktiv.':
    muted?'Im Spiel stumm. Die Hörprobe ist trotzdem aktiv.':p.short?'Alle Fragen und Lösungen, ohne Kommentare.':'Fragen, Lösungen und persönliche Kommentare.';
  }
  function labels(){
   $('#rateLabel').textContent=speed.value+' %';
   $('#levelLabel').textContent=level.value+' %';
  }
  function paint(){
   const p=Sprecher.settings(M);
   speed.value=p.speed;level.value=p.level;
   dialog.querySelectorAll('[name=narration]').forEach(input=>input.checked=input.value===(muted?'off':p.mode));
   labels();voices();modeButtons();
   $('#actorLabel').textContent=M.name;
   dialog.querySelectorAll('[data-actor]').forEach(b=>b.setAttribute('aria-pressed',String(HOSTS[b.dataset.actor]===M)));
  }
  function update(values){
   stopSample();labels();
   const ok=Sprecher.change(M,values);voices();
   if(!ok)note.textContent='Einstellung gilt nur in diesem Tab.';
  }
  pick.onchange=()=>update({voice:pick.value});
  speed.oninput=()=>update({speed:+speed.value});
  level.oninput=()=>update({level:+level.value});
  dialog.querySelectorAll('[name=narration]').forEach(input=>input.onchange=()=>{
   muted=input.value==='off';
   update({mode:input.value});audioLabel();save();
  });
  dialog.querySelectorAll('[data-actor]').forEach(b=>b.onclick=()=>{
   stopSample();M=HOSTS[b.dataset.actor];storage.set('qb3-host',M.id);
   muted=Sprecher.settings(M).mode==='off';audioLabel();
   setMode(in3d);quiet(M.hi[0],'hi');paint();save();
  });
  listen.onclick=async()=>{
   if(playing){stopSample();voices();return}
   const id=++sample;playing=true;
   listen.textContent='Hörprobe stoppen';note.textContent=M.preview;
   Sprecher.cue(S,'hi');
   const result=await Sprecher.speak(S,M,M.preview,true);
   if(id!==sample||studio!==dialog)return;
   stopSample();voices();
   if(result==='end')audioLabel();
   if(result==='error'||result==='unavailable')note.textContent='Diese Stimme konnte nicht sprechen. Bitte eine andere wählen.';
  };
  $('#previewMode').onclick=toggleMode;
  $('#done').onclick=closeStudio;
  dialog.oncancel=e=>{e.preventDefault();closeStudio()};
  window.speechSynthesis?.addEventListener?.('voiceschanged',voices);
  studio.cleanup=()=>{stopSample();window.speechSynthesis?.removeEventListener?.('voiceschanged',voices)};
  mountHost();paint();
  if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','');
 }
 function closeStudio(){
  if(!studio)return;
  studio.cleanup();studio.close?.();studio.remove();studio=null;
  mountHost();$('#openStudio')?.focus({preventScroll:true});
 }
 function render(html){
  const active=document.activeElement,focusSelector=active?.id?'#'+active.id:null;
  app.innerHTML=html;
  mountHost();
  const control=$('#audioSlot');
  if(control)control.appendChild(mb);else document.body.appendChild(mb);
  if(focusSelector&&/^#[a-zA-Z]+$/.test(focusSelector))$(focusSelector)?.focus({preventScroll:true});
  fitBoard();
 }
 function quiet(t,m){
  box.querySelector('#btxt').textContent=t;
  if(m)Sprecher.cue(S,m);
 }
 const mb=document.createElement('button');mb.className='mute';
 function audioLabel(){
  mb.classList.remove('soundError');
  mb.innerHTML=icon(muted?'mute':'sound');
  mb.title=muted?'Moderator-Stimme einschalten':'Moderator-Stimme ausschalten';
  mb.setAttribute('aria-label',mb.title);
  mb.setAttribute('aria-pressed',String(!muted));
 }
 audioLabel();
 mb.onclick=()=>{
  muted=!muted;silence();
  Sprecher.change(M,{mode:muted?'off':Sprecher.settings(M).short?'short':'all'});
  audioLabel();save();
 };
 document.body.append(mb);
 wake();

 function mast(center,right=''){
  return `<header class=mast>${brand}<div class=phase>${center}</div><div class=tools>${right}<div id=audioSlot></div></div></header>`;
 }
 function meter(){
  const n=Q.length,k=qi+1;
  const markers=n<=20?Array.from({length:n},(_,i)=>`<i class="${i<k?'lit':''}"></i>`).join(''):
   `<i class=lit style="flex:${k}"></i><i style="flex:${n-k}"></i>`;
  return `<span class=meter aria-hidden=true>${markers}</span>Frage ${k} von ${n}`;
 }
 function category(q){
  const key=q.type==='est'?'sch':q.k;
  const tag=q.blitz?'Blitzrunde '+Q.slice(0,qi+1).filter(x=>x.blitz).length+'/'+Q.filter(x=>x.blitz).length:
            q.fin?'Finale ×2':q.risk?'Risiko':'';
  return `<div class="eyebrow topic">${icon(/^m\d/.test(key)?'music':key)}${key==='sch'?'Schätzfrage':esc(key==='eigene'?q.category:CATS[key])}${tag?`<span class=tag>${tag}</span>`:''}</div>`;
 }
 function questionHeader(q){
  return `<div class=hero><div class=prompt>${category(q)}<h1 class=q data-fit=question>${esc(questionText(q))}</h1></div>${hostRow()}</div>`;
 }
 function options(q,counts){
  return `<div class=ans>${q.a.map((a,i)=>{
   const right=counts&&q.c===i;
   return `<div class="tile c${i} ${counts?(right?'right':'dim'):''}">
    <div class=token>${icon(i)}</div><span class=answerText data-fit=answers>${esc(answerText(q,a))}</span>
    ${counts?`<div class=votes>${right?icon('check')+'<span class=sr>Richtig</span>':''}<em aria-label="${fm(counts[i])} Tipps">${fm(counts[i])}</em></div>`:''}
   </div>`;
  }).join('')}</div>`;
 }
 function notify(s=notice){
  notice=s;statusText([s,storageProblem?'Lokales Speichern ist nicht verfügbar.':''].filter(Boolean).join(' · '));
 }
 function timeUsed(){
  return phase==='q'&&!hold?Math.min(Q[qi].tl*1000,Math.max(0,performance.now()-started)):elapsed;
 }
 function save(){
  if(!opened||stopped)return;
  const snapshot={version:2,code,moderator:M.name,muted,cfg,pack,phase,qi,historyId,elapsed:timeUsed(),
   deck:Q.map(({img,...q})=>q),
   players:getAll().filter(p=>!p.waiting||p.on).map(({conn,on,...p})=>p)};
  const ok=storage.set(ROOM_KEY,code)&&storage.set(SAVE_KEY,JSON.stringify(snapshot));
  if(storageProblem===ok){storageProblem=!ok;notify()}
 }
 window.addEventListener('pagehide',save);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save();else if(phase==='q'&&!hold)tick()});
 function send(p,m){
  if(!p.on||!p.conn?.open)return;
  try{p.conn.send(m)}catch{lost(p.conn)}
 }
 function chooseLeader(){
  const candidates=online();
  if(phase==='end'&&!candidates.length)candidates.push(...getAll().filter(p=>p.on));
  if(!candidates.includes(leader))leader=candidates[0]||null;
 }
 function counts(){
  const n=Array(cfg.teams).fill(0);
  for(const p of online())if(teamOK(p.team,cfg.teams))n[p.team]++;
  return n;
 }
 function joinTeam(p){
  if(!cfg.teams){delete p.team;return}
  if(!teamOK(p.team,cfg.teams)){
   const n=counts();p.team=n.indexOf(Math.min(...n));
  }
 }
 function blockReason(){
  if(!online().length)return 'Warte auf Spieler…';
  if(cfg.teams&&counts().some(n=>!n))return 'Bitte alle Teams besetzen oder die Teamzahl ändern.';
  return '';
 }
 function configure(d){
  if(phase!=='lobby')return;
  if(d.pack!==undefined){
   try{pack=d.pack===null?null:Extras.packData(d.pack)}
   catch{return}
   cfg.pack=Extras.meta(pack);
  }
  if(typeof d.jokers==='boolean')cfg.jokers=d.jokers;
  if(typeof d.series==='boolean')cfg.series=d.series;
  if(Array.isArray(d.cats)){
   const cats=[...new Set(d.cats.filter(hasCat))];
   if(cats.length)cfg.cats=cats;
  }
  if(typeof d.mini==='boolean')cfg.mini=d.mini;
  if(typeof d.blitz==='boolean')cfg.blitz=d.blitz;
  if(Number.isInteger(d.n)&&d.n>=5&&d.n<=100)cfg.n=d.n;
  if([0,2,3,4].includes(d.teams)&&d.teams!==cfg.teams){
   cfg.teams=d.teams;
   roster().forEach(p=>delete p.team);
   online().forEach(joinTeam);
  }
  refreshLobby();
 }
 function tstats(){
  const teams=[];
  for(let i=0;i<cfg.teams;i++){
   const m=roster().filter(p=>p.team===i);
   if(m.length)teams.push({i,m,s:Math.round(m.reduce((n,p)=>n+p.score,0)/m.length)});
  }
  return teams.sort((a,b)=>b.s-a.s);
 }
 function tinfo(p){
  const teams=tstats(),t=teams.find(t=>t.i===p.team);
  return t?{tn:'Team '+TEAMS[t.i].n,tr:scoreRank(teams,t.s,v=>v.s),ts:t.s}:{};
 }
 function board(limit){
  if(cfg.teams){
   const teams=tstats();
   return teams.slice(0,limit).map(t=>{
    const n=scoreRank(teams,t.s,v=>v.s);
    return `<li class="tm c${t.i} ${n===1?'winner':''}"><span>${n}.</span><em>Team ${TEAMS[t.i].n}</em><span class=mem>${t.m.map(p=>esc(p.name)).join(', ')}</span><b>${fm(t.s)}</b></li>`;
   }).join('');
  }
  const players=rank();
  return players.slice(0,limit).map(p=>{
   const n=scoreRank(players,p.score);
   return `<li class="${n===1?'winner':''}"><span>${n}.</span><em>${esc(p.name)}</em><b>${fm(p.score)}</b></li>`;
  }).join('');
 }
 function snapshotFor(p){
  const vip=isLeader(p);
  if(p.waiting)return {t:'wait',vip:vip&&phase==='end'};
  if(phase==='lobby')return {t:'lobby',vip,n:online().length,cfg,team:p.team,tc:counts(),reason:blockReason()};
  if(hold)return {t:'hold',vip,n:qi+1};
  if(phase==='read')return {t:'listen',n:qi+1,of:Q.length};
  const q=Q[qi],est=q.type==='est',year=est&&yearQuestion(q);
  if(phase==='q'){
   const base={...Extras.tools(p,q,cfg),id:qkey(),n:qi+1,of:Q.length,est,year,unit:q.unit||''};
   if(p.ans!=null)return {t:'locked',...base,a:p.ans,choice:est?'':answerText(q,q.a[p.ans]),...answerCount()};
   return {t:'q',...base,risk:!!q.risk,score:p.score,fin:!!q.fin,blitz:!!q.blitz,remaining:Math.max(0,deadline-performance.now())};
  }
  const info={score:p.score,rank:scoreRank(roster(),p.score),...tinfo(p)};
  if(phase==='r')return {t:'res',...Extras.tools(p,q,cfg),bonus:p.bonus,n:qi+1,of:Q.length,ok:p.ok,pts:p.last,est,year,g:p.ans,ta:q.ans,u:q.unit||'',
   correct:est?'':answerText(q,q.a[q.c]),choice:!est&&p.ans!=null?answerText(q,q.a[p.ans]):'',...info};
  const players=rank();
  return {t:'end',vip,...info,stats:Extras.standings(players,tstats()),me:players.indexOf(p)};
 }
 const sync=p=>send(p,snapshotFor(p));
 const broadcast=()=>getAll().filter(p=>p.on).forEach(sync);

 /* Nur eine Verbindung pro Spieler. Beim Wiederbeitritt alte Ereignisse ignorieren. */
 function lost(c){
  if(!c)return;
  const p=people.get(c.pid);
  if(!p||p.conn!==c)return;
  p.conn=null;p.on=false;
  if(phase==='lobby'||p.waiting)people.delete(p.pid);
  chooseLeader();
  if(phase==='lobby')return refreshLobby();
  if(phase==='end'){save();broadcast();return}
  if(!online().length&&!hold)return pause();
  if(hold)return recovery();
  if(phase==='q')checkComplete();
  save();
 }
 function attach(c,m){
  if(c.pid||!pidOK(m.pid)||typeof m.name!=='string')return;
  let p=people.get(m.pid);
  if(!p){
   p={pid:m.pid,score:0,last:0,ok:false,ans:null,waiting:phase!=='lobby'};
   Extras.reset(p);people.set(m.pid,p);
  }
  c.pid=m.pid;
  const old=p.conn;
  Object.assign(p,{name:m.name.trim().slice(0,14)||'Spieler',on:true,conn:c});
  if(old&&old!==c){
   try{if(old.open)old.send({t:'replaced'})}catch{}
   setTimeout(()=>{try{old.close()}catch{}},300);
  }
  if(phase==='lobby'){joinTeam(p);refreshLobby();welcome(p);return}
  chooseLeader();
  if(hold)return recovery();
  if(phase==='end')broadcast();
  else{sync(p);if(phase==='q')updateCount()}
  save();
 }
 function message(c,m){
  if(!m||typeof m!=='object'||!c.open)return;
  if(m.t==='join')return attach(c,m);
  const p=people.get(c.pid);
  if(!p?.on||p.conn!==c)return;
  if(m.t==='again'&&phase==='end'&&isLeader(p))return resetGame();
  if(p.waiting)return;
  if(phase==='lobby'){
   if(m.t==='cfg'&&isLeader(p))configure(m);
   if(m.t==='team'&&teamOK(m.i,cfg.teams)){p.team=m.i;refreshLobby()}
   if(m.t==='start'&&isLeader(p))start();
   return;
  }
  if(hold){if(m.t==='resume'&&isLeader(p))resume();return}
  if(!['ans','joker'].includes(m.t)||phase!=='q'||m.id!==qkey())return;
  if(performance.now()>=deadline)return reveal();
  if(p.ans!=null)return sync(p);
  const q=Q[qi];
  if(m.t==='joker'){
   if(Extras.use(p,q,cfg,m.kind))save();
   return sync(p);
  }
  if(q.type==='est'?!validGuess(m.a):!teamOK(m.a,4))return;
  if(p.hidden.includes(m.a))return sync(p);
  if(q.risk&&!riskBets(p.score).includes(m.s))return;
  p.ans=m.a;p.stake=q.risk?m.s:0;p.t=timeUsed();
  save();checkComplete();
 }
 function checkComplete(){
  if(phase!=='q'||hold)return;
  updateCount();
  if(online().length&&online().every(p=>p.ans!=null))reveal();
 }
 function answerCount(){
  const v=roster().filter(p=>p.on||p.ans!=null);
  return {answered:v.filter(p=>p.ans!=null).length,total:v.length};
 }
 function updateCount(){
  const el=$('#cnt'),{answered,total}=answerCount();
  if(el)el.textContent=fm(answered)+' / '+fm(total);
  // Bei noch offenen Tipps die Eingabe (z.B. einen Einsatz) nie neu aufbauen.
  if(phase==='q'&&!hold)online().filter(p=>p.ans!=null).forEach(sync);
 }
 function initPeer(){
  if(stopped)return;
  const current=peer=new Peer(PREFIX+code);
  const retry=()=>{
   if(stopped||peer!==current||retryTimer)return;
   notify('Verbindung zum Raumdienst unterbrochen. Neuer Versuch …');
   retryTimer=setTimeout(()=>{
    retryTimer=null;
    if(stopped||peer!==current)return;
    if(current.destroyed)return initPeer();
    if(current.disconnected){try{current.reconnect()}catch{}retry()}
   },2500);
  };
  current.on('error',e=>{
   if(current!==peer||stopped)return;
   if(e.type==='unavailable-id'){
    clearTimeout(retryTimer);retryTimer=null;
    if(!opened&&!previous){code=rnd();retryTimer=setTimeout(()=>{retryTimer=null;initPeer()},500);return}
    if(++attempts<=5)return void (retryTimer=setTimeout(()=>{retryTimer=null;initPeer()},1600));
    // Niemals einen gespeicherten Spielstand wegen eines belegten Codes löschen.
    if(!opened){
     stopped=true;closeStudio();stage?.dispose();mb.remove();notify('');
     app.innerHTML=`<div class=ph><h2>Raum ${code} ist noch belegt</h2><p>Bitte den anderen TV-Tab schließen. Dein Spielstand bleibt erhalten.</p><button class=btn id=retry>Erneut versuchen</button><button class="btn alt" id=newroom>Neuer Raum</button></div>`;
     $('#retry').onclick=()=>location.reload();$('#newroom').onclick=newRoom;
    }else retry();
    return;
   }
   if(e.type==='peer-unavailable'||e.type==='webrtc')return;
   if(['browser-incompatible','invalid-key','invalid-id','ssl-unavailable'].includes(e.type)){
    stopped=true;notify('Raumdienst nicht verfügbar. Bitte Browser und Verbindung prüfen.');return;
   }
   retry();
  });
  current.on('disconnected',retry);
  current.on('close',retry);
  current.on('open',()=>{
   if(stopped||current!==peer)return;
   clearTimeout(retryTimer);retryTimer=null;attempts=0;notify('');
   if(opened)return;
   opened=true;
   if(hold)recovery();
   else if(phase==='end')end(false);
   else refreshLobby();
  });
  current.on('connection',c=>{
   if(current!==peer||stopped)return;
   c.on('data',m=>message(c,m));
   c.on('close',()=>lost(c));
   c.on('error',()=>lost(c));
  });
 }
 function joinInfo(){
  let qr='';
  const url=location.origin+location.pathname+'?r='+code;
  const local=!/^https?:$/.test(location.protocol)||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  if(!local&&typeof qrcode==='function'){
   try{
    const img=qrcode(0,'M');img.addData(url);img.make();
    qr='<div class=qr>'+img.createSvgTag({scalable:true})+'</div>';
   }catch{}
  }
  const msg=local?'Für Handys das Spiel über eine erreichbare Webadresse öffnen.':
   (qr?'Oder Code eingeben auf':'Im Handy-Browser öffnen')+'<br><strong>'+esc(location.host+location.pathname)+'</strong>';
  return `<aside class="join panel"><h2>${icon('phone')} ${qr?'Mit Handy scannen':'Mit Handy beitreten'}</h2>
   ${qr||'<div class=qrFallback>'+icon('phone')+'</div>'}
   <div><div class=eyebrow>Raumcode</div><div class=code>${code}</div></div>
   <p>${msg}</p></aside>`;
 }
 function refreshLobby(){
  if(phase!=='lobby')return;
  chooseLeader();
  picture({});
  const reason=blockReason(),participants=online();
  const switching=`<button class=hostSwitch id=openStudio>${icon('sound')} Moderation</button><button class=hostSwitch id=mode title="Moderatorenansicht wechseln" ${unavailable?'disabled':''}>${modeLabel()}</button>`;
  render(`<section class="scene lobbyScene">
   ${mast('Spiel einrichten',switching)}
   <div class=lobby>${joinInfo()}<div class=setup>
    <div class="panel setupTop">${cfgHtml(cfg)}</div>
    <div class="panel roster">
     <div class=eyebrow>${pip} ${playersText(participants.length)} im Raum</div>
     <ul class=pl>${participants.map(p=>`<li class="${p.team!=null?'pt c'+p.team:''}">${esc(p.name)}</li>`).join('')}</ul>
     ${reason?'<p class=hint>'+reason+'</p>':''}
    </div>
   </div></div>
   ${planStrip(cfg)}
   <footer class=bottom>${hostRow()}<button class=btn id=go ${reason?'disabled':''}>Spiel starten ${icon('arrow')}</button></footer>
  </section>`);
  $('#go').onclick=start;
  $('[data-plan]').onclick=()=>showPlan(cfg);updatePlan(cfg);
  $('#mode').onclick=toggleMode;
  $('#openStudio').onclick=showStudio;
  bindCfg(cfg,configure);
  if(!hiDone){hiDone=true;comment(say('hi'),'hi')}
  save();broadcast();
 }
 function comment(line,mood){
  if(muted||Sprecher.settings(M).mode!=='all')quiet(line,mood);
  else talk(line,mood);
 }
 function clearWelcome(){
  clearTimeout(greetTimer);arrivals.clear();
 }
 function welcome(p){
  if(welcomed.has(p.pid)||studio)return;
  welcomed.add(p.pid);arrivals.set(p.pid,p);
  clearTimeout(greetTimer);
  // Mehrere fast gleichzeitige Anmeldungen zusammen begrüßen.
  greetTimer=setTimeout(()=>{
   const names=Array.from(arrivals.values()).filter(p=>p.on).map(p=>p.name);
   arrivals.clear();
   if(!names.length||phase!=='lobby'||studio||stopped)return;
   const who=names.length<=2?names.join(' und '):names[0]+', '+names[1]+' und '+(names.length===3?names[2]:fm(names.length-2)+' weitere');
   comment(Sprecher.line(M,0,who),'welcome');
  },450);
 }
 function start(){
  if(phase!=='lobby'||blockReason())return;
  for(const p of getAll())if(!p.on)people.delete(p.pid);
  clearWelcome();closeStudio();closePlan();Extras.close();Sprecher.retry();
  Q=buildQ(cfg,previousRounds(),pack);
  if(!Q.length)return;
  game=uid();historyId=game;qi=-1;next();
 }
 function clearTimers(){
  clearTimeout(tm);clearTimeout(nx);clearInterval(progress);epoch++;
  silence();
 }
 function pause(){
  elapsed=timeUsed();
  hold=true;clearTimers();recovery();
 }
 function recovery(){
  chooseLeader();
  const active=online(),n=roster().length;
  render(`<section class="scene recovery">${mast('Spiel unterbrochen')}
   <div class=lobby>${joinInfo()}<div class="setup panel">
   <div class=eyebrow>Frage ${qi+1} von ${Q.length}</div><h1>${fm(active.length)} von ${fm(n)} wieder verbunden</h1>
   <ul class=pl>${roster().map(p=>`<li class="${p.on?'':'off'}">${esc(p.name)} · ${fm(p.score)}</li>`).join('')}</ul>
   <p>Mit demselben Handy und Browser wieder beitreten.</p>
   <div class=actions><button class=btn id=resume ${active.length?'':'disabled'}>Fortsetzen ${icon('arrow')}</button>
   <button class="btn alt" id=discard>Zur Lobby</button></div></div></div></section>`);
  $('#resume').onclick=resume;
  $('#discard').onclick=()=>{if(confirm('Laufende Runde beenden und Punkte zurücksetzen?'))resetGame()};
  save();broadcast();
 }
 function resume(){
  if(!hold||!online().length)return;
  hold=false;
  if(phase==='r')return showResults();
  if(phase==='read')return readQuestion();
  showQuestion();quiet('Weiter geht’s!','ask');activate(elapsed);
 }
 function showQuestion(){
  const q=Q[qi],est=q.type==='est';
  picture(q);
  const count=`<div class=played>${pip}<span id=cnt></span> <span>Tipps</span></div>`;
  render(`<section class="scene qs">
   ${mast(meter(),count)}${questionHeader(q)}
   <div class=clock><div class=bar><i></i></div><strong id=seconds>${q.tl} s</strong></div>
   ${est?`<div class="estimate panel"><div class=target>${icon('sch')}</div>
    <div><h2>Schätzt am Handy mit</h2><p>${q.unit?'Einheit: '+esc(q.unit)+' · ':''}Wer am nächsten dran ist, gewinnt.</p></div></div>`:options(q)}
  </section>`);
  updateCount();
 }
 function picture(q){
  const pic=box.querySelector('.pic');
  box.classList.toggle('hasPicture',!!q.img);
  pic.hidden=!q.img;
  pic.innerHTML=q.img?(q.img[0]==='<'?q.img:`<span class=emo>${esc(q.img)}</span>`):'';
 }
 function next(){
  clearTimers();
  if(qi+1>=Q.length)return end(true);
  qi++;phase='read';elapsed=0;
  roster().forEach(p=>{p.ans=null;p.t=0;p.stake=0;Extras.begin(p)});
  const q=Q[qi];rememberTopic(historyId,q);q.tl=q.blitz?8:q.type==='est'?25:TIME;
  readQuestion();
 }
 function readQuestion(){
  const q=Q[qi],id=++epoch;
  showQuestion();save();broadcast();
  beep(660,.12);
  const line=q.blitz?'Blitzfrage!':say('ask');
  const ready=talk(line,'ask',Sprecher.question(q,qi+1,line,M));
  ready.then(()=>{if(!hold&&phase==='read'&&epoch===id)activate(0)});
 }
 function activate(ms){
  const duration=Q[qi].tl*1000;
  phase='q';elapsed=Math.max(0,Math.min(ms||0,duration));
  started=performance.now()-elapsed;deadline=started+duration;
  if(elapsed>=duration)return reveal();
  save();broadcast();checkComplete();
  if(phase!=='q'||hold)return;
  tm=setTimeout(tick,duration-elapsed);
  progress=setInterval(tick,100);tick();
 }
 function tick(){
  if(phase!=='q'||hold)return;
  const left=deadline-performance.now();
  if(left<=0)return reveal();
  const sec=$('#seconds'),label=Math.ceil(left/1000)+' s';
  if(sec.textContent!==label){sec.textContent=label;sec.parentNode.classList.toggle('urgent',left<=3000);save()}
  $('.bar i').style.transform='scaleX('+(left/(Q[qi].tl*1000))+')';
 }

 // Rangwechsel nur beim einmaligen Werten ermitteln. Eine wiederhergestellte
 // Auflösung zeigt dieselbe Reaktion, ohne einen neuen Wechsel zu erfinden.
 function leading(){
  const rows=cfg.teams?tstats().map(t=>({id:'team'+t.i,name:'Team '+TEAMS[t.i].n,s:t.s})):
   rank().map(p=>({id:p.pid,name:p.name,s:p.score}));
  return rows.filter(x=>x.s===rows[0].s);
 }
 function reveal(){
  if(phase!=='q'||hold)return;
  clearTimers();phase='r';
  const q=Q[qi],players=roster(),mult=q.fin?2:1;
  const before=leading();
  if(q.type==='est'){
   // In Tausendsteln vergleichen, damit ein gleich großer Abstand gleich gewertet wird.
   const distance=p=>Math.abs(Math.round(p.ans*1000)-Math.round(q.ans*1000));
   const guesses=players.filter(p=>p.ans!=null).sort((a,b)=>distance(a)-distance(b)||a.t-b.t);
   guesses.forEach((p,i)=>{
    const d=distance(p);
    p.rk=i&&distance(guesses[i-1])===d?guesses[i-1].rk:i;
    p.ok=p.rk===0;
    p.last=(([1000,700,500][p.rk]||250)+(d===0?200:0))*mult;
   });
   for(const p of players)if(p.ans==null){p.ok=false;p.last=0;p.rk=players.length}
  }else for(const p of players){
   p.ok=p.ans===q.c;
   const speed=Math.max(0,Math.min(1,1-p.t/(q.tl*1000)));
   if(p.ans==null)p.last=0;
   else if(q.blitz)p.last=p.ok?Math.round(200+400*speed):-100;
   else if(q.risk)p.last=(p.ok?1:-1)*Math.min(p.score,p.stake*mult);
   else p.last=p.ok?Math.round(500+500*speed)*mult:0;
  }
  for(const p of players){
   Extras.record(p,q,cfg,qi+1);
   const ns=Math.max(0,p.score+p.last);
   p.last=ns-p.score;p.score=ns;
  }
  const after=leading();
  if(qi>0&&after.length===1&&before.length&&before[0].s>0&&
    (before.length>1||before[0].id!==after[0].id))q.lead=after[0].name;
  showResults();
 }
 // Getrennter Anzeigeschritt: Beim Laden eines Ergebnisses niemals erneut Punkte verteilen.
 function showResults(){
  const q=Q[qi],id=++epoch,players=roster(),cnt=[0,0,0,0],est=q.type==='est';
  if(!est)for(const p of players)if(p.ans!=null)cnt[p.ans]++;
  const win=players.filter(p=>p.ok).sort((a,b)=>a.t-b.t)[0];
  const hits=players.filter(p=>p.ok);
  const nobody=players.every(p=>p.ans==null);
  const line=q.lead?Sprecher.line(M,1,q.lead):nobody?'Die Zeit ist um.':
   !win?(qi%2?say('bad'):Sprecher.line(M,3)):
   est&&hits.length>1?'Gleich gut geschätzt!':
   est&&win.ans!==q.ans?win.name+' war am nächsten dran!':
   hits.length>1&&hits.length===players.length?'Alle richtig!':
   say('good').replace('{n}',()=>win.name);
  const body=est?`<div class="estimateResults">
    <div class="estbox panel"><div class=eyebrow>Richtige Antwort</div><b>${fm(q.ans,yearQuestion(q))}</b><small>${esc(q.unit||'')}</small></div>
    <ul class=board>${players.slice().sort((x,y)=>x.rk-y.rk).slice(0,6).map(p=>`<li class="${p.team!=null?'tm c'+p.team:''} ${p.ok?'winner':''}"><em>${esc(p.name)}</em><span>${fm(p.ans,yearQuestion(q))}</span><b>${fmtDelta(p.last)}</b></li>`).join('')}</ul></div>`
   :`${options(q,cnt)}<div class=standings><div class=eyebrow>${cfg.teams?'Teams · Ø Punkte':'Zwischenstand'}</div><ul class=board>${board(3)}</ul></div>`;
  picture(q);
  render(`<section class="scene rv ${est?'estimated':''}">
   ${mast(meter(),'<div class="played revealStatus">'+icon(q.lead?'cup':'check')+(q.lead?esc(q.lead)+' führt!':'Auflösung')+'</div>')}
   ${questionHeader(q)}${body}</section>`);
  save();broadcast();
  const fast=q.blitz&&Q[qi+1]?.blitz;
  beep(880,.3);
  const speech=talk(line,q.lead?'lead':win?'good':'bad',Sprecher.result(q,line,M));
  const display=new Promise(resolve=>{nx=setTimeout(resolve,fast?2800:6000)});
  Promise.all([speech,display]).then(()=>{if(!hold&&phase==='r'&&epoch===id)next()});
 }
 function end(playSound){
  clearTimers();phase='end';box.querySelector('.pic').hidden=true;
  const players=rank(),top=players.filter(p=>p.score===players[0]?.score);
  const winners=leading(),tied=winners.length>1;
  const champion=tied?(winners.length===2?winners.map(w=>w.name).join(' und '):fm(winners.length)+(cfg.teams?' Teams':' Spieler')):winners[0]?.name||'';
  const cheer=tied?'Gleichstand! '+champion+' teilen sich den Sieg!':Sprecher.line(M,2,champion);
  const mvp=cfg.teams&&top.length?`<p class=mvp>${top.length>1?'Gemeinsamer erster Platz':'Bester Einzelspieler'} <b>${top.slice(0,3).map(p=>esc(p.name)).join(', ')}${top.length>3?' und '+(top.length-3)+' weitere':''}</b> (${fm(top[0].score)})</p>`:'';
  picture({});
  render(`<section class="scene end">
   ${mast('Endstand',`<span class=played>${Extras.countText(Q.length)}</span>`)}
   <div class=finale>
    <div class=cheer><div class=trophy>${icon('cup')}<div class=sparks aria-hidden=true>${Array.from({length:16},(_,i)=>`<i style="--spin:${i*22.5}deg;--delay:${(i%5)*.11}s"></i>`).join('')}</div></div>
     <h1 class=winnerName data-fit=champion>${tied?'Gleichstand!':esc(champion)+' gewinnt!'}</h1>${hostRow()}</div>
    <div class=results><div class=eyebrow>${cfg.teams?'Teams nach Punkteschnitt':'Die besten Spieler'}</div>${Extras.podium(Extras.standings(players,tstats()))}${mvp}</div>
   </div>
   <div class=actions><button class=btn id=again>${icon('replay')}Nochmal spielen</button><button class="btn alt" id=stats>${icon('stats')}Statistik</button><button class="btn alt" id=newroom>Neuer Raum</button></div></section>`);
  $('#stats').onclick=()=>Extras.showStats(Extras.standings(rank(),tstats()));
  $('#again').onclick=resetGame;$('#newroom').onclick=()=>{stopped=true;newRoom()};
  if(playSound){
   beep(523,.4);
   if(muted||Sprecher.settings(M).mode!=='all')quiet(cheer,'champion');
   else talk(cheer,'champion',cheer+' '+say('bye'));
   tm=setTimeout(()=>beep(784,.5),300);
  }else quiet(cheer,'champion');
  chooseLeader();save();broadcast();
 }
 function resetGame(){
  if(phase!=='end'&&!hold)return;
  clearTimers();hold=false;elapsed=0;
  Extras.close();cfg.jokers=false;cfg.series=false;
  for(const p of getAll()){
   if(!p.on){people.delete(p.pid);continue}
   Object.assign(p,{score:0,last:0,ok:false,ans:null,waiting:false});
   delete p.rk;delete p.t;delete p.stake;Extras.reset(p);
  }
  Q=[];qi=-1;phase='lobby';hiDone=false;
  online().forEach(joinTeam);refreshLobby();
 }
 app.innerHTML='<div class=ph><h2>Raum wird geöffnet …</h2></div>';
 initPeer();
}

/* ---------- Controller ---------- */
function controller(code){
 document.body.className='phone';
 document.documentElement.classList.add('controllerPage');
 let pid=storage.get(PID_KEY);
 if(!pidOK(pid)){pid=uid();storage.set(PID_KEY,pid)}
 const ownerKey='qb2-tab-'+code,tab=uid();
 let peer,conn,retryTimer,watchdog,clockTimer,stopped=false,joined=false,playerName='';
 function view(h,mode='message'){
  if(!['setupMobile','joined'].includes(mode))closePlan();
  if(mode!=='setupMobile'||!$('.extraDialog.rules')){
   if(mode!=='finish'||!$('.extraDialog.statistics'))Extras.close();
  }
  clearInterval(clockTimer);
  const online=joined&&conn?.open&&!stopped;
  const name=online?pip+'<span>'+esc(playerName)+'</span>':'Raum '+code;
  app.innerHTML=`<section class="ph ${mode}"><header>${brand}<div class=identity>${name}</div></header>${h}</section>`;
 }
 const position=m=>Number.isInteger(m.n)&&Number.isInteger(m.of)?'Frage '+m.n+' von '+m.of:'';
 const roundLabel=m=>position(m)?`<div class=roundNo>${position(m)}</div>`:'';
 function phoneClock(until){
  const el=$('#remaining');
  if(!el)return;
  function paint(){
   const secs=Math.max(0,Math.ceil((until-performance.now())/1000));
   el.textContent=secs+' s';
   el.parentNode.classList.toggle('urgent',secs<=3);
   if(!secs)clearInterval(clockTimer);
  }
  clockTimer=setInterval(paint,150);paint();
 }
 const timer='<footer class=remaining><b id=remaining></b> verbleiben</footer>';
 view(`<div class=body><div class="frame joinFace">${portrait(0)}</div>
  <h1>Wie heißt du?</h1>
  <input id=nm aria-label="Dein Name" maxlength=14 autocomplete=nickname placeholder="Dein Name" value="${esc(storage.get(NAME_KEY)||'')}">
  <button class=btn id=go>Mitspielen ${icon('arrow')}</button></div>`,'namePage');
 $('#nm').onkeydown=e=>{if(e.key==='Enter')$('#go').click()};
 $('#go').onclick=()=>{
  playerName=$('#nm').value.trim();if(!playerName){$('#nm').focus();return}
  storage.set(NAME_KEY,playerName);storage.set(ownerKey,tab);
  window.addEventListener('storage',e=>{if(e.key===ownerKey&&e.newValue&&e.newValue!==tab)replaced()});
  document.addEventListener('visibilitychange',()=>{
   if(!document.hidden&&!stopped&&!conn?.open)retry(300);
  });
  view('<p>Verbinde…</p>');wake();connect();
 };
 function replaced(){
  if(stopped)return;
  stopped=true;clearTimeout(retryTimer);clearTimeout(watchdog);
  try{peer?.destroy()}catch{}
  view('<h2>Anderer Tab aktiv</h2><p>Du spielst bereits in einem anderen Tab.</p><button class=btn id=back>Hier weiterspielen</button>');
  $('#back').onclick=()=>location.reload();
 }
 function retry(ms){
  if(stopped||conn?.open)return;
  clearTimeout(retryTimer);
  retryTimer=setTimeout(connect,ms);
 }
 function disconnected(c){
  if(stopped||c!==conn)return;
  conn=null;clearTimeout(watchdog);
  try{c?.close()}catch{}
  view(joined?'<p>Verbindung weg, verbinde neu…</p>':'<h2>Raum nicht gefunden</h2><p>Code prüfen. Es wird weiter versucht …</p>');
  retry(2000);
 }
 function connect(){
  if(stopped||conn?.open)return;
  const owner=storage.get(ownerKey);
  if(owner&&owner!==tab)return replaced();
  clearTimeout(retryTimer);clearTimeout(watchdog);
  const old=conn;conn=null;
  try{old?.close()}catch{}
  if(!peer||peer.destroyed){
   const current=peer=new Peer();
   current.on('open',()=>{if(current===peer&&!conn)link()});
   current.on('error',e=>{
    if(current!==peer||stopped||conn?.open)return;
    if(e.type==='browser-incompatible'){stopped=true;view('<p>Dieser Browser unterstützt keine Verbindung. Bitte einen anderen Browser verwenden.</p>');return}
    disconnected(conn);
   });
   current.on('disconnected',()=>{if(current===peer&&!conn?.open)retry(1500)});
   current.on('close',()=>{if(current===peer&&!stopped)disconnected(conn)});
   watchdog=setTimeout(()=>{if(!stopped&&current===peer&&!conn){try{current.destroy()}catch{}retry(1000)}},12000);
   return;
  }
  if(peer.disconnected){
   try{peer.reconnect()}catch{}
   retry(2500);return;
  }
  if(peer.open)link();else retry(2000);
 }
 function link(){
  if(conn||stopped)return;
  clearTimeout(retryTimer);clearTimeout(watchdog);
  let c;
  try{c=conn=peer.connect(PREFIX+code,{reliable:true})}catch{return retry(2500)}
  if(!c)return retry(2500);
  watchdog=setTimeout(()=>disconnected(c),12000);
  c.on('open',()=>{if(c===conn&&!stopped)send({t:'join',pid,name:playerName})});
  c.on('data',m=>{
   if(c!==conn||stopped||!m||typeof m!=='object')return;
   clearTimeout(watchdog);joined=true;
   if(m.t==='replaced')return replaced();
   onMessage(m);
  });
  c.on('close',()=>disconnected(c));
  c.on('error',()=>disconnected(c));
 }
 function send(m){
  if(stopped)return;
  if(!conn?.open)return disconnected(conn);
  try{conn.send(m)}catch{disconnected(conn)}
 }
 function onMessage(m){
  if(m.t==='listen')view(`<div class=body>${roundLabel(m)}<div class="big looking">${icon('tv')}</div><h2>Gleich geht’s los!</h2><p>Schau zum Fernseher.</p></div>`);
  if(m.t==='lobby'){
   const tm=m.cfg.teams?`<div class=teamPicker><div class=eyebrow>Dein Team</div><div class=teams>${Array.from({length:m.cfg.teams},(_,i)=>`<button class="tb c${i}${m.team===i?' on':''}" data-t="${i}" aria-pressed="${m.team===i}">${TEAMS[i].n}<small>${fm(m.tc[i])}</small></button>`).join('')}</div></div>`:'';
   const hint=m.reason?`<p class=hint>${esc(m.reason)}</p>`:'';
   view(`<div class=mobileLobby>
    ${m.vip?'':'<div class="big ok">'+icon('check')+'</div>'}
    <h2>${m.vip?'Spiel einrichten':'Du bist dabei!'}</h2><p class=roomPlan>${playersText(m.n)} im Raum <button type=button data-plan>Ablauf ${icon('arrow')}</button></p>${tm}
    ${m.vip?cfgHtml(m.cfg)+hint+`<button class=btn id=st ${m.reason?'disabled':''}>Spiel starten ${icon('arrow')}</button>`:`${m.cfg.pack?'<p>'+esc(m.cfg.pack.title)+'</p>':''}${Extras.modeLabel(m.cfg)?'<p>'+Extras.modeLabel(m.cfg)+'</p>':''}${hint||'<p>Warte auf den Start…</p>'}`}
   </div>`,m.vip?'setupMobile':'joined');
   $('[data-plan]').onclick=()=>showPlan(m.cfg);updatePlan(m.cfg);
   document.querySelectorAll('.tb').forEach(b=>b.onclick=()=>send({t:'team',i:+b.dataset.t}));
   if(m.vip){$('#st').onclick=()=>send({t:'start'});bindCfg(m.cfg,d=>send({t:'cfg',...d}))}
  }
  if(m.t==='hold'){
   view(`<h2>Spiel unterbrochen</h2><p>Frage ${Number(m.n)} · Warte, bis alle wieder verbunden sind.</p>`+(m.vip?'<button class=btn id=resume>Fortsetzen</button>':''));
   if(m.vip)$('#resume').onclick=()=>send({t:'resume'});
  }
  if(m.t==='q')question(m);
  if(m.t==='locked'){
   const count=Number.isInteger(m.answered)&&Number.isInteger(m.total)?m.answered+' von '+m.total+' haben getippt':'';
   const current=$('#lockedCount');
   if(current&&current.dataset.key===m.id){current.textContent=count;return}
   const choice=m.est?esc(fmtGuess(m.a,m.unit,m.year)):esc(m.choice||shapeNames[m.a]||'');
   view(`${roundLabel(m)}<div class=label>Tipp bestätigt</div>
    <div class=body>
     <div class="big chosen ${m.est?'ok':'c'+Number(m.a)}">${icon(m.est?'check':Number(m.a))}</div>
     <h2 class=chosenText>${choice}</h2>${m.active?'<div class=bonusLine>'+Extras.activeName(m.active)+'</div>':''}<p>Warte auf die anderen…</p>
    </div><footer id=lockedCount aria-live=polite>${count}</footer>`,'locked');
   $('#lockedCount').dataset.key=String(m.id);
  }
  if(m.t==='res'){
   const timedOut=m.g==null;
   const title=timedOut?'Zeit vorbei':m.ok?(m.est?(m.g===m.ta?'Volltreffer!':'Am nächsten!'):'Richtig!'):m.est?'Dein Ergebnis':'Leider falsch';
   const symbol=timedOut?'timer':m.ok?'check':m.est?'sch':'cross';
   const extra=m.est?`<dl class=guess-result>
    <dt>Dein Tipp</dt><dd>${timedOut?'–':esc(fmtGuess(m.g,m.u,m.year))}</dd>
    <dt>Richtig</dt><dd>${esc(fmtGuess(m.ta,m.u,m.year))}</dd></dl>`:m.ok?`<div class=solution>${esc(m.correct||'')}</div>`:
     `<dl class=guess-result>${timedOut?'':`<dt>Dein Tipp</dt><dd>${esc(m.choice||'–')}</dd>`}
     <dt>Richtig</dt><dd>${esc(m.correct||'–')}</dd></dl>`;
   view(`${roundLabel(m)}<div class=label>${title}</div>
    <div class=body><div class="big ${m.ok?'ok':m.est&&!timedOut?'mid':'no'}">${icon(symbol)}</div>
    <h2 class="point-change ${m.pts>0?'plus':m.pts<0?'minus':''}">${fmtDelta(m.pts)}</h2>${Extras.feedback(m)}${extra}</div>
    <footer><p>${fmtPoints(m.score)}, Platz ${fm(m.rank)}</p>${m.tn?`<p>${esc(m.tn)}: Platz ${fm(m.tr)} · Ø ${fm(m.ts)}</p>`:''}</footer>`,'result');
   buzz(m.ok?[60,40,60]:200);
  }
  if(m.t==='end'||m.t==='wait'){
   const text=m.t==='wait'?`<div class="big looking">${icon('timer')}</div><h2>Du bist vorgemerkt!</h2><p>Du bist bei der nächsten Runde automatisch dabei.</p>`:
    `<div class="big cup">${icon('cup')}</div><h2>Platz ${fm(m.rank)}</h2><div class=point-change>${fmtPoints(m.score)}</div>${m.tn?`<p>${esc(m.tn)}: Platz ${fm(m.tr)} (Ø ${fm(m.ts)})</p>`:''}`;
   view(`<div class=body>${text}${m.stats?'<button class="btn alt" id=stats>'+icon('stats')+'Statistik</button>':''}${m.vip?'<button class=btn id=ag>'+icon('replay')+'Nochmal spielen</button>':m.t==='end'?'<p>Warte auf die nächste Runde …</p>':''}</div>`,'finish');
   if(m.stats)$('#stats').onclick=()=>Extras.showStats(m.stats,m.me);
   if(m.vip)$('#ag').onclick=()=>send({t:'again'});
  }
 }
 function question(m){
  let stake,sent=false;
  const head=m.blitz?'Blitz · ':m.fin?'Finale ×2 · ':'';
  const number=Number(m.n)+' von '+Number(m.of);
  // Die Uhr läuft auch während der Wahl des Einsatzes. Die Frist prüft ausschließlich der TV.
  const until=performance.now()+(Number.isFinite(m.remaining)?m.remaining:(m.blitz?8:m.est?25:TIME)*1000);
  function submit(a){
   if(sent||!conn?.open||m.hidden?.includes(a))return;
   sent=true;
   if(!m.est)document.querySelectorAll('.pb')[a]?.classList.add('picked');
   document.querySelectorAll('.pb,#sg,#g,[data-joker]').forEach(b=>b.disabled=true);
   $('.pad')?.classList.add('lock');
   send({t:'ans',id:m.id,a,s:stake});buzz(40);
  }
  function pad(){
   view(`<p class=roundNo>${head}Frage ${number}${stake?' · Einsatz '+fm(stake):stake===0?' · Ohne Einsatz (0 P.)':''}</p>
    <h2 class=label>Deine Antwort?</h2>${Extras.toolbar(m)}
    <div class=pad>${[0,1,2,3].map(i=>`<button class="pb c${i}" data-i=${i} ${m.hidden?.includes(i)?'disabled data-eliminated aria-description="Ausgeschieden"':''} aria-label="${shapeNames[i]}">${icon(i)}</button>`).join('')}</div>${timer}`,'answerPad');
   phoneClock(until);
   document.querySelectorAll('[data-joker]').forEach(b=>b.onclick=()=>{
    if(sent||!conn?.open)return;
    sent=true;
    document.querySelectorAll('[data-joker],.pb').forEach(el=>el.disabled=true);
    send({t:'joker',id:m.id,kind:b.dataset.joker});buzz(30);
   });
   document.querySelectorAll('.pb').forEach(b=>b.onclick=()=>submit(+b.dataset.i));
  }
  if(m.est){
   view(`<p class=roundNo>${head}Schätzfrage ${number}</p><h2 class=label>Dein Tipp?</h2><div class=body><div class="big estimateSign">${icon("sch")}</div>
    <input id=g type=text inputmode="${m.year?'numeric':'decimal'}" autocomplete=off maxlength=24 aria-label="Dein Tipp" aria-describedby=preview placeholder="${m.year?'Jahr':'Zahl'}${m.unit?' in '+esc(m.unit):''}">
    <p id=preview aria-live=polite></p><button class=btn id=sg disabled>Senden ${icon('arrow')}</button></div>${timer}`,'guess');
   phoneClock(until);
   const input=$('#g'),btn=$('#sg'),preview=$('#preview');
   let previous='';
   function validate(event){
    if(event)groupInput(input,m.year,previous,event);
    previous=input.value;
    const a=parseGuess(input.value);
    const pending=/^[+−-]?$/.test(input.value)||input.value.endsWith(',')&&parseGuess(input.value.slice(0,-1))!==null;
    const invalid=input.value.trim()!==''&&a===null&&!pending;
    btn.disabled=sent||a===null;
    preview.classList.toggle('error',invalid);
    input.setAttribute('aria-invalid',String(invalid));
    if(a!==null)preview.textContent='Dein Tipp: '+fmtGuess(a,m.unit,m.year);
    else if(m.year)preview.textContent=invalid?'Bitte eine Jahreszahl eingeben.':'Jahreszahl ohne Tausenderpunkt';
    else preview.textContent=invalid?'Bitte eine Zahl wie 1.234,5 eingeben.':'Komma für Dezimalstellen, Punkt für Tausender';
    return a;
   }
   input.oninput=validate;
   input.onkeydown=e=>{if(e.key==='Enter')btn.click()};
   btn.onclick=()=>{const a=validate();if(a!==null)submit(a)};
   validate();
  }else if(m.risk){
   const bets=riskBets(m.score);
   if(bets[0]===0){stake=0;pad();return}
   view(`<p class=roundNo>${head}Risiko · Frage ${number}</p><h2 class=label>Wie viel setzt du?</h2><div class=body><strong class=balance>Dein Stand · ${fmtPoints(m.score)}</strong><p>Du gewinnst oder verlierst den gewählten Einsatz.</p><div class=stakes>${bets.map(v=>`<button class="btn sk" data-s=${v}>${fm(v)}</button>`).join('')}</div></div>${timer}`,'risk');
   phoneClock(until);
   document.querySelectorAll('.sk').forEach(b=>b.onclick=()=>{stake=+b.dataset.s;pad()});
  }else pad();
 }
}

const room=(new URLSearchParams(location.search).get('r')||'').toUpperCase();
if(!codeOK(room))Sprecher.choose(HOSTS[0]); // Stimmen frühzeitig laden
if(typeof Peer!=='function'||typeof Extras==='undefined'||typeof ALLQ==='undefined'||!window.DBH){
 app.innerHTML='<div class=ph><h2>Spiel konnte nicht geladen werden</h2><p>Bitte Internetverbindung und Spieldateien prüfen.</p><button class=btn id=retry>Erneut laden</button></div>';
 $('#retry').onclick=()=>location.reload();
}else if(codeOK(room))controller(room);
else landing();

