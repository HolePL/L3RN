import data from './data/kurs.json';

export type Blok = { typ: string; md?: string; atrybuty?: Record<string, string>; bloki?: Blok[] };
export type Tresc = { meta: Record<string, any>; bloki: Blok[] };
export type Pozycja = { id: string; tytul: string; status?: string; przedmiot: string };
export type Przedmiot = { id: string; przedmiot: string; poziom: string; egzamin: string; sciezka: string[]; dzialy: any[] };

const kurs = data as any;
export const przedmioty: Przedmiot[] = kurs.przedmioty;
export const tresci: Record<string, Tresc> = kurs.tresci;
export const pojecia: any[] = kurs.pojecia;
export const motywy: any[] = kurs.motywy;
export const slownictwo: Record<string, any[]> = kurs.slownictwo;

export const KOLOR: Record<string, string> = { mat: 'mat', pol: 'pol', ang: 'ang' };

// indeks wszystkich pozycji (modułów, epok, lektur) po id
export const pozycje = new Map<string, Pozycja>();
function zbierz(o: any, przedmiot: string) {
  if (Array.isArray(o)) return o.forEach((x) => zbierz(x, przedmiot));
  if (o && typeof o === 'object') {
    if (typeof o.id === 'string' && typeof o.tytul === 'string') pozycje.set(o.id, { id: o.id, tytul: o.tytul, status: o.status, przedmiot });
    for (const v of Object.values(o)) if (v && typeof v === 'object') zbierz(v, przedmiot);
  }
}
for (const p of przedmioty) zbierz(p.dzialy, p.id);
for (const [id, t] of Object.entries(tresci)) {
  const p = pozycje.get(id);
  if (!p) pozycje.set(id, { id, tytul: t.meta.tytul ?? id, przedmiot: id.split('-')[0].replace('lek', 'pol') });
}

export const tytul = (id: string) => pozycje.get(id)?.tytul ?? tresci[id]?.meta.tytul ?? id;
export const gotowy = (id: string) => id in tresci;

/** Następny nieukończony element ścieżki przedmiotu. */
export function nastepny(p: Przedmiot, ukonczone: Set<string>): string | undefined {
  return p.sciezka.find((id) => !ukonczone.has(id));
}
