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


_case = None
def case():
    """Data kasus asli, dibaca lewat Node, jadi tes tidak menyalin naskah."""
    global _case
    if _case is None:
        import subprocess
        out = subprocess.run(['node', '-e', "import('./src/cases/otp.ts').then(m=>console.log(JSON.stringify(m.otp)))"], capture_output=True, text=True, encoding='utf-8', cwd=os.path.join(os.path.dirname(__file__), '..'))
        _case = json.loads(out.stdout)
    return _case


def open_cs(g, lang='id'):
    if not g.page.locator('.stranger').count():
        g.page.locator('.alert-open, .foot.link', has_text=case()['people']['cs']['name'][lang]).first.click()


def walk(g, path, lang='id', node=None):
    """Mainkan jalur berisi id pilihan. '#blokir' = blokir dari chat, '#beku' = bekukan kartu di app bank."""
    p, nodes = g.page, case()['nodes']; node = node or case()['start']; call = False
    for step in path:
        if step == '#blokir':
            open_cs(g, lang); p.locator('.stranger .btn').last.click(); p.locator('.confirm .danger').click(); return
        if step == '#beku':
            p.locator('.dock-bank').click(); p.locator('.bank-btn').click(); p.locator('.confirm .danger').click(); return
        n = nodes[node]
        if n['channel'] == 'telepon' and not call: p.locator('.answer').click()
        if n['channel'] == 'chat' and node != case()['start'] and not call: open_cs(g, lang)
        call = n['channel'] == 'telepon'
        ch = next(x for x in n['choices'] if x['id'] == step)
        p.locator('.reply', has_text=ch['text'][lang]).click()
        node = ch['go'].get('node')
