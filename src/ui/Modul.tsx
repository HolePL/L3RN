import { tresci, tytul, slownictwo } from '../kurs';
import { stan, przelaczUkonczony } from '../store';
import { Bloki } from './Blocks';

export function Modul({ id }: { id: string }) {
  const t = tresci[id];
  if (!t) return <><h1>{tytul(id)}</h1><div class="karta"><p>Ta treść jest jeszcze w przygotowaniu.</p></div><a href="#/kurs">← Kurs</a></>;
  const gotowe = stan.value.ukonczone.includes(id);
  const slow = slownictwo[id];
  return (
    <article class="lekcja">
      <a href="#/kurs">← Kurs</a>
      <h1>{t.meta.tytul}</h1>
      <Bloki bloki={t.bloki} mat={t.meta.przedmiot === 'matematyka'} />
      {slow && (
        <section>
          <h2>Słownictwo ({slow.length})</h2>
          <table><tbody>{slow.map((s) => <tr><td>{s.en}</td><td>{s.pl}</td></tr>)}</tbody></table>
        </section>
      )}
      <button class={`przycisk ${gotowe ? 'cichy' : ''}`} onClick={() => przelaczUkonczony(id)}>
        {gotowe ? '✓ Ukończone (cofnij)' : 'Oznacz jako ukończone'}
      </button>
    </article>
  );
}
