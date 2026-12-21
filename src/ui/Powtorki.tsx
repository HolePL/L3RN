import { useState } from 'preact/hooks';
import { pojecia, slownictwo } from '../kurs';
import { stan, ocenFiszke, dzien } from '../store';

type Karta = { id: string; przod: string; tyl: string; przyklad?: string; grupa: string };
const LIMIT = 20;

function talia(ukonczone: Set<string>): Karta[] {
  const k: Karta[] = [];
  for (const p of pojecia)
    if (p.epoka === 'ogolne' || ukonczone.has(p.epoka))
      k.push({ id: p.id, przod: p.termin, tyl: p.definicja, przyklad: p.przyklad, grupa: 'Pojęcia z polskiego · ' + p.epoka_nazwa });
  for (const [mod, lista] of Object.entries(slownictwo))
    if (ukonczone.has(mod))
      for (const s of lista) k.push({ id: s.id, przod: s.en, tyl: s.pl, przyklad: s.przyklad, grupa: 'Słownictwo angielskie' });
  return k;
}

export function Powtorki() {
  const uk = new Set(stan.value.ukonczone);
  const dzis = dzien();
  const wszystkie = talia(uk);
  const naDzis = wszystkie.filter((k) => (stan.value.fiszki[k.id]?.due ?? 0) <= dzis);
  const [kolejka, setKolejka] = useState<Karta[] | null>(null);
  const [odslonieta, setOdslonieta] = useState(false);

  if (!kolejka)
    return (
      <>
        <h1>Powtórki</h1>
        <div class="karta">
          <p>Fiszki obejmują tylko to, co już przerobiłeś: pojęcia z polskiego (ogólne i z ukończonych epok) oraz słownictwo z ukończonych modułów angielskiego.</p>
          <p><b>{naDzis.length}</b> do powtórki dziś, {wszystkie.length} w talii.</p>
          <button class="przycisk" disabled={!naDzis.length} onClick={() => setKolejka(naDzis.slice(0, LIMIT))}>
            {naDzis.length ? `Zacznij (${Math.min(naDzis.length, LIMIT)})` : 'Na dziś nic'}
          </button>
        </div>
        <a class="karta" href="#/rachunki"><b>Rachunki</b> · 60 sekund liczenia w pamięci →</a>
        {!wszystkie.length && <p class="mut">Oznacz pierwszy temat jako ukończony, żeby odblokować fiszki.</p>}
      </>
    );

  const k = kolejka[0];
  if (!k) return <><h1>Powtórki</h1><div class="karta"><p>Koniec sesji. Dobra robota.</p></div><a href="#/powtorki" onClick={() => setKolejka(null)}>← Wróć</a></>;
  const oceń = (ok: boolean) => {
    ocenFiszke(k.id, ok);
    setOdslonieta(false);
    setKolejka(ok ? kolejka.slice(1) : [...kolejka.slice(1), k]);
  };
  return (
    <>
      <h1>Powtórki</h1>
      <p class="mut">{k.grupa} · zostało {kolejka.length}</p>
      <div class="karta fiszka" onClick={() => setOdslonieta(true)}>
        <h2>{k.przod}</h2>
        {odslonieta ? <><p>{k.tyl}</p>{k.przyklad && <p class="mut"><i>{k.przyklad}</i></p>}</> : <p class="mut">Kliknij, aby odsłonić</p>}
      </div>
      {odslonieta && (
        <div class="opcje">
          <button class="opcja bad" onClick={() => oceń(false)}>Nie pamiętam</button>
          <button class="opcja ok" onClick={() => oceń(true)}>Pamiętam</button>
        </div>
      )}
    </>
  );
}
