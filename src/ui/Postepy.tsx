import { przedmioty, tresci, tytul } from '../kurs';
import { stan } from '../store';
import type { Blok } from '../kurs';

function zadania(bloki: Blok[], out: string[] = []): string[] {
  for (const b of bloki) {
    if (b.typ === 'zadanie' && b.atrybuty?.id) out.push(b.atrybuty.id);
    zadania(b.bloki ?? [], out);
  }
  return out;
}

const MATURA = new Date('2027-05-05T00:00:00');
const MIES = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];

function Kalendarz({ akt }: { akt: Record<string, number> }) {
  const dzis = new Date();
  const rok = dzis.getFullYear(), m = dzis.getMonth();
  const dni = new Date(rok, m + 1, 0).getDate();
  const przesuniecie = (new Date(rok, m, 1).getDay() + 6) % 7;
  const komorki = [...Array(przesuniecie).fill(0), ...Array.from({ length: dni }, (_, i) => i + 1)];
  return (
    <div class="karta">
      <div class="lab">{MIES[m]} {rok}: dni z nauką</div>
      <div class="kal">
        {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map((d) => <div class="mut">{d}</div>)}
        {komorki.map((d) => {
          const k = d ? `${rok}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}` : '';
          return <div class={`${akt[k] ? 'a' : ''} ${d === dzis.getDate() ? 'dz' : ''}`}>{d || ''}</div>;
        })}
      </div>
    </div>
  );
}

export function Postepy() {
  const { ukonczone, wyniki } = stan.value;
  const dniDoMatury = Math.max(1, Math.ceil((MATURA.getTime() - Date.now()) / 86400000));
  const doPowtorki = Object.entries(tresci).flatMap(([id, t]) => zadania(t.bloki).filter((z) => wyniki[z] === false).map((z) => [id, z]));
  return (
    <>
      <h1>Postępy</h1>
      <div class="siatka">
        {przedmioty.map((p) => {
          const zrobione = p.sciezka.filter((x) => ukonczone.includes(x)).length;
          const zad = Object.keys(tresci).filter((id) => p.sciezka.includes(id)).flatMap((id) => zadania(tresci[id].bloki));
          const rozwiazane = zad.filter((z) => z in wyniki);
          const dobre = rozwiazane.filter((z) => wyniki[z]);
          return (
            <div class={`karta przedmiot ${p.id}`}>
              <div class="lab">{p.przedmiot}</div>
              <h2>{zrobione} z {p.sciezka.length} tematów</h2>
              <progress max={p.sciezka.length} value={zrobione} />
              <p class="mut">Plan do matury: {Math.max(0, p.sciezka.length - zrobione) > 0 ? `${(((p.sciezka.length - zrobione) * 7) / dniDoMatury).toFixed(1)} tematu tygodniowo` : 'wszystko zrobione'}</p>
              <p class="mut">Zadania: {rozwiazane.length} z {zad.length} rozwiązanych, {dobre.length} dobrze{rozwiazane.length ? ` (${Math.round((100 * dobre.length) / rozwiazane.length)}%)` : ''}</p>
            </div>
          );
        })}
      </div>
      <p class="mut">Do pierwszego egzaminu (matematyka, 5 maja 2027) zostało {dniDoMatury} dni. Plan zakłada równe tempo w każdym przedmiocie.</p>
      <Kalendarz akt={stan.value.aktywnosc} />
      <h2>Do powtórki</h2>
      {doPowtorki.length ? (
        <ul>{doPowtorki.map(([m, z]) => <li><a href={`#/modul/${m}`}>{tytul(m)}</a> · {z}</li>)}</ul>
      ) : <p class="mut">Brak zadań oznaczonych jako błędne.</p>}
    </>
  );
}
