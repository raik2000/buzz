/* Fragenkatalog: [Kategorie, Frage, RICHTIGE Antwort, falsch, falsch, falsch, optional: Bild (SVG-Code oder Emoji)]
   Die richtige Antwort steht immer an erster Stelle, das Spiel mischt die Reihenfolge selbst.
   Neue Fragen einfach als weitere Zeile ergänzen. */
const CATS={geo:"Geografie",wissen:"Allgemeinwissen",m80:"Musik 80er",m90:"Musik 90er",m00:"Musik 2000er",flag:"Flaggen",tier:"Tierbilder"};
const ALLQ=[
/* ---------- Geografie ---------- */
["geo","Was ist die Hauptstadt von Kanada?","Ottawa","Toronto","Montreal","Vancouver"],
["geo","Welcher Fluss ist der längste Europas?","Wolga","Donau","Rhein","Dnepr"],
["geo","Welches Land hat die größte Fläche der Erde?","Russland","Kanada","China","USA"],
["geo","Wie heißt der höchste Berg der Erde?","Mount Everest","K2","Mont Blanc","Kilimandscharo"],
["geo","Was ist die Hauptstadt von Brasilien?","Brasília","Rio de Janeiro","São Paulo","Salvador"],
["geo","Durch welche Stadt fließt die Seine?","Paris","Brüssel","Wien","Berlin"],
["geo","Welcher ist der größte Ozean der Erde?","Pazifik","Atlantik","Indischer Ozean","Arktischer Ozean"],
["geo","Welches Land hat auf der Landkarte die Form eines Stiefels?","Italien","Griechenland","Portugal","Kroatien"],
["geo","Was ist die Hauptstadt der Schweiz?","Bern","Zürich","Genf","Basel"],
["geo","Welcher Kontinent hat die kleinste Fläche?","Australien/Ozeanien","Europa","Antarktis","Südamerika"],
["geo","Welches Gebirge liegt zwischen Frankreich und Spanien?","Pyrenäen","Alpen","Karpaten","Apennin"],
["geo","Wie viele Bundesländer hat Deutschland?","16","12","14","18"],
["geo","Was ist die Hauptstadt von Island?","Reykjavik","Oslo","Helsinki","Kopenhagen"],
["geo","In welchem Land stehen die Pyramiden von Gizeh?","Ägypten","Mexiko","Sudan","Jordanien"],
["geo","Was ist die Hauptstadt von Japan?","Tokio","Kyoto","Osaka","Seoul"],
["geo","An welchem Fluss liegt Wien?","Donau","Rhein","Elbe","Inn"],
["geo","Was ist die Hauptstadt von Australien?","Canberra","Sydney","Melbourne","Perth"],
["geo","Welche ist die größte Insel der Erde?","Grönland","Neuguinea","Borneo","Madagaskar"],
["geo","Welches dieser Länder grenzt nicht an Deutschland?","Spanien","Polen","Dänemark","Belgien"],
["geo","Welche ist die größte heiße Wüste der Erde?","Sahara","Gobi","Kalahari","Namib"],
/* ---------- Allgemeinwissen ---------- */
["wissen","Wie viele Planeten hat unser Sonnensystem?","8","9","7","10"],
["wissen","Wie lautet das chemische Symbol für Gold?","Au","Ag","Go","Gd"],
["wissen","Wer malte die Mona Lisa?","Leonardo da Vinci","Michelangelo","Raffael","Rembrandt"],
["wissen","Wie viele Knochen hat ein erwachsener Mensch?","206","186","226","300"],
["wissen","Welches ist das größte Tier der Erde?","Blauwal","Elefant","Giraffe","Walhai"],
["wissen","Wie viele Beine hat eine Spinne?","8","6","10","12"],
["wissen","Wer entwickelte die Relativitätstheorie?","Albert Einstein","Isaac Newton","Max Planck","Galileo Galilei"],
["wissen","In welchem Jahr fiel die Berliner Mauer?","1989","1990","1987","1991"],
["wissen","Welches Gas nehmen Pflanzen für die Photosynthese auf?","Kohlenstoffdioxid","Sauerstoff","Stickstoff","Wasserstoff"],
["wissen","Wie heißt die Währung in Japan?","Yen","Won","Yuan","Rupie"],
["wissen","Wie viele Farben hat ein Regenbogen traditionell?","7","5","6","8"],
["wissen","Wer schrieb das Drama „Faust“?","Johann Wolfgang von Goethe","Friedrich Schiller","Thomas Mann","Heinrich Heine"],
["wissen","Welches ist das größte Organ des Menschen?","Haut","Leber","Lunge","Darm"],
["wissen","Wie viele Minuten dauert ein Fußballspiel regulär?","90","80","100","120"],
["wissen","Welche Farbe entsteht beim Mischen von Blau und Gelb?","Grün","Orange","Lila","Braun"],
["wissen","Welcher ist der härteste natürliche Stoff?","Diamant","Quarz","Stahl","Granit"],
["wissen","Wer betrat 1969 als erster Mensch den Mond?","Neil Armstrong","Buzz Aldrin","Juri Gagarin","Alan Shepard"],
["wissen","Welche Sprache haben weltweit die meisten Menschen als Muttersprache?","Mandarin","Englisch","Spanisch","Hindi"],
["wissen","Wie viele Spieler hat eine Handballmannschaft gleichzeitig auf dem Feld?","7","6","8","11"],
["wissen","Welches Element hat die Ordnungszahl 1?","Wasserstoff","Helium","Sauerstoff","Kohlenstoff"],
/* ---------- Musik 80er ---------- */
["m80","Wer wird als „King of Pop“ bezeichnet?","Michael Jackson","Prince","Elvis Presley","George Michael"],
["m80","Welches Album von Michael Jackson erschien 1982 und wurde extrem erfolgreich?","Thriller","Bad","Dangerous","Off the Wall"],
["m80","Welche Sängerin hatte 1984 mit „Like a Virgin“ einen Hit?","Madonna","Cyndi Lauper","Whitney Houston","Tina Turner"],
["m80","Wer gewann 1982 mit „Ein bisschen Frieden“ den Eurovision Song Contest?","Nicole","Nena","Sandra","Ireen Sheer"],
["m80","Welche Band um Sänger Bono veröffentlichte 1987 das Album „The Joshua Tree“?","U2","Simple Minds","INXS","R.E.M."],
["m80","Wer sang 1983 „99 Luftballons“?","Nena","Trio","Spider Murphy Gang","Münchener Freiheit"],
["m80","Welcher österreichische Sänger landete 1985 mit „Rock Me Amadeus“ in den USA auf Platz 1?","Falco","Udo Jürgens","Peter Cornelius","Opus"],
["m80","Welcher Musiksender ging 1981 in den USA auf Sendung?","MTV","VIVA","VH1","CNN"],
["m80","Mit welcher Band begeisterte Freddie Mercury 1985 beim Live-Aid-Konzert in Wembley?","Queen","The Police","Genesis","Dire Straits"],
["m80","Welcher Sänger trägt den Spitznamen „The Boss“?","Bruce Springsteen","Billy Joel","Bryan Adams","Phil Collins"],
["m80","Mit welchem Duo wurde George Michael in den 80ern bekannt?","Wham!","Pet Shop Boys","Eurythmics","Tears for Fears"],
["m80","In welcher Band war Sting vor seiner Solokarriere Sänger?","The Police","Dire Straits","Genesis","Duran Duran"],
["m80","Welcher Tanzschritt wurde 1983 durch Michael Jackson weltberühmt?","Moonwalk","Macarena","Twist","Limbo"],
["m80","Welche Band sang 1981 „Skandal im Sperrbezirk“?","Spider Murphy Gang","Die Toten Hosen","BAP","Münchener Freiheit"],
["m80","Wer hatte 1983 den Hit „Girls Just Want to Have Fun“?","Cyndi Lauper","Madonna","Pat Benatar","Belinda Carlisle"],
["m80","Wer sang den Titelsong des Films „Footloose“ von 1984?","Kenny Loggins","Phil Collins","Huey Lewis","Billy Idol"],
["m80","Aus welchem Land stammt die Band a-ha, die 1985 mit „Take On Me“ bekannt wurde?","Norwegen","Schweden","Dänemark","Finnland"],
["m80","Welcher Künstler veröffentlichte 1984 das Album „Purple Rain“?","Prince","Lionel Richie","Stevie Wonder","David Bowie"],
["m80","Welches digitale Tonträgermedium kam 1982 auf den Markt?","Compact Disc","MiniDisc","DVD","MP3-Player"],
["m80","Welche britische Band hatte 1981 den Hit „Don't You Want Me“?","The Human League","Depeche Mode","Soft Cell","Eurythmics"],
/* ---------- Musik 90er ---------- */
["m90","Welche Band sang 1991 „Smells Like Teen Spirit“?","Nirvana","Pearl Jam","Soundgarden","Green Day"],
["m90","Wie hieß die britische Girlgroup mit Posh, Scary, Baby, Ginger und Sporty?","Spice Girls","All Saints","Atomic Kitten","Sugababes"],
["m90","Welche Boyband hatte 1995 den Hit „Back for Good“?","Take That","Backstreet Boys","Boyzone","East 17"],
["m90","Wer sang den Titelsong des Films „Bodyguard“, „I Will Always Love You“?","Whitney Houston","Mariah Carey","Céline Dion","Madonna"],
["m90","Wer sang 1997 den „Titanic“-Titelsong „My Heart Will Go On“?","Céline Dion","Whitney Houston","Shania Twain","Sarah Brightman"],
["m90","Welche Hannoveraner Rockband hatte 1990 den Hit „Wind of Change“?","Scorpions","Accept","Rammstein","Gotthard"],
["m90","Welche Band veröffentlichte 1997 das Album „OK Computer“?","Radiohead","Oasis","Blur","Coldplay"],
["m90","Welche zwei britischen Bands lieferten sich 1995 den „Battle of Britpop“?","Blur und Oasis","Pulp und Suede","Take That und Oasis","Radiohead und Blur"],
["m90","Wer sang 1997 „Candle in the Wind“ bei der Trauerfeier für Prinzessin Diana?","Elton John","Phil Collins","George Michael","Rod Stewart"],
["m90","Wer sang 1993 den Eurodance-Hit „What Is Love“?","Haddaway","Snap!","2 Unlimited","Culture Beat"],
["m90","Welche Eurodance-Gruppe hatte 1993 den Hit „No Limit“?","2 Unlimited","Snap!","Culture Beat","La Bouche"],
["m90","Welche Boyband hatte 1999 den Hit „I Want It That Way“?","Backstreet Boys","*NSYNC","98 Degrees","Take That"],
["m90","Wer startete 1998 mit „...Baby One More Time“ ihre Karriere?","Britney Spears","Christina Aguilera","Jessica Simpson","Mandy Moore"],
["m90","Welcher Rapper hatte 1990 den Hit „U Can't Touch This“?","MC Hammer","Vanilla Ice","Coolio","Will Smith"],
["m90","Welche Stuttgarter Hip-Hop-Gruppe hatte 1992 mit „Die da!?!“ ihren Durchbruch?","Die Fantastischen Vier","Die Ärzte","Absolute Beginner","Fettes Brot"],
["m90","Welcher deutsche Musiksender ging 1993 auf Sendung?","VIVA","VOX","RTL2","Eurosport"],
["m90","Wer veröffentlichte 1995 das Album „Jagged Little Pill“?","Alanis Morissette","Céline Dion","Shania Twain","Sheryl Crow"],
["m90","Welche Band hatte 1991 den Hit „Losing My Religion“?","R.E.M.","U2","Pearl Jam","Counting Crows"],
["m90","Welche irische Band hatte 1994 den Hit „Zombie“?","The Cranberries","U2","Boyzone","The Corrs"],
["m90","Wer hatte 1999 mit „Mambo No. 5“ einen Welthit?","Lou Bega","Ricky Martin","Enrique Iglesias","Marc Anthony"],
/* ---------- Musik 2000er ---------- */
["m00","Welcher Rapper spielte 2002 die Hauptrolle im Film „8 Mile“?","Eminem","50 Cent","Jay-Z","Snoop Dogg"],
["m00","Welches Gerät von Apple kam 2001 auf den Markt?","iPod","iPhone","iPad","Apple Watch"],
["m00","Wer gewann die erste Staffel von „Deutschland sucht den Superstar“?","Alexander Klaws","Daniel Küblböck","Elli Erl","Thomas Godoj"],
["m00","Welche Band sang 2005 „Durch den Monsun“?","Tokio Hotel","Wir sind Helden","Silbermond","Juli"],
["m00","Wie heißt die Sängerin der Band Wir sind Helden?","Judith Holofernes","Sarah Connor","Nena","Annett Louisan"],
["m00","Welche Sängerin aus Barbados hatte 2007 mit „Umbrella“ einen Welthit?","Rihanna","Beyoncé","Alicia Keys","Ashanti"],
["m00","Wer sang 2006 den Hit „Hips Don't Lie“?","Shakira","Jennifer Lopez","Beyoncé","Christina Aguilera"],
["m00","Welches Duo hatte 2003 den Hit „Hey Ya!“?","OutKast","Black Eyed Peas","Daft Punk","Gnarls Barkley"],
["m00","Wer veröffentlichte 2006 das Album „Back to Black“?","Amy Winehouse","Adele","Duffy","Lily Allen"],
["m00","Welche Band aus Las Vegas hatte 2004 mit „Mr. Brightside“ ihren Durchbruch?","The Killers","Kings of Leon","The Strokes","Maroon 5"],
["m00","Welches Videoportal ging 2005 online?","YouTube","MySpace","Facebook","Netflix"],
["m00","Welche Boyband verließ Justin Timberlake für seine Solokarriere?","*NSYNC","Backstreet Boys","Take That","Westlife"],
["m00","Welche britische Band um Chris Martin hatte 2000 mit „Yellow“ ihren Durchbruch?","Coldplay","Keane","Travis","Snow Patrol"],
["m00","Welches Duo hatte 2003 mit „Seven Nation Army“ einen Hit?","The White Stripes","The Black Keys","Royal Blood","The Kills"],
["m00","Welche Band veröffentlichte 2000 das Album „Hybrid Theory“?","Linkin Park","Limp Bizkit","Evanescence","Papa Roach"],
["m00","Welche Sängerin spielte ab 2006 die Titelrolle in „Hannah Montana“?","Miley Cyrus","Selena Gomez","Demi Lovato","Hilary Duff"],
["m00","Wer veröffentlichte 2004 das Album „The College Dropout“?","Kanye West","Jay-Z","Nas","Ludacris"],
["m00","Welches französische Duo tritt mit Roboterhelmen auf?","Daft Punk","Air","Justice","Cassius"],
["m00","Welches deutsche Pop-Duo hatte 2007 den Hit „Vom selben Stern“?","Ich + Ich","Juli","Silbermond","2raumwohnung"],
["m00","Welche Band veröffentlichte 2004 das Album „American Idiot“?","Green Day","Blink-182","The Offspring","Sum 41"]
];

/* ---------- Bildfragen: Flaggen (SVG, ohne externe Dateien) ---------- */
const _fl=s=>`<svg viewBox="0 0 90 60" class="flag" role="img" aria-hidden="true">${s}<rect width="90" height="60" fill="none" stroke="#0004" stroke-width="2"/></svg>`;
const _hs=c=>c.map((x,i)=>`<rect y="${i*60/c.length}" width="90" height="${60/c.length}" fill="${x}"/>`).join('');
const _vs=c=>c.map((x,i)=>`<rect x="${i*90/c.length}" width="${90/c.length}" height="60" fill="${x}"/>`).join('');
const _cross=(bg,c1,w,x,c2)=>`<rect width="90" height="60" fill="${bg}"/><rect x="${x}" width="${w}" height="60" fill="${c1}"/><rect y="${30-w/2}" width="90" height="${w}" fill="${c1}"/>`+(c2?`<rect x="${x+(w-w/2)/2}" width="${w/2}" height="60" fill="${c2}"/><rect y="${30-w/4}" width="90" height="${w/2}" fill="${c2}"/>`:'');
const FLAGS=[
["Frankreich",_vs(["#0055a4","#fff","#ef4135"])],
["Italien",_vs(["#009246","#fff","#ce2b37"])],
["Deutschland",_hs(["#000","#dd0000","#ffce00"])],
["Irland",_vs(["#169b62","#fff","#ff883e"])],
["Niederlande",_hs(["#ae1c28","#fff","#21468b"])],
["Belgien",_vs(["#000","#fdda24","#ef3340"])],
["Österreich",_hs(["#ed2939","#fff","#ed2939"])],
["Polen",_hs(["#fff","#dc143c"])],
["Japan",'<rect width="90" height="60" fill="#fff"/><circle cx="45" cy="30" r="18" fill="#bc002d"/>'],
["Schweiz",'<rect width="90" height="60" fill="#d52b1e"/><rect x="38" y="12" width="14" height="36" fill="#fff"/><rect x="27" y="23" width="36" height="14" fill="#fff"/>'],
["Schweden",_cross("#006aa7","#fecc00",12,26)],
["Dänemark",_cross("#c8102e","#fff",10,26)],
["Finnland",_cross("#fff","#003580",14,24)],
["Ungarn",_hs(["#ce2939","#fff","#477050"])],
["Russland",_hs(["#fff","#0039a6","#d52b1e"])],
["Norwegen",_cross("#ba0c2f","#fff",18,24,"#00205b")]
];
/* ---------- Bildfragen: Tiere (Emoji) ---------- */
const TIERE=[["🦒","Giraffe"],["🐘","Elefant"],["🦘","Känguru"],["🐧","Pinguin"],["🦓","Zebra"],["🐼","Panda"],["🦁","Löwe"],["🐙","Oktopus"],["🦔","Igel"],["🦥","Faultier"],["🐢","Schildkröte"],["🦉","Eule"]];
(function(){
 const pick=(names,not)=>{const o=names.filter(n=>n!==not);for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}return o.slice(0,3)};
 const fn=FLAGS.map(x=>x[0]),tn=TIERE.map(x=>x[1]);
 FLAGS.forEach(([n,s])=>ALLQ.push(["flag","Zu welchem Land gehört diese Flagge?",n,...pick(fn,n),_fl(s)]));
 TIERE.forEach(([e,n])=>ALLQ.push(["tier","Welches Tier ist das?",n,...pick(tn,n),e]));
})();

/* ---------- Schätzfragen (nur bei aktivierten Minispielen): [„sch“, Frage, Lösung, Einheit] ---------- */
const ESTQ=[
["sch","Wie hoch ist der Mount Everest?",8849,"Meter"],
["sch","In welchem Jahr sank die Titanic?",1912,""],
["sch","In welchem Jahr kam das erste iPhone auf den Markt?",2007,""],
["sch","Wie viele Einwohner hat Deutschland ungefähr?",84,"Millionen"],
["sch","Wie viele Tasten hat ein Klavier?",88,""],
["sch","Wie lang ist die Donau?",2850,"Kilometer"],
["sch","Wie weit ist der Mond im Durchschnitt von der Erde entfernt?",384400,"Kilometer"],
["sch","Wie viele Meter lang ist ein Marathon?",42195,"Meter"],
["sch","Wie hoch ist die Zugspitze?",2962,"Meter"],
["sch","Wie lang ist der Rhein?",1233,"Kilometer"],
["sch","In welchem Jahr landeten die ersten Menschen auf dem Mond?",1969,""],
["sch","In welchem Jahr ging MTV in den USA auf Sendung?",1981,""],
["sch","In welchem Jahr erschien Michael Jacksons Album „Thriller“?",1982,""],
["sch","In welchem Jahr wurde der Euro als Bargeld eingeführt?",2002,""],
["sch","Wie viele Sekunden hat ein Tag?",86400,"Sekunden"]
];
