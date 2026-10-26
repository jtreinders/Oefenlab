# Fase 7f – vormgeving en animatie Daniellcel

## Wijzigingen
De Daniellcel op PR #201 heeft een digitaal getekende voltmeter gekregen met een zichtbare display, meetinstrumentaansluitingen en kabels. Het elektronenspoor volgt nu het volledige traject over de aansluitingen en door het meetinstrument; dit is bewust een **schematische representatie van elektronentransport in een gesloten stroomkring**, geen letterlijk fysisch pad door voltmeteronderdelen. De U-vormige zoutbrug heeft een heldere buisrand en een gekleurde binnenlaag. Elektronen-, chloride- en kaliumdeeltjes verdwijnen geleidelijk aan de uiteinden van hun herhalende pad om harde beeldsprongen te verminderen.

## Validatie en resterend werk
JavaScript uit het HTML-moduleblok is syntactisch gecontroleerd. Geen actuele Chromium- of Safari-browsertest, geen controle van daadwerkelijke bewegingspaden op het scherm en geen volledige CI-uitvoering. Om de door de gebruiker goedgekeurde mockup te benaderen is nog een visuele browserscreenshot nodig; de huidige SVG is slechts een verdere stap. Prioriteiten: SVG-rendering, geselecteerde halfreacties, interactief starten/stoppen/reset, iPhone-weergave en volledige chemische inhoudstest. PR blijft draft; geen live site-publicatie.
