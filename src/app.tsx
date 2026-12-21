import { signal, useSignalEffect } from '@preact/signals';
import { stan } from './store';
import { Dzis } from './ui/Dzis';
import { Kurs } from './ui/Kurs';
import { Modul } from './ui/Modul';
import { Ustawienia } from './ui/Ustawienia';
import { Rachunki } from './ui/Rachunki';
import { Powtorki } from './ui/Powtorki';
import { Postepy } from './ui/Postepy';

const trasa = signal(location.hash.slice(1) || '/dzis');
addEventListener('hashchange', () => { trasa.value = location.hash.slice(1) || '/dzis'; window.scrollTo(0, 0); });

const ZAKLADKI = [
  ['/dzis', 'Dziś', '◎'], ['/kurs', 'Kurs', '☰'], ['/powtorki', 'Powtórki', '↻'],
  ['/postepy', 'Postępy', '▤'], ['/ustawienia', 'Ustawienia', '⚙'],
] as const;

export function App() {
  useSignalEffect(() => { document.documentElement.dataset.motyw = stan.value.motyw; document.documentElement.dataset.serif = String(stan.value.literata); });
  const [, glowna, arg] = trasa.value.split('/');
  let ekran;
  if (glowna === 'modul') ekran = <Modul id={arg} />;
  else if (glowna === 'kurs') ekran = <Kurs przedmiot={arg} />;
  else if (glowna === 'powtorki') ekran = <Powtorki />;
  else if (glowna === 'postepy') ekran = <Postepy />;
  else if (glowna === 'rachunki') ekran = <Rachunki />;
  else if (glowna === 'ustawienia') ekran = <Ustawienia />;
  else ekran = <Dzis />;
  const aktywna = glowna === 'modul' ? '/kurs' : glowna === 'rachunki' ? '/powtorki' : '/' + (glowna || 'dzis');
  return (
    <div class="shell">
      <nav class="nav">
        <div class="logo">L3RN</div>
        {ZAKLADKI.map(([h, n, ik]) => (
          <a href={'#' + h} class={aktywna === h ? 'on' : ''}><span class="ik">{ik}</span><span>{n}</span></a>
        ))}
      </nav>
      <main class="main">{ekran}</main>
    </div>
  );
}
