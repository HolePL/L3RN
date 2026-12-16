import { signal } from '@preact/signals';
import { get, set } from 'idb-keyval';

export type Motyw = 'ciemny' | 'jasny';
export type Fiszka = { box: number; due: number };
export type Stan = { ukonczone: string[]; motyw: Motyw; literata: boolean; wyniki: Record<string, boolean>; fiszki: Record<string, Fiszka> };
const DOMYSLNY: Stan = { ukonczone: [], motyw: 'ciemny', literata: true, wyniki: {}, fiszki: {} };
const KLUCZ = 'l3rn-stan-v1';

export const stan = signal<Stan>(DOMYSLNY);
export const wczytany = signal(false);

export async function wczytaj() {
  const zapisany = await get<Stan>(KLUCZ).catch(() => undefined);
  stan.value = { ...DOMYSLNY, ...zapisany };
  wczytany.value = true;
}

export function zmien(patch: Partial<Stan>) {
  stan.value = { ...stan.value, ...patch };
  set(KLUCZ, stan.value).catch(() => {});
}

export function przelaczUkonczony(id: string) {
  const s = new Set(stan.value.ukonczone);
  s.has(id) ? s.delete(id) : s.add(id);
  zmien({ ukonczone: [...s] });
}

export const dzien = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
const ODSTEPY = [0, 1, 3, 7, 16, 35];

export function zapiszWynik(id: string, ok: boolean) {
  zmien({ wyniki: { ...stan.value.wyniki, [id]: ok } });
}

/** Ocena fiszki (system pudełek Leitnera): pamiętam awansuje, nie pamiętam wraca do pudełka 0. */
export function ocenFiszke(id: string, pamieta: boolean) {
  const box = pamieta ? Math.min((stan.value.fiszki[id]?.box ?? 0) + 1, ODSTEPY.length - 1) : 0;
  zmien({ fiszki: { ...stan.value.fiszki, [id]: { box, due: dzien() + (pamieta ? ODSTEPY[box] : 0) } } });
}
