// Gerichte herbeoordeling na echte onafhankelijke bevindingen. Geen AI-oordeel,
// geen technische afkeur, geen veiligheidsblokkade en geen antwoordwijziging.
export function reviewRisks(s) {
  const risks=[], text=s.text.toLowerCase();
  if (/\bin (?:de brug|het plein|het strand)\b/u.test(text) || s.tokens.some(t=>["brug","plein","strand"].includes(t.lemma)&&t.roles?.includes("bwb"))) risks.push('plaats-voorzetsel');
  if (/\b(?:stuur\w*|gestuurd)\b/u.test(text) && s.tokens.some(t=>t.lemma==='monument')) risks.push('werkwoord-objectbetekenis');
  if (s.tokens.some(t=>t.pos==='bn'&&t.lemma==='rijp') && s.tokens.some(t=>['koekje','ei','ijsje'].includes(t.lemma))) risks.push('adjectief-objectbetekenis');
  for(const c of s.clauses) {
    const get=ids=>s.tokens.filter(t=>ids.includes(t.id)).map(t=>t.text.toLowerCase()).join(' ');
    const sub=get(c.subject), object=get(c.lv), recipient=get(c.mv);
    if ((['ik','wij','we'].includes(sub)&&['mij','me','ons'].includes(recipient||object)) ||
      (['jij','je','jullie'].includes(sub)&&['jou','je','jullie'].includes(recipient||object))) risks.push('voornaamwoord-verwijzing');
  }
  return [...new Set(risks)];
}
