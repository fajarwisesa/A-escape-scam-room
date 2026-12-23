"""Semua tes browser sekaligus: python e2e/semua.py [jumlah proses, biasanya 7]. Server dan build disiapkan dulu, lihat docs/PROGRESS.md."""
import concurrent.futures as cf, os, subprocess, sys, time

here = os.path.dirname(os.path.abspath(__file__))
flows = ['waktu', 'axe', 'axe_baru', 'urutan', 'halaman', 'lanjut tanpa_simpan', 'keyboard keyboard_baru', 'email', 'pasang kerja', 'lirih lemot', 'dorongan setelan ulang suara', 'akhir', 'waktu_chat ganda jaringan', 'huruf_besar rapor_dimuat_ulang mulai_ganda', 'semua_kasus progress_lama offline']
# Bagian yang paling lama didahulukan, supaya tidak ada satu proses yang tertinggal sendirian di akhir.
jobs = [f'cover.py kerja {l} {i} 3' for l in ('id', 'en') for i in range(3)] + [f'layout.py {i} 8' for i in range(8)] + [f'cover.py {c} {l} {i} 2' for c in ('otp', 'resi', 'beku', 'ai', 'lemot', 'telepon-ibu') for l in ('id', 'en') for i in (0, 1)] + [f'cover.py {c} {l}' for c in ('diamond', 'satpam', 'verifikasi', 'login', 'premium', 'patungan', 'ibu') for l in ('id', 'en')] + ['flows.py ' + f for f in flows]

def run(job):
    t = time.time(); r = subprocess.run([sys.executable, *job.split()], cwd=here, capture_output=True, text=True, encoding='utf-8', env={**os.environ, 'PYTHONIOENCODING': 'utf-8'})
    return job, r.returncode, (r.stdout + r.stderr[-600:]).strip(), time.time() - t

t0, bad = time.time(), 0
with cf.ThreadPoolExecutor(int(sys.argv[1]) if len(sys.argv) > 1 else 7) as pool:
    for job, code, out, sec in pool.map(run, jobs):
        bad += code != 0
        print(f'[{sec:4.0f} dtk] {job}: ' + out.replace('\n', ' | '), flush=True)
print(f'{"SEMUA LULUS" if not bad else f"{bad} BAGIAN GAGAL"}, {len(jobs)} bagian, {time.time() - t0:.0f} detik')
sys.exit(bool(bad))
