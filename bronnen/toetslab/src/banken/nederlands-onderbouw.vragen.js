/* Eigen, vaste voorbeeldzinnen; begrippen sluiten aan bij Grammaticalab.
   20 vragen per leerjaar. Geen corpusontledingen of automatische annotaties. */
(()=>{
'use strict';
const vragen=[];
const basis=(id,jaar,ld,type,q,uitleg,rtti='T1',p=1)=>({id:'nl'+id,jaren:[jaar],niv:['vmbo-gt'],ld,type,q,uitleg,rtti,p,ftag:ld,vaard:'kennen'});
const woord=(id,jaar,ld,q,a,uitleg,hoofdletters=false)=>vragen.push({...basis(id,jaar,ld,'woord',q,uitleg),a:Array.isArray(a)?a:[a],exact:'taal',hoofdletters,taal:'nl'});
const keuze=(id,jaar,ld,q,opts,uitleg,rtti='T1')=>vragen.push({...basis(id,jaar,ld,'mc',q,uitleg,rtti),opts,a:0});
const koppel=(id,jaar,ld,q,paren,uitleg)=>vragen.push({...basis(id,jaar,ld,'koppel',q,uitleg,'T1',paren.length),paren});
const volgorde=(id,jaar,ld,q,items,uitleg)=>vragen.push({...basis(id,jaar,ld,'volgorde',q,uitleg),items});
woord('01',1,'zinsdelen','Wat is de persoonsvorm in: “Noor fietst naar school”?','fietst','Maak de zin verleden tijd: Noor fietste. Fietst verandert en is de persoonsvorm.');
woord('02',1,'zinsdelen','Wat is de persoonsvorm in: “Morgen leest Amir een boek”?','leest','Verander de tijd: gisteren las Amir. Leest is de persoonsvorm.');
woord('03',1,'zinsdelen','Schrijf het hele onderwerp op: “De buurvrouw bakt brood.”','de buurvrouw','Wie bakt brood? De buurvrouw. Neem het lidwoord mee.');
woord('04',1,'zinsdelen','Schrijf het hele onderwerp op: “Na school spelen mijn vrienden buiten.”','mijn vrienden','Wie spelen buiten? Mijn vrienden. Het onderwerp staat hier achter de persoonsvorm.');
woord('05',1,'zinsdelen','Schrijf het hele werkwoordelijk gezegde op: “Noor heeft haar tas gepakt.”','heeft gepakt','Het werkwoordelijk gezegde bevat alle werkwoorden: heeft en gepakt.');
woord('06',1,'zinsdelen','Schrijf het hele werkwoordelijk gezegde op: “De kinderen willen buiten spelen.”','willen spelen','Willen is de persoonsvorm; spelen hoort ook bij het werkwoordelijk gezegde.');
keuze('07',1,'woordsoorten','Welk woord is een zelfstandig naamwoord?',['fiets','fietst','snel','mooie'],'Een fiets is een ding. Fiets is hier het zelfstandig naamwoord.','R');
woord('08',1,'woordsoorten','Welk woord is het bijvoeglijk naamwoord in: “De groene jas hangt daar”?','groene','Groene zegt iets over de jas: wat voor jas? Een groene jas.');
woord('09',1,'woordsoorten','Welk woord is het werkwoord in: “Mijn broer drinkt water”?','drinkt','Drinkt geeft aan wat mijn broer doet.');
koppel('10',1,'woordsoorten','Koppel elk woord aan zijn woordsoort.',[['tafel','zelfstandig naamwoord'],['zwemmen','werkwoord'],['vrolijke','bijvoeglijk naamwoord']],'Een tafel is een ding; zwemmen is een handeling; vrolijke kan iets over een zelfstandig naamwoord zeggen.');
woord('11',1,'hoofdletters','Schrijf deze plaatsnaam met de juiste hoofdletter: utrecht.','Utrecht','Namen van plaatsen beginnen met een hoofdletter.',true);
woord('12',1,'hoofdletters','Schrijf de naam van deze taal met de juiste hoofdletter: frans.','Frans','Namen van talen krijgen in het Nederlands een hoofdletter.',true);
keuze('13',1,'hoofdletters','Welke zin heeft de juiste hoofdletters en het juiste leesteken?',['Mila woont in Zwolle.','mila woont in Zwolle.','Mila woont in zwolle.','Mila woont in Zwolle,'],'Een zin en eigennamen beginnen met een hoofdletter. Een mededelende zin eindigt hier met een punt.');
woord('14',1,'hoofdletters','Welk leesteken hoort aan het einde? Typ alleen dat teken: “Kom je morgen ook”','?','Een rechtstreekse vraag eindigt met een vraagteken.');
woord('15',1,'hoofdletters','Schrijf de hele zin goed over, met hoofdletter en punt: “morgen begint de les”','Morgen begint de les.','Begin de zin met een hoofdletter en sluit af met een punt.',true);
woord('16',1,'tegenwoordige-tijd','Vul één werkwoordsvorm in: “Ik … naar school.” (lopen, tegenwoordige tijd)','loop','Bij ik gebruik je de ik-vorm: ik loop.');
woord('17',1,'tegenwoordige-tijd','Vul één werkwoordsvorm in: “Jij … morgen twaalf.” (worden, tegenwoordige tijd)','wordt','Jij staat vóór de persoonsvorm. Gebruik de ik-vorm word + t: wordt.');
woord('18',1,'tegenwoordige-tijd','Vul één werkwoordsvorm in: “Wij … samen.” (werken, tegenwoordige tijd)','werken','Bij wij gebruik je in de tegenwoordige tijd het hele werkwoord: werken.');
volgorde('19',1,'zinsdelen','Maak een mededelende zin. Begin met “Noor” en zet de plaats achteraan.',['Noor','heeft','een boek','gelezen','in de tuin.'],'Noor heeft een boek gelezen in de tuin. De werkwoorden zijn heeft gelezen.');
keuze('20',1,'woordsoorten','Waarom is “zware” in “een zware schooltas” een bijvoeglijk naamwoord?',['Het zegt iets over de schooltas.','Het noemt een handeling.','Het geeft aan wie iets doet.','Het is een naam van een persoon.'],'Een bijvoeglijk naamwoord vertelt hier wat voor schooltas het is.','T2');
woord('21',2,'voorwerpen','Schrijf het hele lijdend voorwerp op: “De leraar geeft de leerling een boek.”','een boek','Wat geeft de leraar? Een boek. De leerling ontvangt het boek.');
woord('22',2,'voorwerpen','Schrijf het hele meewerkend voorwerp op: “De leraar geeft de leerling een boek.”','de leerling','Aan wie geeft de leraar een boek? Aan de leerling. In de zin is de leerling het meewerkend voorwerp.');
woord('23',2,'voorwerpen','Schrijf het hele lijdend voorwerp op: “Ik lees een spannend verhaal.”','een spannend verhaal','Wat lees ik? Een spannend verhaal. Neem het hele zinsdeel over.');
woord('24',2,'voorwerpen','Schrijf het hele meewerkend voorwerp op: “Sana stuurt haar oma een kaart.”','haar oma','Aan wie stuurt Sana een kaart? Aan haar oma.');
keuze('25',2,'voorwerpen','Welke uitspraak klopt bij “De hond zoekt de bal”?',['De bal is lijdend voorwerp; er is geen meewerkend voorwerp.','De bal is meewerkend voorwerp.','De hond is lijdend voorwerp.','Zoekt is het onderwerp.'],'Wie zoekt? De hond. Wat zoekt de hond? De bal. Niemand ontvangt hier iets.','T2');
woord('26',2,'tegenwoordige-tijd','Vul één werkwoordsvorm in: “Hij … de sleutel.” (vinden, tegenwoordige tijd)','vindt','De ik-vorm is vind. Bij hij komt er een t bij: vindt.');
woord('27',2,'tegenwoordige-tijd','Vul één werkwoordsvorm in: “… jij morgen twaalf?” (worden, tegenwoordige tijd)','word','Als jij het onderwerp is en achter de persoonsvorm staat, vervalt de extra t: word jij.');
woord('28',2,'tegenwoordige-tijd','Vul één werkwoordsvorm in: “Mijn buurvrouw … naar Breda.” (verhuizen, tegenwoordige tijd)','verhuist','De ik-vorm is verhuis. Bij mijn buurvrouw komt er een t bij: verhuist.');
woord('29',2,'verleden-tijd','Vul één werkwoordsvorm in: “Gisteren … ik een tekening.” (maken)','maakte','De stam eindigt op k. Daarom krijgt de verleden tijd -te: maakte.');
woord('30',2,'verleden-tijd','Vul één werkwoordsvorm in: “Vorige week … wij naar school.” (fietsen)','fietsten','De stam eindigt op s. Bij wij wordt de verleden tijd fietsten.');
woord('31',2,'verleden-tijd','Vul één werkwoordsvorm in: “Vorig jaar … zij naar Breda.” (verhuizen; zij is één persoon)','verhuisde','Kijk naar de z in verhuizen. De verleden tijd krijgt -de: verhuisde.');
woord('32',2,'verleden-tijd','Vul één werkwoordsvorm in: “Gisteren … hij in de tuin.” (werken)','werkte','De stam eindigt op k. De verleden tijd is werkte.');
woord('33',2,'deelwoorden','Vul het voltooid deelwoord in: “Ik heb een tekening …” (maken)','gemaakt','De stam eindigt op k. Het voltooid deelwoord krijgt een t: gemaakt.');
woord('34',2,'deelwoorden','Vul het voltooid deelwoord in: “Wat is er …?” (gebeuren)','gebeurd','Na is staat hier het voltooid deelwoord gebeurd, met een d.');
woord('35',2,'deelwoorden','Vul het voltooid deelwoord in: “Zij heeft het verhaal …” (vertellen)','verteld','Het voltooid deelwoord is verteld. Bij het voorvoegsel ver- komt geen extra ge-.');
woord('36',2,'deelwoorden','Vul het voltooid deelwoord in: “Wij zijn naar Breda …” (verhuizen)','verhuisd','De z in verhuizen bepaalt de d. Het voltooid deelwoord is verhuisd.');
keuze('37',2,'deelwoorden','Welke spelling past in “Gisteren is er iets bijzonders …”?',['gebeurd','gebeurt','gebeurdt','gebeur'],'Na is hoort hier een voltooid deelwoord: gebeurd. Gebeurt is een persoonsvorm.');
koppel('38',2,'tegenwoordige-tijd','Koppel de zin aan de ontbrekende vorm van worden in de tegenwoordige tijd.',[['Ik … twaalf.','word'],['Jij … twaalf.','wordt'],['Wij … twaalf.','worden']],'Ik word; jij wordt; wij worden.');
volgorde('39',2,'zinsdelen','Maak een mededelende zin. Begin met “Vandaag”.',['Vandaag','heeft','Noor','haar huiswerk','gemaakt.'],'Na Vandaag komt de persoonsvorm heeft en daarna het onderwerp Noor. Het voltooid deelwoord staat achteraan.');
keuze('40',2,'voorwerpen','Een leerling noemt “Noor” het lijdend voorwerp in “Noor slaapt”. Waarom klopt dat niet?',['Noor is het onderwerp; deze zin heeft geen lijdend voorwerp.','Een naam kan nooit een onderwerp zijn.','Slaapt is het lijdend voorwerp.','Elke zin heeft een lijdend voorwerp.'],'Wie slaapt? Noor. Bij slapen hoort hier geen lijdend voorwerp.','I');
TOETSLAB.add({id:'nederlands-onderbouw',vak:'nederlands',titel:'Nederlands: grammatica en spelling',omschrijving:'Grammatica en spelling voor TL klas 1–2. Kies je leerjaar en onderwerp; 20 vaste vragen per leerjaar.',jaren:[1,2],niveaus:['vmbo-gt'],jaarKeuze:true,
leerdoelen:[['zinsdelen','Je kunt persoonsvorm, onderwerp en werkwoordelijk gezegde vinden.'],['woordsoorten','Je kunt werkwoorden, zelfstandige en bijvoeglijke naamwoorden herkennen.'],['hoofdletters','Je kunt hoofdletters en leestekens gebruiken.'],['tegenwoordige-tijd','Je kunt werkwoorden in de tegenwoordige tijd schrijven.'],['voorwerpen','Je kunt lijdend en meewerkend voorwerp vinden.'],['verleden-tijd','Je kunt regelmatige werkwoorden in de verleden tijd schrijven.'],['deelwoorden','Je kunt voltooide deelwoorden schrijven.']].map(([id,t])=>({id,t,...(['zinsdelen','woordsoorten','voorwerpen'].includes(id)?{lab:['../nederlands/grammaticalab/index.html','Oefen bij Grammatica: alles']}:{} )})),
foutsoorten:Object.fromEntries([['zinsdelen','Zinsdelen vinden','Verander de tijd voor de persoonsvorm. Zoek daarna wie of wat het gezegde uitvoert.'],['woordsoorten','Woordsoorten herkennen','Een zelfstandig naamwoord noemt iets of iemand; een bijvoeglijk naamwoord zegt er iets over.'],['hoofdletters','Hoofdletters en leestekens','Controleer het begin van de zin, eigennamen en het laatste leesteken.'],['tegenwoordige-tijd','Tegenwoordige tijd','Zoek het onderwerp. Let op ik-vorm, ik-vorm + t en jij achter de persoonsvorm.'],['voorwerpen','Voorwerpen vinden','Zoek eerst gezegde en onderwerp. Vraag daarna wat en aan wie.'],['verleden-tijd','Verleden tijd','Gebruik de stam en controleer of -te(n) of -de(n) past.'],['deelwoorden','Voltooide deelwoorden','Bepaal of je een persoonsvorm of voltooid deelwoord nodig hebt.']].map(([k,t,tip])=>[k,{t,tip}])),vragen});
})();
