// Podgląd modułu jako strona HTML: wzory z kreską ułamkową (KaTeX), wyróżnione ramki wzorów i konstrukcji.
// Użycie: node podglad.mjs <plik.md> <wyjście.html>   (wymaga: npm i katex markdown-it)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import katex from 'katex';
import MarkdownIt from 'markdown-it';
import { toLatex } from './wzory.mjs';

const [, , inFile, outFile] = process.argv;
let src = fs.readFileSync(inFile, 'utf8');
const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
const meta = {};
if (fm) { for (const l of fm[1].split('\n')) { const m = l.match(/^(\w+):\s*(.*?)(\s+#.*)?$/); if (m) meta[m[1]] = m[2].replace(/^"|"$/g, ''); } src = src.slice(fm[0].length); }
const isMath = meta.przedmiot === 'matematyka';

const md = new MarkdownIt({ html: true });
const tex = (s, display) => katex.renderToString(toLatex(s), { displayMode: display, throwOnError: false });
if (isMath) md.renderer.rules.code_inline = (t, i) => tex(t[i].content, false);
const fence = md.renderer.rules.fence;
md.renderer.rules.fence = (t, i, o, e, self) => t[i].info.trim() === 'wzor'
  ? '<div class="wzor-display">' + t[i].content.trim().split('\n').map(l => tex(l, true)).join('') + '</div>'
  : fence(t, i, o, e, self);

const NAZWY = { teoria: '', wzor: 'Wzór', konstrukcja: 'Konstrukcja', sztuczka: 'Sztuczka', pulapka: 'Uwaga, pułapka', wizualizacja: 'Wizualizacja', zadanie: 'Zadanie', wskazowka: 'Podpowiedź', rozwiazanie: 'Rozwiązanie', odpowiedz: 'Odpowiedź', schemat: 'Schemat punktowania', przyklad: 'Przykład' };
const attrs = (a) => Object.fromEntries([...(a || '').matchAll(/(\w+)=("([^"]*)"|\S+)/g)].map(m => [m[1], m[3] ?? m[2]]));

// zamiana dyrektyw na znaczniki HTML; treść między nimi przechodzi przez markdown
const out = [];
let buf = [];
const flush = () => { if (buf.length) { out.push(md.render(buf.join('\n'))); buf = []; } };
let inFence = false;
const stack = [];
for (const line of src.split('\n')) {
  if (line.startsWith('```')) inFence = !inFence;
  const open = !inFence && line.match(/^:{3,4}(\w+)(\{(.*)\})?\s*$/);
  const close = !inFence && /^:{3,4}\s*$/.test(line);
  if (open) {
    flush();
    const [, name, , a] = open; const at = attrs(a);
    if (name === 'odpowiedz') { out.push(`<div class="blk odpowiedz"><span class="lab">Odpowiedź:</span> ${at.poprawna ?? ''}`); stack.push('</div>'); continue; }
    let label = NAZWY[name] ?? name;
    if (name === 'zadanie') label += ` · ${at.pkt ?? '?'} pkt${at.poziom ? ' · ' + at.poziom : ''}`;
    if (name === 'przyklad' && at.tytul) label += ': ' + at.tytul;
    if (name === 'wzor' && at.karta === 'tak') label += ' · jest w karcie wzorów CKE';
    if (at.poziom === 'PR' && name !== 'zadanie') label += ' · tylko rozszerzenie';
    const fold = ['wskazowka', 'rozwiazanie', 'schemat'].includes(name);
    out.push(fold ? `<details class="blk ${name}"><summary>${label}</summary>` : `<div class="blk ${name}">${label ? `<div class="lab">${label}</div>` : ''}`);
    stack.push(fold ? '</details>' : '</div>');
    continue;
  }
  if (close) {
    flush();
    out.push(stack.pop() ?? '');
    continue;
  }
  buf.push(line.replace(/\[\[([^\]]+)\]\]/g, (_, id) => `<span class="link">→ ${id.replace('motyw:', 'motyw: ')}</span>`));
}
flush();

const css = `
body{font:17px/1.6 system-ui,-apple-system,Segoe UI,sans-serif;max-width:820px;margin:0 auto;padding:24px 18px 80px;color:#1d2433;background:#fbfbfd}
h1{font-size:30px;margin-bottom:4px}h2{margin-top:44px;border-bottom:2px solid #e3e7ef;padding-bottom:6px}h3{margin-top:28px}
table{border-collapse:collapse;margin:12px 0;font-size:15px}td,th{border:1px solid #dde2ec;padding:6px 10px;text-align:left}th{background:#f0f3f8}
code{background:#eef1f6;padding:1px 5px;border-radius:4px}
.blk{border-radius:10px;padding:12px 16px;margin:14px 0}.lab{font-weight:600;font-size:13px;text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px;opacity:.8}
.teoria{padding:0;margin:0}
.wzor,.konstrukcja{background:#fff7e0;border-left:5px solid #f0b429}.wzor-display{overflow-x:auto;padding:4px 0}
.konstrukcja p{font-size:18px}
.sztuczka{background:#e8f6ee;border-left:5px solid #2f9e62}.pulapka{background:#fdecec;border-left:5px solid #d64545}
.wizualizacja{background:#eef2ff;border:1px dashed #6574cd}.przyklad{background:#f3f0fb;border-left:5px solid #7b61c4}
.zadanie{background:#fff;border:1px solid #d6dbe6;box-shadow:0 1px 3px rgba(0,0,0,.05)}
details.blk{background:#f6f8fb;border:1px solid #e3e7ef;padding:8px 14px}details summary{cursor:pointer;font-weight:600}
.odpowiedz{background:#f6f8fb;padding:8px 14px;font-size:15px}.link{color:#3b5bdb;font-size:14px}
.note{font-size:13px;color:#667;border:1px solid #e3e7ef;border-radius:8px;padding:8px 12px;background:#fff}
`;
const here = path.dirname(fileURLToPath(import.meta.url));
const katexCss = fs.readFileSync(path.join(process.env.KATEX_DIST, 'katex.min.css'), 'utf8').replace(/url\(fonts\//g, 'url(katex-fonts/');
const html = `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${meta.tytul ?? 'Moduł'} – podgląd</title><meta name="claude:search" content="Podgląd modułu kursu maturalnego: teoria, przykłady i zadania z rozwijanymi podpowiedziami i rozwiązaniami. Wzory złożone jak w karcie wzorów, z kreską ułamkową; wzory i konstrukcje na wyróżnionym tle."><style>${katexCss}${css}</style></head><body>
<p class="note"><a href="index.html">← wszystkie moduły</a> · Podgląd modułu z bazy wiedzy (${meta.id ?? ''}). Tak aplikacja pokaże wzory i ramki; wizualizacje są tu opisami, w aplikacji będą interaktywne.</p>
${out.join('\n')}</body></html>`;
fs.writeFileSync(outFile, html);
console.log('zapisano', outFile, (html.length / 1024).toFixed(0) + ' KB');
