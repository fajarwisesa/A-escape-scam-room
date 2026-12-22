"""Alat bantu tes di browser. Server dijalankan terpisah: npm run preview -- --port 4174"""
import json, os, sys, traceback
from playwright.sync_api import sync_playwright

URL = os.environ.get('CE_URL', 'http://localhost:4174/')
SHOTS = os.environ.get('CE_SHOTS', os.path.join(os.path.dirname(__file__), 'shots'))
SETTINGS = dict(lang='id', sound=False, music=False, speed='cepat', contrast=False, motion=True, countdown='normal')
os.makedirs(SHOTS, exist_ok=True)

class Game:
    def __init__(self, browser, size=(1280, 800), save=None, **settings):
        self.errors = []
        mobile = size[0] < 700
        self.ctx = browser.new_context(viewport=dict(width=size[0], height=size[1]), has_touch=mobile, is_mobile=mobile, reduced_motion='reduce' if settings.pop('reduce', True) else 'no-preference')
        self.page = p = self.ctx.new_page()
        p.set_default_timeout(8000)
        p.on('console', lambda m: self.errors.append(m.text) if m.type in ('error', 'warning') else None)
        p.on('pageerror', lambda e: self.errors.append('PAGE ' + str(e)))
        data = save or dict(v=2, settings={**SETTINGS, **settings}, cases={}, rank=0, v1=[])
        p.add_init_script("if(!sessionStorage.t){sessionStorage.t=1;localStorage.setItem('cyberEscape_v2',%s)}" % json.dumps(json.dumps(data)))
        p.goto(URL, wait_until='load')
    def save(self): return json.loads(self.page.evaluate("localStorage.getItem('cyberEscape_v2')"))
    def btn(self, name, exact=False): return self.page.get_by_role('button', name=name, exact=exact)
    def tap(self, name, exact=False): self.btn(name, exact).first.click()
    def reply(self, text): self.page.locator('.reply', has_text=text).click()
    def shot(self, name, full=False): self.page.screenshot(path=os.path.join(SHOTS, name + '.png'), full_page=full)
    def close(self): self.ctx.close()

def main(run):
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        try: ok = run(b)
        except Exception as e: print('GAGAL', str(e).split('Call log')[0][:300], [f'{f.name}:{f.lineno}' for f in traceback.extract_tb(e.__traceback__) if 'e2e' in f.filename]); ok = False
        finally: b.close()
    sys.exit(0 if ok is not False else 1)
