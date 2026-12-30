/* ===================================================================
   datenbank.js – Fragen-Datenbank (wird nach fragen.js geladen)
   Faktentabellen -> daraus werden beim Laden Tausende Fragen erzeugt.
   Zeilenformat in den Tabellen: Feld|Feld|Feld   (# = Kommentar)
   Jede Frage trägt ein "tag" (Thema), damit im selben Spiel nie zwei Fragen
   zum gleichen Thema vorkommen (z.B. Hauptstadt von X UND X als Antwort).
   =================================================================== */
(function(){
const T=s=>s.trim().split('\n').map(l=>l.trim()).filter(l=>l&&l[0]!=='#').map(l=>l.split('|').map(x=>x.trim()));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ds=(pool,right,n=3)=>sh([...new Set(pool)].filter(x=>x&&x!==right)).slice(0,n);
const seen=new Map(ALLQ.map(r=>[r[0]+'|'+r[1]+'|'+r[2],r]));
const add=(cat,q,right,wr,tag)=>{
 if(!right||wr.length<3||wr.includes(right))return;
 const k=cat+'|'+q+'|'+right,existing=seen.get(k);
 // Handgeschriebene Fragen behalten ihre Antworten und erhalten dasselbe Thema wie die Gegenfrage.
 if(existing){if(tag&&!existing[8])existing[8]=tag;return}
 const row=[cat,q,right,wr[0],wr[1],wr[2],null,null,tag||null];
 seen.set(k,row);ALLQ.push(row);
};
const yr=(y,m=1,max=2026)=>ds([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6].map(d=>y+d*m).filter(v=>v>0&&v<=max).map(String),String(y));
const KN={E:'Europa',A:'Asien',AF:'Afrika',N:'Nordamerika',S:'Südamerika',O:'Australien/Ozeanien'};
window.DBH={T,sh,ds,add,yr,KN};

/* ---------------- GEOGRAFIE: Länder ---------------- */
/* Land|Hauptstadt|Kontinent(*=nicht fragen)|Währung|Sprache   ( - = keine Frage dazu ) */
const C=T(`
Albanien|Tirana|E|Lek|Albanisch
Andorra|Andorra la Vella|E|Euro|Katalanisch
Belarus|Minsk|E|Belarussischer Rubel|-
Belgien|Brüssel|E|Euro|-
Bosnien und Herzegowina|Sarajevo|E|Konvertible Mark|-
Bulgarien|Sofia|E|-|Bulgarisch
Dänemark|Kopenhagen|E|Dänische Krone|Dänisch
Deutschland|Berlin|E|Euro|Deutsch
Estland|Tallinn|E|Euro|Estnisch
Finnland|Helsinki|E|Euro|-
Frankreich|Paris|E|Euro|Französisch
Griechenland|Athen|E|Euro|Griechisch
Irland|Dublin|E|Euro|-
Island|Reykjavik|E|Isländische Krone|Isländisch
Italien|Rom|E|Euro|Italienisch
Kroatien|Zagreb|E|Euro|Kroatisch
Lettland|Riga|E|Euro|Lettisch
Liechtenstein|Vaduz|E|Schweizer Franken|Deutsch
Litauen|Vilnius|E|Euro|Litauisch
Luxemburg|-|E|Euro|-
Malta|Valletta|E|Euro|-
Moldau|Chisinau|E|Moldauischer Leu|-
Monaco|-|E|Euro|Französisch
Montenegro|Podgorica|E|Euro|-
Niederlande|Amsterdam|E|Euro|Niederländisch
Nordmazedonien|Skopje|E|Mazedonischer Denar|-
Norwegen|Oslo|E|Norwegische Krone|Norwegisch
Österreich|Wien|E|Euro|Deutsch
Polen|Warschau|E|Zloty|Polnisch
Portugal|Lissabon|E|Euro|Portugiesisch
Rumänien|Bukarest|E|Rumänischer Leu|Rumänisch
San Marino|-|E|Euro|Italienisch
Schweden|Stockholm|E|Schwedische Krone|Schwedisch
Schweiz|Bern|E|Schweizer Franken|-
Serbien|Belgrad|E|Serbischer Dinar|Serbisch
Slowakei|Bratislava|E|Euro|Slowakisch
Slowenien|Ljubljana|E|Euro|Slowenisch
Spanien|Madrid|E|Euro|Spanisch
Tschechien|Prag|E|Tschechische Krone|Tschechisch
Ukraine|Kiew|E|Hrywnja|Ukrainisch
Ungarn|Budapest|E|Forint|Ungarisch
Vereinigtes Königreich|London|E|Pfund Sterling|Englisch
Russland|Moskau|E*|Rubel|Russisch
Zypern|Nikosia|E*|Euro|-
Türkei|Ankara|A*|Türkische Lira|Türkisch
Georgien|Tiflis|A*|Lari|Georgisch
Armenien|Eriwan|A*|Dram|Armenisch
Aserbaidschan|Baku|A*|Aserbaidschan-Manat|Aserbaidschanisch
Kasachstan|Astana|A*|Tenge|-
Afghanistan|Kabul|A|Afghani|-
Bahrain|Manama|A|Bahrain-Dinar|Arabisch
Bangladesch|Dhaka|A|Taka|Bengalisch
Bhutan|Thimphu|A|Ngultrum|-
Brunei|Bandar Seri Begawan|A|Brunei-Dollar|-
China|Peking|A|Renminbi (Yuan)|Chinesisch
Indien|Neu-Delhi|A|Indische Rupie|-
Indonesien|-|A|Rupiah|Indonesisch
Irak|Bagdad|A|Irakischer Dinar|Arabisch
Iran|Teheran|A|Iranischer Rial|Persisch
Israel|-|A|Neuer Schekel|Hebräisch
Japan|Tokio|A|Yen|Japanisch
Jemen|Sanaa|A|Jemen-Rial|Arabisch
Jordanien|Amman|A|Jordanischer Dinar|Arabisch
Kambodscha|Phnom Penh|A|Riel|Khmer
Katar|Doha|A|Katar-Riyal|Arabisch
Kirgisistan|Bischkek|A|Som|-
Kuwait|Kuwait-Stadt|A|Kuwait-Dinar|Arabisch
Laos|Vientiane|A|Kip|Laotisch
Libanon|Beirut|A|Libanesisches Pfund|Arabisch
Malaysia|Kuala Lumpur|A|Ringgit|Malaiisch
Malediven|Malé|A|Rufiyaa|-
Mongolei|Ulan-Bator|A|Tögrög|Mongolisch
Myanmar|Naypyidaw|A|Kyat|-
Nepal|Kathmandu|A|Nepalesische Rupie|Nepalesisch
Nordkorea|Pjöngjang|A|Nordkoreanischer Won|Koreanisch
Oman|Maskat|A|Omanischer Rial|Arabisch
Pakistan|Islamabad|A|Pakistanische Rupie|-
Philippinen|Manila|A|Philippinischer Peso|-
Saudi-Arabien|Riad|A|Saudi-Riyal|Arabisch
Singapur|-|A|Singapur-Dollar|-
Südkorea|Seoul|A|Südkoreanischer Won|Koreanisch
Syrien|Damaskus|A|Syrisches Pfund|Arabisch
Tadschikistan|Duschanbe|A|Somoni|Tadschikisch
Thailand|Bangkok|A|Baht|Thailändisch
Turkmenistan|Aschgabat|A|-|-
Usbekistan|Taschkent|A|Usbekistan-Som|Usbekisch
Vereinigte Arabische Emirate|Abu Dhabi|A|Dirham|Arabisch
Vietnam|Hanoi|A|Dong|Vietnamesisch
Ägypten|Kairo|AF|Ägyptisches Pfund|Arabisch
Äthiopien|Addis Abeba|AF|Birr|Amharisch
Algerien|Algier|AF|Algerischer Dinar|Arabisch
Angola|Luanda|AF|Kwanza|Portugiesisch
Botsuana|Gaborone|AF|Pula|-
Burkina Faso|Ouagadougou|AF|CFA-Franc|Französisch
Demokratische Republik Kongo|Kinshasa|AF|Kongolesischer Franc|Französisch
Eritrea|Asmara|AF|Nakfa|-
Gabun|Libreville|AF|CFA-Franc|Französisch
Gambia|Banjul|AF|Dalasi|Englisch
Ghana|Accra|AF|Cedi|Englisch
Guinea|Conakry|AF|Guinea-Franc|Französisch
Kamerun|Jaunde|AF|CFA-Franc|-
Kap Verde|Praia|AF|Kap-Verde-Escudo|Portugiesisch
Kenia|Nairobi|AF|Kenia-Schilling|-
Lesotho|Maseru|AF|Loti|-
Liberia|Monrovia|AF|Liberianischer Dollar|Englisch
Libyen|Tripolis|AF|Libyscher Dinar|Arabisch
Madagaskar|Antananarivo|AF|Ariary|-
Malawi|Lilongwe|AF|Malawi-Kwacha|-
Mali|Bamako|AF|CFA-Franc|Französisch
Marokko|Rabat|AF|Marokkanischer Dirham|Arabisch
Mauretanien|Nouakchott|AF|Ouguiya|Arabisch
Mauritius|Port Louis|AF|Mauritius-Rupie|-
Mosambik|Maputo|AF|Metical|Portugiesisch
Namibia|Windhuk|AF|Namibia-Dollar|Englisch
Niger|Niamey|AF|CFA-Franc|Französisch
Nigeria|Abuja|AF|Naira|Englisch
Republik Kongo|Brazzaville|AF|CFA-Franc|Französisch
Ruanda|Kigali|AF|Ruanda-Franc|-
Sambia|Lusaka|AF|Sambia-Kwacha|Englisch
Senegal|Dakar|AF|CFA-Franc|Französisch
Seychellen|Victoria|AF|Seychellen-Rupie|-
Sierra Leone|Freetown|AF|Leone|Englisch
Simbabwe|Harare|AF|-|-
Somalia|Mogadischu|AF|Somalia-Schilling|-
Südafrika|-|AF|Rand|-
Sudan|Khartum|AF|Sudanesisches Pfund|Arabisch
Südsudan|Juba|AF|-|-
Tansania|Dodoma|AF|Tansania-Schilling|-
Togo|Lomé|AF|CFA-Franc|Französisch
Tschad|N'Djamena|AF|CFA-Franc|-
Tunesien|Tunis|AF|Tunesischer Dinar|Arabisch
Uganda|Kampala|AF|Uganda-Schilling|-
Zentralafrikanische Republik|Bangui|AF|CFA-Franc|-
Kanada|Ottawa|N|Kanadischer Dollar|-
USA|Washington, D.C.|N|US-Dollar|Englisch
Mexiko|Mexiko-Stadt|N|Mexikanischer Peso|Spanisch
Bahamas|Nassau|N*|Bahama-Dollar|Englisch
Barbados|Bridgetown|N*|Barbados-Dollar|Englisch
Belize|Belmopan|N*|Belize-Dollar|Englisch
Costa Rica|San José|N*|Costa-Rica-Colón|Spanisch
Dominikanische Republik|Santo Domingo|N*|Dominikanischer Peso|Spanisch
El Salvador|San Salvador|N*|US-Dollar|Spanisch
Guatemala|Guatemala-Stadt|N*|Quetzal|Spanisch
Haiti|Port-au-Prince|N*|Gourde|-
Honduras|Tegucigalpa|N*|Lempira|Spanisch
Jamaika|Kingston|N*|Jamaika-Dollar|Englisch
Kuba|Havanna|N*|Kubanischer Peso|Spanisch
Nicaragua|Managua|N*|Córdoba|Spanisch
Panama|Panama-Stadt|N*|-|Spanisch
Trinidad und Tobago|Port of Spain|N*|TT-Dollar|Englisch
Argentinien|Buenos Aires|S|Argentinischer Peso|Spanisch
Bolivien|-|S|Boliviano|-
Brasilien|Brasília|S|Real|Portugiesisch
Chile|Santiago de Chile|S|Chilenischer Peso|Spanisch
Ecuador|Quito|S|US-Dollar|Spanisch
Guyana|Georgetown|S|Guyana-Dollar|Englisch
Kolumbien|Bogotá|S|Kolumbianischer Peso|Spanisch
Paraguay|Asunción|S|Guaraní|-
Peru|Lima|S|Sol|Spanisch
Suriname|Paramaribo|S|Suriname-Dollar|Niederländisch
Uruguay|Montevideo|S|Uruguayischer Peso|Spanisch
Venezuela|Caracas|S|Bolívar|Spanisch
Australien|Canberra|O|Australischer Dollar|Englisch
Fidschi|Suva|O|Fidschi-Dollar|-
Neuseeland|Wellington|O|Neuseeland-Dollar|Englisch
Papua-Neuguinea|Port Moresby|O|Kina|-
Samoa|Apia|O|Tala|-
Salomonen|Honiara|O|Salomonen-Dollar|-
Vanuatu|Port Vila|O|Vatu|-
`);
const grp={};C.forEach(r=>{const g=r[2].replace('*','');(grp[g]=grp[g]||[]).push(r)});
const CUR=[...new Set(C.map(r=>r[3]).filter(x=>x!=='-'))],LNG=[...new Set(C.map(r=>r[4]).filter(x=>x!=='-'))],LAND=C.map(r=>r[0]);
C.forEach(([l,h,k,w,s])=>{
 const g=k.replace('*','');
 if(h!=='-'){
  add('geo',`Was ist die Hauptstadt von ${l}?`,h,ds(grp[g].map(r=>r[1]).filter(x=>x!=='-'),h),'cap:'+l);
  add('geo',`Von welchem Land ist ${h} die Hauptstadt?`,l,ds(grp[g].map(r=>r[0]),l),'cap:'+l);
 }
 if(!k.includes('*'))add('geo',`Auf welchem Kontinent liegt ${l}?`,KN[k],ds(Object.values(KN),KN[k]),'kont:'+l);
 if(w!=='-')add('geo',`Welche Währung wird in ${l} verwendet?`,w,ds(CUR,w),'cur:'+l);
 if(s!=='-')add('geo',`Welche Sprache ist in ${l} Amtssprache?`,s,ds(LNG,s),'lang:'+l);
});

/* ---------------- GEOGRAFIE: Hauptstädte von Regionen ---------------- */
const REG=(titel,rev,rows)=>{const t=T(rows),caps=t.map(r=>r[1]),names=t.map(r=>r[0]);
 t.forEach(([n,c])=>{add('geo',`Was ist die Hauptstadt von ${titel(n)}?`,c,ds(caps,c),'cap:'+n);add('geo',`${rev} ${c}?`,n,ds(names,n),'cap:'+n)})};
REG(n=>n,'Von welchem Bundesland ist die Landeshauptstadt',`
Baden-Württemberg|Stuttgart
Bayern|München
Brandenburg|Potsdam
Hessen|Wiesbaden
Mecklenburg-Vorpommern|Schwerin
Niedersachsen|Hannover
Nordrhein-Westfalen|Düsseldorf
Rheinland-Pfalz|Mainz
Saarland|Saarbrücken
Sachsen|Dresden
Sachsen-Anhalt|Magdeburg
Schleswig-Holstein|Kiel
Thüringen|Erfurt
`);
REG(n=>n,'Von welchem österreichischen Bundesland ist die Landeshauptstadt',`
Burgenland|Eisenstadt
Kärnten|Klagenfurt
Niederösterreich|St. Pölten
Oberösterreich|Linz
Steiermark|Graz
Tirol|Innsbruck
Vorarlberg|Bregenz
`);
REG(n=>n+' (USA)','Von welchem US-Bundesstaat ist die Hauptstadt',`
Alabama|Montgomery
Alaska|Juneau
Arizona|Phoenix
Arkansas|Little Rock
Kalifornien|Sacramento
Colorado|Denver
Connecticut|Hartford
Delaware|Dover
Florida|Tallahassee
Georgia|Atlanta
Hawaii|Honolulu
Idaho|Boise
Illinois|Springfield
Indiana|Indianapolis
Iowa|Des Moines
Kansas|Topeka
Kentucky|Frankfort
Louisiana|Baton Rouge
Maine|Augusta
Maryland|Annapolis
Massachusetts|Boston
Michigan|Lansing
Minnesota|Saint Paul
Mississippi|Jackson
Missouri|Jefferson City
Montana|Helena
Nebraska|Lincoln
Nevada|Carson City
New Hampshire|Concord
New Jersey|Trenton
New Mexico|Santa Fe
New York|Albany
North Carolina|Raleigh
North Dakota|Bismarck
Ohio|Columbus
Oklahoma|Oklahoma City
Oregon|Salem
Pennsylvania|Harrisburg
Rhode Island|Providence
South Carolina|Columbia
South Dakota|Pierre
Tennessee|Nashville
Texas|Austin
Utah|Salt Lake City
Vermont|Montpelier
Virginia|Richmond
Washington|Olympia
West Virginia|Charleston
Wisconsin|Madison
Wyoming|Cheyenne
`);
REG(n=>n+' (Kanada)','Von welcher kanadischen Provinz ist die Hauptstadt',`
Alberta|Edmonton
British Columbia|Victoria
Manitoba|Winnipeg
New Brunswick|Fredericton
Neufundland und Labrador|St. John's
Nova Scotia|Halifax
Ontario|Toronto
Prince Edward Island|Charlottetown
Saskatchewan|Regina
`);
REG(n=>n+' (Australien)','Von welchem australischen Bundesstaat ist die Hauptstadt',`
New South Wales|Sydney
Queensland|Brisbane
South Australia|Adelaide
Tasmanien|Hobart
Victoria|Melbourne
Western Australia|Perth
`);

/* ---------------- GEOGRAFIE: Städte, Wahrzeichen, Natur ---------------- */
const CITY=T(`
Barcelona|Spanien
Sevilla|Spanien
Bilbao|Spanien
Porto|Portugal
Florenz|Italien
Venedig|Italien
Mailand|Italien
Neapel|Italien
Turin|Italien
Palermo|Italien
Verona|Italien
Marseille|Frankreich
Lyon|Frankreich
Nizza|Frankreich
Straßburg|Frankreich
Bordeaux|Frankreich
Toulouse|Frankreich
Cannes|Frankreich
Edinburgh|Vereinigtes Königreich
Glasgow|Vereinigtes Königreich
Liverpool|Vereinigtes Königreich
Manchester|Vereinigtes Königreich
Cardiff|Vereinigtes Königreich
Belfast|Vereinigtes Königreich
Oxford|Vereinigtes Königreich
Antwerpen|Belgien
Brügge|Belgien
Gent|Belgien
Rotterdam|Niederlande
Den Haag|Niederlande
Utrecht|Niederlande
Zürich|Schweiz
Genf|Schweiz
Basel|Schweiz
Luzern|Schweiz
Salzburg|Österreich
Graz|Österreich
Innsbruck|Österreich
Linz|Österreich
Krakau|Polen
Danzig|Polen
Breslau|Polen
Posen|Polen
Brünn|Tschechien
Pilsen|Tschechien
Debrecen|Ungarn
Sankt Petersburg|Russland
Nowosibirsk|Russland
Kasan|Russland
Odessa|Ukraine
Lwiw|Ukraine
Thessaloniki|Griechenland
Split|Kroatien
Dubrovnik|Kroatien
Göteborg|Schweden
Malmö|Schweden
Bergen|Norwegen
Aarhus|Dänemark
Tampere|Finnland
Porto Alegre|Brasilien
Mumbai|Indien
Kalkutta|Indien
Chennai|Indien
Bengaluru|Indien
Agra|Indien
Shanghai|China
Guangzhou|China
Shenzhen|China
Chongqing|China
Osaka|Japan
Kyoto|Japan
Nagoya|Japan
Sapporo|Japan
Busan|Südkorea
Karatschi|Pakistan
Lahore|Pakistan
Istanbul|Türkei
Izmir|Türkei
Mekka|Saudi-Arabien
Dubai|Vereinigte Arabische Emirate
Haifa|Israel
Ho-Chi-Minh-Stadt|Vietnam
Chiang Mai|Thailand
Phuket|Thailand
Rangun|Myanmar
Samarkand|Usbekistan
Almaty|Kasachstan
Kapstadt|Südafrika
Johannesburg|Südafrika
Durban|Südafrika
Lagos|Nigeria
Casablanca|Marokko
Marrakesch|Marokko
Alexandria|Ägypten
Luxor|Ägypten
Mombasa|Kenia
Daressalam|Tansania
Timbuktu|Mali
Abidjan|Elfenbeinküste
Douala|Kamerun
Bulawayo|Simbabwe
Tanger|Marokko
Assuan|Ägypten
Los Angeles|USA
Chicago|USA
Houston|USA
Miami|USA
Las Vegas|USA
San Francisco|USA
Seattle|USA
New Orleans|USA
Toronto|Kanada
Vancouver|Kanada
Montreal|Kanada
Calgary|Kanada
Cancún|Mexiko
Monterrey|Mexiko
Rio de Janeiro|Brasilien
São Paulo|Brasilien
Recife|Brasilien
Manaus|Brasilien
Rosario|Argentinien
Mendoza|Argentinien
Valparaíso|Chile
Cusco|Peru
Medellín|Kolumbien
Cartagena|Kolumbien
Guayaquil|Ecuador
Punta Arenas|Chile
Sydney|Australien
Melbourne|Australien
Brisbane|Australien
Adelaide|Australien
Auckland|Neuseeland
Christchurch|Neuseeland
Tromsø|Norwegen
`);
const LANDN=[...new Set([...LAND,...CITY.map(r=>r[1])])];
CITY.forEach(([c,l])=>add('geo',`In welchem Land liegt die Stadt ${c}?`,l,ds(LANDN,l),'city:'+c));

const LM=T(`
Eiffelturm|Paris
Louvre|Paris
Notre-Dame|Paris
Arc de Triomphe|Paris
Moulin Rouge|Paris
Kolosseum|Rom
Trevi-Brunnen|Rom
Pantheon|Rom
Schiefer Turm|Pisa
Markusplatz|Venedig
Rialtobrücke|Venedig
Ponte Vecchio|Florenz
Mailänder Dom|Mailand
Brandenburger Tor|Berlin
Reichstag|Berlin
Pergamonmuseum|Berlin
Kölner Dom|Köln
Frauenkirche|Dresden
Zwinger|Dresden
Semperoper|Dresden
Hofbräuhaus|München
Heidelberger Schloss|Heidelberg
Porta Nigra|Trier
Elbphilharmonie|Hamburg
Big Ben|London
Tower Bridge|London
Buckingham Palace|London
Sagrada Família|Barcelona
Alhambra|Granada
Prado|Madrid
Torre de Belém|Lissabon
Akropolis|Athen
Parthenon|Athen
Hagia Sophia|Istanbul
Blaue Moschee|Istanbul
Atomium|Brüssel
Manneken Pis|Brüssel
Anne-Frank-Haus|Amsterdam
Rijksmuseum|Amsterdam
Schönbrunn|Wien
Prater|Wien
Karlsbrücke|Prag
Fischerbastei|Budapest
Wawel|Krakau
Kleine Meerjungfrau|Kopenhagen
Tivoli|Kopenhagen
Vasa-Museum|Stockholm
Roter Platz|Moskau
Kreml|Moskau
Eremitage|Sankt Petersburg
Freiheitsstatue|New York
Empire State Building|New York
Times Square|New York
Golden Gate Bridge|San Francisco
Hollywood-Schild|Los Angeles
Weißes Haus|Washington, D.C.
Space Needle|Seattle
CN Tower|Toronto
Christusstatue|Rio de Janeiro
Zuckerhut|Rio de Janeiro
Tafelberg|Kapstadt
Burj Khalifa|Dubai
Petronas Towers|Kuala Lumpur
Marina Bay Sands|Singapur
Taj Mahal|Agra
Verbotene Stadt|Peking
Sydney Opera House|Sydney
Harbour Bridge|Sydney
`);
const CITIES=[...new Set([...LM.map(r=>r[1]),...CITY.map(r=>r[0])])];
LM.forEach(([w,s])=>add('geo',`In welcher Stadt findet man dieses Wahrzeichen: ${w}?`,s,ds(CITIES,s),'lm:'+w));

const DE=T(`
München|Bayern
Nürnberg|Bayern
Augsburg|Bayern
Regensburg|Bayern
Würzburg|Bayern
Ingolstadt|Bayern
Passau|Bayern
Bamberg|Bayern
Bayreuth|Bayern
Stuttgart|Baden-Württemberg
Karlsruhe|Baden-Württemberg
Mannheim|Baden-Württemberg
Freiburg im Breisgau|Baden-Württemberg
Heidelberg|Baden-Württemberg
Ulm|Baden-Württemberg
Tübingen|Baden-Württemberg
Konstanz|Baden-Württemberg
Heilbronn|Baden-Württemberg
Pforzheim|Baden-Württemberg
Köln|Nordrhein-Westfalen
Düsseldorf|Nordrhein-Westfalen
Dortmund|Nordrhein-Westfalen
Essen|Nordrhein-Westfalen
Duisburg|Nordrhein-Westfalen
Bochum|Nordrhein-Westfalen
Münster|Nordrhein-Westfalen
Bielefeld|Nordrhein-Westfalen
Bonn|Nordrhein-Westfalen
Aachen|Nordrhein-Westfalen
Wuppertal|Nordrhein-Westfalen
Gelsenkirchen|Nordrhein-Westfalen
Hannover|Niedersachsen
Braunschweig|Niedersachsen
Göttingen|Niedersachsen
Osnabrück|Niedersachsen
Oldenburg|Niedersachsen
Wolfsburg|Niedersachsen
Hildesheim|Niedersachsen
Wiesbaden|Hessen
Frankfurt am Main|Hessen
Kassel|Hessen
Darmstadt|Hessen
Offenbach|Hessen
Marburg|Hessen
Mainz|Rheinland-Pfalz
Koblenz|Rheinland-Pfalz
Trier|Rheinland-Pfalz
Ludwigshafen|Rheinland-Pfalz
Kaiserslautern|Rheinland-Pfalz
Dresden|Sachsen
Leipzig|Sachsen
Chemnitz|Sachsen
Zwickau|Sachsen
Magdeburg|Sachsen-Anhalt
Halle (Saale)|Sachsen-Anhalt
Erfurt|Thüringen
Jena|Thüringen
Weimar|Thüringen
Eisenach|Thüringen
Potsdam|Brandenburg
Cottbus|Brandenburg
Rostock|Mecklenburg-Vorpommern
Schwerin|Mecklenburg-Vorpommern
Greifswald|Mecklenburg-Vorpommern
Stralsund|Mecklenburg-Vorpommern
Wismar|Mecklenburg-Vorpommern
Kiel|Schleswig-Holstein
Lübeck|Schleswig-Holstein
Flensburg|Schleswig-Holstein
Saarbrücken|Saarland
Bremerhaven|Bremen
`);
const BLN=['Bayern','Baden-Württemberg','Nordrhein-Westfalen','Niedersachsen','Hessen','Rheinland-Pfalz','Sachsen','Sachsen-Anhalt','Thüringen','Brandenburg','Mecklenburg-Vorpommern','Schleswig-Holstein','Saarland','Berlin','Hamburg','Bremen'];
DE.forEach(([c,b])=>add('geo',`In welchem Bundesland liegt ${c}?`,b,ds(BLN,b),'de:'+c));

const RIV=T(`
Rhein|Nordsee
Elbe|Nordsee
Weser|Nordsee
Ems|Nordsee
Themse|Nordsee
Oder|Ostsee
Weichsel|Ostsee
Donau|Schwarzes Meer
Dnepr|Schwarzes Meer
Seine|Ärmelkanal
Loire|Atlantik
Garonne|Atlantik
Tejo|Atlantik
Rhône|Mittelmeer
Ebro|Mittelmeer
Nil|Mittelmeer
Po|Adriatisches Meer
Wolga|Kaspisches Meer
Don|Asowsches Meer
Amazonas|Atlantik
Orinoco|Atlantik
Kongo|Atlantik
Mississippi|Golf von Mexiko
Rio Grande|Golf von Mexiko
Ganges|Golf von Bengalen
Brahmaputra|Golf von Bengalen
Jangtse|Ostchinesisches Meer
Mekong|Südchinesisches Meer
Sambesi|Indischer Ozean
Indus|Arabisches Meer
Lena|Laptewsee
Jenissei|Karasee
Ob|Karasee
Sankt-Lorenz-Strom|Atlantik
Columbia River|Pazifik
`);
const SEA=[...new Set(RIV.map(r=>r[1]))];
RIV.forEach(([f,m])=>add('geo',`In welches Gewässer mündet der Fluss ${f}?`,m,ds(SEA,m),'riv:'+f));

const MT=T(`
Deutschland|Zugspitze
Österreich|Großglockner
Schweiz|Dufourspitze
Frankreich|Mont Blanc
Spanien|Teide
Vereinigtes Königreich|Ben Nevis
Norwegen|Galdhøpiggen
Schweden|Kebnekaise
Polen|Rysy
Tschechien|Schneekoppe
Rumänien|Moldoveanu
Bulgarien|Musala
Griechenland|Olymp
Russland|Elbrus
USA|Denali
Kanada|Mount Logan
Mexiko|Pico de Orizaba
Argentinien|Aconcagua
Ecuador|Chimborazo
Tansania|Kilimandscharo
Kenia|Mount Kenya
Neuseeland|Mount Cook
Australien|Mount Kosciuszko
Japan|Fuji
Nepal|Mount Everest
Pakistan|K2
Iran|Damavand
Indonesien|Puncak Jaya
Slowakei|Gerlachovský štít
`);
const BERG=MT.map(r=>r[1]);
const GEN={"Deutschland": "Deutschlands", "Österreich": "Österreichs", "Schweiz": "der Schweiz", "Frankreich": "Frankreichs", "Spanien": "Spaniens", "Vereinigtes Königreich": "des Vereinigten Königreichs", "Norwegen": "Norwegens", "Schweden": "Schwedens", "Polen": "Polens", "Tschechien": "Tschechiens", "Rumänien": "Rumäniens", "Bulgarien": "Bulgariens", "Griechenland": "Griechenlands", "Russland": "Russlands", "USA": "der USA", "Kanada": "Kanadas", "Mexiko": "Mexikos", "Argentinien": "Argentiniens", "Ecuador": "Ecuadors", "Tansania": "Tansanias", "Kenia": "Kenias", "Neuseeland": "Neuseelands", "Australien": "Australiens", "Japan": "Japans", "Nepal": "Nepals", "Pakistan": "Pakistans", "Iran": "des Iran", "Indonesien": "Indonesiens", "Slowakei": "der Slowakei"};
MT.forEach(([l,b])=>add('geo',`Wie heißt der höchste Berg ${GEN[l]}?`,b,ds(BERG,b),'mt:'+l));

const ISL=T(`
Sizilien|Italien
Sardinien|Italien
Capri|Italien
Elba|Italien
Korsika|Frankreich
Mallorca|Spanien
Ibiza|Spanien
Menorca|Spanien
Teneriffa|Spanien
Fuerteventura|Spanien
Kreta|Griechenland
Rhodos|Griechenland
Santorin|Griechenland
Korfu|Griechenland
Madeira|Portugal
Rügen|Deutschland
Sylt|Deutschland
Gotland|Schweden
Hokkaido|Japan
Sumatra|Indonesien
Java|Indonesien
Bali|Indonesien
Sansibar|Tansania
Hawaii|USA
Kuba|Kuba
Tasmanien|Australien
Grönland|Dänemark
Bornholm|Dänemark
Usedom|Deutschland
Helgoland|Deutschland
Föhr|Deutschland
Lanzarote|Spanien
La Palma|Spanien
Gran Canaria|Spanien
Murano|Italien
Lesbos|Griechenland
Zypern|Zypern
Malta|Malta
Island|Island
Sri Lanka|Sri Lanka
`).filter(r=>r[0]!==r[1]);
const ISLAND_L=[...new Set([...LAND,...ISL.map(r=>r[1])])];
ISL.forEach(([i,l])=>add('geo',`Zu welchem Land gehört die Insel ${i}?`,l,ds(ISLAND_L,l),'isl:'+i));

/* Rekorde & Fakten */
const GF=[
['Welcher Kanal verbindet Atlantik und Pazifik?','Panamakanal','Sueskanal','Kieler Kanal','Ärmelkanal'],
['Welcher Kanal verbindet Mittelmeer und Rotes Meer?','Sueskanal','Panamakanal','Mittellandkanal','Rhein-Main-Donau-Kanal'],
['Welche Meerenge trennt Europa und Afrika?','Straße von Gibraltar','Bosporus','Straße von Dover','Straße von Messina'],
['Welche Meerenge trennt Europa und Asien in Istanbul?','Bosporus','Dardanellen','Straße von Gibraltar','Öresund'],
['Welches Land hat die größte Fläche der Erde?','Russland','Kanada','China','USA'],
['Welches ist das flächenmäßig kleinste Land der Erde?','Vatikanstadt','Monaco','San Marino','Liechtenstein'],
['Wie heißt der höchste Wasserfall der Erde?','Salto Ángel','Niagarafälle','Viktoriafälle','Iguazú-Fälle'],
['Welcher See ist der tiefste der Erde?','Baikalsee','Titicacasee','Tanganjikasee','Genfer See'],
['Welcher ist der größte See der Erde nach Fläche?','Kaspisches Meer','Oberer See','Victoriasee','Baikalsee'],
['Wie heißt das längste Gebirge der Erde (an Land)?','Anden','Alpen','Himalaya','Rocky Mountains'],
['Wie heißt der höchste Berg Afrikas?','Kilimandscharo','Mount Kenya','Mont Blanc','Atlas'],
['Wie heißt der höchste Berg Südamerikas?','Aconcagua','Chimborazo','Huascarán','Illimani'],
['Wie heißt der höchste Berg Nordamerikas?','Denali','Mount Logan','Mount Whitney','Pico de Orizaba'],
['Wie heißt der höchste Berg Europas (Kaukasus-Zählung)?','Elbrus','Mont Blanc','Matterhorn','Großglockner'],
['Wie heißt der höchste Berg der Antarktis?','Mount Vinson','Mount Erebus','Mount Everest','Kilimandscharo'],
['Welcher Punkt liegt an Land am tiefsten?','Ufer des Toten Meeres','Death Valley','Kaspische Senke','Turfan-Senke'],
['Welche ist die größte Stadt Deutschlands nach Einwohnern?','Berlin','Hamburg','München','Köln'],
['Welcher Fluss ist der längste, der ganz in Deutschland verläuft?','Weser','Elbe','Rhein','Main'],
['Wie heißt Deutschlands höchster Berg?','Zugspitze','Watzmann','Feldberg','Brocken'],
['Wie heißt der höchste Berg des Harzes?','Brocken','Feldberg','Fichtelberg','Wurmberg'],
['Wie heißt die Hauptstadt der EU-Institutionen, in der die Kommission sitzt?','Brüssel','Straßburg','Luxemburg','Den Haag'],
['In welcher Stadt hat das Europäische Parlament seinen offiziellen Sitz?','Straßburg','Brüssel','Luxemburg','Genf'],
['Welcher Ozean liegt zwischen Europa und Amerika?','Atlantik','Pazifik','Indischer Ozean','Arktischer Ozean'],
['Wie heißt der Kontinent am Südpol?','Antarktis','Australien','Südamerika','Afrika'],
['Welches Land hat die meisten Zeitzonen (inkl. Überseegebiete)?','Frankreich','Russland','USA','China'],
['Welcher Wendekreis liegt auf der Nordhalbkugel?','Wendekreis des Krebses','Wendekreis des Steinbocks','Äquator','Polarkreis'],
['Welche Linie teilt die Erde in Nord- und Südhalbkugel?','Äquator','Nullmeridian','Wendekreis','Polarkreis'],
['Durch welche Stadt verläuft der Nullmeridian?','Greenwich (London)','Paris','Madrid','Rom'],
['Auf welchem Kontinent liegt die Sahara?','Afrika','Asien','Australien','Südamerika'],
['Welches Meer liegt zwischen Italien und dem Balkan?','Adriatisches Meer','Ägäis','Tyrrhenisches Meer','Schwarzes Meer'],
['Wie heißt das Meer zwischen Griechenland und der Türkei?','Ägäis','Adria','Ionisches Meer','Marmarameer'],
['Welcher Fluss fließt durch Paris?','Seine','Loire','Rhône','Garonne'],
['Welcher Fluss fließt durch Rom?','Tiber','Po','Arno','Etsch'],
['Welcher Fluss fließt durch London?','Themse','Severn','Mersey','Clyde'],
['Welcher Fluss fließt durch Budapest?','Donau','Theiß','Elbe','Moldau'],
['Welcher Fluss fließt durch Prag?','Moldau','Donau','Oder','Elbe'],
['Welcher Fluss fließt durch Köln?','Rhein','Mosel','Main','Neckar'],
['Welcher Fluss fließt durch Dresden?','Elbe','Spree','Oder','Saale'],
['Welcher Fluss fließt durch Berlin?','Spree','Elbe','Neiße','Oder'],
['Welcher Fluss fließt durch Hamburg?','Elbe','Weser','Rhein','Ems'],
['Welcher Fluss fließt durch Frankfurt am Main?','Main','Neckar','Rhein','Lahn'],
['Welcher Fluss fließt durch Wien?','Donau','Inn','Mur','Enns'],
['Welcher Fluss fließt durch Kairo?','Nil','Euphrat','Niger','Kongo'],
['Welcher Fluss fließt durch Bagdad?','Tigris','Euphrat','Nil','Jordan'],
['Welcher Fluss fließt durch Warschau?','Weichsel','Oder','Donau','Memel']
].map(r=>r.slice());
GF.forEach(([q,r,a,b,c])=>add('geo',q,r,[a,b,c],'gf:'+q));

/* ===================== ALLGEMEINWISSEN ===================== */
const W='wissen';
/* Autor/Werk-Muster: Zeilen "Werk|Urheber" */
const AW=(cat,rows,qa,qw)=>{const t=T(rows),au=[...new Set(t.map(r=>r[1]))];
 t.forEach(([w,a])=>{add(cat,qa(w),a,ds(au,a),'w:'+w);add(cat,qw(a),w,ds(t.filter(r=>r[1]!==a).map(r=>r[0]),w),'a:'+a)})};

/* Chemische Elemente: Ordnungszahl|Symbol|Name */
const EL=T(`
1|H|Wasserstoff
2|He|Helium
3|Li|Lithium
4|Be|Beryllium
5|B|Bor
6|C|Kohlenstoff
7|N|Stickstoff
8|O|Sauerstoff
9|F|Fluor
10|Ne|Neon
11|Na|Natrium
12|Mg|Magnesium
13|Al|Aluminium
14|Si|Silizium
15|P|Phosphor
16|S|Schwefel
17|Cl|Chlor
18|Ar|Argon
19|K|Kalium
20|Ca|Calcium
21|Sc|Scandium
22|Ti|Titan
23|V|Vanadium
24|Cr|Chrom
25|Mn|Mangan
26|Fe|Eisen
27|Co|Kobalt
28|Ni|Nickel
29|Cu|Kupfer
30|Zn|Zink
31|Ga|Gallium
32|Ge|Germanium
33|As|Arsen
34|Se|Selen
35|Br|Brom
36|Kr|Krypton
37|Rb|Rubidium
38|Sr|Strontium
39|Y|Yttrium
40|Zr|Zirconium
41|Nb|Niob
42|Mo|Molybdän
44|Ru|Ruthenium
45|Rh|Rhodium
46|Pd|Palladium
47|Ag|Silber
48|Cd|Cadmium
49|In|Indium
50|Sn|Zinn
51|Sb|Antimon
52|Te|Tellur
53|I|Iod
54|Xe|Xenon
55|Cs|Caesium
56|Ba|Barium
74|W|Wolfram
76|Os|Osmium
77|Ir|Iridium
78|Pt|Platin
79|Au|Gold
80|Hg|Quecksilber
81|Tl|Thallium
82|Pb|Blei
83|Bi|Bismut
84|Po|Polonium
86|Rn|Radon
88|Ra|Radium
92|U|Uran
94|Pu|Plutonium
`);
const ELN=EL.map(r=>r[2]),ELS=EL.map(r=>r[1]);
EL.forEach(([z,s,n])=>{
 add(W,`Wie lautet das chemische Symbol für ${n}?`,s,ds(ELS,s),'el:'+n);
 add(W,`Welches Element hat das chemische Symbol ${s}?`,n,ds(ELN,n),'el:'+n);
 if(+z<=36)add(W,`Welches Element hat die Ordnungszahl ${z}?`,n,ds(EL.filter(r=>+r[0]<=40).map(r=>r[2]),n),'el:'+n);
});

/* Literatur: Werk|Autor */
AW(W,`
Faust|Johann Wolfgang von Goethe
Die Leiden des jungen Werther|Johann Wolfgang von Goethe
Die Räuber|Friedrich Schiller
Wilhelm Tell|Friedrich Schiller
Kabale und Liebe|Friedrich Schiller
Nathan der Weise|Gotthold Ephraim Lessing
Emilia Galotti|Gotthold Ephraim Lessing
Der Prozess|Franz Kafka
Die Verwandlung|Franz Kafka
Das Schloss|Franz Kafka
Die Buddenbrooks|Thomas Mann
Der Zauberberg|Thomas Mann
Der Tod in Venedig|Thomas Mann
Die Blechtrommel|Günter Grass
Im Westen nichts Neues|Erich Maria Remarque
Der Steppenwolf|Hermann Hesse
Siddhartha|Hermann Hesse
Das Glasperlenspiel|Hermann Hesse
Effi Briest|Theodor Fontane
Der Schimmelreiter|Theodor Storm
Die Dreigroschenoper|Bertolt Brecht
Mutter Courage und ihre Kinder|Bertolt Brecht
Das doppelte Lottchen|Erich Kästner
Emil und die Detektive|Erich Kästner
Das fliegende Klassenzimmer|Erich Kästner
Momo|Michael Ende
Die unendliche Geschichte|Michael Ende
Jim Knopf und Lukas der Lokomotivführer|Michael Ende
Pippi Langstrumpf|Astrid Lindgren
Die Brüder Löwenherz|Astrid Lindgren
Ronja Räubertochter|Astrid Lindgren
Der kleine Prinz|Antoine de Saint-Exupéry
Die drei Musketiere|Alexandre Dumas
Der Graf von Monte Christo|Alexandre Dumas
Die Elenden|Victor Hugo
Der Glöckner von Notre-Dame|Victor Hugo
Madame Bovary|Gustave Flaubert
Don Quijote|Miguel de Cervantes
Romeo und Julia|William Shakespeare
Hamlet|William Shakespeare
Macbeth|William Shakespeare
Othello|William Shakespeare
Ein Sommernachtstraum|William Shakespeare
Der Kaufmann von Venedig|William Shakespeare
Stolz und Vorurteil|Jane Austen
Sturmhöhe|Emily Brontë
Jane Eyre|Charlotte Brontë
Oliver Twist|Charles Dickens
Eine Weihnachtsgeschichte|Charles Dickens
David Copperfield|Charles Dickens
Große Erwartungen|Charles Dickens
Robinson Crusoe|Daniel Defoe
Gullivers Reisen|Jonathan Swift
Frankenstein|Mary Shelley
Dracula|Bram Stoker
Der Herr der Ringe|J. R. R. Tolkien
Der Hobbit|J. R. R. Tolkien
Harry Potter und der Stein der Weisen|J. K. Rowling
Die Chroniken von Narnia|C. S. Lewis
Alice im Wunderland|Lewis Carroll
Peter Pan|J. M. Barrie
Das Dschungelbuch|Rudyard Kipling
Die Schatzinsel|Robert Louis Stevenson
Dr. Jekyll und Mr. Hyde|Robert Louis Stevenson
Das Bildnis des Dorian Gray|Oscar Wilde
1984|George Orwell
Farm der Tiere|George Orwell
Schöne neue Welt|Aldous Huxley
Herr der Fliegen|William Golding
Der Fänger im Roggen|J. D. Salinger
Wer die Nachtigall stört|Harper Lee
Der große Gatsby|F. Scott Fitzgerald
Der alte Mann und das Meer|Ernest Hemingway
Die Früchte des Zorns|John Steinbeck
Von Mäusen und Menschen|John Steinbeck
Moby Dick|Herman Melville
Die Abenteuer des Tom Sawyer|Mark Twain
Die Abenteuer des Huckleberry Finn|Mark Twain
Onkel Toms Hütte|Harriet Beecher Stowe
Der Ruf der Wildnis|Jack London
Krieg und Frieden|Leo Tolstoi
Anna Karenina|Leo Tolstoi
Schuld und Sühne|Fjodor Dostojewski
Die Brüder Karamasow|Fjodor Dostojewski
Doktor Schiwago|Boris Pasternak
Der Meister und Margarita|Michail Bulgakow
Hundert Jahre Einsamkeit|Gabriel García Márquez
Der Name der Rose|Umberto Eco
Der Alchimist|Paulo Coelho
Das Parfum|Patrick Süskind
Der Vorleser|Bernhard Schlink
Die Vermessung der Welt|Daniel Kehlmann
Der Richter und sein Henker|Friedrich Dürrenmatt
Der Besuch der alten Dame|Friedrich Dürrenmatt
Biedermann und die Brandstifter|Max Frisch
Homo faber|Max Frisch
Heidi|Johanna Spyri
Max und Moritz|Wilhelm Busch
Der Struwwelpeter|Heinrich Hoffmann
Die kleine Meerjungfrau|Hans Christian Andersen
Das hässliche Entlein|Hans Christian Andersen
Des Kaisers neue Kleider|Hans Christian Andersen
Die Schneekönigin|Hans Christian Andersen
Der Zauberer von Oz|L. Frank Baum
Die Tribute von Panem|Suzanne Collins
Die Säulen der Erde|Ken Follett
Das Boot|Lothar-Günther Buchheim
Der Schwarm|Frank Schätzing
Tschick|Wolfgang Herrndorf
Die Känguru-Chroniken|Marc-Uwe Kling
Die kleine Raupe Nimmersatt|Eric Carle
Der Grüffelo|Julia Donaldson
Das Sams|Paul Maar
Das Tagebuch der Anne Frank|Anne Frank
`,w=>`Wer schrieb „${w}“?`,a=>`Welches Werk stammt von ${a}?`);

/* Malerei: Werk|Maler */
AW(W,`
Mona Lisa|Leonardo da Vinci
Das letzte Abendmahl|Leonardo da Vinci
Die Erschaffung Adams|Michelangelo
Die Schule von Athen|Raffael
Die Sixtinische Madonna|Raffael
Die Geburt der Venus|Sandro Botticelli
Der Garten der Lüste|Hieronymus Bosch
Die Nachtwache|Rembrandt
Das Mädchen mit dem Perlenohrring|Jan Vermeer
Sternennacht|Vincent van Gogh
Die Sonnenblumen|Vincent van Gogh
Das Nachtcafé|Vincent van Gogh
Impression, Sonnenaufgang|Claude Monet
Seerosen|Claude Monet
Der Schrei|Edvard Munch
Der Kuss|Gustav Klimt
Guernica|Pablo Picasso
Die Beständigkeit der Erinnerung|Salvador Dalí
Das Floß der Medusa|Théodore Géricault
Die Freiheit führt das Volk|Eugène Delacroix
Das Frühstück der Ruderer|Pierre-Auguste Renoir
Der Wanderer über dem Nebelmeer|Caspar David Friedrich
Die Kreidefelsen auf Rügen|Caspar David Friedrich
Melencolia I|Albrecht Dürer
Der Feldhase|Albrecht Dürer
Der Turmbau zu Babel|Pieter Bruegel der Ältere
Las Meninas|Diego Velázquez
Campbell's Soup Cans|Andy Warhol
Marilyn Diptychon|Andy Warhol
Das große blaue Pferd|Franz Marc
Der Tanz|Henri Matisse
American Gothic|Grant Wood
Nighthawks|Edward Hopper
Die Ährenleserinnen|Jean-François Millet
`,w=>`Wer malte „${w}“?`,a=>`Welches Gemälde stammt von ${a}?`);

/* Komponisten: Werk|Komponist */
AW(W,`
Die Zauberflöte|Wolfgang Amadeus Mozart
Don Giovanni|Wolfgang Amadeus Mozart
Eine kleine Nachtmusik|Wolfgang Amadeus Mozart
Die Hochzeit des Figaro|Wolfgang Amadeus Mozart
Fidelio|Ludwig van Beethoven
Die Mondscheinsonate|Ludwig van Beethoven
Die Neunte Sinfonie|Ludwig van Beethoven
Die vier Jahreszeiten|Antonio Vivaldi
Die Brandenburgischen Konzerte|Johann Sebastian Bach
Das Wohltemperierte Klavier|Johann Sebastian Bach
Die Matthäus-Passion|Johann Sebastian Bach
Der Messias|Georg Friedrich Händel
Die Wassermusik|Georg Friedrich Händel
Die Schöpfung|Joseph Haydn
Schwanensee|Peter Tschaikowski
Der Nussknacker|Peter Tschaikowski
Die Moldau|Bedřich Smetana
Aus der Neuen Welt|Antonín Dvořák
Carmen|Georges Bizet
Der Barbier von Sevilla|Gioachino Rossini
Aida|Giuseppe Verdi
La Traviata|Giuseppe Verdi
Rigoletto|Giuseppe Verdi
La Bohème|Giacomo Puccini
Tosca|Giacomo Puccini
Madama Butterfly|Giacomo Puccini
Turandot|Giacomo Puccini
Der Ring des Nibelungen|Richard Wagner
Tristan und Isolde|Richard Wagner
Lohengrin|Richard Wagner
Der fliegende Holländer|Richard Wagner
An der schönen blauen Donau|Johann Strauss (Sohn)
Die Fledermaus|Johann Strauss (Sohn)
Der Freischütz|Carl Maria von Weber
Hänsel und Gretel|Engelbert Humperdinck
Carmina Burana|Carl Orff
Boléro|Maurice Ravel
Clair de lune|Claude Debussy
Peer Gynt|Edvard Grieg
Finlandia|Jean Sibelius
Die Planeten|Gustav Holst
Rhapsody in Blue|George Gershwin
Die Ungarischen Tänze|Johannes Brahms
Ein deutsches Requiem|Johannes Brahms
Peter und der Wolf|Sergei Prokofjew
Der Feuervogel|Igor Strawinsky
Bilder einer Ausstellung|Modest Mussorgski
Scheherazade|Nikolai Rimski-Korsakow
Der Karneval der Tiere|Camille Saint-Saëns
Gymnopédies|Erik Satie
West Side Story|Leonard Bernstein
Der Rosenkavalier|Richard Strauss
Also sprach Zarathustra|Richard Strauss
`,w=>`Wer komponierte „${w}“?`,a=>`Welches Werk stammt von ${a}?`);

/* Erfinder, Entdecker, Gründer: Frage|Antwort */
const PERS=T(`
Wer entdeckte 1928 das Penicillin?|Alexander Fleming
Wer erfand den Buchdruck mit beweglichen Lettern?|Johannes Gutenberg
Wer stellte die Relativitätstheorie auf?|Albert Einstein
Wer erfand das Dynamit?|Alfred Nobel
Wer entdeckte die Röntgenstrahlen?|Wilhelm Conrad Röntgen
Wer entdeckte zusammen mit Pierre Curie das Radium?|Marie Curie
Wer begründete die Evolutionstheorie?|Charles Darwin
Wer formulierte das Gravitationsgesetz?|Isaac Newton
Wer entdeckte 1492 Amerika im Auftrag Spaniens?|Christoph Kolumbus
Wessen Expedition umsegelte erstmals die Erde?|Ferdinand Magellan
Wer erreichte 1911 als Erster den Südpol?|Roald Amundsen
Wer bestieg 1953 mit Tenzing Norgay als Erster den Mount Everest?|Edmund Hillary
Wer überquerte 1927 als Erster allein nonstop den Atlantik im Flugzeug?|Charles Lindbergh
Wer erfand den Blitzableiter?|Benjamin Franklin
Wer baute 1886 das erste Automobil mit Benzinmotor?|Carl Benz
Wer erfand den Dieselmotor?|Rudolf Diesel
Wer baute die ersten Luftschiffe, die seinen Namen tragen?|Ferdinand von Zeppelin
Wer entwickelte die Pockenimpfung?|Edward Jenner
Wer entdeckte den Erreger der Tuberkulose?|Robert Koch
Wer entwickelte die Tollwut-Impfung?|Louis Pasteur
Wer entdeckte die Vererbungsregeln an Erbsen?|Gregor Mendel
Wer erhielt 1876 das US-Patent auf das Telefon?|Alexander Graham Bell
Wer erfand den Phonographen?|Thomas Edison
Wer begründete die Quantentheorie mit der Quantenhypothese von 1900?|Max Planck
Wer entdeckte 1938 die Kernspaltung?|Otto Hahn
Wer entdeckte 1610 die vier großen Jupitermonde?|Galileo Galilei
Wer entwickelte das heliozentrische Weltbild?|Nikolaus Kopernikus
Wer entdeckte die Gesetze der Planetenbahnen?|Johannes Kepler
Wer erfand 1866 die Dynamomaschine?|Werner von Siemens
Wer baute 1941 den Computer Z3?|Konrad Zuse
Wer gilt als Erfinder des World Wide Web?|Tim Berners-Lee
Wer gründete zusammen mit Paul Allen Microsoft?|Bill Gates
Wer gründete zusammen mit Steve Wozniak Apple?|Steve Jobs
Wer gründete Amazon?|Jeff Bezos
Wer gründete Facebook?|Mark Zuckerberg
Wer entdeckte zusammen mit Francis Crick die Doppelhelix der DNA?|James Watson
Wer begründete die Psychoanalyse?|Sigmund Freud
Wer entdeckte das Elektron?|J. J. Thomson
Wer entwickelte 1869 das Periodensystem?|Dmitri Mendelejew
Wer entwickelte den ersten Impfstoff gegen Kinderlähmung?|Jonas Salk
Wer war 1961 der erste Mensch im Weltall?|Juri Gagarin
Wer war 1963 die erste Frau im Weltall?|Walentina Tereschkowa
Wer betrat 1969 als zweiter Mensch den Mond?|Buzz Aldrin
Wer flog 1903 den ersten Motorflug?|Gebrüder Wright
Wer ließ 1783 den ersten bemannten Heißluftballon steigen?|Gebrüder Montgolfier
Wer erfand das Fahrrad in Form der Laufmaschine?|Karl Drais
Wer verbesserte entscheidend die Dampfmaschine (Patent 1769)?|James Watt
Wer erfand den Kunststoff Bakelit?|Leo Baekeland
Wer entdeckte 1781 den Planeten Uranus?|Wilhelm Herschel
Wer entwickelte die Allgemeine Relativitätstheorie?|Albert Einstein
`);
const PP=[...new Set(PERS.map(r=>r[1]))];
PERS.forEach(([q,a])=>add(W,q,a,ds(PP,a),'pers:'+q));

/* Geschichte: Ereignis|Jahr */
const GES=T(`
begann der Erste Weltkrieg|1914
endete der Erste Weltkrieg|1918
begann der Zweite Weltkrieg|1939
endete der Zweite Weltkrieg in Europa|1945
wurde die Berliner Mauer gebaut|1961
fiel die Berliner Mauer|1989
wurde Deutschland wiedervereinigt|1990
wurde die Bundesrepublik Deutschland gegründet|1949
begann die Französische Revolution|1789
krönte sich Napoleon zum Kaiser|1804
fand die Schlacht bei Waterloo statt|1815
wurde das Deutsche Kaiserreich gegründet|1871
schlug Martin Luther der Überlieferung nach seine Thesen an|1517
entdeckte Kolumbus Amerika|1492
begann der Dreißigjährige Krieg|1618
endete der Dreißigjährige Krieg|1648
fand die Schlacht bei Hastings statt|1066
wurde die Magna Carta unterzeichnet|1215
fiel Konstantinopel an die Osmanen|1453
sank die Titanic|1912
landeten Menschen erstmals auf dem Mond|1969
wurde die Atombombe auf Hiroshima abgeworfen|1945
fanden die Terroranschläge vom 11. September statt|2001
wurde der Euro als Bargeld eingeführt|2002
wurden die Römischen Verträge unterzeichnet|1957
wurde der Vertrag von Maastricht unterzeichnet|1992
trat Österreich der Europäischen Union bei|1995
wurde die UNO gegründet|1945
wurde die NATO gegründet|1949
begann der Koreakrieg|1950
endete der Vietnamkrieg|1975
wurde John F. Kennedy ermordet|1963
wurde Martin Luther King ermordet|1968
wurde Nelson Mandela aus der Haft entlassen|1990
fand die Oktoberrevolution in Russland statt|1917
wurde die Sowjetunion aufgelöst|1991
ereignete sich die Reaktorkatastrophe von Tschernobyl|1986
wurde Barack Obama erstmals zum US-Präsidenten gewählt|2008
wurde der Panamakanal eröffnet|1914
wurde der Sueskanal eröffnet|1869
wurde die Freiheitsstatue eingeweiht|1886
wurde der Eiffelturm fertiggestellt|1889
wurde die amerikanische Unabhängigkeitserklärung verabschiedet|1776
begann der Amerikanische Bürgerkrieg|1861
wurde Abraham Lincoln ermordet|1865
wurde das Frauenwahlrecht in Deutschland eingeführt|1918
fand die Reichspogromnacht statt|1938
wurde Adolf Hitler zum Reichskanzler ernannt|1933
wurde die D-Mark eingeführt|1948
wurde Willy Brandt Bundeskanzler|1969
trat Helmut Kohl sein Amt als Bundeskanzler an|1982
wurde Gerhard Schröder Bundeskanzler|1998
wurde Angela Merkel erstmals Bundeskanzlerin|2005
fanden die Olympischen Sommerspiele in München statt|1972
wurde die erste Fußball-Weltmeisterschaft ausgetragen|1930
fanden die ersten Olympischen Spiele der Neuzeit statt|1896
krönte sich Karl der Große zum Kaiser|800
wurde das Klonschaf Dolly geboren|1996
wurde das erste iPhone vorgestellt|2007
wurde Google gegründet|1998
wurde Facebook gegründet|2004
wurde YouTube gegründet|2005
wurde Wikipedia gegründet|2001
erklärte die WHO COVID-19 zur Pandemie|2020
fand das Brexit-Referendum statt|2016
verließ das Vereinigte Königreich die Europäische Union|2020
fand der Prager Frühling statt|1968
wurde der Ungarische Volksaufstand niedergeschlagen|1956
startete Sputnik 1, der erste Satellit|1957
startete das erste Space Shuttle|1981
explodierte die Raumfähre Challenger|1986
ereignete sich die Fukushima-Katastrophe|2011
wurde der Rheinbund unter Napoleon gegründet|1806
begann der Bauernkrieg in Deutschland|1524
wurde die Weimarer Verfassung verabschiedet|1919
wurde die Bundeswehr gegründet|1955
wurde Konrad Adenauer erster Bundeskanzler|1949
fand der Mauerbau-Gegenstück Mauerfall... |1989
`).filter(r=>r.length===2&&!r[0].includes('...'));
const gm=y=>y<1000?25:y<1500?10:y<1800?5:y<1900?3:y<1950?2:1;
GES.forEach(([e,y])=>add(W,`In welchem Jahr ${e}?`,y,yr(+y,gm(+y)),'ges:'+e));

/* Handgeschriebene Fragen: Frage|Richtig|falsch|falsch|falsch */
const MQ=(cat,rows,pre)=>T(rows).forEach(r=>add(cat,r[0],r[1],[r[2],r[3],r[4]],pre+r[0]));

/* Tierklassen: Tier|Klasse */
const TK=T(`
Delfin|Säugetiere
Blauwal|Säugetiere
Fledermaus|Säugetiere
Elefant|Säugetiere
Giraffe|Säugetiere
Löwe|Säugetiere
Tiger|Säugetiere
Braunbär|Säugetiere
Wolf|Säugetiere
Fuchs|Säugetiere
Feldhase|Säugetiere
Känguru|Säugetiere
Koala|Säugetiere
Schnabeltier|Säugetiere
Igel|Säugetiere
Hausmaus|Säugetiere
Eichhörnchen|Säugetiere
Pferd|Säugetiere
Nashorn|Säugetiere
Nilpferd|Säugetiere
Zebra|Säugetiere
Gorilla|Säugetiere
Seehund|Säugetiere
Eisbär|Säugetiere
Pinguin|Vögel
Strauß|Vögel
Steinadler|Vögel
Schleiereule|Vögel
Weißstorch|Vögel
Buntspecht|Vögel
Papagei|Vögel
Kolibri|Vögel
Flamingo|Vögel
Pelikan|Vögel
Albatros|Vögel
Kiwi|Vögel
Höckerschwan|Vögel
Pfau|Vögel
Kuckuck|Vögel
Rabe|Vögel
Möwe|Vögel
Wanderfalke|Vögel
Krokodil|Reptilien
Schildkröte|Reptilien
Eidechse|Reptilien
Chamäleon|Reptilien
Gecko|Reptilien
Kobra|Reptilien
Python|Reptilien
Leguan|Reptilien
Komodowaran|Reptilien
Frosch|Amphibien
Kröte|Amphibien
Feuersalamander|Amphibien
Molch|Amphibien
Axolotl|Amphibien
Weißer Hai|Fische
Forelle|Fische
Lachs|Fische
Thunfisch|Fische
Karpfen|Fische
Hecht|Fische
Seepferdchen|Fische
Aal|Fische
Goldfisch|Fische
Rochen|Fische
Honigbiene|Insekten
Ameise|Insekten
Admiral (Schmetterling)|Insekten
Marienkäfer|Insekten
Libelle|Insekten
Heuschrecke|Insekten
Stubenfliege|Insekten
Wespe|Insekten
Grille|Insekten
Floh|Insekten
Kreuzspinne|Spinnentiere
Skorpion|Spinnentiere
Zecke|Spinnentiere
Taschenkrebs|Krebstiere
Hummer|Krebstiere
Garnele|Krebstiere
Weinbergschnecke|Weichtiere
Tintenfisch|Weichtiere
Miesmuschel|Weichtiere
Krake|Weichtiere
`);
const KL=[...new Set(TK.map(r=>r[1]))];
TK.forEach(([t,k])=>add(W,`Zu welcher Tiergruppe gehört ${t.startsWith('Admiral')?'der Admiral':'das Tier '+t}?`.replace('das Tier Admiral (Schmetterling)','der Admiral'),k,ds(KL,k),'tk:'+t));
const JT=T(`
Katze|Kätzchen
Hund|Welpe
Pferd|Fohlen
Kuh|Kalb
Schaf|Lamm
Ziege|Zicklein
Schwein|Ferkel
Huhn|Küken
Gans|Gössel
Hase|Häschen
Reh|Kitz
Wildschwein|Frischling
Frosch|Kaulquappe
Känguru|Joey
Esel|Fohlen
Hirsch|Kalb
Elefant|Kalb
`);
const JN=[...new Set(JT.map(r=>r[1]))];
JT.forEach(([t,j])=>add(W,`Wie heißt das Junge beim Tier ${t}?`,j,ds(JN,j),'jt:'+t));

/* Körper & Gesundheit */
MQ(W,`
Welches Organ pumpt das Blut durch den Körper?|Herz|Leber|Niere|Lunge
Welches Organ filtert das Blut und bildet Urin?|Niere|Leber|Milz|Magen
Welches Organ produziert die Gallenflüssigkeit?|Leber|Bauchspeicheldrüse|Milz|Niere
Welches Hormon senkt den Blutzuckerspiegel?|Insulin|Adrenalin|Östrogen|Cortisol
Welches Vitamin bildet die Haut unter Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A|Vitamin B12
Welches Vitamin steckt besonders reichlich in Zitrusfrüchten?|Vitamin C|Vitamin D|Vitamin K|Vitamin B1
Wie viele Zähne hat ein erwachsener Mensch mit Weisheitszähnen?|32|28|30|36
Wie viele Milchzähne hat ein Kind?|20|16|24|28
Wie heißt der längste Knochen des Menschen?|Oberschenkelknochen|Schienbein|Oberarmknochen|Wadenbein
Wie heißt der kleinste Knochen des Menschen?|Steigbügel|Hammer|Amboss|Speiche
Wie viele Kammern hat das menschliche Herz?|4|2|3|6
Wie heißen Blutgefäße, die das Blut vom Herzen wegführen?|Arterien|Venen|Kapillaren|Lymphbahnen
Welche Blutgruppe gilt als Universalspender für Erythrozyten?|0 negativ|AB positiv|A positiv|B negativ
Welches Organ ist für den Gasaustausch beim Atmen zuständig?|Lunge|Herz|Magen|Leber
Welcher Muskel trennt Brust- und Bauchraum?|Zwerchfell|Bizeps|Trapezmuskel|Gesäßmuskel
Welcher ist der größte Muskel des menschlichen Körpers?|Großer Gesäßmuskel|Bizeps|Trizeps|Zwerchfell
Wie viele Halswirbel hat der Mensch?|7|5|9|12
Wie viele Rippenpaare hat ein Mensch normalerweise?|12|10|14|8
Welche Blutzellen transportieren Sauerstoff?|Rote Blutkörperchen|Weiße Blutkörperchen|Blutplättchen|Lymphozyten
Welche Blutzellen bekämpfen Krankheitserreger?|Weiße Blutkörperchen|Rote Blutkörperchen|Blutplättchen|Hämoglobin
Welcher Farbstoff schützt die Haut vor UV-Strahlung?|Melanin|Keratin|Kollagen|Hämoglobin
Welches Organ bildet Insulin?|Bauchspeicheldrüse|Leber|Milz|Schilddrüse
Welche Drüse am Hals reguliert den Stoffwechsel?|Schilddrüse|Bauchspeicheldrüse|Hirnanhangdrüse|Nebenniere
Welcher Teil des Auges regelt durch seine Größe den Lichteinfall?|Iris|Hornhaut|Netzhaut|Glaskörper
Wie viele Chromosomen hat der Mensch normalerweise?|46|23|44|48
Wie heißt der Fachbegriff für die Zuckerkrankheit?|Diabetes mellitus|Anämie|Asthma|Arthritis
Wie viel Prozent des Körpers eines Erwachsenen bestehen etwa aus Wasser?|60 Prozent|30 Prozent|45 Prozent|85 Prozent
Welche Körpertemperatur ist beim gesunden Menschen normal?|37 °C|35 °C|39 °C|33 °C
Was ist kein klassischer Sinn des Menschen?|Intuition|Sehen|Hören|Tasten
Wie heißt der Knochen im Oberarm?|Oberarmknochen (Humerus)|Speiche|Elle|Schlüsselbein
Wie heißt die Schutzschicht der Zähne?|Zahnschmelz|Dentin|Zement|Pulpa
`,'koerper:');

/* Mythologie */
const GG=T(`
Zeus|Jupiter|Göttervater und Herr des Himmels
Hera|Juno|Ehe und Familie
Poseidon|Neptun|Meer und Erdbeben
Hades|Pluto|Unterwelt
Athene|Minerva|Weisheit und Kriegskunst
Apollon|Apollo|Licht, Musik und Weissagung
Artemis|Diana|Jagd und Mond
Ares|Mars|Krieg
Aphrodite|Venus|Liebe und Schönheit
Hermes|Merkur|Götterbote und Handel
Hephaistos|Vulkan|Schmiedekunst und Feuer
Demeter|Ceres|Ernte und Fruchtbarkeit
Dionysos|Bacchus|Wein und Rausch
`);
GG.forEach(([g,r,b])=>{
 add(W,`Wie heißt der griechische Gott bzw. die Göttin ${g} bei den Römern?`,r,ds(GG.map(x=>x[1]),r),'myth:'+g);
 add(W,`Welcher griechischen Gottheit entspricht der römische Gott bzw. die Göttin ${r}?`,g,ds(GG.map(x=>x[0]),g),'myth:'+g);
 add(W,`Wofür ist ${g} in der griechischen Mythologie zuständig?`,b,ds(GG.map(x=>x[2]),b),'myth:'+g);
});
MQ(W,`
Wie heißt der Hammer des Gottes Thor?|Mjölnir|Gungnir|Excalibur|Durendal
Wie heißt der Göttervater in der nordischen Mythologie?|Odin|Thor|Loki|Baldur
Wie heißt die Heimat der nordischen Götter?|Asgard|Midgard|Walhalla|Jotunheim
Welches Fabelwesen hat den Körper eines Löwen und den Kopf eines Menschen?|Sphinx|Greif|Chimäre|Minotaurus
Wie heißt das Fabelwesen mit Stierkopf im Labyrinth von Kreta?|Minotaurus|Zyklop|Zentaur|Hydra
Wie heißt der geflügelte Helfer des Helden Bellerophon?|Pegasus|Hydra|Zerberus|Phönix
Wie viele Köpfe hat der Höllenhund Kerberos?|3|2|5|7
Wie heißt der Held, der zwölf Aufgaben erfüllen musste?|Herakles|Odysseus|Achilles|Perseus
Wie heißt der Held der Ilias, der nur an der Ferse verwundbar war?|Achilles|Hektor|Odysseus|Paris
Wie heißt die Insel der Zauberin Kirke, die Odysseus aufsuchte?|Aiaia|Ithaka|Delos|Naxos
Wie hieß das Holzpferd, mit dem Troja erobert wurde?|Trojanisches Pferd|Pegasus|Argo|Bucephalus
Wie heißt der Fährmann, der die Toten über den Fluss Styx bringt?|Charon|Hermes|Hades|Orpheus
Wie heißt die Göttin des Sieges mit Flügeln?|Nike|Hera|Iris|Eos
`,'myth2:');

/* Sprichwörter: Anfang|Ende */
const SP=T(`
Wer andern eine Grube gräbt,|fällt selbst hinein
Morgenstund hat|Gold im Mund
Ohne Fleiß|kein Preis
Aller Anfang|ist schwer
Übung macht|den Meister
Es ist nicht alles Gold,|was glänzt
Wo gehobelt wird,|da fallen Späne
Der Apfel fällt nicht weit|vom Stamm
Was du heute kannst besorgen,|das verschiebe nicht auf morgen
Wer zuletzt lacht,|lacht am besten
Lügen haben|kurze Beine
Reden ist Silber,|Schweigen ist Gold
Kleinvieh macht auch|Mist
Ein blindes Huhn|findet auch mal ein Korn
Der Klügere|gibt nach
Alle Wege führen|nach Rom
Gelegenheit macht|Diebe
Wer rastet,|der rostet
Eine Hand wäscht|die andere
Hunde, die bellen,|beißen nicht
Wer den Pfennig nicht ehrt,|ist des Talers nicht wert
Wie man in den Wald hineinruft,|so schallt es heraus
Der frühe Vogel|fängt den Wurm
Nach dem Regen|scheint die Sonne
Ende gut,|alles gut
Man soll den Tag nicht|vor dem Abend loben
Jeder ist seines Glückes|Schmied
Steter Tropfen|höhlt den Stein
Wer wagt,|gewinnt
Not macht|erfinderisch
Gut Ding|will Weile haben
Viele Köche|verderben den Brei
Wer im Glashaus sitzt,|sollte nicht mit Steinen werfen
Einem geschenkten Gaul|schaut man nicht ins Maul
Vorsicht ist|die Mutter der Porzellankiste
In der Kürze|liegt die Würze
Die Hoffnung|stirbt zuletzt
Zeit ist|Geld
Liebe geht|durch den Magen
Der Teufel|steckt im Detail
Eigenlob|stinkt
Was Hänschen nicht lernt,|lernt Hans nimmermehr
Mit Speck|fängt man Mäuse
Wer die Wahl hat,|hat die Qual
Es ist noch kein Meister|vom Himmel gefallen
Besser spät|als nie
Kommt Zeit,|kommt Rat
Ein Unglück|kommt selten allein
Das Auge isst|mit
Verbotene Früchte|schmecken am besten
Neue Besen|kehren gut
Schuster, bleib|bei deinen Leisten
Wer schön sein will,|muss leiden
Aus den Augen,|aus dem Sinn
Gleich und gleich|gesellt sich gern
Gegensätze|ziehen sich an
Probieren geht|über Studieren
Stille Wasser|sind tief
Was sich liebt,|das neckt sich
Auf Regen|folgt Sonnenschein
`);
const SPE=SP.map(r=>r[1]);
SP.forEach(([a,e])=>add(W,`Vervollständige das Sprichwort: „${a} …“`,e,ds(SPE,e),'sp:'+a));

/* Sport: Fußball-WM, EM, Olympia */
const WM=T(`
1930|Uruguay
1934|Italien
1938|Italien
1950|Uruguay
1954|Deutschland
1958|Brasilien
1962|Brasilien
1966|England
1970|Brasilien
1974|Deutschland
1978|Argentinien
1982|Italien
1986|Argentinien
1990|Deutschland
1994|Brasilien
1998|Frankreich
2002|Brasilien
2006|Italien
2010|Spanien
2014|Deutschland
2018|Frankreich
2022|Argentinien
`);
const WMT=['Brasilien','Deutschland','Italien','Argentinien','Frankreich','England','Spanien','Uruguay','Niederlande'];
WM.forEach(([y,t])=>add(W,`Wer wurde ${y} Fußball-Weltmeister?`,t,ds(WMT,t),'wm:'+y));
const EM=T(`
1972|Deutschland
1976|Tschechoslowakei
1980|Deutschland
1984|Frankreich
1988|Niederlande
1992|Dänemark
1996|Deutschland
2000|Frankreich
2004|Griechenland
2008|Spanien
2012|Spanien
2016|Portugal
2021|Italien
2024|Spanien
`);
const EMT=['Deutschland','Frankreich','Spanien','Italien','Niederlande','Portugal','Griechenland','Dänemark','England','Tschechoslowakei'];
EM.forEach(([y,t])=>add(W,`Wer wurde ${y} Fußball-Europameister?`,t,ds(EMT,t),'em:'+y));
const OS=T(`
1896|Athen
1900|Paris
1904|St. Louis
1908|London
1912|Stockholm
1920|Antwerpen
1924|Paris
1928|Amsterdam
1932|Los Angeles
1936|Berlin
1948|London
1952|Helsinki
1956|Melbourne
1960|Rom
1964|Tokio
1968|Mexiko-Stadt
1972|München
1976|Montreal
1980|Moskau
1984|Los Angeles
1988|Seoul
1992|Barcelona
1996|Atlanta
2000|Sydney
2004|Athen
2008|Peking
2012|London
2016|Rio de Janeiro
2020|Tokio
2024|Paris
`);
const OSC=[...new Set(OS.map(r=>r[1]))];
OS.forEach(([y,c])=>add(W,`In welcher Stadt fanden ${y} die Olympischen Sommerspiele statt?`,c,ds(OSC,c),'os:'+y));
const OW=T(`
1964|Innsbruck
1968|Grenoble
1972|Sapporo
1976|Innsbruck
1980|Lake Placid
1984|Sarajevo
1988|Calgary
1992|Albertville
1994|Lillehammer
1998|Nagano
2002|Salt Lake City
2006|Turin
2010|Vancouver
2014|Sotschi
2018|Pyeongchang
2022|Peking
`);
const OWC=OW.map(r=>r[1]);
OW.forEach(([y,c])=>add(W,`In welcher Stadt fanden ${y} die Olympischen Winterspiele statt?`,c,ds([...new Set([...OWC,'Oslo','Garmisch-Partenkirchen','St. Moritz','Cortina d\'Ampezzo'])],c),'ow:'+y));

/* Sportler -> Sportart */
const SPT=T(`
Michael Schumacher|Formel 1
Sebastian Vettel|Formel 1
Lewis Hamilton|Formel 1
Max Verstappen|Formel 1
Niki Lauda|Formel 1
Ayrton Senna|Formel 1
Boris Becker|Tennis
Steffi Graf|Tennis
Roger Federer|Tennis
Rafael Nadal|Tennis
Serena Williams|Tennis
Novak Djokovic|Tennis
Alexander Zverev|Tennis
Usain Bolt|Leichtathletik
Carl Lewis|Leichtathletik
Jesse Owens|Leichtathletik
Michael Phelps|Schwimmen
Franziska van Almsick|Schwimmen
Muhammad Ali|Boxen
Wladimir Klitschko|Boxen
Michael Jordan|Basketball
Dirk Nowitzki|Basketball
LeBron James|Basketball
Tiger Woods|Golf
Bernhard Langer|Golf
Magdalena Neuner|Biathlon
Laura Dahlmeier|Biathlon
Felix Neureuther|Ski alpin
Lindsey Vonn|Ski alpin
Maria Höfl-Riesch|Ski alpin
Jan Ullrich|Radsport
Eddy Merckx|Radsport
Sven Hannawald|Skispringen
Martin Schmitt|Skispringen
Lionel Messi|Fußball
Cristiano Ronaldo|Fußball
Pelé|Fußball
Franz Beckenbauer|Fußball
Diego Maradona|Fußball
Manuel Neuer|Fußball
Miroslav Klose|Fußball
Simone Biles|Turnen
Katarina Witt|Eiskunstlauf
Valentino Rossi|Motorradrennen
Tom Brady|American Football
Wayne Gretzky|Eishockey
Tony Hawk|Skateboard
Kelly Slater|Surfen
Pete Sampras|Tennis
Andre Agassi|Tennis
`);
const SPA=[...new Set(SPT.map(r=>r[1]))];
SPT.forEach(([n,a])=>add(W,`In welcher Sportart wurde ${n} berühmt?`,a,ds(SPA,a),'sportler:'+n));

/* Fußballclubs -> Stadt */
const FC=T(`
FC Bayern München|München
Borussia Dortmund|Dortmund
FC Schalke 04|Gelsenkirchen
Werder Bremen|Bremen
Hamburger SV|Hamburg
VfB Stuttgart|Stuttgart
Eintracht Frankfurt|Frankfurt am Main
Borussia Mönchengladbach|Mönchengladbach
Bayer 04 Leverkusen|Leverkusen
1. FC Köln|Köln
VfL Wolfsburg|Wolfsburg
Hannover 96|Hannover
1. FC Nürnberg|Nürnberg
Hertha BSC|Berlin
RB Leipzig|Leipzig
SC Freiburg|Freiburg im Breisgau
1. FSV Mainz 05|Mainz
FC Augsburg|Augsburg
1. FC Kaiserslautern|Kaiserslautern
Fortuna Düsseldorf|Düsseldorf
Karlsruher SC|Karlsruhe
Arminia Bielefeld|Bielefeld
VfL Bochum|Bochum
Dynamo Dresden|Dresden
Hansa Rostock|Rostock
Holstein Kiel|Kiel
Real Madrid|Madrid
FC Barcelona|Barcelona
Juventus|Turin
AC Mailand|Mailand
AS Rom|Rom
FC Liverpool|Liverpool
Manchester United|Manchester
FC Arsenal|London
Ajax|Amsterdam
Benfica|Lissabon
FC Porto|Porto
Celtic|Glasgow
Paris Saint-Germain|Paris
Olympique Marseille|Marseille
Galatasaray|Istanbul
Boca Juniors|Buenos Aires
FC Basel|Basel
Rapid Wien|Wien
Red Bull Salzburg|Salzburg
`);
const FCC=[...new Set(FC.map(r=>r[1]))];
FC.forEach(([c,s])=>add(W,`In welcher Stadt ist der Fußballclub ${c} zu Hause?`,s,ds(FCC,s),'fc:'+c));

MQ(W,`
Wie viele Spieler hat eine Fußballmannschaft gleichzeitig auf dem Feld?|11|9|10|12
Wie viele Spieler hat ein Basketballteam gleichzeitig auf dem Feld?|5|6|7|4
Wie viele Spieler hat ein Volleyballteam gleichzeitig auf dem Feld?|6|5|7|8
Wie viele Spieler hat ein Eishockeyteam inklusive Torhüter auf dem Eis?|6|5|7|8
Wie viele Spieler hat ein Rugby-Union-Team auf dem Feld?|15|11|13|9
Wie viele Spieler hat ein Baseballteam in der Verteidigung auf dem Feld?|9|7|11|8
Wie lang ist ein Marathonlauf?|42,195 Kilometer|40 Kilometer|45 Kilometer|50 Kilometer
Wie viele Ringe hat die olympische Flagge?|5|4|6|7
Wie viele Felder hat ein Schachbrett?|64|81|100|49
Welche Schachfigur darf springen?|Springer|Läufer|Turm|Dame
Wie viele Punkte gibt es im Fußball für einen Sieg?|3|2|1|4
Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?|Gelb|Grün|Rot|Weiß
Wie nennt man drei Tore eines Spielers in einem Spiel?|Hattrick|Doppelpack|Triple|Dreier
Wie heißt im Golf ein Schlag unter Par?|Birdie|Bogey|Eagle|Albatros
Wie nennt man im Golf zwei Schläge unter Par?|Eagle|Birdie|Bogey|Par
Wie heißt der Stand 40:40 im Tennis?|Einstand|Vorteil|Satzball|Break
Auf welchem Belag werden die French Open gespielt?|Sand|Rasen|Hartplatz|Teppich
Auf welchem Belag wird Wimbledon gespielt?|Rasen|Sand|Hartplatz|Teppich
Welches Turnier gehört nicht zu den vier Grand-Slam-Turnieren im Tennis?|ATP Finals|Wimbledon|US Open|Australian Open
Wie viele Punkte bringt ein Touchdown im American Football (ohne Zusatzpunkt)?|6|7|3|5
Wie viele Punkte bringt ein Korb jenseits der Dreierlinie im Basketball?|3|2|4|1
Wie lange dauert ein reguläres Handballspiel?|60 Minuten|90 Minuten|80 Minuten|45 Minuten
Wie lange dauert ein Eishockeyspiel netto?|60 Minuten|40 Minuten|90 Minuten|45 Minuten
Wie heißt die Trophäe der Champions League umgangssprachlich?|Henkelpott|Salatschüssel|Meisterteller|Silberlorbeer
Wie heißt die Meisterschale der Fußball-Bundesliga umgangssprachlich?|Salatschüssel|Henkelpott|Goldener Schuh|Becher
Wie viele Mannschaften spielen in der Fußball-Bundesliga?|18|16|20|22
Aus wie vielen Spielern besteht ein Staffelteam im 4x100-Meter-Lauf?|4|3|5|6
Welche Sportart wird mit Schläger und Federball gespielt?|Badminton|Squash|Tennis|Tischtennis
Wie nennt man die Disziplin aus Schwimmen, Radfahren und Laufen?|Triathlon|Biathlon|Pentathlon|Zehnkampf
Aus wie vielen Disziplinen besteht ein Zehnkampf?|10|8|12|7
In welcher Stadt befindet sich das Wimbledon-Turnier?|London|Manchester|Paris|Melbourne
Wie heißt der höchste Titel im Schach?|Großmeister|Meister|Champion|Kapitän
Wie viele Runden dauert ein Profi-Boxkampf um einen WM-Titel maximal?|12|10|15|8
Wie viele Punkte hat die höchste Wurfzahl mit drei Darts?|180|150|200|120
Wie heißt der Sprung beim Eiskunstlauf mit drei Umdrehungen und Landung auf dem Gegenfuß?|Dreifacher Axel|Rittberger|Salchow|Lutz
`,'sport:');

/* Film: Titel|Regie */
AW(W,`
Der Pate|Francis Ford Coppola
Pulp Fiction|Quentin Tarantino
Kill Bill|Quentin Tarantino
Jurassic Park|Steven Spielberg
E.T. – Der Außerirdische|Steven Spielberg
Der weiße Hai|Steven Spielberg
Schindlers Liste|Steven Spielberg
Der Soldat James Ryan|Steven Spielberg
Titanic|James Cameron
Avatar|James Cameron
Terminator|James Cameron
Der Herr der Ringe: Die Gefährten|Peter Jackson
Inception|Christopher Nolan
The Dark Knight|Christopher Nolan
Interstellar|Christopher Nolan
Oppenheimer|Christopher Nolan
Psycho|Alfred Hitchcock
Die Vögel|Alfred Hitchcock
Das Fenster zum Hof|Alfred Hitchcock
Metropolis|Fritz Lang
M – Eine Stadt sucht einen Mörder|Fritz Lang
Nosferatu|Friedrich Wilhelm Murnau
Casablanca|Michael Curtiz
Citizen Kane|Orson Welles
Vom Winde verweht|Victor Fleming
Taxi Driver|Martin Scorsese
GoodFellas|Martin Scorsese
The Wolf of Wall Street|Martin Scorsese
Shining|Stanley Kubrick
2001: Odyssee im Weltraum|Stanley Kubrick
Uhrwerk Orange|Stanley Kubrick
Das Leben der Anderen|Florian Henckel von Donnersmarck
Lola rennt|Tom Tykwer
Good Bye, Lenin!|Wolfgang Becker
Das Boot (Film)|Wolfgang Petersen
Der Schuh des Manitu|Michael Herbig
Fack ju Göhte|Bora Dağtekin
Der Untergang|Oliver Hirschbiegel
Gegen die Wand|Fatih Akin
Star Wars: Eine neue Hoffnung|George Lucas
Zurück in die Zukunft|Robert Zemeckis
Forrest Gump|Robert Zemeckis
Matrix|Die Wachowskis
Fight Club|David Fincher
Das Schweigen der Lämmer|Jonathan Demme
Blade Runner|Ridley Scott
Alien|Ridley Scott
Gladiator|Ridley Scott
Braveheart|Mel Gibson
Pans Labyrinth|Guillermo del Toro
Die fabelhafte Welt der Amélie|Jean-Pierre Jeunet
Ghostbusters|Ivan Reitman
Edward mit den Scherenhänden|Tim Burton
La Dolce Vita|Federico Fellini
Das Leben ist schön|Roberto Benigni
Cinema Paradiso|Giuseppe Tornatore
Parasite|Bong Joon-ho
Chihiros Reise ins Zauberland|Hayao Miyazaki
Mein Nachbar Totoro|Hayao Miyazaki
Prinzessin Mononoke|Hayao Miyazaki
`,w=>`Wer führte Regie bei dem Film „${w}“?`,a=>`Welchen Film drehte ${a}?`);

/* Abkürzungen: Kürzel|Bedeutung */
const AB=T(`
CPU|Central Processing Unit
RAM|Random Access Memory
USB|Universal Serial Bus
HTML|Hypertext Markup Language
WLAN|Wireless Local Area Network
GPS|Global Positioning System
PDF|Portable Document Format
LED|Light Emitting Diode
DVD|Digital Versatile Disc
URL|Uniform Resource Locator
SMS|Short Message Service
PIN|Persönliche Identifikationsnummer
GPU|Graphics Processing Unit
SSD|Solid State Drive
HDMI|High Definition Multimedia Interface
VPN|Virtual Private Network
KI|Künstliche Intelligenz
DSL|Digital Subscriber Line
NFC|Near Field Communication
ISBN|Internationale Standardbuchnummer
IBAN|International Bank Account Number
NATO|North Atlantic Treaty Organization
UNO|United Nations Organization
WHO|World Health Organization
FIFA|Fédération Internationale de Football Association
UEFA|Union of European Football Associations
NASA|National Aeronautics and Space Administration
BMW|Bayerische Motoren Werke
ADAC|Allgemeiner Deutscher Automobil-Club
TÜV|Technischer Überwachungsverein
ZDF|Zweites Deutsches Fernsehen
DFB|Deutscher Fußball-Bund
SPD|Sozialdemokratische Partei Deutschlands
CDU|Christlich Demokratische Union
GmbH|Gesellschaft mit beschränkter Haftung
AG|Aktiengesellschaft
MwSt|Mehrwertsteuer
Pkw|Personenkraftwagen
Lkw|Lastkraftwagen
ICE|Intercity-Express
DNA|Desoxyribonukleinsäure
UV|Ultraviolett
usw.|und so weiter
z. B.|zum Beispiel
ca.|circa
`);
const ABB=AB.map(r=>r[1]);
AB.forEach(([k,b])=>add(W,`Wofür steht die Abkürzung ${k}?`,b,ds(ABB,b),'ab:'+k));

/* Firmen -> Hauptsitz */
const FI=T(`
Volkswagen|Wolfsburg
BMW|München
Mercedes-Benz|Stuttgart
Audi|Ingolstadt
Porsche|Stuttgart
Siemens|München
Adidas|Herzogenaurach
SAP|Walldorf
Deutsche Bank|Frankfurt am Main
Haribo|Bonn
Beiersdorf|Hamburg
Henkel|Düsseldorf
BASF|Ludwigshafen
Bayer|Leverkusen
Miele|Gütersloh
Playmobil|Zirndorf
Lego|Billund
IKEA|Älmhult
Nokia|Espoo
Nestlé|Vevey
Rolex|Genf
Spotify|Stockholm
Apple|Cupertino
Microsoft|Redmond
Amazon|Seattle
Nike|Beaverton
Coca-Cola|Atlanta
Walt Disney|Burbank
Netflix|Los Gatos
Sony|Tokio
Ferrari|Maranello
Fiat|Turin
Barilla|Parma
Gucci|Florenz
Prada|Mailand
`);
const FIC=[...new Set(FI.map(r=>r[1]))];
FI.forEach(([f,c])=>add(W,`In welcher Stadt hat das Unternehmen ${f} seinen Hauptsitz?`,c,ds(FIC,c),'firma:'+f));

/* Astronomie */
['Merkur','Venus','Erde','Mars','Jupiter','Saturn','Uranus','Neptun'].forEach((p,i,a)=>add(W,`Der wievielte Planet von der Sonne aus ist ${p}?`,`${i+1}.`,ds(a.map((_,k)=>`${k+1}.`),`${i+1}.`),'pl:'+p));
MQ(W,`
Welcher Planet wird „der Rote Planet“ genannt?|Mars|Venus|Jupiter|Merkur
Welcher ist der größte Planet unseres Sonnensystems?|Jupiter|Saturn|Neptun|Uranus
Welcher Planet ist für seine auffälligen Ringe bekannt?|Saturn|Mars|Venus|Merkur
Welcher Planet ist der heißeste im Sonnensystem?|Venus|Merkur|Mars|Jupiter
Welcher ist der kleinste Planet unseres Sonnensystems?|Merkur|Mars|Venus|Pluto
Welcher Planet ist der sonnenfernste?|Neptun|Uranus|Saturn|Jupiter
Welcher Planet rotiert fast „auf der Seite“?|Uranus|Neptun|Mars|Venus
Wie heißt der größte Mond des Saturn?|Titan|Europa|Io|Ganymed
Wie heißt der größte Mond des Jupiter?|Ganymed|Titan|Triton|Europa
Wie heißen die beiden Monde des Mars?|Phobos und Deimos|Io und Europa|Titan und Rhea|Triton und Nereid
Wie heißt unsere Galaxie?|Milchstraße|Andromeda|Sombrero-Galaxie|Whirlpool-Galaxie
Welcher Stern steht der Erde nach der Sonne am nächsten?|Proxima Centauri|Sirius|Polarstern|Wega
Wie heißt der hellste Stern am Nachthimmel?|Sirius|Polarstern|Beteigeuze|Wega
In welchem Sternbild liegt der Polarstern?|Kleiner Bär|Großer Bär|Orion|Kassiopeia
Welches Sternbild hat drei Gürtelsterne und heißt wie ein Jäger?|Orion|Löwe|Skorpion|Schütze
Wie nennt man ein sehr dichtes Objekt, aus dem kein Licht entkommt?|Schwarzes Loch|Pulsar|Komet|Asteroid
Wie nennt man Himmelskörper mit leuchtendem Schweif?|Komet|Asteroid|Meteor|Satellit
Wie heißt der Vorgang, wenn der Mond zwischen Sonne und Erde steht?|Sonnenfinsternis|Mondfinsternis|Sonnenwende|Neumond-Phase
Wie lange braucht der Mond für einen Umlauf um die Erde (etwa)?|27 Tage|7 Tage|60 Tage|365 Tage
Wie lange braucht die Erde für einen Umlauf um die Sonne?|365 Tage|30 Tage|180 Tage|730 Tage
Wie heißt das erste künstliche Weltraumteleskop mit Namen eines Astronomen aus den USA?|Hubble|Kepler|James Webb|Planck
Wie heißt die Internationale Raumstation mit Kürzel?|ISS|ESA|NASA|GPS
Wie heißt die Rakete der ersten Mondlandung?|Saturn V|Ariane 5|Falcon 9|Sojus
Welches Gas bildet den Hauptbestandteil der Sonne?|Wasserstoff|Sauerstoff|Helium allein|Stickstoff
Wie heißt der Zwergplanet, der bis 2006 als neunter Planet galt?|Pluto|Ceres|Eris|Haumea
`,'astro:');
const SZ=T(`
1. April|Widder
25. März|Widder
25. April|Stier
15. Mai|Stier
25. Mai|Zwillinge
10. Juni|Zwillinge
25. Juni|Krebs
10. Juli|Krebs
28. Juli|Löwe
15. August|Löwe
28. August|Jungfrau
10. September|Jungfrau
28. September|Waage
15. Oktober|Waage
28. Oktober|Skorpion
15. November|Skorpion
25. November|Schütze
15. Dezember|Schütze
28. Dezember|Steinbock
10. Januar|Steinbock
25. Januar|Wassermann
10. Februar|Wassermann
25. Februar|Fische
10. März|Fische
`);
const SZN=['Widder','Stier','Zwillinge','Krebs','Löwe','Jungfrau','Waage','Skorpion','Schütze','Steinbock','Wassermann','Fische'];
SZ.forEach(([d,z])=>add(W,`Welches Sternzeichen hat, wer am ${d} Geburtstag hat?`,z,ds(SZN,z),'sz:'+d));

/* Einheiten & Naturwissenschaft */
const EH=T(`
die elektrische Spannung|Volt
die elektrische Stromstärke|Ampere
der elektrische Widerstand|Ohm
die Leistung|Watt
die Energie|Joule
die Kraft|Newton
der Druck|Pascal
die Frequenz|Hertz
die thermodynamische Temperatur|Kelvin
die Lichtstärke|Candela
die Stoffmenge|Mol
die Radioaktivität|Becquerel
die Lautstärke|Dezibel
die elektrische Kapazität|Farad
die magnetische Flussdichte|Tesla
die Datenmenge|Byte
der Winkel|Grad
die Masse|Kilogramm
`);
const EHU=EH.map(r=>r[1]);
EH.forEach(([g,e])=>add(W,`In welcher Einheit wird ${g} gemessen?`,e,ds(EHU,e),'einheit:'+g));
const VS=T(`
Kilo|Tausend
Mega|Million
Giga|Milliarde
Tera|Billion
Milli|Tausendstel
Mikro|Millionstel
Zenti|Hundertstel
Dezi|Zehntel
Hekto|Hundert
`);
const VSB=VS.map(r=>r[1]);
VS.forEach(([p,b])=>add(W,`Was bedeutet die Vorsilbe „${p}“ bei Maßeinheiten?`,b,ds(VSB,b),'vs:'+p));
MQ(W,`
Bei wie viel Grad Celsius siedet Wasser auf Meereshöhe?|100 °C|90 °C|110 °C|80 °C
Bei wie viel Grad Celsius gefriert Wasser?|0 °C|-10 °C|4 °C|10 °C
Wie schnell ist das Licht ungefähr?|300.000 km pro Sekunde|30.000 km pro Sekunde|3 Millionen km pro Sekunde|1.000 km pro Sekunde
Wie lautet die chemische Formel von Wasser?|H₂O|CO₂|O₂|NaCl
Wie lautet die chemische Formel von Kochsalz?|NaCl|KCl|CaCO₃|H₂SO₄
Wie lautet die chemische Formel von Kohlenstoffdioxid?|CO₂|CO|O₃|CH₄
Woraus besteht Luft hauptsächlich?|Stickstoff|Sauerstoff|Kohlenstoffdioxid|Wasserstoff
Wie hoch ist der Sauerstoffanteil der Luft ungefähr?|21 Prozent|50 Prozent|10 Prozent|78 Prozent
Welchen pH-Wert hat reines Wasser?|7|0|10|14
Woraus besteht ein Diamant?|Kohlenstoff|Silizium|Quarz|Glas
Wie heißt die Wissenschaft von den Tieren?|Zoologie|Botanik|Geologie|Ökologie
Wie heißt die Wissenschaft von den Pflanzen?|Botanik|Zoologie|Geologie|Astronomie
Wie heißt die Wissenschaft von den Gesteinen und der Erde?|Geologie|Biologie|Meteorologie|Archäologie
Wie heißt die Lehre vom Wetter?|Meteorologie|Geologie|Kartografie|Astrologie
Wie viele Grad hat ein Vollkreis?|360|180|90|400
Wie groß ist die Winkelsumme im Dreieck?|180 Grad|360 Grad|90 Grad|270 Grad
Wie heißt ein Dreieck mit drei gleich langen Seiten?|Gleichseitiges Dreieck|Rechtwinkliges Dreieck|Gleichschenkliges Dreieck|Stumpfwinkliges Dreieck
Wie viele Ecken hat ein Würfel?|8|6|12|4
Wie viele Kanten hat ein Würfel?|12|8|6|10
Wie viele Seiten hat ein Sechseck?|6|5|7|8
Welchen Wert hat die Kreiszahl Pi ungefähr?|3,14|2,71|1,62|3,41
Wie heißt die Beschleunigung durch die Erdanziehung ungefähr?|9,81 m/s²|1,62 m/s²|3,71 m/s²|24,8 m/s²
Welches Metall ist bei Raumtemperatur flüssig?|Quecksilber|Blei|Zinn|Aluminium
Welches ist das häufigste Metall der Erdkruste?|Aluminium|Eisen|Kupfer|Gold
Welches Gas lässt Ballons schweben, ist aber ein Edelgas?|Helium|Wasserstoff|Neon|Argon
Welches Gas gilt als Treibhausgas und entsteht bei Verbrennung?|Kohlenstoffdioxid|Sauerstoff|Helium|Stickstoff
Wie nennt man den Übergang von fest zu gasförmig?|Sublimation|Kondensation|Verdampfung|Erstarrung
Wie nennt man den Übergang von gasförmig zu flüssig?|Kondensation|Sublimation|Schmelzen|Verdunstung
Wie heißt die Kraft, die einen Gegenstand zu Boden fallen lässt?|Schwerkraft|Reibung|Magnetismus|Zentrifugalkraft
Welche Farbe hat Chlorophyll?|Grün|Gelb|Rot|Blau
`,'nw:');

/* Mathematik (generiert) */
const roman=n=>{const m=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';m.forEach(([v,r])=>{while(n>=v){s+=r;n-=v}});return s};
[4,9,14,19,24,29,34,39,40,44,49,50,59,64,69,74,79,84,89,90,94,99,110,150,190,400,444,500,900,1000,1066,1492,1789,1914,1999,2024].forEach(n=>{
 add(W,`Welche Zahl entspricht der römischen Zahl ${roman(n)}?`,String(n),ds([-4,-3,-2,-1,1,2,3,4,5,10].map(d=>String(n+d*(n>400?10:1))).filter(x=>+x>0),String(n)),'rom:'+n);
 add(W,`Wie schreibt man ${n} in römischen Zahlen?`,roman(n),ds([-4,-3,-2,-1,1,2,3,4,5,10].map(d=>roman(Math.max(1,n+d*(n>400?10:1)))),roman(n)),'rom:'+n);
});
[4,9,16,25,36,49,64,81,100,121,144,169,196,225,256,289,324,361,400,625,900].forEach(q=>{const r=Math.sqrt(q);add(W,`Was ist die Wurzel aus ${q}?`,String(r),ds([-3,-2,-1,1,2,3,4].map(d=>String(r+d)).filter(x=>+x>0),String(r)),'wurzel:'+q)});
for(let n=11;n<=25;n++)add(W,`Was ist ${n} zum Quadrat?`,String(n*n),ds([-3,-2,-1,1,2,3].map(d=>String(n*n+d*n)),String(n*n)),'sq:'+n);
for(let n=5;n<=16;n++)add(W,`Was ergibt 2 hoch ${n}?`,String(2**n),ds([String(2**(n-1)),String(2**(n+1)),String(2**n+2**(n-2)),String(2**n-2**(n-2)),String(n*n),String(2*n)],String(2**n)),'pot:'+n);
const PR=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97],CO=[21,27,33,39,45,49,51,55,57,63,65,69,75,77,81,85,87,91,93,95,99];
PR.forEach((p,i)=>add(W,'Welche dieser Zahlen ist eine Primzahl?',String(p),sh(CO).slice(0,3).map(String),'prim:'+p));
[[10,'Prozent von',200,20],[25,'Prozent von',80,20],[50,'Prozent von',46,23],[20,'Prozent von',150,30],[75,'Prozent von',120,90],[10,'Prozent von',65,6.5],[5,'Prozent von',200,10],[30,'Prozent von',90,27],[25,'Prozent von',360,90],[15,'Prozent von',200,30],[40,'Prozent von',250,100],[60,'Prozent von',50,30],[20,'Prozent von',45,9],[12,'Prozent von',50,6],[35,'Prozent von',100,35]].forEach(([p,,n,r])=>add(W,`Wie viel sind ${p} Prozent von ${n}?`,String(r).replace('.',','),ds([r*2,r/2,r+10,r-5,r+5,r*1.5].map(x=>String(Math.round(x*10)/10).replace('.',',')),String(r).replace('.',',')),'proz:'+p+':'+n));
for(let a=12;a<=19;a++)for(let b=13;b<=19;b+=3){if(a!==b)add(W,`Was ist ${a} mal ${b}?`,String(a*b),ds([a*b+a,a*b-b,a*b+10,a*b-10,a*b+b,a*b-a].map(String),String(a*b)),`mal:${a}:${b}`)}
[[2,4,8,16],[3,6,9,12],[1,4,9,16],[1,3,5,7],[5,10,15,20],[1,2,4,8],[2,3,5,7],[1,1,2,3,5],[100,90,80,70],[1,8,27,64],[3,9,27,81],[0,1,1,2,3,5,8],[2,6,18,54],[1,4,16,64],[10,20,40,80],[7,14,21,28],[1,3,6,10],[2,5,8,11]].forEach((sq,i)=>{
 const n=sq.length,nx={0:0}; let next;
 const f=sq.join(',');
 const table={'2,4,8,16':32,'3,6,9,12':15,'1,4,9,16':25,'1,3,5,7':9,'5,10,15,20':25,'1,2,4,8':16,'2,3,5,7':11,'1,1,2,3,5':8,'100,90,80,70':60,'1,8,27,64':125,'3,9,27,81':243,'0,1,1,2,3,5,8':13,'2,6,18,54':162,'1,4,16,64':256,'10,20,40,80':160,'7,14,21,28':35,'1,3,6,10':15,'2,5,8,11':14};
 next=table[f];add(W,`Wie geht die Folge weiter: ${sq.join(', ')}, …?`,String(next),ds([next+1,next-1,next+2,next-2,next*2,next+5,next-5].map(String),String(next)),'folge:'+f);
});

/* Essen & Trinken */
const GE=T(`
Paella|Spanien
Gazpacho|Spanien
Churros|Spanien
Pizza Margherita|Italien
Lasagne|Italien
Risotto|Italien
Tiramisu|Italien
Spaghetti Carbonara|Italien
Sushi|Japan
Ramen|Japan
Tempura|Japan
Miso-Suppe|Japan
Kimchi|Südkorea
Bibimbap|Südkorea
Pad Thai|Thailand
Pho|Vietnam
Peking-Ente|China
Dim Sum|China
Currywurst|Deutschland
Käsespätzle|Deutschland
Sauerbraten|Deutschland
Fondue|Schweiz
Raclette|Schweiz
Rösti|Schweiz
Wiener Schnitzel|Österreich
Sachertorte|Österreich
Kaiserschmarrn|Österreich
Moussaka|Griechenland
Gyros|Griechenland
Tzatziki|Griechenland
Croissant|Frankreich
Ratatouille|Frankreich
Quiche Lorraine|Frankreich
Bouillabaisse|Frankreich
Fish and Chips|Vereinigtes Königreich
Pierogi|Polen
Gulasch|Ungarn
Burrito|Mexiko
Tacos|Mexiko
Guacamole|Mexiko
Poutine|Kanada
Feijoada|Brasilien
Ceviche|Peru
Empanadas|Argentinien
Tandoori-Huhn|Indien
Butter Chicken|Indien
Samosa|Indien
Tajine|Marokko
Köttbullar|Schweden
Smørrebrød|Dänemark
Stroopwafel|Niederlande
Belgische Waffeln|Belgien
Pastel de Nata|Portugal
Baklava|Türkei
`).filter(r=>r[0]!=='Baklava');
const GEL=[...new Set([...GE.map(r=>r[1]),'Türkei','Russland','Griechenland','Indien','Kuba'])];
GE.forEach(([g,l])=>add(W,`Aus welchem Land stammt das Gericht ${g}?`,l,ds(GEL,l),'essen:'+g));
MQ(W,`
Aus welcher Frucht wird Wein gemacht?|Weintrauben|Äpfeln|Pflaumen|Kirschen
Aus welchem Getreide wird traditionell Bier gebraut?|Gerste|Reis|Mais|Hafer
Aus welcher Pflanze wird Tequila hergestellt?|Agave|Kaktus|Zuckerrohr|Mais
Welches Gewürz gehört zu den teuersten der Welt?|Safran|Pfeffer|Zimt|Paprika
Aus welchen Bohnen wird Schokolade gemacht?|Kakaobohnen|Kaffeebohnen|Sojabohnen|Vanilleschoten
Welche Zutat lässt Brotteig aufgehen?|Hefe|Salz|Zucker|Butter
Welcher Kaffee wird mit viel Milchschaum zubereitet?|Cappuccino|Espresso|Ristretto|Lungo
Wie heißt das indische Fladenbrot?|Naan|Pita|Tortilla|Focaccia
Woraus besteht Sauerkraut?|Weißkohl|Rotkohl|Wirsing|Spinat
Welche Nuss ist Hauptbestandteil von Marzipan?|Mandel|Haselnuss|Walnuss|Cashew
Welche Beere gibt Gin sein typisches Aroma?|Wacholder|Himbeere|Brombeere|Johannisbeere
Woraus wird Tofu hergestellt?|Sojabohnen|Linsen|Kichererbsen|Reis
Welches Gemüse ist die Hauptzutat von Guacamole?|Avocado|Gurke|Zucchini|Paprika
Welches Getreide ist die Grundlage von Sushi-Reis?|Reis|Weizen|Hirse|Gerste
Aus welcher Pflanze gewinnt man Zucker hauptsächlich in Deutschland?|Zuckerrübe|Zuckerrohr|Mais|Ahorn
Welches Milchprodukt ist die Basis von Joghurt?|Milch|Sahne|Butter|Quark
Welcher Käse stammt ursprünglich aus der Gegend um Parma?|Parmesan|Gouda|Cheddar|Feta
Aus welcher Milch wird traditioneller Feta hergestellt?|Schaf- und Ziegenmilch|Kuhmilch|Stutenmilch|Büffelmilch
Welche italienische Spezialität besteht aus Mozzarella, Tomate und Basilikum?|Caprese|Bruschetta|Carpaccio|Panzanella
`,'food:');

/* Sprachen: Deutsch|Englisch|Französisch|Spanisch|Italienisch */
const SW=T(`
Danke|Thank you|Merci|Gracias|Grazie
Gern geschehen|You're welcome|De rien|De nada|Prego
Hallo|Hello|Bonjour|Hola|Ciao
Auf Wiedersehen|Goodbye|Au revoir|Adiós|Arrivederci
Ja|Yes|Oui|Sí|Sì
Wasser|Water|Eau|Agua|Acqua
Brot|Bread|Pain|Pan|Pane
Katze|Cat|Chat|Gato|Gatto
Hund|Dog|Chien|Perro|Cane
Haus|House|Maison|Casa|Casa
Buch|Book|Livre|Libro|Libro
Freund|Friend|Ami|Amigo|Amico
Liebe|Love|Amour|Amor|Amore
Gute Nacht|Good night|Bonne nuit|Buenas noches|Buonanotte
Entschuldigung|Sorry|Pardon|Perdón|Scusa
Milch|Milk|Lait|Leche|Latte
Apfel|Apple|Pomme|Manzana|Mela
Sonne|Sun|Soleil|Sol|Sole
Mond|Moon|Lune|Luna|Luna
Stern|Star|Étoile|Estrella|Stella
Rot|Red|Rouge|Rojo|Rosso
Blau|Blue|Bleu|Azul|Blu
Grün|Green|Vert|Verde|Verde
Zwei|Two|Deux|Dos|Due
Drei|Three|Trois|Tres|Tre
Zehn|Ten|Dix|Diez|Dieci
Schule|School|École|Escuela|Scuola
Stadt|City|Ville|Ciudad|Città
Mutter|Mother|Mère|Madre|Madre
Vater|Father|Père|Padre|Padre
Fenster|Window|Fenêtre|Ventana|Finestra
Zug|Train|Train|Tren|Treno
Käse|Cheese|Fromage|Queso|Formaggio
Wein|Wine|Vin|Vino|Vino
Meer|Sea|Mer|Mar|Mare
Berg|Mountain|Montagne|Montaña|Montagna
`);
const LG=['Englisch','Französisch','Spanisch','Italienisch'];
LG.forEach((l,i)=>{const pool=SW.map(r=>r[i+1]);SW.forEach(r=>{const right=r[i+1];if(LG[i]==='Französisch'&&r[0]==='Zug')return;add(W,`Wie sagt man „${r[0]}“ auf ${l}?`,right,ds(pool,right),`wort:${r[0]}:${l}`)})});

/* Politik */
const BK=T(`
1949–1963|Konrad Adenauer
1963–1966|Ludwig Erhard
1966–1969|Kurt Georg Kiesinger
1969–1974|Willy Brandt
1974–1982|Helmut Schmidt
1982–1998|Helmut Kohl
1998–2005|Gerhard Schröder
2005–2021|Angela Merkel
`);
BK.forEach(([z,n])=>add(W,`Wer war von ${z.replace('–',' bis ')} Bundeskanzler(in) der Bundesrepublik Deutschland?`,n,ds(BK.map(r=>r[1]),n),'bk:'+n));
const US=T(`
1789–1797|George Washington
1861–1865|Abraham Lincoln
1901–1909|Theodore Roosevelt
1933–1945|Franklin D. Roosevelt
1945–1953|Harry S. Truman
1953–1961|Dwight D. Eisenhower
1961–1963|John F. Kennedy
1963–1969|Lyndon B. Johnson
1969–1974|Richard Nixon
1977–1981|Jimmy Carter
1981–1989|Ronald Reagan
1989–1993|George H. W. Bush
1993–2001|Bill Clinton
2001–2009|George W. Bush
2009–2017|Barack Obama
`);
US.forEach(([z,n])=>add(W,`Wer war von ${z.replace('–',' bis ')} Präsident der USA?`,n,ds(US.map(r=>r[1]),n),'us:'+n));
MQ(W,`
Wie viele Mitgliedstaaten hat die Europäische Union (Stand 2024)?|27|28|25|30
Wie viele Sterne hat die Flagge der Europäischen Union?|12|15|27|10
Welche Farben hat die Flagge Deutschlands von oben nach unten?|Schwarz-Rot-Gold|Rot-Gold-Schwarz|Gold-Rot-Schwarz|Rot-Weiß-Schwarz
Wie viele Bundesländer hat Österreich?|9|7|8|16
Wie viele Kantone hat die Schweiz?|26|16|20|23
Wie viele Mitglieder hat der Sicherheitsrat der UNO ständig?|5|7|10|15
In welcher Stadt sitzt die UNO-Zentrale?|New York|Genf|Brüssel|Washington
Wie viele Tage hat ein Schaltjahr?|366|365|364|367
Wie viele Minuten hat ein Tag?|1440|1200|1600|1000
Wie viele Sekunden hat eine Stunde?|3600|600|1800|6000
Wie nennt man einen Zeitraum von 100 Jahren?|Jahrhundert|Jahrzehnt|Jahrtausend|Epoche
Wie nennt man einen Zeitraum von 1000 Jahren?|Jahrtausend|Jahrhundert|Jahrzehnt|Äon
Wie viele Monate haben 31 Tage?|7|6|5|8
Welche Jahreszeit beginnt auf der Nordhalbkugel im Dezember mit der Wintersonnenwende?|Winter|Herbst|Frühling|Sommer
Welcher Wochentag liegt zwischen Montag und Mittwoch?|Dienstag|Donnerstag|Freitag|Sonntag
Wie viele Wochen hat ein Jahr ungefähr?|52|48|56|60
Wie viele Tage hat der Februar im Schaltjahr?|29|28|30|31
Welche Währung gilt in 20 EU-Staaten?|Euro|Dollar|Franken|Pfund
`,'alltag:');

/* Redewendungen: Redewendung|Bedeutung */
const RW=T(`
Das ist mir Wurst|Es ist mir egal
Tomaten auf den Augen haben|Etwas Offensichtliches nicht sehen
Die Daumen drücken|Jemandem Glück wünschen
Ins Gras beißen|Sterben
Auf dem Holzweg sein|Sich irren
Den Nagel auf den Kopf treffen|Etwas genau richtig sagen
Jemandem einen Bären aufbinden|Jemanden anlügen
Die Katze aus dem Sack lassen|Ein Geheimnis verraten
Das Handtuch werfen|Aufgeben
Schwein haben|Glück haben
Auf der faulen Haut liegen|Nichts tun und faul sein
Um den heißen Brei herumreden|Nicht zum Punkt kommen
Zwei Fliegen mit einer Klappe schlagen|Zwei Ziele mit einer Handlung erreichen
Da liegt der Hund begraben|Das ist die Ursache des Problems
Jemandem die kalte Schulter zeigen|Jemanden abweisen
Hals- und Beinbruch|Viel Glück
Jemanden auf die Palme bringen|Jemanden wütend machen
Alles in Butter|Alles in Ordnung
Jemandem Honig um den Mund schmieren|Jemandem schmeicheln
Die Nase voll haben|Genug von etwas haben
Mit dem Feuer spielen|Ein Risiko eingehen
Eine Extrawurst bekommen|Eine Sonderbehandlung bekommen
Über den Tellerrand blicken|Offen für Neues sein
Sich ins Fäustchen lachen|Schadenfroh sein
Ein Auge zudrücken|Nachsichtig sein
Etwas auf die lange Bank schieben|Etwas aufschieben
Nur Bahnhof verstehen|Nichts verstehen
Jemandem ein Dorn im Auge sein|Jemanden stören
Jemandem unter die Arme greifen|Jemandem helfen
Gift und Galle spucken|Sehr wütend schimpfen
Kalte Füße bekommen|Angst vor der eigenen Entscheidung bekommen
Das Blaue vom Himmel versprechen|Unmögliches versprechen
Wie auf Kohlen sitzen|Sehr ungeduldig sein
Jemandem den Kopf waschen|Jemanden scharf tadeln
`);
const RWB=RW.map(r=>r[1]);
RW.forEach(([r,b])=>add(W,`Was bedeutet die Redewendung „${r}“?`,b,ds(RWB,b),'rw:'+r));

/* ===================== MUSIK ===================== */
/* Songs: Titel|Interpret|Jahr (- = Jahr unsicher, keine Jahresfrage)
   Alben: Album|Interpret|Jahr     Künstler: Name|Land|Leadsänger(in) (- = keine Frage) */
const LANDM=['USA','Vereinigtes Königreich','Irland','Deutschland','Schweden','Norwegen','Australien','Kanada','Frankreich','Österreich','Italien','Niederlande','Dänemark','Island','Spanien','Kolumbien','Finnland','Neuseeland'];
/* Paare, die nicht gleichzeitig als richtig/falsch auftreten sollen (Mitglied und Band) */
const CF=[['George Michael','Wham!'],['Phil Collins','Genesis'],['Sting','The Police'],['Annie Lennox','Eurythmics'],['Robbie Williams','Take That'],['Justin Timberlake','*NSYNC'],['Gwen Stefani','No Doubt']];
const conf=(x,y)=>CF.some(p=>(p[0]===x&&p[1]===y)||(p[0]===y&&p[1]===x));
const MUS=(cat,songs,albums,arts,y1)=>{
 const S=T(songs),A=T(albums),R=T(arts),ar=[...new Set(S.map(r=>r[1]))];
 S.forEach(([t,a,y])=>{
  add(cat,`Wer sang den Song „${t}“?`,a,ds(ar.filter(x=>!conf(x,a)),a),'song:'+t);
  add(cat,`Welcher dieser Titel stammt von ${a}?`,t,ds(S.filter(r=>r[1]!==a&&!conf(r[1],a)).map(r=>r[0]),t),'song:'+t);
  if(y!=='-')add(cat,`In welchem Jahr erschien „${t}“ von ${a}?`,y,yr(+y,1,y1+2),'song:'+t);
 });
 const aa=[...new Set(A.map(r=>r[1]))];
 A.forEach(([n,a,y])=>{
  add(cat,`Von wem stammt das Album „${n}“?`,a,ds(aa,a),'alb:'+n);
  add(cat,`In welchem Jahr erschien das Album „${n}“ von ${a}?`,y,yr(+y,1,y1+2),'alb:'+n);
  add(cat,`Welches dieser Alben stammt von ${a}?`,n,ds(A.filter(r=>r[1]!==a).map(r=>r[0]),n),'alb:'+n);
 });
 const sg=R.filter(r=>r[2]!=='-').map(r=>r[2]);
 R.forEach(([n,l,s])=>{
  add(cat,`Aus welchem Land stammt „${n}“?`,l,ds(LANDM,l),'art:'+n);
  if(s!=='-')add(cat,`Wer ist Leadsänger(in) von „${n}“?`,s,ds(sg,s),'sing:'+n);
 });
};
window.DBH.MUS=MUS;

MUS('m80',`
Call Me|Blondie|1980
Another One Bites the Dust|Queen|1980
Super Trouper|ABBA|1980
The Winner Takes It All|ABBA|1980
Funkytown|Lipps Inc.|1980
Magic|Olivia Newton-John|1980
Physical|Olivia Newton-John|1981
Don't Stand So Close to Me|The Police|1980
Every Breath You Take|The Police|1983
Every Little Thing She Does Is Magic|The Police|1981
Bette Davis Eyes|Kim Carnes|1981
Tainted Love|Soft Cell|1981
Don't You Want Me|The Human League|1981
Stand and Deliver|Adam and the Ants|1981
Souvenir|Orchestral Manoeuvres in the Dark|1981
Mad World|Tears for Fears|1982
Shout|Tears for Fears|1984
Everybody Wants to Rule the World|Tears for Fears|1985
Sweet Dreams (Are Made of This)|Eurythmics|1983
Here Comes the Rain Again|Eurythmics|1984
Billie Jean|Michael Jackson|1983
Beat It|Michael Jackson|1983
Bad|Michael Jackson|1987
Smooth Criminal|Michael Jackson|1988
Man in the Mirror|Michael Jackson|1988
Thriller|Michael Jackson|-
Like a Virgin|Madonna|1984
Material Girl|Madonna|-
Holiday|Madonna|1983
La Isla Bonita|Madonna|1987
Papa Don't Preach|Madonna|1986
Like a Prayer|Madonna|1989
Into the Groove|Madonna|1985
Purple Rain|Prince|1984
When Doves Cry|Prince|1984
Kiss|Prince|1986
1999|Prince|1982
Little Red Corvette|Prince|1983
Sign o' the Times|Prince|1987
Girls Just Want to Have Fun|Cyndi Lauper|1983
Time After Time|Cyndi Lauper|1984
True Colors|Cyndi Lauper|1986
Wake Me Up Before You Go-Go|Wham!|1984
Last Christmas|Wham!|1984
Faith|George Michael|1987
I Want to Know What Love Is|Foreigner|1984
Africa|Toto|1982
Rosanna|Toto|1982
Eye of the Tiger|Survivor|1982
Don't Stop Believin'|Journey|1981
Open Arms|Journey|1982
Jump|Van Halen|1984
Livin' on a Prayer|Bon Jovi|1986
You Give Love a Bad Name|Bon Jovi|1986
Wanted Dead or Alive|Bon Jovi|1987
Welcome to the Jungle|Guns N' Roses|1987
Sweet Child o' Mine|Guns N' Roses|-
Photograph|Def Leppard|1983
Pour Some Sugar on Me|Def Leppard|-
Born in the U.S.A.|Bruce Springsteen|1984
Dancing in the Dark|Bruce Springsteen|1984
Hungry Heart|Bruce Springsteen|1980
The Boys of Summer|Don Henley|1984
Take On Me|a-ha|1985
The Sun Always Shines on T.V.|a-ha|1985
Hold Me Now|Thompson Twins|1983
Karma Chameleon|Culture Club|1983
Do You Really Want to Hurt Me|Culture Club|1982
Relax|Frankie Goes to Hollywood|1983
Two Tribes|Frankie Goes to Hollywood|1984
Don't You (Forget About Me)|Simple Minds|1985
Walk Like an Egyptian|The Bangles|1986
Manic Monday|The Bangles|1986
Eternal Flame|The Bangles|1989
Girls on Film|Duran Duran|1981
Hungry Like the Wolf|Duran Duran|1982
Rio|Duran Duran|1982
The Reflex|Duran Duran|1984
A View to a Kill|Duran Duran|1985
Blue Monday|New Order|1983
Love Will Tear Us Apart|Joy Division|1980
Just Can't Get Enough|Depeche Mode|1981
People Are People|Depeche Mode|1984
Never Let Me Down Again|Depeche Mode|1987
Personal Jesus|Depeche Mode|1989
Smooth Operator|Sade|1984
The Look of Love|ABC|1982
Come On Eileen|Dexys Midnight Runners|1982
Eye in the Sky|The Alan Parsons Project|1982
Maneater|Hall & Oates|1982
Kiss on My List|Hall & Oates|1980
Private Eyes|Hall & Oates|1981
Total Eclipse of the Heart|Bonnie Tyler|1983
Holding Out for a Hero|Bonnie Tyler|1984
Flashdance… What a Feeling|Irene Cara|1983
Maniac|Michael Sembello|1983
Footloose|Kenny Loggins|1984
Danger Zone|Kenny Loggins|1986
Ghostbusters|Ray Parker Jr.|1984
Take My Breath Away|Berlin|1986
The Power of Love|Huey Lewis and the News|1985
Ain't Nobody|Chaka Khan|1983
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|1987
How Will I Know|Whitney Houston|1985
Say You, Say Me|Lionel Richie|1985
Hello|Lionel Richie|1984
All Night Long (All Night)|Lionel Richie|1983
Never Gonna Give You Up|Rick Astley|1987
Together Forever|Rick Astley|1988
Every Rose Has Its Thorn|Poison|1988
Is This Love|Whitesnake|1987
Rock You Like a Hurricane|Scorpions|1984
Still Loving You|Scorpions|1984
Run to the Hills|Iron Maiden|1982
The Trooper|Iron Maiden|1983
Breaking the Law|Judas Priest|1980
Back in Black|AC/DC|1980
You Shook Me All Night Long|AC/DC|1980
Pride (In the Name of Love)|U2|1984
With or Without You|U2|1987
I Still Haven't Found What I'm Looking For|U2|1987
Rock Me Amadeus|Falco|1985
Der Kommissar|Falco|1981
Jeanny|Falco|1985
Vienna Calling|Falco|1985
99 Luftballons|Nena|1983
Irgendwie, irgendwo, irgendwann|Nena|1984
Major Tom (Völlig losgelöst)|Peter Schilling|1982
Da Da Da|Trio|1982
Skandal im Sperrbezirk|Spider Murphy Gang|1981
Ein bisschen Frieden|Nicole|1982
Ich will Spaß|Markus|1982
Fürstenfeld|S.T.S.|1984
Ich war noch niemals in New York|Udo Jürgens|1982
Männer|Herbert Grönemeyer|1984
Hier kommt Alex|Die Toten Hosen|1988
Safety Dance|Men Without Hats|1982
I Just Called to Say I Love You|Stevie Wonder|1984
Sledgehammer|Peter Gabriel|1986
Invisible Touch|Genesis|1986
Sussudio|Phil Collins|1985
In the Air Tonight|Phil Collins|1981
Against All Odds (Take a Look at Me Now)|Phil Collins|1984
Another Day in Paradise|Phil Collins|1989
Money for Nothing|Dire Straits|1985
Walk of Life|Dire Straits|-
West End Girls|Pet Shop Boys|-
It's a Sin|Pet Shop Boys|1987
Always on My Mind|Pet Shop Boys|1987
A Little Respect|Erasure|1988
Jump (For My Love)|The Pointer Sisters|1983
Let's Dance|David Bowie|1983
China Girl|David Bowie|1983
Modern Love|David Bowie|1983
Ashes to Ashes|David Bowie|1980
Fade to Grey|Visage|1980
Vienna|Ultravox|1980
Whip It|Devo|1980
Centerfold|The J. Geils Band|1981
Hurts So Good|John Mellencamp|1982
Jack & Diane|John Mellencamp|1982
Pink Houses|John Mellencamp|1983
Rebel Yell|Billy Idol|1983
White Wedding|Billy Idol|1982
Eyes Without a Face|Billy Idol|1984
I Love Rock 'n' Roll|Joan Jett & the Blackhearts|1981
Don't Dream It's Over|Crowded House|1986
True|Spandau Ballet|1983
Gold|Spandau Ballet|1983
Words|F. R. David|1982
Self Control|Laura Branigan|1984
Gloria|Laura Branigan|1982
The NeverEnding Story|Limahl|1984
Eat It|Weird Al Yankovic|1984
The Final Countdown|Europe|1986
You're My Heart, You're My Soul|Modern Talking|1984
Cheri, Cheri Lady|Modern Talking|1985
Brother Louie|Modern Talking|1986
Forever Young|Alphaville|1984
Big in Japan|Alphaville|1984
Ohne dich (schlaf' ich heut' Nacht nicht ein)|Münchener Freiheit|1985
Über sieben Brücken musst du gehn|Peter Maffay|1980
Jenseits von Eden|Nino de Angelo|1983
Need You Tonight|INXS|1987
Never Tear Us Apart|INXS|1988
Love Shack|The B-52's|1989
Fast Car|Tracy Chapman|1988
Don't Worry, Be Happy|Bobby McFerrin|1988
(You Gotta) Fight for Your Right (To Party!)|Beastie Boys|1986
I'm Still Standing|Elton John|1983
Nikita|Elton John|1985
We Didn't Start the Fire|Billy Joel|1989
You Can Call Me Al|Paul Simon|1986
We Built This City|Starship|1985
Alone|Heart|1987
(I Just) Died in Your Arms|Cutting Crew|1986
Electric Avenue|Eddy Grant|1983
Too Shy|Kajagoogoo|1983
`,`
Thriller|Michael Jackson|1982
Bad|Michael Jackson|1987
Purple Rain|Prince|1984
1999|Prince|1982
Sign o' the Times|Prince|1987
Born in the U.S.A.|Bruce Springsteen|1984
The Joshua Tree|U2|1987
War|U2|1983
The Unforgettable Fire|U2|1984
Rattle and Hum|U2|1988
Like a Virgin|Madonna|1984
True Blue|Madonna|1986
Like a Prayer|Madonna|1989
Brothers in Arms|Dire Straits|1985
Synchronicity|The Police|1983
Rio|Duran Duran|1982
Hounds of Love|Kate Bush|1985
Slippery When Wet|Bon Jovi|1986
Appetite for Destruction|Guns N' Roses|1987
Back in Black|AC/DC|1980
Hysteria|Def Leppard|1987
Pyromania|Def Leppard|1983
Reckless|Bryan Adams|1984
Faith|George Michael|1987
Whitney|Whitney Houston|1987
Songs from the Big Chair|Tears for Fears|1985
Hunting High and Low|a-ha|1985
Actually|Pet Shop Boys|1987
Music for the Masses|Depeche Mode|1987
Power, Corruption & Lies|New Order|1983
Raising Hell|Run-D.M.C.|1986
Licensed to Ill|Beastie Boys|1986
Graceland|Paul Simon|1986
So|Peter Gabriel|1986
No Jacket Required|Phil Collins|1985
Invisible Touch|Genesis|1986
Welcome to the Pleasuredome|Frankie Goes to Hollywood|1984
Piece of Mind|Iron Maiden|1983
Master of Puppets|Metallica|1986
Ride the Lightning|Metallica|1984
Kill 'Em All|Metallica|1983
Remain in Light|Talking Heads|1980
Combat Rock|The Clash|1982
Let's Dance|David Bowie|1983
Tango in the Night|Fleetwood Mac|1987
She's So Unusual|Cyndi Lauper|1983
Control|Janet Jackson|1986
Rhythm Nation 1814|Janet Jackson|1989
Private Dancer|Tina Turner|1984
Can't Slow Down|Lionel Richie|1983
Bochum|Herbert Grönemeyer|1984
Nena|Nena|1983
Falco 3|Falco|1985
Junge Römer|Falco|1984
Debil|Die Ärzte|1984
Opel-Gang|Die Toten Hosen|1983
Ein kleines bisschen Horrorschau|Die Toten Hosen|1988
Hounds? placeholder|X|0
`.replace(/^Hounds\? placeholder\|X\|0\n?/m,''),`
Duran Duran|Vereinigtes Königreich|Simon Le Bon
Depeche Mode|Vereinigtes Königreich|Dave Gahan
The Cure|Vereinigtes Königreich|Robert Smith
The Smiths|Vereinigtes Königreich|Morrissey
Queen|Vereinigtes Königreich|Freddie Mercury
Dire Straits|Vereinigtes Königreich|Mark Knopfler
The Police|Vereinigtes Königreich|Sting
Culture Club|Vereinigtes Königreich|Boy George
Wham!|Vereinigtes Königreich|George Michael
Eurythmics|Vereinigtes Königreich|Annie Lennox
Spandau Ballet|Vereinigtes Königreich|Tony Hadley
Frankie Goes to Hollywood|Vereinigtes Königreich|Holly Johnson
The Human League|Vereinigtes Königreich|Philip Oakey
Def Leppard|Vereinigtes Königreich|Joe Elliott
Iron Maiden|Vereinigtes Königreich|Bruce Dickinson
Judas Priest|Vereinigtes Königreich|Rob Halford
Whitesnake|Vereinigtes Königreich|David Coverdale
Soft Cell|Vereinigtes Königreich|Marc Almond
New Order|Vereinigtes Königreich|Bernard Sumner
Simple Minds|Vereinigtes Königreich|Jim Kerr
Pet Shop Boys|Vereinigtes Königreich|Neil Tennant
Erasure|Vereinigtes Königreich|Andy Bell
Genesis|Vereinigtes Königreich|Phil Collins
U2|Irland|Bono
a-ha|Norwegen|Morten Harket
Europe|Schweden|Joey Tempest
Roxette|Schweden|Marie Fredriksson
ABBA|Schweden|-
Falco|Österreich|-
Nena|Deutschland|-
Scorpions|Deutschland|Klaus Meine
Alphaville|Deutschland|Marian Gold
Modern Talking|Deutschland|-
Kraftwerk|Deutschland|-
Münchener Freiheit|Deutschland|Stefan Zauner
AC/DC|Australien|Brian Johnson
Men at Work|Australien|Colin Hay
INXS|Australien|Michael Hutchence
Bon Jovi|USA|Jon Bon Jovi
Journey|USA|Steve Perry
Van Halen|USA|David Lee Roth
Guns N' Roses|USA|Axl Rose
Metallica|USA|James Hetfield
R.E.M.|USA|Michael Stipe
Toto|USA|-
Bryan Adams|Kanada|-
Rush|Kanada|Geddy Lee
Men Without Hats|Kanada|Ivan Doroschuk
`,1989);

MUS('m90',`
Smells Like Teen Spirit|Nirvana|1991
Come as You Are|Nirvana|1992
Lithium|Nirvana|1992
Alive|Pearl Jam|1991
Jeremy|Pearl Jam|1992
Black Hole Sun|Soundgarden|1994
Creep|Radiohead|-
Karma Police|Radiohead|1997
Paranoid Android|Radiohead|1997
Wonderwall|Oasis|1995
Don't Look Back in Anger|Oasis|1996
Live Forever|Oasis|1994
Roll with It|Oasis|1995
Champagne Supernova|Oasis|-
Song 2|Blur|1997
Parklife|Blur|1994
Country House|Blur|1995
Girls & Boys|Blur|1994
Common People|Pulp|1995
Zombie|The Cranberries|1994
Linger|The Cranberries|1993
Dreams|The Cranberries|1992
Losing My Religion|R.E.M.|1991
Everybody Hurts|R.E.M.|1992
Man on the Moon|R.E.M.|1992
One|U2|1992
Mysterious Ways|U2|1991
Wind of Change|Scorpions|-
Enjoy the Silence|Depeche Mode|1990
Walking in My Shoes|Depeche Mode|1993
Barbie Girl|Aqua|1997
Doctor Jones|Aqua|1997
Wannabe|Spice Girls|1996
Say You'll Be There|Spice Girls|1996
2 Become 1|Spice Girls|1996
Spice Up Your Life|Spice Girls|1997
Back for Good|Take That|1995
Pray|Take That|1993
Never Forget|Take That|1995
Everybody (Backstreet's Back)|Backstreet Boys|-
I Want It That Way|Backstreet Boys|1999
As Long as You Love Me|Backstreet Boys|1997
Larger than Life|Backstreet Boys|1999
…Baby One More Time|Britney Spears|1998
My Heart Will Go On|Céline Dion|1997
The Power of Love|Céline Dion|1993
I Will Always Love You|Whitney Houston|1992
I Have Nothing|Whitney Houston|1992
I'm Every Woman|Whitney Houston|1992
Hero|Mariah Carey|1993
Fantasy|Mariah Carey|1995
Vision of Love|Mariah Carey|1990
Without You|Mariah Carey|1994
Believe|Cher|1998
Torn|Natalie Imbruglia|-
You Oughta Know|Alanis Morissette|1995
Ironic|Alanis Morissette|1996
Thank U|Alanis Morissette|1998
No Scrubs|TLC|1999
Waterfalls|TLC|1995
Gangsta's Paradise|Coolio|1995
U Can't Touch This|MC Hammer|1990
Ice Ice Baby|Vanilla Ice|1990
Gin and Juice|Snoop Doggy Dogg|1994
Regulate|Warren G|1994
California Love|2Pac|1995
Dear Mama|2Pac|1995
Juicy|The Notorious B.I.G.|1994
Killing Me Softly|Fugees|1996
Ready or Not|Fugees|1996
Informer|Snow|1992
What Is Love|Haddaway|1993
No Limit|2 Unlimited|1993
Get Ready for This|2 Unlimited|1991
Rhythm Is a Dancer|Snap!|1992
The Rhythm of the Night|Corona|1993
Mr. Vain|Culture Beat|1993
It's My Life|Dr. Alban|1992
Boom, Boom, Boom, Boom!!|Vengaboys|1998
We Like to Party!|Vengaboys|1998
Blue (Da Ba Dee)|Eiffel 65|-
Cotton Eye Joe|Rednex|1994
Macarena|Los del Río|-
Mambo No. 5|Lou Bega|1999
Livin' la Vida Loca|Ricky Martin|1999
Tubthumping|Chumbawamba|1997
Semi-Charmed Life|Third Eye Blind|1997
Smooth|Santana|1999
Genie in a Bottle|Christina Aguilera|1999
All Star|Smash Mouth|1999
Iris|Goo Goo Dolls|1998
Under the Bridge|Red Hot Chili Peppers|1992
Scar Tissue|Red Hot Chili Peppers|1999
Give It Away|Red Hot Chili Peppers|1991
Basket Case|Green Day|1994
Longview|Green Day|1994
Today|The Smashing Pumpkins|1993
1979|The Smashing Pumpkins|1996
Bullet with Butterfly Wings|The Smashing Pumpkins|1995
Enter Sandman|Metallica|1991
Nothing Else Matters|Metallica|-
Kiss from a Rose|Seal|-
Crazy|Seal|1990
Fields of Gold|Sting|1993
Shape of My Heart|Sting|1993
Tears in Heaven|Eric Clapton|1992
November Rain|Guns N' Roses|1992
Don't Cry|Guns N' Roses|1991
You Could Be Mine|Guns N' Roses|1991
Love Is All Around|Wet Wet Wet|1994
(Everything I Do) I Do It for You|Bryan Adams|1991
Nothing Compares 2 U|Sinéad O'Connor|1990
Vogue|Madonna|1990
Frozen|Madonna|1998
Ray of Light|Madonna|1998
Justify My Love|Madonna|1990
Take a Bow|Madonna|1994
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory|1990
Unbelievable|EMF|1990
Groove Is in the Heart|Deee-Lite|1990
Rhythm of My Heart|Rod Stewart|1991
Angels|Robbie Williams|1997
Let Me Entertain You|Robbie Williams|1998
Millennium|Robbie Williams|1998
Freedom! '90|George Michael|1990
Bitter Sweet Symphony|The Verve|1997
Lovefool|The Cardigans|1996
Mmm Mmm Mmm Mmm|Crash Test Dummies|1993
Don't Speak|No Doubt|1996
Just a Girl|No Doubt|1995
Mr. Jones|Counting Crows|1993
Die da!?!|Die Fantastischen Vier|1992
Sie ist weg|Die Fantastischen Vier|1995
MfG|Die Fantastischen Vier|1999
Du hast|Rammstein|1997
Engel|Rammstein|1997
Seemann|Rammstein|1996
Du riechst so gut|Rammstein|1995
Schrei nach Liebe|Die Ärzte|1993
Zehn kleine Jägermeister|Die Toten Hosen|1996
Verdammt, ich lieb dich|Matthias Reim|1990
Truly Madly Deeply|Savage Garden|1997
I Want You|Savage Garden|1997
All That She Wants|Ace of Base|1992
The Sign|Ace of Base|1993
Man! I Feel Like a Woman!|Shania Twain|1999
You're Still the One|Shania Twain|1998
How Much Is the Fish?|Scooter|1998
Hyper Hyper|Scooter|1994
Army of Me|Björk|1995
Human Behaviour|Björk|1993
Firestarter|The Prodigy|1996
Breathe|The Prodigy|1996
Teardrop|Massive Attack|1998
Say What You Want|Texas|1997
All I Wanna Do|Sheryl Crow|1994
Virtual Insanity|Jamiroquai|1996
Cosmic Girl|Jamiroquai|1996
No Matter What|Boyzone|1998
Swear It Again|Westlife|1999
MMMBop|Hanson|1997
Stay Another Day|East 17|1994
The Beautiful People|Marilyn Manson|1996
Fly Away|Lenny Kravitz|1998
Are You Gonna Go My Way|Lenny Kravitz|1993
Praise You|Fatboy Slim|1998
Block Rockin' Beats|The Chemical Brothers|1997
Around the World|Daft Punk|1997
Ecuador|Sash!|1997
9 PM (Till I Come)|ATB|1998
Freed from Desire|Gala|1996
Another Night|Real McCoy|1993
Be My Lover|La Bouche|1995
Vamos a la Playa|Loona|1998
All the Small Things|Blink-182|1999
Everlong|Foo Fighters|1997
`,`
Nevermind|Nirvana|1991
In Utero|Nirvana|1993
Ten|Pearl Jam|1991
Superunknown|Soundgarden|1994
Dookie|Green Day|1994
Definitely Maybe|Oasis|1994
(What's the Story) Morning Glory?|Oasis|1995
Parklife|Blur|1994
OK Computer|Radiohead|1997
The Bends|Radiohead|1995
Pablo Honey|Radiohead|1993
Jagged Little Pill|Alanis Morissette|1995
The Score|Fugees|1996
Illmatic|Nas|1994
The Chronic|Dr. Dre|1992
Ready to Die|The Notorious B.I.G.|1994
All Eyez on Me|2Pac|1996
Doggystyle|Snoop Doggy Dogg|1993
Spice|Spice Girls|1996
Millennium|Backstreet Boys|1999
Falling into You|Céline Dion|1996
Let's Talk About Love|Céline Dion|1997
Music Box|Mariah Carey|1993
Daydream|Mariah Carey|1995
Ray of Light|Madonna|1998
Erotica|Madonna|1992
Bedtime Stories|Madonna|1994
Achtung Baby|U2|1991
Zooropa|U2|1993
Automatic for the People|R.E.M.|1992
Out of Time|R.E.M.|1991
Load|Metallica|1996
The Downward Spiral|Nine Inch Nails|1994
Mellon Collie and the Infinite Sadness|The Smashing Pumpkins|1995
Siamese Dream|The Smashing Pumpkins|1993
Blood Sugar Sex Magik|Red Hot Chili Peppers|1991
Californication|Red Hot Chili Peppers|1999
Urban Hymns|The Verve|1997
Different Class|Pulp|1995
Dangerous|Michael Jackson|1991
HIStory|Michael Jackson|1995
Violator|Depeche Mode|1990
Songs of Faith and Devotion|Depeche Mode|1993
Mezzanine|Massive Attack|1998
Blue Lines|Massive Attack|1991
Homogenic|Björk|1997
Debut|Björk|1993
Post|Björk|1995
Tragic Kingdom|No Doubt|1995
Sehnsucht|Rammstein|1997
Herzeleid|Rammstein|1995
4 gewinnt|Die Fantastischen Vier|1992
Die Bestie in Menschengestalt|Die Ärzte|1993
Planet Punk|Die Ärzte|1995
Opium fürs Volk|Die Toten Hosen|1996
Come On Over|Shania Twain|1997
Millennium|Robbie Williams|1999
`.replace(/^Millennium\|Robbie Williams\|1999\n?/m,''),`
Nirvana|USA|Kurt Cobain
Pearl Jam|USA|Eddie Vedder
Soundgarden|USA|Chris Cornell
Green Day|USA|Billie Joe Armstrong
Red Hot Chili Peppers|USA|Anthony Kiedis
The Smashing Pumpkins|USA|Billy Corgan
Backstreet Boys|USA|-
TLC|USA|-
Fugees|USA|-
Alanis Morissette|Kanada|-
Shania Twain|Kanada|-
Céline Dion|Kanada|-
Oasis|Vereinigtes Königreich|Liam Gallagher
Blur|Vereinigtes Königreich|Damon Albarn
Radiohead|Vereinigtes Königreich|Thom Yorke
Pulp|Vereinigtes Königreich|Jarvis Cocker
Spice Girls|Vereinigtes Königreich|-
Take That|Vereinigtes Königreich|Gary Barlow
The Prodigy|Vereinigtes Königreich|-
Massive Attack|Vereinigtes Königreich|-
The Verve|Vereinigtes Königreich|Richard Ashcroft
Jamiroquai|Vereinigtes Königreich|Jay Kay
The Cranberries|Irland|Dolores O'Riordan
Boyzone|Irland|Ronan Keating
Aqua|Dänemark|-
Vengaboys|Niederlande|-
2 Unlimited|Niederlande|-
Rednex|Schweden|-
Ace of Base|Schweden|-
The Cardigans|Schweden|Nina Persson
Rammstein|Deutschland|Till Lindemann
Die Fantastischen Vier|Deutschland|-
Die Ärzte|Deutschland|-
Die Toten Hosen|Deutschland|Campino
Pur|Deutschland|Hartmut Engler
Scooter|Deutschland|H.P. Baxxter
Björk|Island|-
Eiffel 65|Italien|-
Corona|Italien|-
Savage Garden|Australien|Darren Hayes
Silverchair|Australien|Daniel Johns
Los del Río|Spanien|-
Lou Bega|Deutschland|-
`,1999);

MUS('m00',`
Hey Ya!|OutKast|2003
Crazy in Love|Beyoncé|2003
Single Ladies (Put a Ring on It)|Beyoncé|2008
Irreplaceable|Beyoncé|2006
Umbrella|Rihanna|2007
SOS|Rihanna|2006
Don't Stop the Music|Rihanna|2007
Disturbia|Rihanna|2008
Hips Don't Lie|Shakira|2006
Whenever, Wherever|Shakira|2001
Toxic|Britney Spears|-
Oops!… I Did It Again|Britney Spears|2000
Womanizer|Britney Spears|2008
Lose Yourself|Eminem|2002
Stan|Eminem|2000
The Real Slim Shady|Eminem|2000
Without Me|Eminem|2002
In da Club|50 Cent|2003
Gold Digger|Kanye West|2005
Stronger|Kanye West|2007
99 Problems|Jay-Z|2004
Empire State of Mind|Jay-Z|2009
Yeah!|Usher|2004
Burn|Usher|2004
Mr. Brightside|The Killers|-
Somebody Told Me|The Killers|2004
Seven Nation Army|The White Stripes|2003
Fell in Love with a Girl|The White Stripes|2002
Last Nite|The Strokes|2001
Take Me Out|Franz Ferdinand|2004
Yellow|Coldplay|2000
Clocks|Coldplay|-
Fix You|Coldplay|2005
Viva la Vida|Coldplay|2008
The Scientist|Coldplay|2002
Speed of Sound|Coldplay|2005
Chasing Cars|Snow Patrol|2006
Run|Snow Patrol|2004
Use Somebody|Kings of Leon|2008
Sex on Fire|Kings of Leon|2008
Boulevard of Broken Dreams|Green Day|2004
American Idiot|Green Day|2004
Wake Me Up When September Ends|Green Day|2005
In the End|Linkin Park|2001
Numb|Linkin Park|2003
Crawling|Linkin Park|2001
Bring Me to Life|Evanescence|2003
My Immortal|Evanescence|2003
Hey There Delilah|Plain White T's|-
I Gotta Feeling|The Black Eyed Peas|2009
Where Is the Love?|The Black Eyed Peas|2003
Boom Boom Pow|The Black Eyed Peas|2009
Let's Get It Started|The Black Eyed Peas|2004
Poker Face|Lady Gaga|2008
Just Dance|Lady Gaga|2008
Bad Romance|Lady Gaga|2009
Love Story|Taylor Swift|2008
You Belong with Me|Taylor Swift|2009
Since U Been Gone|Kelly Clarkson|2004
Because of You|Kelly Clarkson|2005
Complicated|Avril Lavigne|2002
Sk8er Boi|Avril Lavigne|2002
Girlfriend|Avril Lavigne|2007
Rehab|Amy Winehouse|2006
Chasing Pavements|Adele|2008
Hometown Glory|Adele|2007
Bleeding Love|Leona Lewis|2007
Apologize|OneRepublic|-
Hot in Herre|Nelly|2002
Dilemma|Nelly|2002
Hollaback Girl|Gwen Stefani|2005
Cry Me a River|Justin Timberlake|2002
SexyBack|Justin Timberlake|2006
Rock Your Body|Justin Timberlake|2003
Beautiful|Christina Aguilera|2002
Dirrty|Christina Aguilera|2002
Get the Party Started|P!nk|2001
So What|P!nk|2008
Just Like a Pill|P!nk|2002
Can't Get You Out of My Head|Kylie Minogue|2001
Spinning Around|Kylie Minogue|2000
Beautiful Day|U2|2000
Vertigo|U2|2004
Hung Up|Madonna|2005
Music|Madonna|2000
Vom selben Stern|Ich + Ich|2007
Durch den Monsun|Tokio Hotel|2005
Schrei|Tokio Hotel|2005
Mensch|Herbert Grönemeyer|2002
Nur ein Wort|Wir sind Helden|2005
Guten Tag|Wir sind Helden|2003
Müssen nur wollen|Wir sind Helden|2003
Gekommen um zu bleiben|Wir sind Helden|2005
Denkmal|Wir sind Helden|2004
Sonne|Rammstein|2001
Amerika|Rammstein|2004
Das Beste|Silbermond|2005
Symphonie|Silbermond|2004
Leichtes Gepäck|Silbermond|2009
Geile Zeit|Juli|2004
Perfekte Welle|Juli|2004
Hey Baby|DJ Ötzi|2000
Feel|Robbie Williams|2002
Rock DJ|Robbie Williams|2000
Dragostea Din Tei|O-Zone|-
Gasolina|Daddy Yankee|2004
Love Generation|Bob Sinclar|2005
Axel F|Crazy Frog|2005
Sweet Disposition|The Temper Trap|2009
Kids|MGMT|2008
Paper Planes|M.I.A.|2008
Crazy|Gnarls Barkley|2006
Smack That|Akon|2006
Dancing in the Moonlight|Toploader|2000
Drops of Jupiter|Train|2001
Hey, Soul Sister|Train|2009
Alles neu|Peter Fox|2008
Schwarz zu Blau|Peter Fox|2008
One More Time|Daft Punk|2000
Porcelain|Moby|2000
Feel Good Inc.|Gorillaz|2005
Clint Eastwood|Gorillaz|2001
Supermassive Black Hole|Muse|2006
Starlight|Muse|2006
Time Is Running Out|Muse|2003
I Bet You Look Good on the Dancefloor|Arctic Monkeys|2005
I Predict a Riot|Kaiser Chiefs|2004
Somewhere Only We Know|Keane|2004
This Love|Maroon 5|2004
She Will Be Loved|Maroon 5|2004
How You Remind Me|Nickelback|2001
Sugar, We're Goin Down|Fall Out Boy|2005
Welcome to the Black Parade|My Chemical Romance|2006
I Write Sins Not Tragedies|Panic! at the Disco|2005
In Too Deep|Sum 41|2001
Best of You|Foo Fighters|2005
Are You Gonna Be My Girl|Jet|2003
Smile|Lily Allen|2006
Mercy|Duffy|2008
Unwritten|Natasha Bedingfield|2004
You're Beautiful|James Blunt|2005
Don't Know Why|Norah Jones|2002
I'm Yours|Jason Mraz|2008
Bad Day|Daniel Powter|2005
Grace Kelly|Mika|2007
`,`
The Marshall Mathers LP|Eminem|2000
The Eminem Show|Eminem|2002
Hybrid Theory|Linkin Park|2000
Meteora|Linkin Park|2003
Is This It|The Strokes|2001
Elephant|The White Stripes|2003
A Rush of Blood to the Head|Coldplay|2002
Parachutes|Coldplay|2000
X&Y|Coldplay|2005
Viva la Vida or Death and All His Friends|Coldplay|2008
American Idiot|Green Day|2004
Hot Fuss|The Killers|2004
Back to Black|Amy Winehouse|2006
Frank|Amy Winehouse|2003
19|Adele|2008
Fearless|Taylor Swift|2008
Confessions|Usher|2004
Speakerboxxx/The Love Below|OutKast|2003
Dangerously in Love|Beyoncé|2003
I Am… Sasha Fierce|Beyoncé|2008
Good Girl Gone Bad|Rihanna|2007
Justified|Justin Timberlake|2002
FutureSex/LoveSounds|Justin Timberlake|2006
Britney|Britney Spears|2001
In the Zone|Britney Spears|2003
Blackout|Britney Spears|2007
Stripped|Christina Aguilera|2002
Fever|Kylie Minogue|2001
Confessions on a Dance Floor|Madonna|2005
Music|Madonna|2000
All That You Can't Leave Behind|U2|2000
How to Dismantle an Atomic Bomb|U2|2004
Kid A|Radiohead|2000
Amnesiac|Radiohead|2001
In Rainbows|Radiohead|2007
Favourite Worst Nightmare|Arctic Monkeys|2007
Whatever People Say I Am, That's What I'm Not|Arctic Monkeys|2006
Only by the Night|Kings of Leon|2008
Funeral|Arcade Fire|2004
The College Dropout|Kanye West|2004
Late Registration|Kanye West|2005
Graduation|Kanye West|2007
The Blueprint|Jay-Z|2001
Get Rich or Die Tryin'|50 Cent|2003
Come Away with Me|Norah Jones|2002
Songs About Jane|Maroon 5|2002
Escapology|Robbie Williams|2002
Mensch|Herbert Grönemeyer|2002
Von hier an blind|Wir sind Helden|2005
Die Reklamation|Wir sind Helden|2003
Schrei|Tokio Hotel|2005
Mutter|Rammstein|2001
Reise, Reise|Rammstein|2004
Rosenrot|Rammstein|2005
Laut Gedacht|Silbermond|2006
Verschwende deine Zeit|Silbermond|2004
Stadtaffe|Peter Fox|2008
Discovery|Daft Punk|2001
Demon Days|Gorillaz|2005
Black Holes and Revelations|Muse|2006
Absolution|Muse|2003
Employment|Kaiser Chiefs|2005
Hopes and Fears|Keane|2004
Eyes Open|Snow Patrol|2006
Up!|Shania Twain|2002
`,`
Coldplay|Vereinigtes Königreich|Chris Martin
Muse|Vereinigtes Königreich|Matt Bellamy
Arctic Monkeys|Vereinigtes Königreich|Alex Turner
Franz Ferdinand|Vereinigtes Königreich|Alex Kapranos
Kaiser Chiefs|Vereinigtes Königreich|Ricky Wilson
Keane|Vereinigtes Königreich|Tom Chaplin
Snow Patrol|Vereinigtes Königreich|Gary Lightbody
Razorlight|Vereinigtes Königreich|Johnny Borrell
Amy Winehouse|Vereinigtes Königreich|-
Adele|Vereinigtes Königreich|-
Gorillaz|Vereinigtes Königreich|-
Kings of Leon|USA|Caleb Followill
The Killers|USA|Brandon Flowers
Linkin Park|USA|Chester Bennington
Evanescence|USA|Amy Lee
OutKast|USA|-
The Black Eyed Peas|USA|will.i.am
Maroon 5|USA|Adam Levine
The White Stripes|USA|Jack White
The Strokes|USA|Julian Casablancas
Fall Out Boy|USA|Patrick Stump
Panic! at the Disco|USA|Brendon Urie
My Chemical Romance|USA|Gerard Way
Lady Gaga|USA|-
Tokio Hotel|Deutschland|Bill Kaulitz
Wir sind Helden|Deutschland|Judith Holofernes
Silbermond|Deutschland|Stefanie Kloß
Juli|Deutschland|Eva Briegel
Beatsteaks|Deutschland|Arnim Teutoburg-Weiß
Sportfreunde Stiller|Deutschland|Peter Brugger
Seeed|Deutschland|-
Peter Fox|Deutschland|-
HIM|Finnland|Ville Valo
Sigur Rós|Island|Jónsi
Daft Punk|Frankreich|-
Air|Frankreich|-
Phoenix|Frankreich|Thomas Mars
Shakira|Kolumbien|-
Avril Lavigne|Kanada|-
Nickelback|Kanada|Chad Kroeger
Arcade Fire|Kanada|Win Butler
Sum 41|Kanada|Deryck Whibley
Kylie Minogue|Australien|-
Jet|Australien|Nic Cester
The Hives|Schweden|Pelle Almqvist
Mando Diao|Schweden|Björn Dixgård
`,2009);

/* ===================== Zusatz: Bildfragen ===================== */
/* weitere Flaggen (einfache Muster) */
(function(){
 const fl=s=>`<svg viewBox="0 0 90 60" class="flag" role="img" aria-hidden="true">${s}<rect width="90" height="60" fill="none" stroke="#0004" stroke-width="2"/></svg>`;
 const hs=c=>c.map((x,i)=>`<rect y="${i*60/c.length}" width="90" height="${60/c.length}" fill="${x}"/>`).join('');
 const vs=c=>c.map((x,i)=>`<rect x="${i*90/c.length}" width="${90/c.length}" height="60" fill="${x}"/>`).join('');
 const more=[
  ['Estland',hs(['#0072ce','#000','#fff'])],
  ['Litauen',hs(['#fdb913','#006a44','#c1272d'])],
  ['Bulgarien',hs(['#fff','#00966e','#d62612'])],
  ['Luxemburg',hs(['#ed2939','#fff','#00a1de'])],
  ['Ukraine',hs(['#0057b7','#ffd700'])],
  ['Armenien',hs(['#d90012','#0033a0','#f2a800'])],
  ['Nigeria',vs(['#008751','#fff','#008751'])],
  ['Bolivien',hs(['#d52b1e','#f9e300','#007934'])],
  ['Peru',vs(['#d91023','#fff','#d91023'])],
  ['Rumänien',vs(['#002b7f','#fcd116','#ce1126'])],
  ['Mali',vs(['#14b53a','#fcd116','#ce1126'])],
  ['Gabun',hs(['#009e60','#fcd116','#3a75c4'])],
  ['Mauritius',hs(['#ea2839','#1a206d','#ffd500','#00a551'])],
  ['Kolumbien','<rect width="90" height="30" fill="#fcd116"/><rect y="30" width="90" height="15" fill="#003893"/><rect y="45" width="90" height="15" fill="#ce1126"/>'],
  ['Thailand','<rect width="90" height="60" fill="#a51931"/><rect y="10" width="90" height="40" fill="#f4f5f8"/><rect y="20" width="90" height="20" fill="#2d2a4a"/>'],
  ['Tschechien',hs(['#fff','#d7141a'])+'<polygon points="0,0 45,30 0,60" fill="#11457e"/>'],
  ['Island','<rect width="90" height="60" fill="#02529c"/><rect x="24" width="18" height="60" fill="#fff"/><rect y="21" width="90" height="18" fill="#fff"/><rect x="29" width="8" height="60" fill="#dc1e35"/><rect y="26" width="90" height="8" fill="#dc1e35"/>']
 ];
 const names=[...FLAGS.map(x=>x[0]),...more.map(x=>x[0])];
 const have=new Set(ALLQ.filter(x=>x[0]==='flag').map(x=>x[2]));
 more.forEach(([n,s])=>{if(have.has(n))return;const wr=ds(names,n);add('flag','Zu welchem Land gehört diese Flagge?',n,wr,'flag:'+n);ALLQ[ALLQ.length-1][6]=fl(s)});
})();
/* weitere Tier-Emojis (nur ältere, weit verbreitete Emojis) */
(function(){
 const T2=[['🐶','Hund'],['🐱','Katze'],['🐭','Maus'],['🐹','Hamster'],['🐰','Hase'],['🦊','Fuchs'],['🐻','Bär'],['🐨','Koala'],['🐯','Tiger'],['🐮','Kuh'],['🐷','Schwein'],['🐸','Frosch'],['🐵','Affe'],['🐔','Huhn'],['🦆','Ente'],['🦅','Adler'],['🦇','Fledermaus'],['🐺','Wolf'],['🐗','Wildschwein'],['🐴','Pferd'],['🐝','Biene'],['🐛','Raupe'],['🦋','Schmetterling'],['🐌','Schnecke'],['🐞','Marienkäfer'],['🐜','Ameise'],['🕷️','Spinne'],['🦂','Skorpion'],['🦀','Krabbe'],['🦞','Hummer'],['🦑','Tintenfisch'],['🐬','Delfin'],['🐳','Wal'],['🦈','Hai'],['🐊','Krokodil'],['🐍','Schlange'],['🦎','Eidechse'],['🐫','Kamel'],['🦌','Hirsch'],['🐑','Schaf'],['🐐','Ziege'],['🦏','Nashorn'],['🦛','Nilpferd'],['🦩','Flamingo'],['🦚','Pfau'],['🦜','Papagei'],['🦢','Schwan'],['🐿️','Eichhörnchen'],['🐢','Schildkröte'],['🐘','Elefant']];
 const have=new Set(ALLQ.filter(x=>x[0]==='tier').map(x=>x[2]));
 const names=[...have,...T2.map(x=>x[1])];
 T2.forEach(([e,n])=>{if(have.has(n))return;have.add(n);add('tier','Welches Tier ist das?',n,ds(names,n),'tier:'+n);ALLQ[ALLQ.length-1][6]=e});
})();
})();
