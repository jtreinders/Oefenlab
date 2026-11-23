function gelijk(veld, invoer) {
  if (veld.kind === 'selectie') {
    return Array.isArray(invoer) && new Set(invoer).size === veld.value.length
      && invoer.length === veld.value.length && veld.value.every(item => invoer.includes(item));
  }
  if (veld.kind === 'getal') {
    if (typeof invoer !== 'string' && typeof invoer !== 'number') return false;
    const tekst = String(invoer).trim();
    return /^\d+(?:[.,]0+)?$/.test(tekst) && Number(tekst.replace(',', '.')) === veld.value;
  }
  return invoer === veld.value;
}

export function controleerAntwoord(opgave, antwoord) {
  const velden = Object.fromEntries(opgave.fields.map(veld => {
    const goed = gelijk(veld, antwoord?.[veld.id]);
    return [veld.id, { goed, feedback: goed ? '' : veld.feedback }];
  }));
  return { goed: Object.values(velden).every(veld => veld.goed), velden };
}
