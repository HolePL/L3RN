import { useEffect, useRef, useState } from 'preact/hooks';
import { stan, zmien } from '../store';

type Zad = { tekst: string; wynik: number };
const los = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));

function nowe(poziom: number): Zad {
  const r = los(0, 2);
  if (r === 0) { const a = los(10, 40 + poziom * 10), b = los(10, 40 + poziom * 10); return { tekst: `${a} + ${b}`, wynik: a + b }; }
  if (r === 1) { const a = los(20, 90 + poziom * 10), b = los(10, a - 1); return { tekst: `${a} − ${b}`, wynik: a - b }; }
  const a = los(3, 9 + Math.min(poziom, 4)), b = los(3, 12); return { tekst: `${a} · ${b}`, wynik: a * b };
}

const CZAS = 60;

/** Gra „Rachunki”: 60 s, dodawanie, odejmowanie i mnożenie w pamięci; poziom rośnie z serią. */
export function Rachunki() {
  const [start, setStart] = useState(false);
  const [czas, setCzas] = useState(CZAS);
  const [pkt, setPkt] = useState(0);
  const [seria, setSeria] = useState(0);
  const [zad, setZad] = useState<Zad>(() => nowe(0));
  const [wpis, setWpis] = useState('');
  const [blad, setBlad] = useState(false);
  const pole = useRef<HTMLInputElement>(null);
  const koniec = start && czas <= 0;

  useEffect(() => {
    if (!start || czas <= 0) return;
    const t = setTimeout(() => setCzas(czas - 1), 1000);
    return () => clearTimeout(t);
  }, [start, czas]);
  useEffect(() => { if (koniec && pkt > stan.value.rachunki) zmien({ rachunki: pkt }); }, [koniec]);
  useEffect(() => { if (start && !koniec) pole.current?.focus(); }, [start, zad]);

  const graj = () => { setStart(true); setCzas(CZAS); setPkt(0); setSeria(0); setZad(nowe(0)); setWpis(''); };
  const odp = (e: Event) => {
    e.preventDefault();
    if (wpis.trim() === '') return;
    const ok = Number(wpis.replace('−', '-')) === zad.wynik;
    setBlad(!ok);
    const s = ok ? seria + 1 : 0;
    setSeria(s);
    if (ok) setPkt(pkt + 1);
    setZad(nowe(Math.floor(s / 5)));
    setWpis('');
  };

  return (
    <>
      <h1>Rachunki</h1>
      <p class="mut">60 sekund, liczysz w pamięci: dodawanie, odejmowanie, mnożenie. Rekord: <b>{stan.value.rachunki}</b></p>
      <div class="karta fiszka">
        {!start || koniec ? (
          <>
            {koniec && <h2>Wynik: {pkt}{pkt > 0 && pkt >= stan.value.rachunki ? ' · rekord!' : ''}</h2>}
            <div><button class="przycisk" onClick={graj}>{koniec ? 'Jeszcze raz' : 'Start'}</button></div>
          </>
        ) : (
          <form onSubmit={odp}>
            <div class="mut">Czas: {czas} s · punkty: {pkt} · seria: {seria}</div>
            <h2 class="zad">{zad.tekst} =</h2>
            <input ref={pole} inputMode="numeric" autocomplete="off" value={wpis} onInput={(e) => setWpis((e.target as HTMLInputElement).value)} />
            {blad && <div class="mut">Poprzednia odpowiedź była błędna</div>}
          </form>
        )}
      </div>
    </>
  );
}
