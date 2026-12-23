// Satu AudioContext untuk semuanya, dan baru dibuat setelah pemain menyentuh halaman.
let ctx: AudioContext | undefined;
let soundOn = true, musicOn = false;
let gain: GainNode | undefined, loading = false, touched = false;
const ignore = () => {};            // Firefox menolak kalau halamannya sedang ditinggalkan

function context(): AudioContext | undefined {
  try {
    return (ctx ??= new AudioContext());
  } catch {
    return undefined;
  }
}

function tone(ac: AudioContext, freq: number, at: number, length: number, volume: number): void {
  const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + at;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(volume, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  o.connect(g).connect(ac.destination);
  o.start(t0);
  o.stop(t0 + length + 0.02);
}

const NOTES = {
  pesan: [[620, 0, 0.09]],
  notif: [[784, 0, 0.12], [1046, 0.11, 0.2]],
  kirim: [[440, 0, 0.07]],
  catat: [[523, 0, 0.08], [659, 0.07, 0.14]],
} as const;

export function play(name: keyof typeof NOTES): void {
  if (!soundOn || !ctx) return;
  for (const [f, at, len] of NOTES[name]) tone(ctx, f, at, len, 0.05);
}

/** Dering telepon. Mengembalikan fungsi untuk menghentikannya. */
export function ring(): () => void {
  const once = () => { if (soundOn && ctx) for (let i = 0; i < 4; i++) tone(ctx, i % 2 ? 480 : 440, i * 0.2, 0.19, 0.05); };
  once();
  const id = setInterval(once, 2200);
  return () => clearInterval(id);
}

async function loadMusic(ac: AudioContext): Promise<void> {
  if (loading) return;
  loading = true;
  try {
    const buf = await ac.decodeAudioData(await (await fetch('./media/music.mp3')).arrayBuffer());
    // Buang hening di kedua ujung file supaya sambungannya tidak terdengar.
    const ch = buf.getChannelData(0);
    let a = 0, b = ch.length - 1;
    while (a < b && Math.abs(ch[a]) < 0.002) a++;
    while (b > a && Math.abs(ch[b]) < 0.002) b--;
    const src = ac.createBufferSource();
    gain = ac.createGain();
    gain.gain.value = 0;
    src.buffer = buf;
    src.loop = true;
    src.loopStart = a / buf.sampleRate;
    src.loopEnd = (b + 1) / buf.sampleRate;
    src.connect(gain).connect(ac.destination);
    src.start(0, src.loopStart);
    apply();
  } catch {
    loading = false;                // offline atau format ditolak: game jalan tanpa musik
  }
}

function apply(): void {
  if (!ctx) return;
  if (musicOn && !gain) void loadMusic(ctx);
  gain?.gain.setTargetAtTime(musicOn ? 0.5 : 0, ctx.currentTime, 0.25);
}

/** Membuka perangkat suara bisa membekukan halaman sebentar, jadi hanya kalau suaranya memang dipakai. */
function open(): void {
  if (!touched || !(soundOn || musicOn)) return;
  const ac = context();
  if (ac?.state === 'suspended') ac.resume().catch(ignore);
}

export function setAudio(sound: boolean, music: boolean): void {
  soundOn = sound;
  musicOn = music;
  open();
  apply();
}

export function unlockAudio(): () => void {
  const go = () => { touched = true; open(); apply(); };
  const hush = () => { if (ctx) (document.hidden ? ctx.suspend() : ctx.resume()).catch(ignore); };
  // Di layar sentuh, browser baru mengizinkan suara saat jari diangkat, jadi pointerdown saja tidak cukup.
  window.addEventListener('pointerdown', go, true);
  window.addEventListener('click', go, true);
  window.addEventListener('keydown', go, true);
  document.addEventListener('visibilitychange', hush);
  return () => {
    window.removeEventListener('pointerdown', go, true);
    window.removeEventListener('click', go, true);
    window.removeEventListener('keydown', go, true);
    document.removeEventListener('visibilitychange', hush);
  };
}
