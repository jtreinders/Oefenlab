#!/usr/bin/env python3
"""Gerichte browsertest voor #2074 met het echte examen KB 2007-II."""
import asyncio
import os

from digitaal import naar_vraag, pagina, server
from playwright.async_api import async_playwright, expect


async def controle(browser, basis, breedte):
    pg = await pagina(browser, basis, breedte)
    await pg.goto(basis + '/examentrainer/digitaal.html?vak=nask1-kb')
    await pg.locator('[data-ex="NA1-KB-2007-2"]').click()
    await pg.locator('#dg-begin').click()

    await naar_vraag(pg, 32)
    rooster = pg.get_by_role('img', name='Rooster voor maximale last', exact=False)
    await expect(rooster).to_be_visible()
    assert await rooster.evaluate('(img) => img.complete && img.naturalWidth > 0')

    await naar_vraag(pg, 31)
    doek = pg.get_by_role('application', name='Tekenvlak', exact=False)
    await doek.press('Enter')
    await naar_vraag(pg, 32)
    eigen = pg.get_by_role('img', name='Jouw grafiek uit vraag 31', exact=False)
    await expect(eigen.locator('svg circle')).to_have_count(1)
    await expect(eigen.locator('button')).to_have_count(0)

    veld = pg.get_by_role('textbox', name='De grootte van de maximale last', exact=False)
    await veld.fill('4,6 ton')
    await pg.locator('#n-overzicht').click()
    await pg.locator('#lever-in').click()
    await pg.locator('#lever-ja').click()
    await naar_vraag(pg, 32)
    await expect(veld).to_have_value('4,6 ton')
    await expect(pg.locator('#dg-nakijk')).to_contain_text('met een marge van 0,3 ton')
    assert not pg._fouten and not pg._extern, (pg._fouten, pg._extern)
    await pg.context.close()
    print(f'{breedte}px: rooster, eigen grafiek, invulveld en correctievoorschrift gecontroleerd')


async def controle_afgeschermd(browser, basis):
    pg = await pagina(browser, basis, 1280)
    await pg.goto(basis + '/examentrainer/digitaal.html?vak=nask2-gt&ex=NA2-GT-1999-2')
    await expect(pg.locator('[data-ex="NA2-GT-1999-1"]')).to_be_visible()
    await expect(pg.locator('[data-ex="NA2-GT-1999-2"]')).to_have_count(0)
    await expect(pg.locator('#examen')).to_be_hidden()
    assert not pg._fouten and not pg._extern, (pg._fouten, pg._extern)
    await pg.context.close()
    print('NaSk2 GL/TL 1999-II is ook via een directe URL verborgen.')


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'))
        basis = server()
        for breedte in (1280, 390):
            await controle(browser, basis, breedte)
        await controle_afgeschermd(browser, basis)
        await browser.close()


if __name__ == '__main__':
    asyncio.run(main())
