"""Menekan setiap tombol di naskah lewat browser: python e2e/cover.py <kasus> <id|en> [bagian jumlah_bagian]"""
import re
from kit import *

id, lang = sys.argv[1], sys.argv[2]
part, of = (int(x) for x in sys.argv[3:5]) if len(sys.argv) > 4 else (0, 1)
rp = lambda n: f'Rp{n:,}'.replace(',', '.' if lang == 'id' else ',')

def play(b, i, plan):
    # Bergantian ukuran HP dan laptop, dimulai dari alamat #main dengan kasus ini terpilih.
    save = dict(v=2, settings={**SETTINGS, 'lang': lang}, cases={}, rank=0, v1=[], current=dict(caseId=id, seed=i, retry=False, actions=[], trails=TRAILS))
    g = Game(b, size=(375, 667) if i % 2 else (1280, 800), save=save, path='#main'); p = g.page; bad = []
    try:
        settle(g)
        for s in plan['steps']: at = s; do(g, s, lang)
        at = 'akibat'; p.locator('.after').wait_for()
        for _ in range(8): p.clock.run_for(1000)
        want = rp(plan['saldo'])
        p.locator('.after-next, .after .icon-btn').wait_for()
        if want not in p.locator('.after-balance').inner_text(): bad.append(f'saldo {p.locator(".after-balance").inner_text()!r}, seharusnya {want}')
        # Jam besar dan jam di baris atas ikut waktu di cerita, juga setelah chat Rani dibuka.
        status = lambda: p.locator('.phone-status span').first.text_content()
        told = re.search(r'\d\d[.:]\d\d', p.locator('.after-time').inner_text()) if p.locator('.after-time').count() else None
        if told and not (p.locator('.after-clock').inner_text() == status() == told[0]): bad.append(f'jam {p.locator(".after-clock").inner_text()} dan {status()}, ceritanya {told[0]}')
        if plan['ask']:
            at = 'rani'; p.locator('.after .alert-open').last.click()
            if told and status() != told[0]: bad.append(f'jam di chat Rani {status()}, ceritanya {told[0]}')
            for k in (0, 1): p.locator('.reasons label').nth(k).click()
            p.locator('.reasons .primary').click(); p.clock.run_for(3000); p.locator('.replies .primary').click()
        else: p.locator('.after-next').click()
        at = 'rapor'; p.locator('.report h1').wait_for(); body = p.locator('.report').inner_text(); rec = g.save()['cases'][id]
        if p.locator('.report h1').inner_text() != plan['title'][lang]: bad.append('judul rapor salah')
        if rec['ending'] != plan['end']: bad.append(f'ending tersimpan {rec["ending"]}, seharusnya {plan["end"]}')
        if p.locator('.slip').count() != plan['slips']: bad.append(f'titik terpancing {p.locator(".slip").count()}, seharusnya {plan["slips"]}')
        nums = [int(x) for x in p.locator('.report-score .num').all_inner_texts()]
        if not (int(p.locator('.score b').inner_text()) == rec['score'] == sum(nums)): bad.append(f'nilai {p.locator(".score b").inner_text()}, tersimpan {rec["score"]}, rincian {nums}')
        if '{' in body or 'undefined' in body: bad.append('teks mentah di rapor')
        if i < 3: g.shot(f'cover-{id}-{plan["end"]}-{lang}', True)
    except Exception as e: bad.append(f'berhenti di {at if isinstance(at, str) else at["step"]}: ' + ' '.join(str(e).split())[:700]); g.shot(f'gagal-{id}-{lang}-{i}')
    bad += g.errors; g.close()
    return bad

def run(b):
    d, ok = every(id), True
    if d['missing']: print('tidak tercakup:', d['missing']); ok = False
    mine, broken = list(enumerate(d['plays']))[part::of], 0
    for i, plan in mine:
        bad = play(b, i, plan)
        if bad: ok = False; broken += 1; print(f'GAGAL {id}/{lang} #{i} {" ".join(plan["path"])}', *bad, sep='\n   ')
        if broken == 2: print('   berhenti lebih awal, sisanya tidak dijalankan'); break
    if ok: print(f'LULUS {id}/{lang} {len(mine)} jalur, {sum(len(p["path"]) for _, p in mine)} langkah')
    return ok
main(run)
