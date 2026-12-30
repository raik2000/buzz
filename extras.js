'use strict';

/* Eigene Fragen sind reine Daten. Auch vom Handy kommende Pakete prüft der TV. */
const Extras=(()=>{
 const maxBytes=256*1024;
 const norm=s=>s.normalize('NFC').toLocaleLowerCase('de');
 function packData(raw){
  function field(v,label,max){
   if(typeof v!=='string'||!v.trim()||v.trim().length>max||/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(v.trim()))
    throw Error(label+' muss 1 bis '+max+' Zeichen in einer Zeile enthalten.');
   return v.trim().replace(/\s+/g,' ');
  }
  const titel=field(raw?.titel,'Der Titel',36);
  if(!Array.isArray(raw.fragen)||raw.fragen.length<1||raw.fragen.length>100)
   throw Error('Ein Paket braucht 1 bis 100 Fragen.');
  const seen=new Set();
  const fragen=raw.fragen.map((row,i)=>{
   const label='Frage '+(i+1);
   const frage=field(row?.frage,label,140);
   if(seen.has(norm(frage)))throw Error(label+' ist bereits im Paket enthalten.');
   seen.add(norm(frage));
   const kategorie=row.kategorie===undefined?'Eigene Fragen':field(row.kategorie,label+' · Kategorie',22);
   if(!Array.isArray(row.antworten)||row.antworten.length!==4)throw Error(label+' braucht genau vier Antworten.');
   const antworten=row.antworten.map((a,j)=>field(a,label+' · Antwort '+(j+1),60));
   if(new Set(antworten.map(norm)).size!==4)throw Error(label+' enthält doppelte Antworten.');
   if(!Number.isInteger(row.richtig)||row.richtig<1||row.richtig>4)throw Error(label+' braucht unter „richtig“ eine Zahl von 1 bis 4.');
   return {frage,kategorie,antworten,richtig:row.richtig};
  });
  return {titel,fragen};
 }
 const meta=pack=>pack?{title:pack.titel,count:pack.fragen.length}:null;
 function deck(pack,plan){
  if(!pack||pack.fragen.length!==plan.length)throw Error('Das Fragenpaket passt nicht zur Runde.');
  return shuf(pack.fragen.slice()).map((row,i)=>{
   const a=shuf(row.antworten.slice()),c=a.indexOf(row.antworten[row.richtig-1]);
   const q={k:'eigene',category:row.kategorie,q:row.frage,a,c};
   if(plan[i]!=='normal')q[plan[i]]=true;
   return q;
  });
 }
 const countText=n=>fm(n)+(n===1?' Frage':' Fragen');
 const packName=p=>p.title+' · '+countText(p.count);
 const modeLabel=c=>[c.jokers?'Joker':'',c.series?'Serienbonus':''].filter(Boolean).join(' · ');
 function setupButton(c){
  const active=c.pack||c.jokers||c.series;
  return `<button type=button class="extraOpen${active?' enabled':''}" data-extras aria-haspopup="dialog" aria-label="Extras und Fragenpakete">${icon('tune')}Extras</button>`;
 }
 function close(){
  const el=document.querySelector('.extraDialog');
  if(el){el.close?.();el.remove()}
 }
 function dialog(title,content,mode){
  close();
  const d=document.createElement('dialog');
  d.className='extraDialog '+mode;
  d.setAttribute('aria-labelledby','extraTitle');
  d.innerHTML=`<header><div><div class=eyebrow>Quizbuzz</div><h2 id=extraTitle>${title}</h2></div>
   <button type=button class=btn data-done>Fertig ${icon('check')}</button></header>${content}`;
  d.querySelector('[data-done]').onclick=close;
  d.oncancel=e=>{e.preventDefault();close()};
  document.body.appendChild(d);
  if(d.showModal)d.showModal();else d.setAttribute('open','');
  return d;
 }
 function bind(c,send){
  const btn=$('[data-extras]');
  if(btn)btn.onclick=()=>openSetup(c,send);
  const dlg=$('.extraDialog.rules');
  if(!dlg)return;
  for(const key of ['series','jokers']){
   const toggle=dlg.querySelector('[data-rule="'+key+'"]');
   toggle.setAttribute('aria-checked',String(!!c[key]));
   toggle.onclick=()=>send({[key]:!c[key]});
  }
  const ordinary=roundPlan(c).filter(k=>k==='normal').length;
  dlg.querySelector('.ruleHint').textContent='Bei Risiko, Schätzen, Blitz und Finale pausieren beide Extras.'+
   (c.series&&ordinary<3?' Für einen Serienbonus fehlen in dieser Runde normale Fragen. Wähle eine längere Runde oder schalte die Minispiele aus.':'');
  $('#activePack').textContent=c.pack?packName(c.pack):'Quizbuzz-Katalog';
  $('#standardPack').hidden=!c.pack;
  $('#standardPack').onclick=()=>send({pack:null});
 }
 function openSetup(c,send){
  const rule=(key,title,desc,symbol)=>`<button type=button class=rule data-rule="${key}" role=switch>
   ${icon(symbol)}<span><strong>${title}</strong><small>${desc}</small></span><i aria-hidden=true></i></button>`;
  const dlg=dialog('Extras und Fragenpakete',`<div class=ruleList>
   ${rule('jokers','Joker','Einmal 50:50 und einmal doppelte Punkte pro Person. Wähle vor dem Tipp höchstens einen Joker pro normaler Frage.','cards')}
   ${rule('series','Serienbonus','Je drei richtige normale Antworten in Folge bringen 300 Extrapunkte. Falsch oder zu spät? Dann beginnt die Serie von vorn.','bolt')}
   <p class=ruleHint role=status></p>
   <section class=files><div class=eyebrow>Fragen für diese Runde</div><strong id=activePack></strong>
    <p>Ein eigenes Paket ersetzt den Katalog. Alle Fragen werden gemischt. Schätzfragen entfallen.</p>
    <div class=fileActions><button type=button class="btn alt" id=choosePack>${icon('upload')} JSON-Datei wählen</button>
    <button type=button class="btn alt" id=standardPack>Zum Katalog</button></div>
    <input type=file hidden id=packFile accept=".json,application/json">
    <div id=packStatus role=status></div><button type=button id=applyPack class=btn hidden>Paket verwenden ${icon('arrow')}</button>
    <details><summary>Dateiformat und Beispiel</summary>
     <p>UTF-8, bis 256 KB. 1 bis 100 Fragen mit je vier verschiedenen Antworten. „richtig“ ist die Nummer der Lösung von 1 bis 4. Die Kategorie ist optional.</p>
     <pre>${esc(JSON.stringify(sample,null,2))}</pre><a id=sampleFile download="Quizbuzz-Vorlage.json">Vorlage herunterladen</a>
    </details>
   </section></div>`,'rules');
  $('#sampleFile').href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(sample,null,2));
  bind(c,send);
  const file=$('#packFile'),status=$('#packStatus'),apply=$('#applyPack');
  $('#choosePack').onclick=()=>file.click();
  let token=0;
  file.onchange=async()=>{
   const f=file.files?.[0];if(!f)return;
   file.value='';
   const id=++token;
   apply.hidden=true;apply.onclick=null;
   status.textContent='Datei wird geprüft …';
   try{
    if(f.size>maxBytes)throw Error('Bitte eine Datei bis 256 KB wählen.');
    const data=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer());
    if(token!==id||!dlg.isConnected)return;
    const pack=packData(JSON.parse(data));
    status.textContent='Bereit · '+packName(meta(pack));
    apply.hidden=false;
    apply.onclick=()=>{send({pack});apply.hidden=true;apply.onclick=null;status.textContent=''};
    apply.scrollIntoView({block:'nearest'});
   }catch(e){
    if(token!==id||!dlg.isConnected)return;
    status.textContent=e instanceof SyntaxError?'Ungültiges JSON. Prüfe Kommas und Anführungszeichen.':
     e instanceof TypeError?'Bitte die Datei als UTF-8 speichern.':e.message;
    status.scrollIntoView({block:'nearest'});
   }
  };
 }
 const sample={titel:'Unser Quiz',fragen:[{frage:'Welcher Monat hat die wenigsten Tage?',antworten:['Januar','Februar','März','April'],richtig:2,kategorie:'Kalender'}]};

 // Nur der TV entscheidet, welche beiden Felder entfallen und welche Punkte zählen.
 const normal=q=>q.type!=='est'&&!q.blitz&&!q.fin&&!q.risk;
 function begin(p){
  p.active=null;p.hidden=[];p.bonus=0;
 }
 function reset(p){
  begin(p);p.used=[];p.stats={categories:[],hits:0,total:0,run:0,best:0,fast:null,est:0,closest:0};
 }
 function use(p,q,c,kind){
  if(!c.jokers||!normal(q)||p.active||p.ans!=null||!['half','double'].includes(kind)||p.used.includes(kind))return false;
  p.used.push(kind);p.active=kind;
  if(kind==='half')p.hidden=shuf([0,1,2,3].filter(i=>i!==q.c)).slice(0,2);
  return true;
 }
 function tools(p,q,c){
  if(!normal(q))return {};
  return {run:c.series?p.stats.run:null,...(c.jokers?{used:p.used,active:p.active,hidden:p.hidden}:{})};
 }
 function record(p,q,c,number){
  const s=p.stats;
  if(q.type==='est'){
   s.est++;if(p.ok)s.closest++;
   return;
  }
  const name=q.k==='eigene'?q.category:CATS[q.k];
  let cat=s.categories.find(x=>x.name===name);
  if(!cat){cat={name,hits:0,total:0};s.categories.push(cat)}
  cat.total++;s.total++;
  if(p.ok){
   cat.hits++;s.hits++;
   const ms=Math.round(p.t);
   if(!s.fast||ms<s.fast.ms)s.fast={ms,number};
  }
  if(!normal(q))return;
  s.run=p.ok?s.run+1:0;
  s.best=Math.max(s.best,s.run);
  if(p.ok&&c.jokers&&p.active==='double')p.last*=2;
  if(c.series&&s.run&&s.run%3===0){p.bonus=300;p.last+=p.bonus}
 }
 const streakText=n=>n<3?'Serie '+n+'/3':fm(n)+' in Folge · noch '+(3-n%3)+' bis +300';
 const activeName=k=>k==='half'?'50:50':k==='double'?'Doppelte Punkte':'';
 function toolbar(m){
  if(!m.used&&m.run==null)return '';
  const row=m.used&&!m.active?['half','double'].map(k=>`<button type=button data-joker="${k}" ${m.used.includes(k)?'disabled':''}>${icon(k==='half'?'cards':'bolt')}${activeName(k)}</button>`).join(''):'';
  const lines=[activeName(m.active),m.run!=null?streakText(m.run):''].filter(Boolean);
  return `<div class=power>${row}${lines.length?`<span role=status>${lines.join(' · ')}</span>`:''}</div>`;
 }
 function feedback(m){
  const bits=[];
  if(m.active)bits.push(m.active==='double'&&m.ok?'Punkte ×2':activeName(m.active)+' gespielt');
  if(m.bonus)bits.push('Serie '+fm(m.run)+' · inkl. '+fmtDelta(m.bonus));
  else if(m.run!=null)bits.push(m.ok?streakText(m.run):'Serie 0/3');
  return bits.length?`<div class=bonusLine>${bits.join(' · ')}</div>`:'';
 }

 // Die Rangliste enthält nur öffentliche Ergebnisse, keine Geräte- oder Verbindungsdaten.
 function standings(players,teams){
  const list=players.map(p=>({name:p.name,score:p.score,rank:scoreRank(players,p.score),team:p.team,stats:p.stats}));
  const groups=teams.map(t=>({name:'Team '+TEAMS[t.i].n,score:t.s,rank:scoreRank(teams,t.s,v=>v.s),team:t.i}));
  return {list,groups};
 }
 function podium(data){
  const entries=data.groups.length?data.groups:data.list;
  const ranks=[...new Set(entries.map(e=>e.rank))].filter(n=>n<=3);
  return `<div class="board podium places${ranks.length}" aria-label="Siegertreppchen">${ranks.map(n=>{
   const same=entries.filter(e=>e.rank===n);
   const limit=ranks.length===1?6:2;
   const more=same.length>limit?' +'+fm(same.length-limit):'';
   return `<div class="place place${n}${n===1?' winner':''}">
    <div class=podNames data-fit="place${n}">${same.slice(0,limit).map(p=>esc(p.name)).join(same.length>2?' · ':'<br>')}${more}</div>
    <b>${fm(same[0].score)}</b>
    <div class=plinth><span aria-label="Platz ${n}">${n}</span></div></div>`;
  }).join('')}</div>`;
 }
 const byRate=(a,b)=>b.hits*a.total-a.hits*b.total||b.total-a.total||a.name.localeCompare(b.name,'de');
 const ratio=s=>s.total?fm(Math.round(100*s.hits/s.total))+' %':'–';
 const seconds=ms=>(ms/1000).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:3})+' s';
 function aggregate(rows){
  const categories=[];
  let fast=null,hits=0,total=0;
  for(const p of rows){
   const s=p.stats;
   if(!s)continue;
   hits+=s.hits;total+=s.total;
   if(s.fast){
    if(!fast||s.fast.ms<fast.ms)fast={ms:s.fast.ms,names:[]};
    if(s.fast.ms===fast.ms)fast.names.push({name:p.name,number:s.fast.number});
   }
   for(const a of s.categories){
    let cat=categories.find(x=>x.name===a.name);
    if(!cat){cat={name:a.name,hits:0,total:0};categories.push(cat)}
    cat.hits+=a.hits;cat.total+=a.total;
   }
  }
  return {fast,hits,total,categories:categories.sort(byRate)};
 }
 function statCards(rows){
  const data=aggregate(rows),f=data.fast,b=data.categories[0];
  const card=(symbol,label,value,detail)=>`<div class=statCard><small>${icon(symbol)}${label}</small><strong>${value}</strong><span>${detail}</span></div>`;
  const speed=f?f.names.map(x=>esc(x.name)+' · Frage '+fm(x.number)).join(' / '):'Keine richtige Antwort';
  const best=b?.hits?data.categories.filter(x=>byRateEqual(x,b)).map(x=>esc(x.name)).join(' · '):'Noch keine Treffer';
  return `<div class=statCards>${card('bolt','Schnellste Antwort',f?seconds(f.ms):'–',speed)}
   ${card('cup','Beste Kategorien',b?.hits?ratio(b):'–',best)}
   ${card('check','Trefferquote',ratio(data),fm(data.hits)+' von '+fm(data.total)+' richtig')}</div>`;
 }
 const byRateEqual=(a,b)=>a.hits*b.total===b.hits*a.total;
 function showStats(data,me){
  const {list,groups}=data;
  const table=rows=>rows.map(p=>`<div class=rankLine><span>${fm(p.rank)}.</span>
   <div>${esc(p.name)}${groups.length?`<small>${rows===groups?list.filter(x=>x.team===p.team).map(x=>esc(x.name)).join(', '):'Team '+TEAMS[p.team].n}</small>`:''}</div>
   <b>${fmtPoints(p.score)}</b></div>`).join('');
  const d=dialog('Spielstatistik',`<section class=statBody>
   <label class=statFilter>Auswertung für <select id=statWho><option value="-1">Alle Spieler</option>${list.map((p,i)=>`<option value="${i}">${esc(p.name)}${i===me?' (du)':''}</option>`).join('')}</select></label>
   <div id=statData></div>
   ${groups.length?'<h3>Teams · Ø Punkte</h3>'+table(groups):''}<h3>Einzelwertung</h3>${table(list)}</section>`,'statistics');
  const who=d.querySelector('select');
  if(list[me])who.value=String(me);
  who.onchange=()=>{
   const p=list[+who.value],rows=p?[p]:list;
   const categories=aggregate(rows).categories;
   const s=p?.stats;
   const details=s?`<p class=personal>Längste Serie bei normalen Fragen · ${fm(s.best)}${s.est?' &nbsp; | &nbsp; Schätzen · '+fm(s.closest)+' von '+fm(s.est)+' gewonnen':''}</p>`:'';
   const bars=categories.map(x=>`<div class=catLine><span>${esc(x.name)}</span><div><i style="width:${100*x.hits/x.total}%"></i></div><b>${fm(x.hits)} / ${fm(x.total)}</b></div>`).join('');
   $('#statData').innerHTML=statCards(rows)+details+`<p class=statNote>Für Tempo und Trefferquote zählen alle Auswahlfragen. Nur richtige Tipps zählen für die schnellste Zeit.</p>`+
    (bars?'<h3>Richtig nach Kategorie</h3>'+bars:'');
  };
  who.onchange();
 }
 return {meta,deck,packData,setupButton,countText,modeLabel,bind,close,begin,reset,use,tools,record,activeName,toolbar,feedback,standings,podium,showStats};
})();
