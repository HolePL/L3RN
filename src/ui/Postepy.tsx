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

export function Postepy() {
  const { ukonczone, wyniki } = stan.value;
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
              <p class="mut">Zadania: {rozwiazane.length} z {zad.length} rozwiązanych, {dobre.length} dobrze{rozwiazane.length ? ` (${Math.round((100 * dobre.length) / rozwiazane.length)}%)` : ''}</p>
            </div>
          );
        })}
      </div>
      <h2>Do powtórki</h2>
      {doPowtorki.length ? (
        <ul>{doPowtorki.map(([m, z]) => <li><a href={`#/modul/${m}`}>{tytul(m)}</a> · {z}</li>)}</ul>
      ) : <p class="mut">Brak zadań oznaczonych jako błędne.</p>}
    </>
  );
}
