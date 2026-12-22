"""Tidak ada yang keluar layar, tidak ada tombol yang tertutup, dan judul Beranda utuh, di berbagai ukuran layar."""
import sys
from kit import *

# Lebar diambil dari ukuran layar, bukan innerWidth: di HP innerWidth ikut melar kalau isinya meluber.
OUT = """W => { const bad=[];
 for (const e of document.querySelectorAll('button,a,h1,h2,p,li,label,input')) { const r=e.getBoundingClientRect(); if(!r.width||e.closest('.sr,.seg,dialog:not([open])')) continue;
   if (r.left<-1||r.right>W+1) bad.push(e.tagName+':'+e.textContent.slice(0,30)+' '+Math.round(r.left)+'..'+Math.round(r.right)); }
 return bad; }"""
# Tombol yang terlihat harus benar-benar bisa disentuh di titik tengahnya.
COVER = """() => { const bad=[]; for (const e of document.querySelectorAll('.phone button, .phone label')) { const r=e.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
   if(!r.width) continue; let p=e.parentElement, clipped=y<0||y>innerHeight; while(p&&!clipped){const q=p.getBoundingClientRect(), o=getComputedStyle(p).overflowY; if(o!=='visible'&&(y<q.top||y>q.bottom)) clipped=true; p=p.parentElement;}
   if(clipped) continue; const hit=document.elementFromPoint(x,y); if(!hit||!(e.contains(hit)||hit.contains(e)&&hit.tagName!=='DIV')) bad.push(e.textContent.slice(0,30)+' tertutup '+(hit&&hit.className)); } return bad; }"""

# Di halaman palsu, tombol menutup harus langsung terlihat, sama seperti tombol masuknya.
CUT = """() => { const s=document.querySelector('.screen').getBoundingClientRect(); return [...document.querySelectorAll('.page-row .btn')].filter(e=>e.getBoundingClientRect().bottom>s.bottom+1).map(e=>e.textContent); }"""

SIZES = [(320, 568), (375, 667), (412, 915), (768, 1024), (844, 390), (1024, 768), (1366, 768), (1920, 1080)]

def run(b):
    problems = []
    part = SIZES[int(sys.argv[1])::int(sys.argv[2])] if len(sys.argv) > 2 else SIZES
    for size in part:
        for lang in ('id', 'en'):
            g = Game(b, size=size, lang=lang); p = g.page
            def look(where):
                for js in (OUT, COVER):
                    problems.extend(f'{size} {lang} {where}: {x}' for x in p.evaluate(js, size[0]))
            p.wait_for_timeout(150); look('beranda')
            lines = p.evaluate("[...document.querySelectorAll('h1 span')].map(s=>Math.round(s.getBoundingClientRect().height/parseFloat(getComputedStyle(s).lineHeight)))")
            if max(lines) > 1: problems.append(f'{size} {lang} judul terpotong {lines}')
            p.locator('.big').click(); p.locator('.reply').first.wait_for(); look('rani')
            p.locator('.reply').first.click(); p.locator('.alert-open').nth(1).wait_for(); look('notif')
            p.locator('.dock-inbox').click(); look('pesan'); p.locator('.row', has_text='Hendra').click(); p.locator('.reply').first.wait_for(); look('cs')
            p.locator('.stranger .btn').first.click(); look('profil')
            for d in ('contacts', 'apps'): p.locator('.dock-' + d).click(); look(d)
            p.locator('.app-bank').click(); look('app bank')
            p.locator('.dock-inbox').click(); p.locator('.row', has_text='SMS').click(); look('sms')
            if size[0] in (320, 844): g.shot(f'layout-{size[0]}-{lang}')
            problems.extend(f'{size} {lang} konsol: {e}' for e in g.errors); g.close()
            for where, g in tour(b, size, lang):
                p = g.page; look(where); problems.extend(f'{size} {lang} {where} konsol: {e}' for e in g.errors)
                cut = p.evaluate(CUT) if size[1] >= 660 and p.locator('.page-row').count() else []
                problems.extend(f'{size} {lang} {where}: {x} tidak langsung terlihat' for x in cut)
    print('\n'.join(problems) or f'ok: {len(part)} ukuran x 2 bahasa')
    return not problems
main(run)
