"""Alat bantu tes di browser. Server dijalankan terpisah, alamatnya di CE_URL."""
import functools, glob, hashlib, json, os, subprocess, sys, tempfile, traceback
from playwright.sync_api import sync_playwright

URL = os.environ.get('CE_URL', 'http://127.0.0.1:4181/')
BROWSER = os.environ.get('CE_BROWSER', 'chromium') # atau firefox, atau webkit (mesin Safari)
SHOTS = os.environ.get('CE_SHOTS', os.path.join(os.path.dirname(__file__), 'shots', *([BROWSER] if BROWSER != 'chromium' else [])))
SETTINGS = dict(lang='id', sound=False, music=False, speed='cepat', contrast=False, motion=True, countdown='normal')
TRAILS = ['skrip', 'rekening', 'situs', 'data'] # jejak yang bisa dibawa ke kasus akhir
os.makedirs(SHOTS, exist_ok=True)

# Memberi halaman giliran menyelesaikan pekerjaannya. Di browser yang lambat, React baru memasang jam sesaat setelah
# layarnya berubah. Kalau jam dimajukan di celah itu, hitungan mundurnya tidak ikut maju.
TURN = "async () => { for (let i = 0; i < 8; i++) await new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = ok; c.port2.postMessage(0); }); }"

class Game:
    def __init__(self, browser, size=(1280, 800), save=None, path='', **settings):
        self.errors = []
        mobile = size[0] < 700
        self.ctx = browser.new_context(viewport=dict(width=size[0], height=size[1]), has_touch=mobile, **(dict(is_mobile=mobile) if BROWSER != 'firefox' else {}), # Firefox tidak punya mode HP di Playwright
            reduced_motion='reduce' if settings.pop('reduce', True) else 'no-preference', service_workers='block') # simpanan offline dites sendiri di flows.py offline
        self.page = p = self.ctx.new_page()
        p.set_default_timeout(5000 if BROWSER == 'chromium' else 15000); # WebKit dan Firefox kadang kehabisan giliran saat banyak browser berjalan bersamaan
        p.set_default_navigation_timeout(20000) # membuka halaman bisa lama kalau komputernya sedang sibuk
        p.on('console', lambda m: self.errors.append(m.text) if m.type in ('error', 'warning') and 'Service Worker registration blocked' not in m.text else None)
        p.on('pageerror', lambda e: self.errors.append('PAGE ' + str(e)))
        data = save or dict(v=2, settings={**SETTINGS, **settings}, cases={}, rank=0, v1=[])
        p.add_init_script("if(!sessionStorage.t){sessionStorage.t=1;localStorage.setItem('cyberEscape_v2',%s)}" % json.dumps(json.dumps(data)))
        p.clock.install() # waktu tetap berjalan sendiri, tapi bisa dipercepat dengan run_for
        clock, forward = p.clock, p.clock.run_for
        clock.run_for = lambda ms: (p.evaluate(TURN), forward(ms))
        # Halaman bisa selesai dimuat sebelum React sempat menggambar, jadi tiap membuka halaman ditunggu dulu sampai ada isinya.
        for name in ('goto', 'reload'): setattr(p, name, functools.partial(self.open, getattr(p, name)))
        p.goto(URL + path, wait_until='load')
    def open(self, how, *a, **k): how(*a, **k); self.page.wait_for_selector('#root > *', state='attached')
    def save(self): return json.loads(self.page.evaluate("localStorage.getItem('cyberEscape_v2')"))
    def btn(self, name, exact=False): return self.page.get_by_role('button', name=name, exact=exact)
    def tap(self, name, exact=False): self.btn(name, exact).first.click()
    def reply(self, text): self.page.locator('.reply', has_text=text).click()
    def shot(self, name, full=False): self.page.screenshot(path=os.path.join(SHOTS, name + '.png'), full_page=full, timeout=30000)
    def close(self): self.ctx.close()

def main(run):
    with sync_playwright() as pw:
        b = getattr(pw, BROWSER).launch()
        try: ok = run(b)
        except Exception as e: print('GAGAL', str(e).split('Call log')[0][:300], [f'{f.name}:{f.lineno}' for f in traceback.extract_tb(e.__traceback__) if 'e2e' in f.filename]); ok = False
        finally: b.close()
    sys.exit(0 if ok is not False else 1)


ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

@functools.cache
def _version():
    """Sidik jari semua kode dan naskah. Satu huruf saja berubah, simpanan jalurnya tidak terpakai lagi."""
    h = hashlib.sha256()
    for f in sorted([*glob.glob(ROOT + '/src/**/*.ts', recursive=True), ROOT + '/e2e/plan.ts']): h.update(f.encode() + open(f, 'rb').read())
    return h.hexdigest()

def node(*args):
    """Data kasus asli, dibaca lewat Node, jadi tes tidak menyalin naskah. Hasilnya disimpan sementara, karena puluhan proses tes menanyakan hal yang sama."""
    box = os.path.join(tempfile.gettempdir(), 'cyber-escape-e2e'); os.makedirs(box, exist_ok=True)
    kept = os.path.join(box, hashlib.sha256(json.dumps([_version(), args]).encode()).hexdigest()[:32] + '.json')
    if os.path.exists(kept): return json.load(open(kept, encoding='utf-8'))
    out = subprocess.run(['node', '--no-warnings', *args], capture_output=True, text=True, encoding='utf-8', cwd=ROOT)
    if out.returncode: raise RuntimeError(out.stderr[-400:])
    data = json.loads(out.stdout)
    try:
        with open(f'{kept}.{os.getpid()}', 'w', encoding='utf-8') as f: f.write(out.stdout)
        os.replace(f'{kept}.{os.getpid()}', kept)
    except OSError: pass # dua proses menyimpan bersamaan, isinya sama
    return data

@functools.cache
def case(id='otp'): return node('-e', "import('./src/cases/index.ts').then(m=>console.log(JSON.stringify(m.caseById('%s'))))" % id)
@functools.cache
def every(id): return node('e2e/plan.ts', id, 'semua')
@functools.cache
def _plan(id, path): return node('e2e/plan.ts', id, 'jalan', *path)


def open_chat(g, name):
    """Buka percakapan dengan orang ini lewat daftar pesan, kecuali sudah terbuka."""
    p = g.page
    if p.locator('.chat .bar h2').count() and p.locator('.chat .bar h2').inner_text() == name: return
    p.locator('.dock-inbox').click(); p.locator('.row', has=p.get_by_text(name, exact=True)).click()

def settle(g):
    """Majukan jam sampai semua pesan selesai diketik. Satu putaran untuk satu pesan, karena jeda berikutnya baru dipasang setelah layarnya berubah."""
    for _ in range(16):
        g.page.clock.run_for(1000)
        if g.page.evaluate("!document.querySelector('.dots') && !!document.querySelector('.reply,.answer,.page-row .btn,.after,.foot.link,.peek,.official,.profile,.mail,.on-hold,.hangup')"): return

def do(g, s, lang='id'):
    """Satu langkah dari plan.ts, dengan klik sungguhan."""
    p, who = g.page, s['who'][lang]
    if s['channel'] == 'telepon':
        if p.locator('.on-hold').count(): p.locator('.on-hold').click()
        if p.locator('.answer').count(): p.locator('.answer').click(); settle(g)
    if s['do'] == 'reply':
        if s['channel'] in ('web', 'app'):
            if p.locator('.on-hold').count(): p.locator('.on-hold').click()
            p.locator('.page-row .btn').get_by_text(s['text'][lang], exact=True).click()
        else:
            if s['channel'] == 'chat':
                open_chat(g, who)
                if not p.locator('.reply').count(): settle(g)
            p.locator('.reply').get_by_text(s['text'][lang], exact=True).click()
    elif s['do'] == 'block':
        if s['channel'] == 'telepon': p.locator('.hangup').click()
        elif s['mail']: open_chat(g, who); p.locator('.mail-scroll>.btn').click()
        else: open_chat(g, who); p.locator('.stranger .btn').last.click()
        p.locator('.confirm .danger').click()
    elif s['do'] == 'expire':
        if s['channel'] == 'chat': open_chat(g, who)
        line = p.locator('.deadline'); line.wait_for(); first = line.all_inner_texts()
        for _ in range(20): # pastikan hitungannya sudah jalan sebelum jamnya diloncatkan
            p.clock.run_for(1000)
            if line.all_inner_texts() != first: break
        p.clock.run_for(s['sec'] * 1000 + 500)
    elif s['do'] == 'probe' and s['where'] in ('profil', 'pesan', 'tautan', 'pengirim'):
        if s['where'] == 'profil' and s['channel'] == 'telepon': p.locator('.dock-inbox').click()
        open_chat(g, who)
        if s['where'] == 'profil': p.locator('.stranger .btn').first.click()
        if s['where'] == 'tautan': p.locator('.attach,.mail-open').first.click()
        if s['where'] == 'pengirim': p.locator('.mail-from .btn').click()
    else:
        where = s.get('where') or s['do']
        if where == 'buka': open_chat(g, who); p.locator('.attach,.mail-open').first.click(); p.locator('.peek-row .btn').first.click()
        if where == 'kontak': p.locator('.dock-contacts').click(); p.locator('.rows .row', has=p.get_by_text(case_contact(s['target'])[lang], exact=True)).locator('.btn').click()
        if where == 'app': p.locator('.dock-apps').click(); p.locator('.app-' + s['target']).click()
        if where == 'app' and s['do'] == 'app':
            p.locator('.official-btn').get_by_text(s['text'][lang], exact=True).click()
            if s['sure']: p.locator('.confirm .danger').click() # layar masuk app langsung jalan, tombol lain minta dipastikan dulu
    settle(g)
    for line in s.get('shows', []): p.locator('.screen').get_by_text(line[lang], exact=True).first.wait_for()

@functools.cache
def _contacts(): return {c['id']: c['name'] for c in node('-e', "import('./src/phone/contacts.ts').then(m=>console.log(JSON.stringify(m.contacts)))")}
def case_contact(id): return _contacts()[id]

def walk(g, path, lang='id', id='otp', after=()):
    """Mainkan jalur berisi id pilihan. '?x' mengecek, '#' memblokir. `after`: langkah yang sudah dimainkan sebelumnya."""
    for s in _plan(id, (*after, *path))['steps'][len(after):]: do(g, s, lang)


def tour(b, size, lang):
    """Berhenti di setiap layar baru sejak Bab 1, untuk pemeriksaan tata letak dan aksesibilitas."""
    def new(id=None, cases={}, path=()):
        now = {'current': dict(caseId=id, seed=1, retry=False, actions=[], trails=TRAILS)} if id else {}
        g = Game(b, size=size, save=dict(v=2, settings={**SETTINGS, 'lang': lang}, cases=cases, rank=0, v1=[], **now), path='#main' if id else '')
        if id: settle(g); walk(g, path, lang, id)
        return g
    rec = lambda n: dict(score=n, ending='lapor', result='aman', check=2, calm=0, slips=0, lost=0, plays=1)
    g = new(cases={'otp': rec(70)}); yield 'beranda dua pesan', g; g.close()
    g = new('diamond', path=['gas']); p = g.page; yield 'grup', g
    p.locator('.attach').click(); g.page.wait_for_timeout(60); yield 'intip alamat', g
    p.locator('.peek-row .btn').first.click(); p.locator('.web').wait_for(); yield 'halaman web', g
    p.locator('.dock-apps').click(); yield 'aplikasi', g
    p.locator('.app-arena').click(); g.page.wait_for_timeout(60); yield 'app arena', g
    p.locator('.official-btn').click(); yield 'konfirmasi arena', g
    p.locator('.on-hold').click(); walk(g, ['masuk', 'gratis'], lang, 'diamond', after=['gas', 'buka']); yield 'admin mendesak', g; g.close()
    g = new('resi', path=['makasih']); p = g.page; open_chat(g, case('resi')['people']['kurir']['name'][lang]); yield 'kurir', g
    p.locator('.attach').click(); g.page.wait_for_timeout(60); yield 'isi file', g
    p.locator('.peek-row .btn').first.click(); p.locator('.dialog').wait_for(); yield 'izin', g
    p.locator('.page-row .btn').last.click(); settle(g); yield 'terkuras', g; g.close()
    g = new('satpam', {k: rec(70) for k in ('otp', 'resi', 'diamond')}, ['oke']); p = g.page
    for _ in range(8): p.clock.run_for(1000)
    yield 'akibat selingan', g
    p.locator('.after-next').click(); yield 'rapor naik rank', g
    p.locator('.chapter .btn').click(); yield 'rapor umum', g
    p.locator('.brand').click(); yield 'beranda bab 2', g; g.close()
    g = new('verifikasi'); p = g.page; yield 'email palsu', g
    p.locator('.mail-from .btn').click(); g.page.wait_for_timeout(60); yield 'alamat pengirim', g
    p.locator('.peek-row .btn').click(); p.locator('.mail-open').click(); g.page.wait_for_timeout(60); yield 'intip tombol email', g
    p.locator('.peek-row .btn').first.click(); p.locator('.web').wait_for(); yield 'halaman verifikasi', g; g.close()
    g = new('login'); p = g.page; yield 'email asli', g
    p.locator('.mail-scroll>.btn').click(); yield 'konfirmasi hapus email', g
    p.locator('.dock-inbox').click(); yield 'daftar pesan dengan email', g
    p.locator('.dock-apps').click(); p.locator('.app-rona').click(); g.page.wait_for_timeout(60); yield 'app rona', g
    p.locator('.official-btn').click(); yield 'konfirmasi rona', g
    walk(g, ['buka'], lang, 'login', after=['?app']); yield 'halaman rona', g; g.close()
    g = new('beku', path=['beres', 'uang']); yield 'mita', g
    walk(g, ['kirim'], lang, 'beku', after=['beres', 'uang']); yield 'uang dikirim', g
    walk(g, ['bekukan'], lang, 'beku', after=['beres', 'uang', 'kirim'])
    for _ in range(8): g.page.clock.run_for(1000)
    yield 'akibat rona', g; g.close()
    g = new('premium'); p = g.page; yield 'premium di grup', g
    walk(g, ['buka'], lang, 'premium'); yield 'halaman unduhan', g
    walk(g, ['unduh'], lang, 'premium', after=['buka']); yield 'peringatan pelindung', g; g.close()
    g = new('patungan', path=['siapa']); yield 'tagihan', g; g.close()
    g = new('kerja', path=['jadi', 'mau']); yield 'selvi', g
    walk(g, ['udah', 'lagi', 'kok', 'grup'], lang, 'kerja', after=['jadi', 'mau']); p = g.page; open_chat(g, {'id': 'Mitra Prioritas 07', 'en': 'Priority Partners 07'}[lang]); settle(g); yield 'grup mitra', g
    p.locator('.stranger .btn').last.click(); yield 'konfirmasi keluar grup', g
    p.locator('.confirm .btn').last.click(); p.locator('.stranger .btn').first.click(); yield 'profil grup', g
    walk(g, ['setor', 'buka'], lang, 'kerja', after=['jadi', 'mau', 'udah', 'lagi', 'kok', 'grup', '?profilgrup']); yield 'dasbor', g; g.close()
    g = new('ai'); p = g.page; yield 'lirih', g
    walk(g, ['paket', 'yakin', 'tidur'], lang, 'ai'); yield 'lirih minta verifikasi', g
    p.locator('.attach').last.click(); g.page.wait_for_timeout(60); yield 'intip verifikasi', g
    p.locator('.peek-row .btn').first.click(); p.locator('.web').wait_for(); yield 'halaman lirih', g; g.close()
    g = new('ibu', path=['uji']); yield 'nomor baru ibu', g; g.close()
    awal = ['bukan', 'saldo']; g = new('lemot', path=awal); p = g.page; yield 'minta pin', g
    walk(g, ['tutup', 'hapus'], lang, 'lemot', after=awal); yield 'app tidak bisa dihapus', g
    p.locator('.dock-apps').click(); p.locator('.app-bank').click(); p.locator('.official-lock').first.wait_for(); yield 'app bank direkam', g
    walk(g, ['mati'], lang, 'lemot', after=[*awal, 'tutup', 'hapus']); yield 'rani tanpa internet', g
    p.locator('.dock-apps').click(); p.locator('.app-bank').click(); p.locator('.official-lock').wait_for(); yield 'app bank tanpa internet', g
    walk(g, ['pinjam'], lang, 'lemot', after=[*awal, 'tutup', 'hapus', 'mati']); yield 'bank dari hp rani', g; g.close()
    semua = {k: {**rec(60), 'trails': TRAILS[i % 4:i % 4 + 1]} for i, k in enumerate(('otp', 'resi', 'diamond', 'satpam', 'verifikasi', 'login', 'beku', 'premium', 'patungan', 'kerja', 'ai', 'ibu', 'lemot'))}
    g = new('telepon-ibu', semua, ['kos']); p = g.page
    p.locator('.answer').wait_for(); yield 'ibu menelepon', g
    p.locator('.answer').click(); settle(g); yield 'ibu tidak percaya', g
    if p.locator('.dock-notes').is_visible(): p.locator('.dock-notes').click(); yield 'catatan dengan jejak', g # di layar lebar Catatan sudah tampil di samping
    p.locator('.dock-contacts').click(); p.locator('.on-hold').click(); awal = ['kos', 'tenang', 'joko', 'kabar']
    walk(g, awal[1:3], lang, 'telepon-ibu', after=awal[:1]); yield 'pak joko', g
    walk(g, ['kabar', 'terima', 'situs'], lang, 'telepon-ibu', after=awal[:3])
    for _ in range(8): p.clock.run_for(1000)
    yield 'akibat akhir', g
    p.locator('.after-next, .after .alert-open').last.click()
    for k in (0, 1): p.locator('.reasons label').nth(k).click()
    p.locator('.reasons .primary').click(); p.clock.run_for(3000); p.locator('.replies .primary').click(); p.locator('.report h1').wait_for(); yield 'rapor akhir', g
    p.locator('.chapter .btn').click(); yield 'rapor umum lengkap', g
    p.locator('.brand').click(); yield 'beranda selesai', g; g.close()
