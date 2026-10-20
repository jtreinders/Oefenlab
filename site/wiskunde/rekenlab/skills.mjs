// Alleen daadwerkelijk geïmplementeerde proefvaardigheden; geen 157-doelenbank.
const rows=[
 ['a.mul','A','Vermenigvuldigen met tafels',[],['direct','context']],
 ['a.divide','A','Exact delen',['a.mul'],['direct','inverse']],
 ['a.missing','A','Ontbrekende factor',['a.mul'],['left','right']],
 ['a.remainder','A','Delen met rest',['a.divide'],['direct','context']],
 ['a.context','A','Een bewerking kiezen',['a.mul'],['multiply','divide']],
 ['a.order','A','Bewerkingsvolgorde',['a.mul'],['product-first','parentheses']],
 ['b.recognize','B','Breuken herkennen',[],['strip','numberline']],
 ['b.equivalent','B','Gelijkwaardige breuken',['b.recognize'],['expand','missing']],
 ['b.simplify','B','Breuken vereenvoudigen',['b.equivalent'],['proper','improper']],
 ['b.compare','B','Breuken vergelijken',['b.equivalent'],['same','different']],
 ['b.order','B','Breuken ordenen',['b.compare'],['ascending','descending']],
 ['b.add','B','Breuken optellen',['b.equivalent'],['same','different']],
 ['b.subtract','B','Breuken aftrekken',['b.equivalent'],['same','different']],
 ['b.quantity','B','Breuk van een hoeveelheid',['a.divide','b.recognize'],['direct','context']],
 ['c.read','C','Tabel aflezen',[],['row','context']],
 ['c.fill','C','Tabel aanvullen',['c.read'],['next','gap']],
 ['c.point','C','Punten plaatsen',['c.read'],['one','two']],
 ['c.formula','C','Formule naar tabel',['c.fill','a.mul'],['positive','negative']],
 ['c.graph','C','Lineaire grafiek tekenen',['c.formula','c.point'],['positive','negative']],
 ['c.interpret','C','Grafiek interpreteren',['c.read'],['value','growth']]
];
export const skills=Object.fromEntries(rows.map(([id,module,label,prerequisites,variants])=>[id,{id,module,label,prerequisites,variants}]));
export const modules={A:'Tafels en delen',B:'Breuken',C:'Tabellen en grafieken'};
export const defaults={window:20,minAnswers:12,correctPercent:85,independentPercent:70,minVariants:2,promoteStreak:3,errorStreak:3,prerequisiteSuccesses:2,reviewAfterDays:7};
