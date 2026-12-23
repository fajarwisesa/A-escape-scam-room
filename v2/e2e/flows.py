"""Alur penuh di browser: python e2e/flows.py <nama skenario ...>. Tanpa nama: semuanya."""
import sys
from kit import *

ENDINGS = {
    'blokir': ['siang', '#'],
    'rugi': ['jadi', 'cek', 'nurut', 'kasih', 'kasih2'],
}
errors = []
def check(ok, msg):
    if not ok: errors.append(msg)
def finish(g, lang, picks=(0, 1)):
    p = g.page
    p.locator('.alert .icon-btn').wait_for(); saldo = p.locator('.after-balance').inner_text()
    p.locator('.after .alert-open').last.click()
    for i in picks: p.locator('.reasons label').nth(i).click()
    p.locator('.reasons .primary').click(); p.locator('.replies .primary').click(); p.locator('.report h1').wait_for()
    return saldo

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
        g = Game(b, countdown=mode); p = g.page; p.locator('.big').click()
        def ff(n):
            for _ in range(n): p.clock.run_for(1000)
        for t in ('Jadi dong',): ff(4); p.locator('.reply', has_text=t).click()
        ff(8); p.locator('.alert-open', has_text='CS Bank').click(); p.locator('.reply', has_text='Bukan saya').click(); ff(12); p.locator('.reply', has_text='Kok di SMS').click(); ff(2)
        ring = p.locator('.answer'); ff(20); check(ring.count() == 1, f'{mode}: telepon tidak berdering terus'); ring.click(); ff(9)
        if sec is None:
            ff(60); check(p.locator('.deadline').count() == 0, 'mati: hitungan mundur masih tampil'); check(p.locator('.reply', has_text='kenapa butuh').count() == 1, 'mati: tetap berpindah'); g.close(); continue
        left = p.locator('.deadline').inner_text(); check('0:' in left or '1:' in left, f'{mode}: tenggat {left!r}')
        p.get_by_role('button', name='Setelan').click(); ff(sec + 5); check(p.locator('.reply', has_text='kenapa butuh').count() == 1, f'{mode}: waktu tetap jalan saat Setelan terbuka'); p.locator('dialog .icon-btn').click()
        p.locator('.dock-apps').click(); ff(3); check(p.locator('.on-hold').count() == 1, f'{mode}: penipu tidak menunggu di telepon'); p.locator('.on-hold').click()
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
    p.locator('.home', has_text='menolak menyimpan').wait_for(timeout=8000); p.locator('.big').click(); p.locator('.reply').first.click(timeout=8000); check(not bad, bad); ctx.close()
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
    go('dock-apps'); p.locator('.app-bank').wait_for(); check(focus() != 'BODY', 'fokus hilang di daftar aplikasi'); go('Bank Arunika'); p.locator('.official-btn').wait_for(); check(focus() != 'BODY', 'fokus hilang di app bank'); go('Bekukan kartu'); p.wait_for_timeout(50); check(focus() != 'BODY', 'fokus hilang saat konfirmasi'); go('Ya,')
    p.locator('.alert .icon-btn').wait_for(); check(focus() != 'BODY', 'fokus hilang di akibat'); go('Rani')
    p.locator('.reasons').wait_for(); n = 0
    for _ in range(12):
        k.press('Tab')
        if p.evaluate("document.activeElement.type==='checkbox'") and n < 2: k.press('Space'); n += 1
        if n == 2: break
    go('Kirim'); p.locator('.replies .primary').wait_for(); check('Lihat rapor' in focus(), f'fokus tidak ke Lihat rapor: {focus()}'); k.press('Enter'); p.locator('.report').wait_for(); check(focus() != 'BODY', 'fokus hilang di rapor')
    p.goto(URL); go('Pesan berikutnya', 30); g.close()
    g = Game(b); p = g.page; p.get_by_role('button', name='Setelan').focus(); p.keyboard.press('Enter'); p.keyboard.press('Escape'); p.wait_for_timeout(100)
    check(p.locator('dialog[open]').count() == 0 and 'icon-btn' in p.evaluate('document.activeElement.className'), 'Setelan: Escape tidak menutup atau fokus tidak kembali'); g.close()

def dorongan(b):
    g = Game(b); p = g.page; p.locator('.big').click()
    for _ in range(5): p.clock.run_for(1000)
    p.locator('.reply').first.click()
    for _ in range(8): p.clock.run_for(1000)
    p.locator('.alert-open', has_text='CS Bank').click()
    for _ in range(46): p.clock.run_for(1000)
    check(p.locator('.alert-open', has_text='lama amat').count() == 1, 'Rani tidak menyenggol setelah 40 detik'); g.close()

def setelan(b):
    g = Game(b); p = g.page; g.tap('Mulai'); walk(g, ['jadi', '#']); finish(g, 'id'); p.goto(URL + '#rapor'); check(p.locator('.case-list li').count() == 1, 'rapor: kasus tidak muncul'); g.shot('rapor-isi', True)
    g.tap('Setelan'); g.tap('Hapus progress'); check(g.save()['cases'] != {}, 'terhapus tanpa konfirmasi'); g.tap('Batal'); check(g.save()['cases'] != {}, 'terhapus walau batal'); g.tap('Hapus progress'); p.locator('dialog .danger').click()
    check(g.save()['cases'] == {} and g.save()['settings']['speed'] == 'cepat', 'hapus progress: hasil salah'); p.locator('dialog label', has_text='Kontras tinggi').click(); check('contrast' in p.locator('html').get_attribute('class'), 'kontras tidak aktif')
    check(p.evaluate('document.getAnimations().length') == 0, 'masih ada animasi saat gerak dikurangi'); check(p.locator('video').count() == 0, 'video dimuat saat gerak dikurangi'); check(not g.errors, g.errors); g.close()

def suara(b):
    # Membuka perangkat suara bisa membekukan halaman sebentar, jadi hanya boleh terjadi kalau suaranya memang dipakai.
    hitung = "window.__suara=0; { const A=window.AudioContext; window.AudioContext=class extends A { constructor(...a){ super(...a); window.__suara++; } } }"
    g = Game(b); p = g.page; p.add_init_script(hitung); p.reload(); g.tap('Mulai'); p.locator('.reply').first.wait_for(); p.locator('.reply').first.click(); settle(g)
    check(p.evaluate('__suara') == 0, 'perangkat suara dibuka padahal suara dan musik mati')
    if p.evaluate('typeof AudioContext') == 'undefined': print('   (browser ini tidak punya fitur suara, sisanya dilewati)'); g.close(); return
    p.goto(URL); g.tap('Setelan') # musik hanya diputar di luar kasus
    with p.expect_response('**/music.mp3'): p.locator('dialog label', has_text='Musik').click()
    check(p.evaluate('__suara') == 1, 'musik dinyalakan tapi perangkat suara tidak dibuka'); check(not g.errors, g.errors); g.close()
    g = Game(b, sound=True); p = g.page; p.add_init_script(hitung); p.reload(); check(p.evaluate('__suara') == 0, 'suara dibuka sebelum disentuh'); g.tap('Mulai'); p.locator('.reply').first.wait_for(); check(p.evaluate('__suara') == 1, 'suara menyala tapi tidak dibuka'); check(not g.errors, g.errors); g.close()

    # Di layar sentuh, browser baru mengizinkan suara saat jari diangkat. Aturannya ditiru di sini, karena browser tes tidak menerapkannya.
    if BROWSER != 'chromium': return
    save = dict(v=2, settings={**SETTINGS, 'sound': True}, cases={}, rank=0, v1=[], current=dict(caseId='otp', seed=1, retry=False, actions=[]))
    for where, tombol in (('', '.big'), ('#main', '.reply')): # dari Beranda, dan saat membuka ulang di tengah kasus
        g = Game(b, size=(375, 667), save=save, path=where); p = g.page
        p.add_init_script("{ const A=window.AudioContext, sah=()=>{ const e=window.event; return !!e && (['click','touchend','pointerup','keydown','mousedown'].includes(e.type) || e.type==='pointerdown'&&e.pointerType==='mouse'); }; window.AudioContext=class extends A { constructor(...a){ super(...a); window.__ac=this; this.boleh=sah(); } get state(){ return this.boleh?'running':'suspended'; } resume(){ this.boleh||=sah(); return super.resume(); } } }"); p.reload()
        p.locator(tombol).first.tap(); settle(g); check(p.evaluate('__ac.state') == 'running', f'suara belum jalan setelah sentuhan pertama di HP {where}'); g.close()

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
        for d in ('apps', 'contacts', 'inbox'): p.locator('.dock-' + d).click(); scan(p, d)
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

REC = lambda score, **k: dict(dict(score=score, ending='lapor', result='aman', check=2, calm=0, slips=0, lost=0, plays=1), **k)
def saved(cases={}, now=None, lang='id', rank=0, **settings):
    """Simpanan yang sudah berjalan. `now`: kasus yang sedang dibuka."""
    return dict(v=2, settings={**SETTINGS, 'lang': lang, **settings}, cases=cases, rank=rank, v1=[], **({'current': dict(caseId=now, seed=1, retry=False, actions=[])} if now else {}))

def baru(b, id, size=(1280, 800), cases={}, lang='id'):
    g = Game(b, size=size, save=saved(cases, id, lang), path='#main'); settle(g); return g
def tuntas(g):
    for _ in range(8): g.page.clock.run_for(1000)
    g.page.locator('.after-next').click(); g.page.locator('.report h1').wait_for()

def urutan(b):
    """Setelah OTP pemain bebas memilih, titipan satpam menunggu kasus resi, dan bab yang tuntas menaikkan rank."""
    for size in ((1280, 800), (375, 667)):
        g = Game(b, size=size, save=saved({'otp': REC(95)})); p = g.page; names = p.locator('.home .alert b').all_inner_texts()
        check(names == ['Ibu', 'Skuad Mabar'], f'{size} setelah OTP: {names}'); check(all('.apk' not in x and 'Resi Paket' not in x for x in p.locator('.home .alert').all_inner_texts()), 'judul atau isi kasus bocor di Beranda')
        p.locator('.home .alert-open').nth(1).click(); settle(g); check(g.save()['current']['caseId'] == 'diamond', 'notifikasi kedua tidak membuka kasusnya')
        walk(g, ['gas', 'udah', 'jangan'], id='diamond'); finish(g, 'id'); check(p.locator('.chapter').count() == 0, 'bab belum tuntas tapi ringkasannya muncul')
        g.tap('Pesan berikutnya'); settle(g); check(g.save()['current']['caseId'] == 'resi', 'Pesan berikutnya tidak ke resi'); walk(g, ['makasih', '#'], id='resi'); finish(g, 'id')
        g.tap('Beranda'); names = p.locator('.home .alert b').all_inner_texts(); check(names == ['+62 857-555-06'], f'{size} setelah resi: {names}')
        g.tap('Pesan berikutnya'); settle(g); walk(g, ['?telkilau', 'oke'], id='satpam'); tuntas(g)
        check('Digital Alert' in p.locator('.chapter').inner_text() and g.save()['rank'] == 1, 'rank tidak naik setelah bab 1'); p.reload(); check(p.locator('.chapter.rose').count() == 1, 'kabar naik rank hilang setelah dimuat ulang')
        check(p.locator('.report-score dl > div').count() == 2, 'selingan: masih ada baris alasan ke Rani')
        g.tap('Lihat semua kasus'); check(p.locator('.case-list li').count() == 4, 'rapor: kasus kurang'); g.tap('Main lagi'); settle(g); check(p.locator('.chapter').count() == 0 and g.save()['current']['retry'], 'Main lagi dari rapor tidak memulai ulangan')
        p.goto(URL); check(g.btn('Lanjutkan').count() == 1, 'tidak ada Lanjutkan'); check(not g.errors, g.errors); g.close()
    g = Game(b, save=saved({k: REC(20) for k in ('otp', 'resi', 'diamond')}, 'satpam'), path='#main'); settle(g); walk(g, ['tuduh'], id='satpam'); tuntas(g)
    check('butuh 60' in g.page.locator('.chapter').inner_text() and g.save()['rank'] == 0, 'rata-rata kurang: tidak dijelaskan'); check('Di sini kamu keliru' in g.page.locator('.report').inner_text(), 'salah tuduh memakai judul terpancing'); g.close()
    # Bab 2 muncul satu per satu, karena ceritanya menyambung. Di Bab 3 cuma selingan Ibu yang menunggu, supaya jebakannya datang setelah Lirih.
    done = ['otp', 'resi', 'diamond', 'satpam']
    for id, want in (('verifikasi', ['Arena Senja']), ('login', ['Dompet Rona', 'Skuad Mabar']), ('beku', ['Rani', 'Skuad Mabar']), ('premium', ['Skuad Mabar', '+62 813-555-10']), ('patungan', ['+62 813-555-10']), ('kerja', ['Rani', 'Lirih', 'Info HP']), ('ai', ['Lirih', 'Info HP']), ('ibu', ['+62 838-555-12', 'Info HP']), ('lemot', ['Info HP'])):
        g = Game(b, save=saved({k: REC(70) for k in done}, rank=1)); p = g.page; names = p.locator('.home .alert b').all_inner_texts(); check(names == want, f'giliran {id}: {names}')
        p.locator('.home .alert-open').first.click(); settle(g); check(g.save()['current']['caseId'] == id, f'notifikasi tidak membuka {id}'); check((p.locator('.mail').count() == 1) == (id in ('verifikasi', 'login')), f'{id}: layar pertamanya salah'); g.close(); done.append(id)
    # Menutup Bab 2 menaikkan rank, lalu Bab 3 langsung menyusul.
    g = Game(b, save=saved({k: REC(70) for k in done if k in ('otp', 'resi', 'diamond', 'satpam', 'verifikasi', 'login', 'beku', 'premium')}, 'patungan', rank=1), path='#main'); p = g.page; settle(g); walk(g, ['?telrani', 'bayar'], id='patungan'); check('Rp535.000' in p.locator('.after-balance').inner_text(), 'saldo setelah patungan'); tuntas(g)
    check('Cyber Defender' in p.locator('.chapter').inner_text() and g.save()['rank'] == 2, 'rank tidak naik setelah bab 2'); check(g.save()['cases']['patungan']['lost'] == 0, 'membayar Laras tercatat sebagai uang hilang'); p.goto(URL + '#rapor'); check(p.locator('.lost').count() == 0, 'rapor menyebut uang hilang padahal utang yang dibayar')
    p.goto(URL); g.tap('Pesan berikutnya'); settle(g); check(g.save()['current']['caseId'] == 'kerja', 'setelah bab 2 tidak ke Dream Job'); check(not g.errors, g.errors); g.close()
    g = Game(b, save=saved({k: REC(70) for k in (*done, 'telepon-ibu')}, rank=1)); g.tap('Ulang satu kasus'); check('#rapor' in g.page.url, 'Ulang satu kasus tidak ke rapor'); g.close()

def akhir(b):
    """Kasus akhir: jejak dari kasus lain terbawa, telepon berpindah orang dengan benar, dan permainannya punya penutup."""
    TIGA = ('otp', 'resi', 'diamond', 'satpam', 'verifikasi', 'login', 'beku', 'premium', 'patungan', 'kerja', 'ai', 'ibu', 'lemot')
    kept = lambda n, trails: {k: {**REC(n), 'trails': trails if k == 'otp' else []} for k in TIGA}
    # Tanpa jejak: tidak ada balasan ketiga dan tidak ada bagian jejak di Catatan.
    g = Game(b, save=saved(kept(70, []), rank=2)); p = g.page; check(p.locator('.home .alert b').all_inner_texts() == ['Rani'], 'kasus akhir tidak menunggu di Beranda')
    p.locator('.home .alert-open').first.click(); settle(g); check(g.save()['current']['caseId'] == 'telepon-ibu' and g.save()['current']['trails'] == [], 'kasus akhir tidak terbuka')
    walk(g, ['kos'], id='telepon-ibu'); p.locator('.answer').wait_for(); check('Panggilan masuk' in p.locator('.call').inner_text(), 'Ibu menelepon tapi tidak berdering')
    p.locator('.answer').click(); settle(g); check(p.locator('.reply').count() == 2, 'tanpa jejak ada balasan ketiga'); check('Dari kasus sebelumnya' not in p.locator('.side').inner_text(), 'jejak muncul padahal tidak punya')
    g.close()
    # Dengan dua jejak, di HP: menelepon sendiri tidak berdering, orang lain yang menelepon balik berdering.
    g = Game(b, size=(375, 667), save=saved(kept(70, ['skrip', 'situs']), rank=2)); p = g.page; g.tap('Pesan berikutnya'); settle(g)
    check(g.save()['current']['trails'] == ['skrip', 'situs'], f'jejak tidak terbawa: {g.save()["current"].get("trails")}')
    p.locator('.dock-notes').click(); notes = p.locator('.screen').inner_text(); check('Dari kasus sebelumnya' in notes and p.locator('.screen .notes li').count() == 2 and 'com-hadiah.site' in notes, f'jejak di Catatan: {notes!r}')
    p.locator('.dock-apps').click(); p.locator('.app-bank').click(); check('6.200.000' not in p.locator('.screen').inner_text(), 'app bank Dira menampilkan tabungan Ibu')
    p.locator('.dock-contacts').click(); p.locator('.rows .row', has=p.get_by_text('Ibu', exact=True)).locator('.btn').click(); p.locator('.call').wait_for()
    check(p.locator('.answer').count() == 0, 'menelepon Ibu malah berdering seperti panggilan masuk'); settle(g); check(p.locator('.reply').count() == 3, 'jejak skrip tidak membuka balasan')
    p.reload(); settle(g); check(p.locator('.reply').count() == 3, 'balasan dari jejak hilang setelah dimuat ulang')
    p.locator('.reply', has_text='Aku sehat').click(); settle(g); check('Ibu akan menutup telepon dalam' in p.locator('.deadline').inner_text(), f'hitungan mundur: {p.locator(".deadline").inner_text()!r}')
    p.locator('.dock-contacts').click(); p.locator('.rows .row', has=p.get_by_text('Pos Satpam Kos', exact=True)).locator('.btn').click(); settle(g)
    check(p.locator('.call h2').count() == 1 and p.locator('.call h2').inner_text() == 'Pos Satpam Kos' and p.locator('.answer').count() == 0, 'menelepon Pak Joko di tengah telepon tidak membuka layarnya')
    p.locator('.reply').first.click(); p.locator('.answer').wait_for(); check(p.locator('.call h2').inner_text() == 'Ibu', 'yang menelepon balik bukan Ibu')
    p.locator('.answer').click(); settle(g); p.locator('.reply', has_text='Makasih').click(); settle(g); check(p.locator('.reply').count() == 3, 'jejak situs tidak membuka balasan')
    p.locator('.reply', has_text='com-hadiah.site').click(); check('Tabungan Ibu' in p.locator('.after-balance').inner_text() and '6.200.000' in p.locator('.after-balance').inner_text(), 'saldo yang tampil bukan tabungan Ibu'); finish(g, 'id')
    rec = g.save()['cases']['telepon-ibu']; check(rec['ending'] == 'tuntas', f'ending {rec}'); news = p.locator('.chapter').inner_text(); check('Semua pesan selesai' in news and 'butuh 80' in news, f'penutup: {news!r}')
    check('Pesan berikutnya' not in p.locator('.report').inner_text() and 'sudah selesai' in p.locator('.report').inner_text(), 'rapor masih menjanjikan pesan berikutnya')
    p.locator('.chapter .btn').click(); page = p.locator('.progress').inner_text(); check(p.locator('.trails li.got').count() == 2 and p.locator('.trails li').count() == 4, 'daftar jejak di rapor'); check('belum dibuka' not in page and 'Ketemu di Panggilan OTP' in page, f'rapor umum: {page[:300]!r}')
    p.goto(URL); check('Semua pesan sudah selesai' in p.locator('.home').inner_text() and g.btn('Pesan berikutnya').count() == 0, 'Beranda tidak tahu semuanya selesai'); check(not g.errors, g.errors); g.close()
    # Rata-rata cukup: rank terakhir naik.
    g = Game(b, save=saved(kept(95, ['skrip']), 'telepon-ibu', rank=2), path='#main'); p = g.page; settle(g); walk(g, ['kos', 'joko', 'kabar', 'terima', 'bank'], id='telepon-ibu'); finish(g, 'id')
    check('Sekarang kamu Scam Investigator' in p.locator('.chapter').inner_text() and g.save()['rank'] == 3, f'rank terakhir: {p.locator(".chapter").inner_text()!r} {g.save()["rank"]}'); check(not g.errors, g.errors); g.close()
    # Menutup Bab 3: diberi tahu tinggal satu pesan, dan jejak apa yang sudah dipegang.
    done = kept(70, ['skrip', 'rekening']); done.pop('lemot'); g = Game(b, save=saved(done, 'lemot', rank=2), path='#main'); p = g.page; settle(g); walk(g, ['bukan', 'saldo', 'tutup', 'mati', 'pinjam', 'kena', 'kabar'], id='lemot'); finish(g, 'id')
    news = p.locator('.chapter').inner_text(); check('Tinggal satu pesan lagi' in news and 'Skrip' in news and 'Rekening' in news, f'Bab 3 tuntas: {news!r}'); g.tap('Pesan berikutnya'); settle(g); check(g.save()['current']['caseId'] == 'telepon-ibu', 'setelah Bab 3 tidak ke kasus akhir'); check(not g.errors, g.errors); g.close()
    # Mengulang dari titik keputusan tetap membawa jejaknya.
    g = Game(b, save=saved(kept(70, ['skrip']), rank=2)); p = g.page; g.tap('Pesan berikutnya'); settle(g); walk(g, ['kos', 'marah', 'angkat'], id='telepon-ibu'); check('1.700.000' in p.locator('.after-balance').inner_text(), 'uang Ibu tidak berkurang'); finish(g, 'id')
    check('Di sini kamu keliru' in p.locator('.report').inner_text(), 'judul kesalahan di kasus akhir'); p.locator('.slip .btn').first.click(); settle(g)
    if p.locator('.answer').count(): p.locator('.answer').click(); settle(g)
    check(g.save()['current']['trails'] == ['skrip'] and p.locator('.reply').count() == 3, f'ulang dari titik keputusan: {g.save()["current"]}'); check(not g.errors, g.errors); g.close()

def halaman(b):
    """Halaman web dan dialog izin: bisa ditinggal, dimuat ulang, dan berganti bahasa tanpa hilang."""
    g = baru(b, 'diamond'); p = g.page; walk(g, ['gas'], id='diamond'); p.locator('.attach').click(); check(p.locator('.peek mark').inner_text() == 'com-hadiah.site', 'pemilik alamat yang disorot salah')
    p.locator('.peek-row .btn').last.click(); check(p.locator('.chat').count() == 1 and g.save()['current']['actions'][-1]['t'] == 'probe', 'Jangan dulu tidak kembali ke chat'); n = len(g.save()['current']['actions'])
    p.locator('.attach').click(); check(len(g.save()['current']['actions']) == n, 'mengintip dua kali tercatat dua kali'); p.locator('.peek-row .btn').first.click(); p.locator('.web').wait_for()
    p.reload(); p.locator('.web').wait_for(); check('arenasenja.com-hadiah.site' in p.locator('.web-address').inner_text(), 'alamat halaman hilang setelah dimuat ulang'); check(p.locator('.web input').count() == 0, 'halaman palsu punya kolom isian sungguhan')
    p.locator('.dock-inbox').click(); names = p.locator('.row b').all_inner_texts(); check(names == ['Skuad Mabar'], f'halaman masuk daftar pesan: {names}'); p.locator('.row').first.click(); check(p.locator('.reply').count() == 0, 'bisa membalas chat saat halaman terbuka')
    g.tap('English'); p.locator('.on-hold').click(); check('1,000 diamonds' in p.locator('.web h2').inner_text(), 'halaman tidak ikut berganti bahasa'); p.goto(URL); check('friend' in p.locator('.home .alert').inner_text() or 'Nando' in p.locator('.home .alert').inner_text(), 'Beranda menampilkan isi halaman, bukan pesan'); check(not g.errors, g.errors); g.close()
    g = baru(b, 'resi', size=(375, 667)); p = g.page; walk(g, ['makasih', 'buka'], id='resi'); p.locator('.dock-contacts').click(); check(p.locator('.on-hold').count() == 1, 'dialog izin hilang saat pindah layar'); p.locator('.on-hold').click(); p.locator('.page-row .btn').first.click()
    p.locator('.after').wait_for(); check(g.save()['current']['actions'][-1]['id'] == 'tolak', 'Tolak bukan tombol pertama'); check(not g.errors, g.errors); g.close()

def email(b):
    """Email: terbuka duluan, pengirimnya bisa dilihat, dan yang dihapus benar-benar hilang."""
    for size in ((1280, 800), (375, 667)):
        g = baru(b, 'login', size=size); p = g.page; check(p.locator('.mail h3').inner_text() == 'HP lain baru saja masuk ke akunmu', 'kasusnya tidak dibuka dari emailnya')
        for _ in range(6): p.clock.run_for(1000)
        check('Bimo menunggu' in p.locator('.foot.link').inner_text(), 'dari email tidak ada jalan ke Bimo'); check(p.locator('.alerts .alert-open', has_text='Bimo').count() == 1, 'pesan Bimo tidak muncul sebagai notifikasi')
        p.locator('.mail-from .btn').click(); check(p.locator('.peek mark').inner_text() == 'dompetrona.id', 'pemilik alamat pengirim yang disorot salah'); check(p.locator('.stranger').count() == 0, 'pengirim email dianggap nomor asing')
        p.locator('.peek-row .btn').click(); p.locator('.mail-open').click(); p.locator('.peek-row .btn').last.click(); check(p.locator('.mail').count() == 1, 'Jangan dulu tidak kembali ke email')
        p.reload(); settle(g); p.locator('.dock-inbox').click(); names = p.locator('.row b').all_inner_texts(); check(sorted(names) == ['Bimo', 'Dompet Rona'], f'daftar pesan: {names}')
        p.locator('.row', has=p.get_by_text('Dompet Rona', exact=True)).click(); p.locator('.mail-scroll>.btn').click(); check('dilaporkan' not in p.locator('.confirm').inner_text() and 'laporkan sebagai penipuan' in p.locator('.confirm').inner_text(), 'konfirmasi hapus salah'); p.locator('.confirm .btn').last.click(); check(len([a for a in g.save()['current']['actions'] if a['t'] == 'block']) == 0, 'Batal tetap menghapus')
        p.locator('.mail-scroll>.btn').click(); p.locator('.confirm .danger').click(); settle(g); check(p.locator('.chat .bar h2').inner_text() == 'Bimo', 'setelah dihapus tidak kembali ke Bimo'); p.locator('.dock-inbox').click(); names = p.locator('.row b').all_inner_texts(); check(sorted(names) == ['Bimo', 'DOMPET RONA (SMS)'], f'email yang dihapus masih ada: {names}')
        p.locator('.dock-apps').click(); p.locator('.app-rona').click(); check('Rp370.000' in p.locator('.official-main').inner_text(), 'saldo di app Dompet Rona tidak berkurang'); p.locator('.official-head .icon-btn').click(); p.locator('.app-bank').click(); check('Rp1.250.000' in p.locator('.official-main').inner_text(), 'saldo Bank Arunika ikut berubah')
        p.locator('.dock-apps').click(); p.locator('.app-rona').click(); p.locator('.official-btn').click(); p.locator('.confirm .danger').click(); p.locator('.after').wait_for(); check('Saldo Dompet Rona' in p.locator('.after-balance').inner_text(), 'saldo di layar akibat tidak menyebut Dompet Rona'); finish(g, 'id'); check('Di sini kamu keliru' in p.locator('.report').inner_text(), 'pesan sah memakai judul terpancing')
        p.locator('.slip .btn').first.click(); settle(g); p.locator('.dock-inbox').click(); check(p.locator('.row', has=p.get_by_text('Dompet Rona', exact=True)).count() == 1, 'emailnya tidak kembali setelah diulang dari titik itu'); check(not g.errors, g.errors); g.close()
    g = baru(b, 'verifikasi', lang='en'); p = g.page; check('Hello, Player.' in p.locator('.mail-paper').inner_text() and p.locator('.mail-open').inner_text() == 'Verify account', 'email tidak berbahasa Inggris'); check(p.evaluate("document.querySelectorAll('.mail a').length") == 0, 'email punya tautan sungguhan'); g.close()

def pasang(b):
    """Premium: halaman unduhan dan peringatan pelindung bisa ditinggal, dan uang di app bank ikut berkurang."""
    for size in ((1280, 800), (375, 667)):
        g = baru(b, 'premium', size=size); p = g.page; p.locator('.attach').click(); check(p.locator('.peek mark').inner_text() == 'com-hadiah.site', 'pemilik alamat unduhan yang disorot salah'); p.locator('.peek-row .btn').first.click(); p.locator('.web').wait_for(); check(p.locator('.web .autofill').count() == 0, 'halaman tanpa isian menyebut terisi otomatis')
        p.locator('.page-unduh').click(); p.locator('.dialog').wait_for(); check(p.locator('.page-row .btn').first.inner_text() == 'Batalkan pemasangan', 'membatalkan bukan tombol pertama'); p.reload(); p.locator('.dialog').wait_for(); p.locator('.dock-inbox').click(); check(p.locator('.on-hold').count() == 1, 'peringatan pelindung hilang saat pindah layar'); p.locator('.on-hold').click(); p.locator('.page-matikan').click(); settle(g)
        p.locator('.dock-apps').click(); p.locator('.app-bank').click(); check('Rp750.000' in p.locator('.official-main').inner_text() and 'Dikirim dari HP ini' in p.locator('.official-rows').inner_text(), 'app bank tidak menunjukkan transfernya')
        p.locator('.official-btn').click(); p.locator('.confirm .danger').click(); p.locator('.after').wait_for(); finish(g, 'id'); check(g.save()['cases']['premium']['ending'] == 'sempat' and g.save()['cases']['premium']['lost'] == 500000, f"hasil: {g.save()['cases']['premium']}"); check(not g.errors, g.errors); g.close()

def kerja(b):
    """Dream Job: uang kecilnya masuk ke bank, grupnya bisa ditinggalkan, dan saldo dasbor tidak pernah ada di app bank."""
    awal = ['jadi', 'mau', 'udah', 'lagi', 'kok', 'grup']
    for size in ((1280, 800), (375, 667)):
        g = baru(b, 'kerja', size=size); p = g.page; walk(g, awal[:3], id='kerja'); p.locator('.dock-apps').click(); p.locator('.app-bank').click(); check('Rp1.270.000' in p.locator('.official-main').inner_text(), 'komisi pertama tidak masuk ke saldo')
        walk(g, awal[3:], id='kerja', after=[*awal[:3], '?app']); open_chat(g, 'Mitra Prioritas 07')
        head = p.locator('.stranger').inner_text(); check('Tidak ada anggotanya' in head and 'Keluar grup' in head and 'Nomor ini' not in head, f'kepala grup salah: {head!r}'); check('Ningsih, Dedi, Selvi' in p.locator('.chat .bar').inner_text(), 'anggota grup tidak tampil'); check('Dia menunggu' in p.locator('.deadline').inner_text(), 'tenggat di grup tidak tampil')
        p.locator('.stranger .btn').first.click(); check('Grup dibuat kemarin' in p.locator('.profile').inner_text() and 'Keluar dan laporkan' in p.locator('.profile').inner_text(), 'profil grup salah')
        p.locator('.dock-inbox').click(); p.locator('.row', has=p.get_by_text('Selvi Kurir Kilau', exact=True)).click(); check('Blokir' in p.locator('.stranger').inner_text(), 'Selvi tidak bisa diblokir selama grupnya aktif'); p.locator('.stranger .btn').first.click(); check('6 hari lalu' in p.locator('.profile').inner_text(), 'profil Selvi tertukar dengan profil grup')
        open_chat(g, 'Mitra Prioritas 07'); p.locator('.reply', has_text='Oke, aku ikut').click(); settle(g); check([a.get('id') for a in g.save()['current']['actions'] if a['t'] == 'choose'] == ['jadi', 'mau', 'udah', 'lagi', 'kok', 'grup', 'setor'], 'balasan di grup tidak tercatat tepat sekali')
        open_chat(g, 'Selvi Kurir Kilau'); settle(g); p.locator('.attach').last.click(); p.locator('.peek-row .btn').first.click(); p.locator('.web').wait_for(); check('Rp420.000' in p.locator('.web h2').inner_text(), 'saldo dasbor tidak tampil')
        p.locator('.dock-apps').click(); p.locator('.app-bank').click(); body = p.locator('.official').inner_text(); check('Rp970.000' in body and '420.000' not in body, 'app bank ikut menampilkan saldo dasbor')
        p.locator('.on-hold').click(); p.locator('.page-tarik').click(); settle(g); open_chat(g, 'Selvi Kurir Kilau'); settle(g); p.locator('.reply', has_text='pajaknya aku bayar').click(); p.locator('.after').wait_for(); finish(g, 'id'); rec = g.save()['cases']['kerja']; check(rec['ending'] == 'rugi' and rec['lost'] == 480000, f'hasil: {rec}'); check(p.locator('.slip').count() == 2, 'titik terpancing salah'); check(not g.errors, g.errors); g.close()
    # Keluar dari grup sama artinya dengan memblokir.
    g = baru(b, 'kerja'); p = g.page; walk(g, [*awal, '#'], id='kerja'); p.locator('.after').wait_for(); check(p.locator('.after-balance').inner_text().endswith('Rp1.270.000'), 'saldo setelah keluar grup salah'); finish(g, 'id'); check(g.save()['cases']['kerja']['lost'] == 0, 'uang hilang minus'); g.close()
    # Selama grupnya aktif, Selvi juga bisa langsung diblokir dari chatnya.
    g = baru(b, 'kerja'); p = g.page; walk(g, awal, id='kerja'); open_chat(g, 'Selvi Kurir Kilau'); p.locator('.stranger .btn').last.click(); p.locator('.confirm .danger').click(); p.locator('.after').wait_for(); finish(g, 'id'); check(g.save()['cases']['kerja']['ending'] == 'blokir', 'memblokir Selvi tidak mengakhiri cerita'); check(not g.errors, g.errors); g.close()

def lirih(b):
    """Sahabat Lirih: jamnya larut malam, profilnya kosong, isian halamannya bukan kolom sungguhan, dan nama Ibu yang sudah terkirim masih bisa disusul telepon."""
    for size in ((1280, 800), (375, 667)):
        g = Game(b, size=size, save=saved({k: REC(70) for k in ('otp', 'resi', 'diamond', 'satpam', 'verifikasi', 'login', 'beku', 'premium', 'patungan', 'kerja')}, rank=2)); p = g.page
        check(p.locator('.lock-clock').inner_text() == '23.08', f"jam di Beranda: {p.locator('.lock-clock').inner_text()}"); p.locator('.home .alert-open').first.click(); settle(g)
        check(p.locator('.chat .bar h2').inner_text() == 'Lirih', 'kasusnya tidak dibuka di chat Lirih'); check('23.' in p.locator('.bubble time').first.inner_text(), 'jam di chat bukan larut malam')
        p.locator('.stranger .btn').first.click(); check('tidak dicantumkan' in p.locator('.profile').inner_text(), 'profil Lirih tidak menyebut pembuatnya kosong')
        walk(g, ['belum', 'cerita', 'buat', 'apa', 'mau'], id='ai'); p.locator('.web.lirih').wait_for(); check(p.locator('.web input').count() == 0, 'halaman verifikasi punya kolom isian sungguhan'); check('sahabatlirih.com-hadiah.site' in p.locator('.web-address').inner_text(), 'alamat halaman verifikasi salah')
        p.reload(); p.locator('.web.lirih').wait_for(); check(p.locator('.page-row .btn').count() == 2, 'tombol halaman verifikasi hilang setelah dimuat ulang'); p.locator('.page-tutup').click(); settle(g); check('kenalan lagi' in p.locator('.chat').inner_text(), 'menutup halaman tidak kembali ke Lirih'); check(not g.errors, g.errors); g.close()
        g = baru(b, 'ai', size=size); p = g.page; walk(g, ['belum', 'cerita', 'kasih', 'telibu'], id='ai'); p.locator('.after').wait_for(); finish(g, 'id'); rec = g.save()['cases']['ai']; check(rec['ending'] == 'sempat' and rec['lost'] == 0, f'hasil: {rec}'); check('Di sini kamu terpancing' in p.locator('.report').inner_text(), 'judul titik terpancing hilang'); check(not g.errors, g.errors); g.close()

def lemot(b):
    """HP Lemot: app bank di HP yang kena cuma sampai layar masuk, app mati selama internetnya mati, dan teleponnya pindah dari Rani ke bank tanpa berdering lagi."""
    for size in ((1280, 800), (375, 667)):
        g = baru(b, 'lemot', size=size); p = g.page; p.locator('.dock-apps').click(); p.locator('.app-bank').click(); body = p.locator('.official').inner_text(); check('sedang direkam' in body and 'Rp' not in body and 'Bekukan' not in body, f'app bank yang terkunci menampilkan isinya: {body!r}')
        check(p.locator('.offline').count() == 0, 'tertulis tanpa internet padahal masih menyala'); walk(g, ['bukan', 'hapus'], id='lemot'); check(p.locator('.dialog').count() == 1, 'dialog hapus tidak tampil'); walk(g, ['mati'], id='lemot', after=['bukan', 'hapus'])
        check(p.locator('.offline').inner_text() == 'Tanpa internet', 'tidak tertulis tanpa internet'); p.locator('.dock-apps').click()
        for app in ('bank', 'rona', 'arena'):
            p.locator('.app-' + app).click(); body = p.locator('.official').inner_text(); check('butuh internet' in body and p.locator('.official-btn').count() == 0 and 'Rp' not in body, f'app {app} masih terbuka tanpa internet: {body!r}'); p.locator('.official-head .icon-btn').click()
        n = len(g.save()['current']['actions']); p.reload(); check(p.locator('.offline').count() == 1, 'tanda tanpa internet hilang setelah dimuat ulang'); check(len(g.save()['current']['actions']) == n, 'membuka app tanpa internet tercatat')
        if p.locator('.on-hold').count(): p.locator('.on-hold').click()
        if p.locator('.answer').count(): p.locator('.answer').click()
        settle(g); p.locator('.reply', has_text='pinjam HP-mu').click(); settle(g); check(p.locator('.answer').count() == 0, 'telepon berdering lagi waktu pindah ke bank'); check('dari HP Rani' in p.locator('.caller').inner_text(), 'telepon bank tidak menyebut HP Rani')
        p.locator('.reply', has_text='bekukan rekeningku').click(); settle(g); p.locator('.reply', has_text='boleh kunyalain').click(); p.locator('.after').wait_for(); finish(g, 'id'); rec = g.save()['cases']['lemot']; check(rec['ending'] == 'sebar' and rec['lost'] == 0, f'hasil: {rec}')
        body = p.locator('.report').inner_text(); check('Di sini kamu keliru' in body and 'terpancing' not in body, 'pemulihan memakai judul terpancing'); check(not g.errors, g.errors); g.close()
    # Tombol di layar masuk app bank sama akibatnya dengan mengetik PIN dari percakapan.
    g = baru(b, 'lemot'); p = g.page; p.locator('.dock-apps').click(); p.locator('.app-bank').click(); p.locator('.official-btn').click(); settle(g); p.locator('.dock-apps').click(); p.locator('.app-bank').click(); body = p.locator('.official').inner_text(); check('Rp750.000' in body and 'YOGA P.' in body, f'app bank tidak menunjukkan uang yang keluar: {body!r}'); check(not g.errors, g.errors); g.close()

def waktu_chat(b):
    """Hitungan mundur di chat berhenti saat kasusnya ditinggal ke Setelan, dan habisnya tidak merugikan."""
    g = baru(b, 'resi'); p = g.page; walk(g, ['makasih', 'biasa', 'kantor'], id='resi'); check('Dia menunggu' in p.locator('.deadline').inner_text(), 'tenggat di chat tidak tampil')
    p.locator('.attach').click()
    for _ in range(64): p.clock.run_for(1000)
    s = g.save()['current']['actions']; check(s[-1]['t'] == 'expire', f'waktu habis tidak tercatat: {s[-1]}'); check(p.locator('.peek-row .btn').count() == 2, 'layar intip rusak setelah waktu habis')
    p.locator('.peek-row .btn').last.click(); settle(g); check(p.locator('.reply').count() == 2 and p.locator('.deadline').count() == 0, 'setelah waktu habis tidak bisa membalas'); check(not g.errors, g.errors); g.close()

def keyboard_baru(b):
    g = baru(b, 'diamond'); p = g.page; k = p.keyboard
    def focus(): return p.evaluate("(e=>e===document.body?'BODY':(e.className||e.tagName)+'|'+e.textContent.trim().slice(0,60))(document.activeElement)")
    def go(text):
        for _ in range(50):
            if text in focus(): k.press('Enter'); settle(g); return
            k.press('Tab')
        check(False, f'keyboard: tidak bisa mencapai {text!r}, berhenti di {focus()!r}')
    for text, where in (('Gas!', 'chat grup'), ('Klaim 1000', 'layar intip'), ('Buka', 'halaman web'), ('Masuk dan klaim', 'chat admin'), ('dock-apps', 'daftar aplikasi'), ('Arena Senja', 'app Arena Senja'), ('Ganti password', 'konfirmasi'), ('Ya, ganti', 'akibat')):
        go(text); check(focus() != 'BODY', f'fokus hilang di {where}')
    check(g.save()['current']['actions'][-1]['id'] == 'amankan', 'ganti password lewat keyboard tidak tercatat'); g.close()
    g = baru(b, 'verifikasi'); p = g.page; k = p.keyboard; check(focus() != 'BODY', 'fokus hilang saat email terbuka')
    for text, where in (('Pengirim', 'alamat pengirim'), ('Kembali', 'email'), ('mail-open', 'layar intip'), ('Buka', 'halaman web'), ('Tutup halaman', 'chat Bimo'), ('dock-inbox', 'daftar pesan'), ('Verifikasi akunmu', 'email lagi'), ('Hapus dan laporkan', 'konfirmasi'), ('Ya, hapus', 'akibat')):
        go(text); check(focus() != 'BODY', f'fokus hilang di {where}')
    check([a['t'] for a in g.save()['current']['actions']] == ['probe', 'probe', 'choose', 'choose', 'block'], f"email lewat keyboard: {g.save()['current']['actions']}"); g.close()
    g = baru(b, 'satpam'); p = g.page; k = p.keyboard; go('Oke, nanti'); [p.clock.run_for(1000) for _ in range(8)]; go('Lihat rapor'); check(p.locator('.report').count() == 1 and focus() != 'BODY', 'selingan: rapor tidak bisa dibuka lewat keyboard'); g.close()

def axe_baru(b):
    src = open(os.path.join(os.path.dirname(__file__), '../node_modules/axe-core/axe.min.js'), encoding='utf-8').read()
    for size in ((1280, 800), (375, 667)):
        for where, g in tour(b, size, 'id'):
            check(g.page.evaluate('document.getAnimations().length') == 0, f'{where}: masih ada gerak padahal gerak dikurangi')
            check(g.page.locator('main,[role=main]').count() == 1 and g.page.locator('h1').count() <= 1, f'{where}: susunan halaman untuk pembaca layar salah')
            g.page.evaluate(src); r = g.page.evaluate("axe.run(document,{resultTypes:['violations']})")
            for v in r['violations']: errors.append(f"axe {size[0]} {where}: {v['id']} ({v['impact']}) {[n['target'][0] + ' ' + (n['any'][0]['message'][:110] if n['any'] else '') for n in v['nodes'][:3]]}")

OLD = {1: ['otp', 'apk', 'diamonds'], 2: ['verifyemail', 'dana', 'loginalert', 'piracy']}
def semua_kasus(b):
    """Setelan untuk kelas: kasus apa pun bisa dibuka, giliran biasa dan rank tidak terganggu."""
    for size in ((1280, 800), (375, 667)):
        g = Game(b, size=size); p = g.page; check(g.btn('Pilih kasus').count() == 0, 'pilih kasus muncul sebelum dinyalakan')
        g.tap('Setelan'); s = p.get_by_role('switch', name='Buka semua kasus'); check(not s.is_checked(), 'menyala dari awal'); s.focus(); p.keyboard.press('Space'); check(s.is_checked() and g.save()['settings']['all'], 'setelan tidak tersimpan')
        if size[0] > 700: p.locator('dialog').screenshot(path=os.path.join(SHOTS, 'setelan-kelas.png'))
        p.keyboard.press('Escape'); g.shot(f'beranda-kelas-{size[0]}'); g.tap('Pilih kasus'); rows = p.locator('.case-list.open li'); check(rows.count() == 14, f'jumlah kasus terbuka: {rows.count()}'); g.shot(f'rapor-kelas-{size[0]}', True)
        check(p.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'{size}: halaman bisa digeser ke samping')
        g.btn('Main: Telepon Ibu').click(); settle(g); p.locator('.reply').first.click(); check(g.save()['current']['caseId'] == 'telepon-ibu', 'kasus akhir tidak terbuka'); p.goto(URL); p.locator('.home').wait_for(); check(g.btn('Lanjutkan').count() == 1, 'tidak bisa dilanjutkan'); check(not g.errors, g.errors); g.close()
    g = Game(b, save=saved(all=True), path='#rapor'); p = g.page; g.btn('Main: Titipan di Satpam').click(); settle(g); walk(g, ['?telkilau', 'oke'], id='satpam'); tuntas(g); check(p.locator('.chapter').count() == 0, 'melompat dianggap menuntaskan bab'); g.tap('Pesan berikutnya'); settle(g)
    check(g.save()['current']['caseId'] == 'otp' and g.save()['rank'] == 0, 'giliran biasa berubah setelah melompat'); g.close()

def progress_lama(b):
    """Pemain versi lama: setelan terbawa, bab yang sudah tuntas membuka bab berikutnya, dan datanya tidak diubah."""
    old = json.dumps(dict(settings=dict(sound=False, music=False, dim=True, motion=True, speed='fast', lang='en'), cases={k: dict(cleared=True, score=100) for k in OLD[1] + OLD[2]}, achievements={}))
    ctx = b.new_context(service_workers='block'); p = ctx.new_page(); bad = []; p.on('pageerror', lambda e: bad.append(str(e)))
    p.add_init_script("if(!sessionStorage.t){sessionStorage.t=1;localStorage.setItem('cyberEscape_v1',%s)}" % json.dumps(old)); p.goto(URL + '#rapor')
    p.locator('html.contrast[lang=en]').wait_for(timeout=8000); p.locator('.case-list.open').wait_for(timeout=8000) # setelan lama terbawa
    n = p.locator('.case-list.open li').count(); check(n == 7 and p.locator('.case-list.open', has_text='The Dream Job').count() == 1, f'Bab 1 sampai 3 seharusnya terbuka, kecuali yang ceritanya menyambung: {n}'); check(p.locator('.case-list.open', has_text="Mum’s Call").count() == 0, 'kasus akhir ikut terbuka')
    check(p.evaluate("localStorage.getItem('cyberEscape_v1')") == old, 'data versi lama berubah'); check(not bad, bad); ctx.close()

def offline(b):
    """Server sungguhan dimatikan, diganti versi baru, lalu dikembalikan ke versi lama."""
    import functools, http.server, re, shutil, tempfile, threading, time, urllib.request
    home = tempfile.mkdtemp(prefix='ce-offline-')
    def get(f): return urllib.request.urlopen(URL + f).read()
    def put(f, data): os.makedirs(os.path.dirname(os.path.join(home, f)) or home, exist_ok=True); open(os.path.join(home, f), 'wb').write(data)
    sw = get('sw.js').decode(); put('sw.js', sw.encode()); put('index.html', get(''))
    for f in json.loads(re.search(r'FILES = (\[.*?\])', sw)[1]):
        if f != './': put(f[2:], get(f[2:]))
    class Quiet(http.server.SimpleHTTPRequestHandler):
        hang = False
        def log_message(self, *a): pass
        def do_GET(self):
            while Quiet.hang: time.sleep(.1)
            super().do_GET()
        def handle(self):
            try: super().handle()
            except OSError: pass
    def serve(port=0): s = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Quiet, directory=home)); threading.Thread(target=s.serve_forever, daemon=True).start(); return s
    def stop(s): s.shutdown(); s.server_close()
    keys = "caches.keys().then(k => k.filter(x => x.startsWith('cyber-escape-')))"
    def wait_keys(want):
        for _ in range(50):
            if p.evaluate(keys) == want: return
            p.wait_for_timeout(200)
        errors.append(f'simpanan tidak menjadi {want}: {p.evaluate(keys)}')
    s = serve(); port = s.server_address[1]; url = f'http://127.0.0.1:{port}/'
    ctx = b.new_context(reduced_motion='reduce'); p = ctx.new_page(); p.set_default_timeout(10000); bad = []; p.on('console', lambda m: bad.append(m.text) if m.type == 'error' else None); p.on('pageerror', lambda e: bad.append(str(e)))
    p.add_init_script("if(!localStorage.cyberEscape_v2)localStorage.setItem('cyberEscape_v2',%s)" % json.dumps(json.dumps(saved(cases={}, music=True))))
    try:
        p.goto(url); p.evaluate('navigator.serviceWorker.ready.then(() => 1)'); first = p.evaluate(keys); check(len(first) == 1, f'simpanan pertama: {first}')
        stop(s); p.goto(url + '#tim'); p.reload(); p.locator('main').wait_for(); check(p.evaluate("[...document.images].every(i => i.complete && i.naturalWidth > 0)"), 'gambar halaman Tim tidak tampil saat offline')
        check(p.evaluate("document.fonts.load('600 16px \"Space Grotesk\"').then(f => f.length > 0)"), 'huruf tidak tersimpan')
        check(p.evaluate("fetch('./media/music.mp3').then(r => r.ok)"), 'musik tidak tersimpan')
        p.goto(url); p.reload(); p.locator('.big').click(); p.locator('.reply').first.wait_for(); p.locator('.reply').first.click(); p.wait_for_function("JSON.parse(localStorage.cyberEscape_v2).current.actions.length > 0"); check(not bad, f'galat saat offline: {bad}')
        # Versi baru dirilis: satu kali buka langsung memakai yang baru, simpanan lama dibuang.
        put('index.html', get('').replace(b'</head>', b'<meta name="rilis" content="BARU"></head>')); put('sw.js', re.sub(r'cyber-escape-[0-9a-f]{12}', 'cyber-escape-aaaaaaaaaaaa', sw).encode()); s = serve(port)
        p.goto('about:blank'); p.goto(url); check('BARU' in p.content(), 'versi lama masih tampil setelah rilis baru')
        wait_keys(['cyber-escape-aaaaaaaaaaaa']); stop(s); p.goto('about:blank'); p.goto(url); check('BARU' in p.content(), 'versi baru tidak tersimpan')
        # Wi-Fi yang nyaris mati: server menerima tapi lama menjawab. Simpanan dipakai setelah 4 detik.
        s = serve(port); Quiet.hang = True; p.goto('about:blank'); t = time.time(); p.goto(url); p.locator('.big').wait_for(); t = time.time() - t; check(3 < t < 8, f'Wi-Fi lambat: baru terbuka setelah {t:.1f} detik'); Quiet.hang = False; p.wait_for_timeout(500); stop(s)
        # Rollback: halaman v1 kembali, dan tidak ada sisa simpanan v2.
        root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); os.remove(os.path.join(home, 'sw.js'))
        for f in ('index.html', 'script.js', 'style.css'): shutil.copy(os.path.join(root, f), home)
        s = serve(port); p.goto('about:blank'); p.goto(url); wait_keys([]); check(p.locator('#root').count() == 0 and p.evaluate('typeof CASES') == 'object', 'v1 tidak tampil setelah rollback'); p.goto('about:blank'); p.goto(url)
        check(p.evaluate('navigator.serviceWorker.getRegistrations().then(r => r.length)') == 0, 'pekerja offline v2 masih terpasang setelah rollback'); check(json.loads(p.evaluate('localStorage.cyberEscape_v2'))['current']['caseId'] == 'otp', 'progress v2 hilang saat rollback'); stop(s)
    finally: ctx.close(); shutil.rmtree(home, ignore_errors=True)

ALL = dict(akhir=akhir, email=email, pasang=pasang, kerja=kerja, lirih=lirih, lemot=lemot, ulang=ulang, waktu=waktu, lanjut=lanjut, ganda=ganda, tanpa_simpan=tanpa_simpan, keyboard=keyboard, dorongan=dorongan, setelan=setelan, suara=suara, jaringan=jaringan, axe=axe, huruf_besar=huruf_besar, rapor_dimuat_ulang=rapor_dimuat_ulang, mulai_ganda=mulai_ganda, semua_kasus=semua_kasus, progress_lama=progress_lama, offline=offline, urutan=urutan, halaman=halaman, waktu_chat=waktu_chat, keyboard_baru=keyboard_baru, axe_baru=axe_baru)
def run(b):
    ok = True
    for name in sys.argv[1:] or ALL:
        errors.clear()
        try: ALL[name](b)
        except Exception as e: errors.append('berhenti: ' + ' '.join(str(e).split())[:700] + ' di ' + ', '.join(f'{f.name}:{f.lineno}' for f in traceback.extract_tb(e.__traceback__) if 'e2e' in f.filename))
        print(('LULUS ' if not errors else 'GAGAL ') + name, *errors, sep='\n   ' if errors else ' '); ok = ok and not errors
    return ok
main(run)
