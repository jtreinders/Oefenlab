import('./lab.mjs').catch(() => {
  const p = document.createElement('p');
  p.setAttribute('role', 'alert');
  p.className = 'ol-feedback is-fout';
  p.textContent = 'Het onderdeel Weer en klimaat kon niet worden geladen. Vernieuw de pagina om het opnieuw te proberen.';
  document.querySelector('main').prepend(p);
});

// Terugroute vanuit de atlas; de gematigde scène wordt niet als regiomodel getoond.
if (new URLSearchParams(location.search).get('van') === 'wereld') {
  import('./klimaatlocaties.mjs').then(({locatie}) => {
    const p = locatie(new URLSearchParams(location.search).get('regio'));
    const blok = document.createElement('section');
    blok.className = 'ol-card';
    const terug = document.createElement('a');
    terug.href = `index.html?deel=wereld${p ? '#regio=' + p.id : ''}`;
    terug.textContent = '← Terug naar ' + (p ? p.naam + ' en de wereldkaart' : 'de wereldkaart');
    const tekst = document.createElement('p');
    tekst.textContent = 'Je bekijkt het gematigde voorbeeldlandschap. Dit is geen regionale simulatie van ' + (p ? p.naam : 'de gekozen locatie') + '. Sneeuwopslag, dooi en regionale waterbalans worden hier niet berekend.';
    blok.append(terug, tekst);
    document.querySelector('.wl-kop').after(blok);
  });
}
