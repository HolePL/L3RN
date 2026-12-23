import { signal } from '@preact/signals';
import { get, set } from 'idb-keyval';

export type Motyw = 'ciemny' | 'jasny';
export type Fiszka = { box: number; due: number };
export type Stan = { ukonczone: string[]; motyw: Motyw; literata: boolean; wyniki: Record<string, boolean>; fiszki: Record<string, Fiszka>; aktywnosc: Record<string, number>; rachunki: number };
const DOMYSLNY: Stan = { ukonczone: [], motyw: 'ciemny', literata: true, wyniki: {}, fiszki: {}, aktywnosc: {}, rachunki: 0 };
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
  const dodano = !s.has(id);
  dodano ? s.add(id) : s.delete(id);
  zmien({ ukonczone: [...s] });
  if (dodano) liczAktywnosc();
}

export const dzien = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
const ODSTEPY = [0, 1, 3, 7, 16, 35];

export function zapiszWynik(id: string, ok: boolean) {
  zmien({ wyniki: { ...stan.value.wyniki, [id]: ok } });
  liczAktywnosc();
}

/** Ocena fiszki (system pudełek Leitnera): pamiętam awansuje, nie pamiętam wraca do pudełka 0. */
export function ocenFiszke(id: string, pamieta: boolean) {
  const box = pamieta ? Math.min((stan.value.fiszki[id]?.box ?? 0) + 1, ODSTEPY.length - 1) : 0;
  zmien({ fiszki: { ...stan.value.fiszki, [id]: { box, due: dzien() + (pamieta ? ODSTEPY[box] : 0) } } });
  liczAktywnosc();
}

const dzisKlucz = () => new Date().toLocaleDateString('sv-SE');
/** Zlicza aktywność dnia (do kalendarza w Postępach). */
export function liczAktywnosc() {
  const k = dzisKlucz();
  zmien({ aktywnosc: { ...stan.value.aktywnosc, [k]: (stan.value.aktywnosc[k] ?? 0) + 1 } });
}

/** Kopia zapasowa postępów jako tekst JSON (do przeniesienia między urządzeniami). */
export const eksportuj = () => JSON.stringify({ l3rn: 1, stan: stan.value });

export function importuj(tekst: string): boolean {
  try {
    const d = JSON.parse(tekst);
    if (d?.l3rn !== 1 || typeof d.stan !== 'object') return false;
    zmien({ ...DOMYSLNY, ...d.stan });
    return true;
  } catch {
    return false;
  }
}
