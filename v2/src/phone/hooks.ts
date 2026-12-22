import { useEffect, useRef, useState } from 'react';
import type { Entry } from '../engine/engine.ts';
import type { Settings } from '../store/save.ts';
import { waitBefore } from './view.ts';

/** Menampilkan pesan satu per satu, seperti sedang diketik. */
export function usePlayback(log: Entry[], initial: number, speed: Settings['speed'], paused: boolean) {
  const [count, setCount] = useState(initial);
  const shown = Math.min(count, log.length), next = log[shown];
  useEffect(() => {
    if (!next || paused) return;
    const id = setTimeout(() => setCount(shown + 1), waitBefore(next, speed));
    return () => clearTimeout(id);
  }, [shown, log.length, paused, speed]);
  return {
    shown,
    done: !next,
    typing: next && !paused && next.who !== 'aku' && next.kind !== 'notif' ? next.thread : null,
    skip: () => setCount(log.length),
  };
}

/** Detik yang hanya berjalan saat tab dilihat. Mulai lagi dari awal kalau `key` berubah. */
export function useCountdown(total: number | null, running: boolean, key: string, onZero: () => void): number | null {
  const [left, setLeft] = useState(total), zero = useRef(onZero);
  zero.current = onZero;
  useEffect(() => setLeft(total), [total, key]);
  useEffect(() => {
    if (!running || total === null) return;
    const id = setInterval(() => { if (!document.hidden) setLeft(n => Math.max(0, (n ?? total) - 1)); }, 1000);
    return () => clearInterval(id);
  }, [running, total, key]);
  useEffect(() => { if (left === 0 && running) zero.current(); }, [left, running]);
  return total === null ? null : left;
}

/** Memindahkan fokus ke judul layar setelah pindah layar, bukan saat pertama kali dibuka. */
export function useFocusOn<T extends HTMLElement>(key: string) {
  const ref = useRef<T>(null), first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    ref.current?.focus({ preventScroll: true });
  }, [key]);
  return ref;
}
