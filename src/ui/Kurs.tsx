import { przedmioty, tytul, gotowy } from '../kurs';
import { stan } from '../store';

export function Kurs({ przedmiot }: { przedmiot?: string }) {
  const uk = new Set(stan.value.ukonczone);
  const wybrany = przedmioty.find((p) => p.id === przedmiot) ?? przedmioty[0];
  return (
    <>
      <h1>Kurs</h1>
      <div class="zakl">
        {przedmioty.map((p) => <a href={`#/kurs/${p.id}`} class={p.id === wybrany.id ? `on ${p.id}` : ''}>{p.przedmiot}</a>)}
      </div>
      <p class="mut">{wybrany.egzamin}</p>
      <ol class="sciezka">
        {wybrany.sciezka.map((id) => (
          <li class={uk.has(id) ? 'zrobione' : ''}>
            {gotowy(id) ? <a href={`#/modul/${id}`}>{tytul(id)}</a> : <span class="mut">{tytul(id)} <small>(wkrótce)</small></span>}
          </li>
        ))}
      </ol>
    </>
  );
}
