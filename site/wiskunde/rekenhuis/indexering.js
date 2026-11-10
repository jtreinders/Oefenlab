// Proeflinks blijven speelbaar, maar horen niet als eigen zoekresultaat online.
// Dit staat los van spelinitialisatie, voortgang en de gekozen proefopslag.
(() => {
  const parameters = new URLSearchParams(location.search);
  const proeven = ['tuinproef', 'cozyproef', 'urbanproef', 'urbanvoorbeeld',
    'boomkandidaat', 'boomproef', 'ontwerpproef'];
  if (!proeven.some(naam => parameters.has(naam))) return;
  const robots = document.createElement('meta');
  robots.name = 'robots';
  robots.content = 'noindex,follow';
  document.head.append(robots);
})();
