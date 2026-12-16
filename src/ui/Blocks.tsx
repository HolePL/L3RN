import { marked } from 'marked';
import katex from 'katex';
import { toLatex } from '../../tresc/narzedzia/wzory.mjs';
import type { Blok } from '../kurs';
import { tytul } from '../kurs';
import { stan, zapiszWynik } from '../store';
import { useState } from 'preact/hooks';

const NAZWY: Record<string, string> = {
  wzor: 'Wzór', konstrukcja: 'Konstrukcja', sztuczka: 'Sztuczka', pulapka: 'Uwaga, pułapka', wizualizacja: 'Wizualizacja',
  zadanie: 'Zadanie', wskazowka: 'Podpowiedź', rozwiazanie: 'Rozwiązanie', schemat: 'Schemat punktowania', przyklad: 'Przykład',
};
const ZWIJANE = new Set(['wskazowka', 'rozwiazanie', 'schemat']);

const tex = (s: string, display: boolean) => katex.renderToString(toLatex(s), { displayMode: display, throwOnError: false });
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function mdDoHtml(md: string, matematyka: boolean): string {
  const src = md.replace(/\[\[([^\]#]+)(?:#[^\]]*)?\]\]/g, (_, id: string) =>
    id.startsWith('motyw:') ? `**${id.slice(6)}**` : `[${tytul(id)}](#/modul/${id})`);
  const renderer = new marked.Renderer();
  renderer.code = ({ text, lang }) =>
    lang === 'wzor'
      ? `<div class="wzor-display">${text.trim().split('\n').map((l) => tex(l, true)).join('')}</div>`
      : `<pre><code>${esc(text)}</code></pre>`;
  if (matematyka) renderer.codespan = ({ text }) => tex(text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'), false);
  return marked.parse(src, { renderer, async: false }) as string;
}

function Etykieta({ b }: { b: Blok }) {
  const a = b.atrybuty ?? {};
  let t = NAZWY[b.typ] ?? '';
  if (b.typ === 'zadanie') t += ` · ${a.pkt ?? '?'} pkt${a.poziom ? ' · ' + a.poziom : ''}`;
  if (b.typ === 'przyklad' && a.tytul) t += ': ' + a.tytul;
  if (b.typ === 'wzor' && a.karta === 'tak') t += ' · jest w karcie wzorów CKE';
  if (a.poziom === 'PR' && b.typ !== 'zadanie') t += ' · tylko rozszerzenie';
  return <>{t}</>;
}

export function Bloki({ bloki, mat }: { bloki: Blok[]; mat: boolean }) {
  return <>{bloki.map((b, i) => <BlokView key={i} b={b} mat={mat} />)}</>;
}

function BlokView({ b, mat }: { b: Blok; mat: boolean }) {
  if (b.typ === 'markdown') return <div class="md" dangerouslySetInnerHTML={{ __html: mdDoHtml(b.md ?? '', mat) }} />;
  const dzieci = <Bloki bloki={b.bloki ?? []} mat={mat} />;
  if (b.typ === 'odpowiedz')
    return <div class="blk odpowiedz"><span class="lab">Odpowiedź:</span> {b.atrybuty?.poprawna}{dzieci}</div>;
  if (b.typ === 'zadanie') return <Zadanie b={b} mat={mat} />;
  if (b.typ === 'teoria') return <div class="blk teoria">{dzieci}</div>;
  if (b.typ === 'wizualizacja')
    return <div class="blk wizualizacja"><div class="lab">Wizualizacja (wkrótce)</div>{dzieci}</div>;
  if (ZWIJANE.has(b.typ))
    return <details class={`blk ${b.typ}`}><summary><Etykieta b={b} /></summary>{dzieci}</details>;
  return <div class={`blk ${b.typ}`}><div class="lab"><Etykieta b={b} /></div>{dzieci}</div>;
}

const norm = (x: string) => x.toUpperCase().replace(/[\s,;]+/g, '');

/** Zadanie: ABCD i P/F sprawdzane od razu, reszta do samodzielnej oceny po odsłonięciu rozwiązania. */
function Zadanie({ b, mat }: { b: Blok; mat: boolean }) {
  const a = b.atrybuty ?? {};
  const id = a.id ?? '';
  const odp = (b.bloki ?? []).find((x) => x.typ === 'odpowiedz')?.atrybuty?.poprawna ?? '';
  const auto = ['abcd', 'pf', 'dobieranie'].includes(a.typ);
  const [wpis, setWpis] = useState('');
  const [pokaz, setPokaz] = useState(false);
  const wynik = stan.value.wyniki[id];
  const sprawdz = (v: string) => { setWpis(v); zapiszWynik(id, norm(v) === norm(odp)); };
  const tresc = (b.bloki ?? []).filter((x) => x.typ !== 'odpowiedz' && x.typ !== 'rozwiazanie' && x.typ !== 'schemat' && x.typ !== 'wskazowka');
  const reszta = (b.bloki ?? []).filter((x) => ['wskazowka', 'rozwiazanie', 'schemat'].includes(x.typ));
  return (
    <div class={`blk zadanie ${wynik === undefined ? '' : wynik ? 'dobrze' : 'zle'}`}>
      <div class="lab">Zadanie · {a.pkt ?? '?'} pkt{a.poziom ? ' · ' + a.poziom : ''}{wynik !== undefined && (wynik ? ' · ✓ dobrze' : ' · ✗ źle')}</div>
      <Bloki bloki={tresc} mat={mat} />
      {auto && a.typ === 'abcd' && (
        <div class="opcje">{['A', 'B', 'C', 'D'].map((l) => (
          <button class={`opcja ${wpis === l ? (norm(l) === norm(odp) ? 'ok' : 'bad') : ''}`} onClick={() => sprawdz(l)}>{l}</button>
        ))}</div>
      )}
      {auto && a.typ !== 'abcd' && (
        <div class="opcje"><input value={wpis} placeholder="np. F,P,P" onInput={(e) => setWpis((e.target as HTMLInputElement).value)} />
          <button class="przycisk" onClick={() => sprawdz(wpis)}>Sprawdź</button></div>
      )}
      {auto && wynik === false && <p class="mut">Poprawna odpowiedź: <b>{odp}</b></p>}
      <Bloki bloki={auto ? reszta.filter((x) => x.typ === 'wskazowka') : []} mat={mat} />
      {!auto && !pokaz && <button class="przycisk cichy" onClick={() => setPokaz(true)}>Pokaż odpowiedź i rozwiązanie</button>}
      {(pokaz || (auto && wynik !== undefined)) && <>
        {!auto && odp && <p><b>Odpowiedź:</b> {odp}</p>}
        <Bloki bloki={reszta.filter((x) => x.typ !== 'wskazowka')} mat={mat} />
      </>}
      {!auto && !pokaz && <Bloki bloki={reszta.filter((x) => x.typ === 'wskazowka')} mat={mat} />}
      {!auto && pokaz && (
        <div class="opcje"><span class="mut">Jak poszło?</span>
          <button class={`opcja ${wynik === true ? 'ok' : ''}`} onClick={() => zapiszWynik(id, true)}>Dobrze</button>
          <button class={`opcja ${wynik === false ? 'bad' : ''}`} onClick={() => zapiszWynik(id, false)}>Do powtórki</button></div>
      )}
    </div>
  );
}
