import { signal } from '@preact/signals';
import { get, set } from 'idb-keyval';

export type Motyw = 'ciemny' | 'jasny';
export type Stan = { ukonczone: string[]; motyw: Motyw; literata: boolean };
const DOMYSLNY: Stan = { ukonczone: [], motyw: 'ciemny', literata: true };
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
