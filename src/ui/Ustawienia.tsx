import { useState } from 'preact/hooks';
import { stan, zmien, eksportuj, importuj } from '../store';

export function Ustawienia() {
  const s = stan.value;
  const [info, setInfo] = useState('');
  const zapisz = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([eksportuj()], { type: 'application/json' }));
    a.download = `l3rn-postepy-${new Date().toLocaleDateString('sv-SE')}.json`;
    a.click();
    setInfo('Zapisano plik z postępami.');
  };
  const wczytaj = async (e: Event) => {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (f) setInfo(importuj(await f.text()) ? 'Postępy wczytane.' : 'To nie jest plik z postępami L3RN.');
  };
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
      <div class="karta">
        <div class="lab">Kopia postępów</div>
        <p class="mut">Postępy są tylko na tym urządzeniu. Zapisz plik i wczytaj go na telefonie lub komputerze, żeby je przenieść.</p>
        <div class="opcje">
          <button class="przycisk cichy" onClick={zapisz}>Zapisz do pliku</button>
          <label class="przycisk cichy">Wczytaj z pliku<input type="file" accept="application/json" hidden onChange={wczytaj} /></label>
        </div>
        {info && <p>{info}</p>}
      </div>
    </>
  );
}
