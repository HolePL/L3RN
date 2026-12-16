import { stan, zmien } from '../store';

export function Ustawienia() {
  const s = stan.value;
  return (
    <>
      <h1>Ustawienia</h1>
      <div class="karta">
        <label class="wiersz">Motyw
          <select value={s.motyw} onChange={(e) => zmien({ motyw: (e.target as HTMLSelectElement).value as any })}>
            <option value="ciemny">Ciemny</option><option value="jasny">Jasny</option>
          </select>
        </label>
        <label class="wiersz">Czcionka z szeryfami do długiego czytania
          <input type="checkbox" checked={s.literata} onChange={(e) => zmien({ literata: (e.target as HTMLInputElement).checked })} />
        </label>
        <button class="przycisk cichy" onClick={() => { if (confirm('Usunąć wszystkie postępy?')) zmien({ ukonczone: [], wyniki: {}, fiszki: {} }); }}>Wyzeruj postępy</button>
      </div>
    </>
  );
}
