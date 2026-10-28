# Meetmethode en herhaalbare controle

Dit zijn auditinstructies, geen nieuwe CI- of deployscripts. Voer alleen-lezen controles uit in een schone checkout van `b13870e8aaf70ce49d56935455955116973d41ac` of kies en noteer bewust een nieuwe kandidaat. Een nieuwe meting kan een andere live toestand laten zien. Bewaar de oorspronkelijke bewijsbestanden; overschrijf die niet met een nieuwe meting.

## HTTP-vergelijking

1. Bereken SHA-256 van ieder gewoon bestand onder `site/`, behalve `site/versie.json`, met `hashlib.sha256(path.read_bytes()).hexdigest()`. Gebruik geen CRLF-normalisatie of tekstdecodering.
2. Download `https://jtreinders.nl/versie.json` met TLS-verificatie. Bewaar de responsebytes, de SHA-256, HTTP-status, URL, tijd en headers. De audit gebruikte Python `urllib.request`, `Cache-Control: no-cache` en user-agent `Oefenlab-publicatie-audit/1.0`.
3. Vergelijk de lokale pad/hash-map met `manifest['sha256']`: ontbrekende paden, afwijkende hashes en extra manifestpaden afzonderlijk noteren. Een manifesthash is een claim, geen meting van dat hostingbestand.
4. Download alle gevonden verschillen plus de homepage, scripts, catalogus, gedeelde CSS, Waterlab-app/beeld en geselecteerde lab-HTML. De exacte 35 paden staan in `http-metingen.json`. Gebruik maximaal vier gelijktijdige requests en een timeout van 35 seconden. Bewaar ook HTTP-fouten zoals 404. De doelmap van de download is uitsluitend een tijdelijke auditmap, nooit `site/`.
5. Vergelijk de werkelijke responsebytes met zowel de lokale hash als de claim uit het manifest. De audit gebruikte geen cache-bustingquery voor deze meting. Alle succesvolle antwoorden bleven op de geregistreerde URL; zie `eind_url` en headers in het bewijs.

Een afzonderlijke bestandscontrole kan bijvoorbeeld zo, vanaf de repositoryroot, zonder wijzigingen aan hosting:

```python
import hashlib, pathlib, urllib.request
pad = 'terug.js'
req = urllib.request.Request('https://jtreinders.nl/' + pad,
                             headers={'Cache-Control': 'no-cache'})
with urllib.request.urlopen(req, timeout=35) as response:
    online = response.read()
    print(response.status, response.url, dict(response.headers))
lokaal = (pathlib.Path('site') / pad).read_bytes()
print('main', hashlib.sha256(lokaal).hexdigest())
print('live', hashlib.sha256(online).hexdigest())
print('gelijk', lokaal == online)
```

## Browsercontrole

`browser-live.json` is geproduceerd met Python Playwright en Chromium 151.0.7922.34, in twee nieuwe browsercontexts zonder bestaande gebruikersopslag, viewports 1280×850 en 390×850. Netwerk liep via de beheerde omgevingsproxy; TLS-verificatie bleef aan. Elke context:

- Opent de homepage, kiest Wiskunde en Natuurkunde met de zichtbare `[data-filter-vak]`-links en gebruikt browser-terug; controleert het Wiskunde-fragment.
- Opent de zeven exacte labpaden uit het JSON, wacht op `load` en vervolgens 800 ms, registreert status en titel en inspecteert `a[href*="index.html#vak-"]`.
- Klikt vanuit Geodriehoek, Meetlab en Toetslab daadwerkelijk op de eerste teruglink en leest op de homepage `#subject` uit. Inspectie van alleen de link wordt in de andere labs niet als uitgevoerde klik gepresenteerd.
- Verzamelt `pageerror` en HTTP-responses ≥400. De auditbrowser verzamelt niet alle consolemeldingen, `requestfailed`, externe requests of alle pas later geladen onderdelen. Afwezigheid van deze twee fouttypen is dus een beperkte waarneming.

De lokale bestaande homepage-suite is apart gestart met een HTTP-server vanuit `site/`, `BASE_URL=http://127.0.0.1:8766`, Node Playwright 1.56.0 en `BROWSER_EXECUTABLE` naar dezelfde tijdelijk geïnstalleerde Chromium. `homepage-lokaal.json` is het resultaat. De eerste start met de oude Playwright 1.47.0/beschikbare nieuwe Chromium-combinatie en beperkte sandbox mislukte vóór het uitvoeren van tests; de geslaagde herhaling gebruikte bovenstaande combinatie en toestemming voor de lokale browser/server. Er zijn geen repositorydependencies of testbestanden aangepast. Dit is geen exacte reproductie van de in CI vastgepinde browserversie.

## Geïsoleerde reproductie van uploaderhiaten

Dit voorbeeld importeert alleen de bestaande publicatielogica. Het gebruikt een in-memory dubbel en een tijdelijke lokale map; `main()` en de echte SSH-verbinding worden niet aangeroepen. Voer het uit vanuit de repositoryroot. De tijdelijke monkeypatches bestaan uitsluitend in dit Python-proces.

```python
import contextlib, importlib.util, io, json, pathlib, stat, tempfile, types

spec = importlib.util.spec_from_file_location(
    'deploy', '.github/scripts/sftp_publiceer_site.py')
deploy = importlib.util.module_from_spec(spec)
spec.loader.exec_module(deploy)

class FakeSFTP:
    def __init__(self, files):
        self.files = files
    def lstat(self, path):
        if path not in self.files:
            raise FileNotFoundError(path)
        return types.SimpleNamespace(st_mode=stat.S_IFREG,
                                     st_size=len(self.files[path]))
    def stat(self, path):
        return types.SimpleNamespace(st_mode=stat.S_IFDIR)
    def open(self, path, mode):
        if path not in self.files:
            raise FileNotFoundError(path)
        return io.BytesIO(self.files[path])

digest = deploy.sha256_bytes
local = {'index.html': {'grootte': 3, 'sha256': digest(b'new')}}
manifest = json.dumps({'sha256': {'index.html': digest(b'new')}}).encode()
remote = FakeSFTP({'/httpdocs/index.html': b'BAD',
                   '/httpdocs/versie.json': manifest})
assert deploy.vergelijk(remote, '/httpdocs', local) == ([], [], 1)
print('PASS reproductie: andere bytes met gelijke lengte gelden als gelijk')

with tempfile.TemporaryDirectory() as temp:
    deploy.LOCAL = pathlib.Path(temp)
    (deploy.LOCAL / 'index.html').write_bytes(b'new')
    (deploy.LOCAL / 'z.js').write_bytes(b'next')
    remote = FakeSFTP({})
    def interrupted_write(sftp, path, data):
        if path.endswith('z.js'):
            raise OSError('gesimuleerde onderbreking')
        sftp.files[path] = data
    deploy.schrijf_veilig = interrupted_write
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            deploy.publiceer(remote, '/httpdocs', 'publiceren', 'audit')
    except OSError:
        pass
    else:
        raise AssertionError('verwachte onderbreking ontbreekt')
    assert remote.files['/httpdocs/index.html'] == b'new'
    assert '/httpdocs/versie.json' not in remote.files
    print('PASS reproductie: gedeeltelijke publicatie zonder nieuw manifest')
```

De tweede proef abstraheert de schrijfoperatie om de sitebrede volgorde te testen. Hij bewijst niet dat de echte per-bestand-rename of hashcontrole faalt. Beide geconstateerde hiaten volgen ook rechtstreeks uit `vergelijk()` en de uploadlus van het ongewijzigde script.

## Actions-bewijs

`actions-bewijs.json` bevat een selectie van GitHub REST-responses voor `actions/runs/<id>` en `actions/runs/<id>/jobs?per_page=100`, plus gefilterde joblogregels. De run-URL's zijn opgenomen. Bij een herstart van een run hoort het actuele runresultaat bij de nieuwste `run_attempt`; de time-outs van run 40407946970 zijn daarom voor beide onderzochte pogingen vastgelegd. Een ontbrekende stap/log mag nooit als geslaagde controle worden geteld.

Voor een nieuwe audit: controleer tevens `branches/main`, `git/ref/tags/gepubliceerd` en release `laatste`; lees de workflow op de daadwerkelijk onderzochte commit. De bronbestanden en manifestcommit zijn belangrijker dan een release- of PR-versienummer. Branchbescherming is alleen beoordeeld via de beschikbare branchmetadata; secrets en Plesk-instellingen zijn niet uitgelezen.
