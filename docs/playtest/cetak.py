"""Membuat lembar-playtest.pdf dari lembar.html. Jalankan: python docs/playtest/cetak.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright

here = Path(__file__).parent
with sync_playwright() as pw:
    b = pw.chromium.launch()
    p = b.new_page(viewport=dict(width=680, height=1020))  # lebar isi kertas A4, supaya barisnya sama dengan hasil cetak
    p.emulate_media(media='print')
    p.goto((here / 'lembar.html').as_uri())
    p.evaluate('document.fonts.ready')
    over = p.evaluate("[...document.querySelectorAll('.page')].map(x => x.scrollHeight - x.clientHeight)")
    p.pdf(path=here / 'lembar-playtest.pdf', prefer_css_page_size=True, print_background=True)
    b.close()
assert not any(over), f'isi tidak muat di halamannya: {over}'
print('jadi, 2 halaman')
