"""Alur penuh di browser: python e2e/flows.py <nama skenario ...>. Tanpa nama: semuanya."""
import sys
from kit import *

ENDINGS = {
    'lapor': ['jadi', 'siapa', 'bukti', 'ragu', 'kenapa', 'heran', 'janggal', 'sendiri'],
    'blokir': ['siang', '#blokir'],
    'nyaris': ['jadi', 'bukan', 'otp', 'kasih', 'kok', 'stop'],
    'separuh': ['jadi', 'bukan', 'kasih', '#blokir'],
    'rugi': ['jadi', 'cek', 'nurut', 'kasih', 'kasih2'],
}
SALDO = dict(lapor=1250000, blokir=1250000, nyaris=800000, separuh=800000, rugi=50000)
errors = []
def check(ok, msg):
    if not ok: errors.append(msg)
def rp(n): return f'Rp{n:,}'
def finish(g, lang, picks=(0, 1)):
    p = g.page
    p.locator('.alert .icon-btn').wait_for(); saldo = p.locator('.after-balance').inner_text()
    p.locator('.after .alert-open').last.click()
    for i in picks: p.locator('.reasons label').nth(i).click()
    p.locator('.reasons .primary').click(); p.locator('.replies .primary').click(); p.locator('.report h1').wait_for()
    return saldo

def endings(b, lang):
    for end, path in ENDINGS.items():
        g = Game(b, size=(375, 667) if lang == 'id' else (1280, 800), lang=lang); p = g.page
        p.locator('.big').click(); walk(g, path, lang)
        saldo = finish(g, lang); e = case()['endings'][end]; s = g.save()
        want = rp(SALDO[end]).replace(',', '.') if lang == 'id' else rp(SALDO[end])
        check(want in saldo, f'{end}/{lang}: saldo {saldo!r}, seharusnya {want}')
        check(p.locator('.report h1').inner_text() == e['title'][lang], f'{end}/{lang}: judul rapor salah')
        check(p.locator('.score b').inner_text() == str(s['cases']['otp']['score']), f'{end}/{lang}: nilai di rapor beda dengan simpanan')
        check(s['cases']['otp']['ending'] == end, f'{end}/{lang}: ending tersimpan {s["cases"]["otp"]["ending"]}')
        check(p.locator('.slip').count() == {'lapor': 0, 'blokir': 0, 'nyaris': 1, 'separuh': 1, 'rugi': 3}[end], f'{end}/{lang}: jumlah titik terpancing {p.locator(".slip").count()}')
        body = p.locator('.report').inner_text(); check('{' not in body and 'undefined' not in body, f'{end}/{lang}: teks mentah di rapor')
        g.shot(f'rapor-{end}-{lang}', True); check(not g.errors, f'{end}/{lang}: {g.errors}'); g.close()

def ending_id(b): endings(b, 'id')
def ending_en(b): endings(b, 'en')

def ulang(b):
    g = Game(b); p = g.page; g.tap('Mulai'); walk(g, ENDINGS['rugi']); finish(g, 'id'); first = g.save()['cases']['otp']
    p.locator('.slip .btn').last.click(); p.locator('.reply').first.wait_for()
    check(len(g.save()['current']['actions']) == 4 and g.save()['current']['retry'], 'ulang: tidak ditandai sebagai ulangan')
    p.locator('.reply', has_text='kok saldo').click(); p.locator('.reply', has_text='telepon bank').click(); finish(g, 'id')
    now = g.save()['cases']['otp']; check(now['ending'] == 'nyaris' and now['score'] > first['score'], f'ulang: {first} -> {now}')
    g.tap('Main lagi'); p.locator('.reply').first.wait_for(); check(p.locator('.bubble.mine').count() == 0, 'main lagi: tidak mulai dari awal')
    p.go_back(); p.wait_for_timeout(200); check(not g.errors, g.errors); g.close()

def waktu(b):
    for mode, sec in (('normal', 45), ('double', 90), ('off', None)):
        g = Game(b, countdown=mode); p = g.page; p.clock.install(); p.reload(); p.locator('.big').click()
        def ff(n):
            for _ in range(n): p.clock.run_for(1000)
        for t in ('Jadi dong',): ff(4); p.locator('.reply', has_text=t).click()
        ff(8); p.locator('.alert-open', has_text='CS Bank').click(); p.locator('.reply', has_text='Bukan saya').click(); ff(12); p.locator('.reply', has_text='Kok di SMS').click(); ff(2)
        ring = p.locator('.answer'); ff(20); check(ring.count() == 1, f'{mode}: telepon tidak berdering terus'); ring.click(); ff(9)
        if sec is None:
            ff(60); check(p.locator('.deadline').count() == 0, 'mati: hitungan mundur masih tampil'); check(p.locator('.reply', has_text='kenapa butuh').count() == 1, 'mati: tetap berpindah'); g.close(); continue
        left = p.locator('.deadline').inner_text(); check('0:' in left or '1:' in left, f'{mode}: tenggat {left!r}')
        p.get_by_role('button', name='Setelan').click(); ff(sec + 5); check(p.locator('.reply', has_text='kenapa butuh').count() == 1, f'{mode}: waktu tetap jalan saat Setelan terbuka'); p.locator('dialog .icon-btn').click()
        p.locator('.dock-bank').click(); ff(3); check(p.locator('.on-hold').count() == 1, f'{mode}: penipu tidak menunggu di telepon'); p.locator('.on-hold').click()
        ff(sec); check('expire' in [a['t'] for a in g.save()['current']['actions']], f'{mode}: waktu habis tidak tercatat')
        ff(9); check(p.locator('.reply', has_text='Tadi katanya mepet').count() == 1, f'{mode}: penipu tidak membujuk setelah waktu habis')
        check(not g.errors, g.errors); g.close()

def lanjut(b):
    g = Game(b); p = g.page; g.tap('Mulai'); walk(g, ['jadi', 'bukan', 'otp']); p.locator('.answer').click(); p.locator('.reply').first.wait_for()
    before = p.locator('.voice p').all_inner_texts(); p.reload(); p.locator('.reply').first.wait_for()
    check(p.locator('.answer').count() == 0 and p.locator('.voice p').all_inner_texts() == before, 'lanjut: percakapan telepon berubah setelah dimuat ulang')
    p.goto(URL); check(g.btn('Lanjutkan').count() == 1, 'lanjut: tidak ada tombol Lanjutkan'); g.tap('Lanjutkan'); p.locator('.reply').first.wait_for()
    p.go_back(); check(g.btn('Lanjutkan').is_visible(), 'tombol kembali tidak ke Beranda'); p.go_forward(); p.locator('.reply').first.wait_for()
    # ganti bahasa di tengah telepon
    g.tap('English'); check(p.locator('html').get_attribute('lang') == 'en', 'lang tidak berubah')
    en = [m['text']['en'] for n in case()['nodes'].values() for m in n['say']]
    check(all(any(x.strip() in e or e in x for e in en) for x in p.locator('.voice p:not(.mine)').all_inner_texts()), 'ganti bahasa: masih ada teks lama'); check(not g.errors, g.errors); g.close()

def ganda(b):
    g = Game(b); p = g.page; g.tap('Mulai'); r = p.locator('.reply').first; r.wait_for()
    r.evaluate('e => { e.click(); e.click(); e.click(); }'); p.wait_for_timeout(300)
    check(len(g.save()['current']['actions']) == 1, f'klik ganda: {g.save()["current"]["actions"]}'); check(not g.errors, g.errors); g.close()

def tanpa_simpan(b):
    ctx = b.new_context(viewport=dict(width=1280, height=800), locale='id-ID'); p = ctx.new_page(); bad = []; p.on('pageerror', lambda e: bad.append(str(e)))
    p.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new DOMException('x','SecurityError')}})"); p.goto(URL)
    check('menolak menyimpan' in p.locator('.home').inner_text(), 'penyimpanan diblokir: tidak ada pemberitahuan'); p.locator('.big').click(); p.locator('.reply').first.click(timeout=8000); check(not bad, bad); ctx.close()
    for junk in ('{', 'null', '[]', '{"v":2}', '{"v":2,"current":{"caseId":"x"}}', '{"v":2,"current":{"caseId":"otp","seed":1,"actions":[{"t":"choose","id":"zzz"}]},"cases":{"otp":5},"rank":99}'):
        ctx = b.new_context(); p = ctx.new_page(); bad = []; p.on('pageerror', lambda e: bad.append(str(e))); p.add_init_script("localStorage.setItem('cyberEscape_v2',%s)" % json.dumps(junk)); p.goto(URL + '#rapor'); p.goto(URL + '#main'); p.reload(); p.locator('.big').click(); p.locator('.reply').first.wait_for(); check(not bad, f'simpanan rusak {junk}: {bad}'); ctx.close()

def keyboard(b):
    g = Game(b); p = g.page; k = p.keyboard
    def focus(): return p.evaluate("(e=>e===document.body?'BODY':(e.className||e.tagName)+'|'+e.textContent.trim().slice(0,60))(document.activeElement)")
    def go(text, limit=60):
        for _ in range(limit):
            if text in focus(): k.press('Enter'); return
            k.press('Tab')
        check(False, f'keyboard: tidak bisa mencapai {text!r}, berhenti di {focus()!r}')
    go('Mulai'); p.locator('.reply').first.wait_for(); check(focus() != 'BODY', 'fokus hilang setelah Mulai'); go('Jadi dong')
    p.locator('.alert-open', has_text='CS Bank').wait_for(); check(focus() != 'BODY', 'fokus hilang setelah membalas'); go('CS Bank'); p.locator('.reply').first.wait_for(); check(focus() != 'BODY', 'fokus hilang setelah buka chat')
    go('dock-bank'); p.locator('.bank-btn').wait_for(); check(focus() != 'BODY', 'fokus hilang di app bank'); go('Bekukan kartu'); p.wait_for_timeout(50); check(focus() != 'BODY', 'fokus hilang saat konfirmasi'); go('Ya,')
    p.locator('.alert .icon-btn').wait_for(); check(focus() != 'BODY', 'fokus hilang di akibat'); go('Rani')
    p.locator('.reasons').wait_for(); n = 0
    for _ in range(12):
        k.press('Tab')
        if p.evaluate("document.activeElement.type==='checkbox'") and n < 2: k.press('Space'); n += 1
        if n == 2: break
    go('Kirim'); p.locator('.replies .primary').wait_for(); check('Lihat rapor' in focus(), f'fokus tidak ke Lihat rapor: {focus()}'); k.press('Enter'); p.locator('.report').wait_for(); check(focus() != 'BODY', 'fokus hilang di rapor')
    p.goto(URL); go('Mulai' if g.btn('Mulai').count() else 'Main lagi', 30); g.close()
    g = Game(b); p = g.page; p.get_by_role('button', name='Setelan').focus(); p.keyboard.press('Enter'); p.keyboard.press('Escape'); p.wait_for_timeout(100)
    check(p.locator('dialog[open]').count() == 0 and 'icon-btn' in p.evaluate('document.activeElement.className'), 'Setelan: Escape tidak menutup atau fokus tidak kembali'); g.close()

def dorongan(b):
    g = Game(b); p = g.page; p.clock.install(); p.reload(); p.locator('.big').click()
    for _ in range(5): p.clock.run_for(1000)
    p.locator('.reply').first.click()
    for _ in range(8): p.clock.run_for(1000)
    p.locator('.alert-open', has_text='CS Bank').click()
    for _ in range(46): p.clock.run_for(1000)
    check(p.locator('.alert-open', has_text='lama amat').count() == 1, 'Rani tidak menyenggol setelah 40 detik'); g.close()

def setelan(b):
    g = Game(b); p = g.page; g.tap('Mulai'); walk(g, ['jadi', '#blokir']); finish(g, 'id'); p.goto(URL + '#rapor'); check(p.locator('.case-list li').count() == 1, 'rapor: kasus tidak muncul'); g.shot('rapor-isi', True)
    g.tap('Setelan'); g.tap('Hapus progress'); check(g.save()['cases'] != {}, 'terhapus tanpa konfirmasi'); g.tap('Batal'); check(g.save()['cases'] != {}, 'terhapus walau batal'); g.tap('Hapus progress'); p.locator('dialog .danger').click()
    check(g.save()['cases'] == {} and g.save()['settings']['speed'] == 'cepat', 'hapus progress: hasil salah'); p.locator('dialog label', has_text='Kontras tinggi').click(); check('contrast' in p.locator('html').get_attribute('class'), 'kontras tidak aktif')
    check(p.evaluate('document.getAnimations().length') == 0, 'masih ada animasi saat gerak dikurangi'); check(p.locator('video').count() == 0, 'video dimuat saat gerak dikurangi'); check(not g.errors, g.errors); g.close()

def jaringan(b):
    ctx = b.new_context(); p = ctx.new_page(); seen = []; p.on('request', lambda r: seen.append(r.url)); p.goto(URL); p.wait_for_timeout(800); p.locator('.big').click(); p.locator('.reply').first.wait_for()
    out = [u for u in seen if not u.startswith(URL) and not u.startswith('data:')]; check(not out, f'permintaan ke luar: {out}'); check(p.evaluate('document.cookie') == '', 'ada cookie'); ctx.close()

def axe(b):
    src = open(os.path.join(os.path.dirname(__file__), '../node_modules/axe-core/axe.min.js'), encoding='utf-8').read()
    def scan(p, where):
        p.evaluate(src); r = p.evaluate("axe.run(document,{resultTypes:['violations']})")
        for v in r['violations']: errors.append(f"axe {where}: {v['id']} ({v['impact']}) {[n['target'][0] + ' ' + (n['any'][0]['message'][:110] if n['any'] else '') for n in v['nodes'][:3]]}")
    for size in ((1280, 800), (375, 667)):
        g = Game(b, size=size); p = g.page; scan(p, 'beranda')
        for r in ('rapor', 'tentang'): p.goto(URL + '#' + r); p.reload(); scan(p, r)
        p.goto(URL); g.tap('Setelan'); scan(p, 'setelan'); p.keyboard.press('Escape'); g.tap('Mulai'); p.locator('.reply').first.wait_for(); scan(p, 'chat'); walk(g, ['jadi']); p.locator('.alert-open', has_text='CS').click(); p.locator('.reply').first.wait_for(); scan(p, 'cs'); g.tap('Profil', True); scan(p, 'profil')
        for d in ('bank', 'contacts', 'inbox'): p.locator('.dock-' + d).click(); scan(p, d)
        p.locator('.row', has_text='Hendra').click(); walk(g, []); p.locator('.reply', has_text='Bukan saya').click(); p.locator('.reply', has_text='Kok di SMS').click(); p.locator('.answer').wait_for(); scan(p, 'dering'); p.locator('.answer').click(); p.locator('.reply').first.wait_for(); scan(p, 'telepon'); p.locator('.reply', has_text='Lima').click()
        p.locator('.reply', has_text='kok saldo').click(); p.locator('.reply', has_text='telepon bank').click(); p.locator('.alert .icon-btn').wait_for(); scan(p, 'akibat'); p.locator('.after .alert-open').last.click(); scan(p, 'rani')
        for i in (0, 1): p.locator('.reasons label').nth(i).click()
        p.locator('.reasons .primary').click(); p.locator('.replies .primary').click(); scan(p, 'rapor kasus'); g.close()

def rapor_dimuat_ulang(b):
    """Buka ulang halaman di rapor, main lagi sampai habis: jawaban Rani harus tetap sempat terbaca."""
    g = Game(b); p = g.page; g.tap('Mulai'); walk(g, ENDINGS['blokir']); finish(g, 'id'); p.reload(); p.locator('.report h1').wait_for()
    g.tap('Main lagi'); walk(g, ENDINGS['blokir']); p.locator('.after .alert-open').last.wait_for(); p.locator('.alert .icon-btn').wait_for(); p.locator('.after .alert-open').last.click()
    for i in (0, 1): p.locator('.reasons label').nth(i).click()
    p.locator('.reasons .primary').click(); p.wait_for_timeout(900); check(p.locator('.report').count() == 0 and g.btn('Lihat rapor').count() == 1, 'jawaban Rani terlewati: langsung ke rapor'); g.close()

def mulai_ganda(b):
    g = Game(b, reduce=False, motion=False); p = g.page; p.locator('.big').evaluate('e => { e.click(); e.click(); }'); p.locator('.reply').first.wait_for(timeout=15000); p.wait_for_timeout(300)
    check(not g.errors, f'galat saat Mulai diklik ganda: {g.errors}')
    with g.ctx.expect_page() as tab: p.locator('.links a').nth(1).click(modifiers=['Control'])
    check('#tim' in tab.value.url and '#main' in p.url, 'Ctrl+klik tidak membuka tab baru'); g.close()

def huruf_besar(b):
    g = Game(b, size=(375, 667)); p = g.page; p.add_style_tag(content='html{font-size:150%}'); g.shot('besar-beranda'); g.tap('Mulai'); p.locator('.reply').first.wait_for(); walk(g, ['jadi']); p.locator('.alert-open', has_text='CS').click(); p.locator('.reply').first.wait_for(); g.shot('besar-chat')
    p.locator('.reply', has_text='Bukan saya').click(); p.locator('.reply', has_text='Kok di SMS').click(); p.locator('.answer').click(); p.locator('.reply').first.wait_for(); g.shot('besar-telepon'); p.locator('.reply').last.scroll_into_view_if_needed(); p.locator('.reply').last.click(); g.close()

ALL = dict(ending_id=ending_id, ending_en=ending_en, ulang=ulang, waktu=waktu, lanjut=lanjut, ganda=ganda, tanpa_simpan=tanpa_simpan, keyboard=keyboard, dorongan=dorongan, setelan=setelan, jaringan=jaringan, axe=axe, huruf_besar=huruf_besar, rapor_dimuat_ulang=rapor_dimuat_ulang, mulai_ganda=mulai_ganda)
def run(b):
    ok = True
    for name in sys.argv[1:] or ALL:
        errors.clear()
        try: ALL[name](b)
        except Exception as e: errors.append('berhenti: ' + str(e).split('\n')[0][:200] + ' di ' + ', '.join(f'{f.name}:{f.lineno}' for f in traceback.extract_tb(e.__traceback__) if 'e2e' in f.filename))
        print(('LULUS ' if not errors else 'GAGAL ') + name, *errors, sep='\n   ' if errors else ' '); ok = ok and not errors
    return ok
main(run)
