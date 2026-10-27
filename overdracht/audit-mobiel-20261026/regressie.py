"""Bestaande browserrunner, alleen browserpad aangepast voor deze audithost.
Uitvoeren vanuit de repositoryroot. Geen wijzigingen in tools/ of applicaties.
"""
import runpy
from playwright.async_api import BrowserType
original = BrowserType.launch
async def launch(self, *args, **kwargs):
    kwargs['executable_path'] = '/usr/bin/chromium'
    kwargs['args'] = kwargs.get('args', []) + ['--no-sandbox']
    return await original(self, *args, **kwargs)
BrowserType.launch = launch
runpy.run_path('tools/browsertest.py', run_name='__main__')
