import { przedmioty, nastepny, tytul, gotowy } from '../kurs';
import { stan } from '../store';

export function Dzis() {
  const uk = new Set(stan.value.ukonczone);
  return (
    <>
      <h1>Dziś</h1>
      <p class="mut">Następny temat w każdym przedmiocie, w ustalonej kolejności nauki.</p>
      <div class="siatka">
        {przedmioty.map((p) => {
          const id = nastepny(p, uk);
          const zrobione = p.sciezka.filter((x) => uk.has(x)).length;
          return (
            <a class={`karta przedmiot ${p.id}`} href={id ? (gotowy(id) ? `#/modul/${id}` : `#/kurs/${p.id}`) : '#/kurs'}>
              <div class="lab">{p.przedmiot} · {p.poziom}</div>
              <h2>{id ? tytul(id) : 'Ścieżka ukończona'}</h2>
              <div class="mut">{id && !gotowy(id) ? 'Treść w przygotowaniu' : id ? 'Otwórz lekcję →' : ''}</div>
              <progress max={p.sciezka.length} value={zrobione} />
              <div class="mut">{zrobione} z {p.sciezka.length}</div>
            </a>
          );
        })}
      </div>
    </>
  );
}
