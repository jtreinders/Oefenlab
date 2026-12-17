#!/usr/bin/env python3
"""Loopt Starten met NaSk echt door: vrij proberen, uitleg, rondes en geblokkeerde opslag, op drie breedtes."""
import argparse, shutil
from playwright.sync_api import sync_playwright, expect
p = argparse.ArgumentParser(); p.add_argument('--url', default='http://127.0.0.1:8770'); p.add_argument('--browser', default=shutil.which('chromium'))
a = p.parse_args(); URL = a.url + '/natuurkunde/nask-startlab/index.html'; fout = []
def smal(q, waar):
    n = q.evaluate('document.documentElement.scrollWidth-innerWidth')
    assert n <= 0, f'{waar}: {n}px te breed'
def ronde(q, voor=False):
    for n in range(6):
        for _ in range(8):
            if q.locator('#verder').count(): break
            if voor: q.click('#voor')
            else: q.locator('.step:not(.done) [data-v]:not(:disabled)').first.click()
        q.click('#verder')
    expect(q.locator('#rtitel')).to_be_visible()
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=a.browser)
    for breed, blok in [(1280, False), (390, False), (320, True)]:
        c = b.new_context(viewport={'width': breed, 'height': 850}, reduced_motion='no-preference' if breed == 1280 else 'reduce'); q = c.new_page()
        q.on('pageerror', lambda e: fout.append(str(e)))
        q.on('request', lambda r: None if r.url.startswith((a.url, 'data:')) else fout.append(r.url))
        if blok: q.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('dicht')}})")
        q.goto(URL); expect(q.locator('[data-tab=vrij]')).to_have_attribute('aria-selected', 'true'); expect(q.locator('#route li')).to_have_count(5); expect(q.locator('#stage img')).to_be_visible(); smal(q, 'start')
        q.click('#vrij [data-q="0"][data-a="nat"]'); expect(q.locator('#vrij')).to_contain_text('Niet goed'); q.click('#vrij [data-q="0"][data-a="bio"]'); expect(q.locator('#vrij')).to_contain_text('Goed!')
        q.select_option('#doe', 'materiaal'); q.click('[data-m=hout]'); expect(q.locator('#vrij')).to_contain_text('Dit past niet'); q.click('[data-m=staal]'); expect(q.locator('#vrij')).to_contain_text('Dit past.'); smal(q, 'materiaal')
        q.select_option('#doe', 'verandering'); q.select_option('#vk', 'roesten'); q.click('[data-j=nieuw]'); q.click('#vspeel'); expect(q.locator('#vrij')).to_contain_text('Goed voorspeld', timeout=9000); smal(q, 'verandering')
        for o in ['vak', 'materiaal', 'verandering']:
            q.click('[data-tab=uitleg]'); q.select_option('#ondkies', o)
            while q.locator('#wvol').is_enabled(): q.click('#wvol'); smal(q, 'uitleg')
        q.click('[data-tab=oefen]')
        for o in ['vak', 'materiaal', 'verandering', 'mix']:
            q.click(f'[data-start={o}]'); smal(q, o); ronde(q, voor=o == 'mix'); q.click('#terug')
        q.goto(URL + '?onderdeel=verandering&tab=oefen'); expect(q.locator('.qhead')).to_contain_text('nieuwe stof')
        c.close(); print('PASS', breed, 'opslag dicht' if blok else '')
    b.close()
assert not fout, fout
