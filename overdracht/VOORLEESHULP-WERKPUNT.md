# Voorleeshulp — werkpunt voor later

Status: ontwerp vastleggen, nog niet implementeren. Datum: 24 oktober 2026.

Doel: gedeelde, optionele voorleeshulp voor opgaven, uitleg, hints en feedback. Leerling kiest zelf wat wordt voorgelezen; nooit automatisch geluid.

Bediening: per tekstblok een knop 'Lees voor', tijdens afspelen 'Pauzeer', daarna 'Verder lezen'; daarnaast 'Opnieuw' en 'Stop'. Instelbare snelheid 0,75×, 1×, 1,25× en 1,5×. Eén fragment tegelijk; wisselen van opgave stopt de vorige spraak.

Toegankelijkheid: echte knoppen met beschrijvende namen, minimaal 44×44 px, zichtbare focus, toetsenbordbediening, tekstuele status, geen kleur als enige signaal. Gebruik een bescheiden aria-live-statusmelding zonder volledige opgave dubbel aan te kondigen. Werkt ook als spraak niet beschikbaar is.

Technische richting: browser-spraak via SpeechSynthesis, zonder externe API. Test expliciet iOS/Safari, vooral pauzeren en hervatten. Als exact hervatten niet betrouwbaar werkt, duidelijk communiceren en opnieuw starten. Geen persoonsgegevens of opgaveteksten versturen.

Vakinhoud: voor formules, breuken, machten, eenheden en reactievergelijkingen een gecontroleerde voorleestekst naast de visuele notatie. Bijvoorbeeld v = s/t: 'snelheid is afstand gedeeld door tijd'. Geen ongecontroleerde automatische vervanging.

Acceptatie pilot: start/pauze/hervat/herhaal/stop, geen overlappende spraak, opgavewisseling stopt audio, bruikbaar zonder spraak, toetsenbord en VoiceOver/NVDA, iPhone Safari, correcte uitspraak van minimaal één formule en één reactievergelijking. Geen invloed op beoordeling of adaptieve voortgang.

Vervolg: pas na expliciete toestemming één pilotapp kiezen, actuele code en overdracht lezen, aparte implementatiebranch maken en testen. Deze documentatie wijzigt geen productiecode.
