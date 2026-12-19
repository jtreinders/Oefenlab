# Korfkoorts

Verborgen arcadekorfbalspel in de Speelhal (`site/speelhal/korfkoorts/`), twee tegen twee per vak. Het is een eigen spel: de teams (Rode Flitsen en Zeeleeuwen), de spelers, de tekeningen en de geluiden zijn zelf gemaakt.

- `site/speelhal/sport/motor.js`: de gedeelde sportmotor (camera, spelers, bal, besturing, geluid). Die is bedoeld om later ook te gebruiken voor handbal, basketbal en voetbal.
- `site/speelhal/korfkoorts/data.js`: de teams en de *Fluit jij?*-vragen.
- `site/speelhal/korfkoorts/spel.js`: de spelregels en de spellogica.

De spelregels volgen de korfbal-app (`site/lo/korfbal/regels.js`, bron: IKF/KNKV, Spelregels korfbal, geldig vanaf 1 september 2024):
- verdedigd schot (binnen armlengte, dichter bij de paal, aankijken, actief, en hetzelfde geslacht);
- de lijn is uit;
- schotklok van 25 seconden;
- vakwissel na elke twee doelpunten;
- niet lopen met de bal;
- strafworp op 2,5 meter voor de paal.

Een helft duurt in het spel 90 seconden; dat is arcade.
