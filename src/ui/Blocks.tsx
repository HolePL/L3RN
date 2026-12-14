import { marked } from 'marked';
import katex from 'katex';
import { toLatex } from '../../tresc/narzedzia/wzory.mjs';
import type { Blok } from '../kurs';
import { tytul } from '../kurs';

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
  if (b.typ === 'teoria') return <div class="blk teoria">{dzieci}</div>;
  if (b.typ === 'wizualizacja')
    return <div class="blk wizualizacja"><div class="lab">Wizualizacja (wkrótce)</div>{dzieci}</div>;
  if (ZWIJANE.has(b.typ))
    return <details class={`blk ${b.typ}`}><summary><Etykieta b={b} /></summary>{dzieci}</details>;
  return <div class={`blk ${b.typ}`}><div class="lab"><Etykieta b={b} /></div>{dzieci}</div>;
}
