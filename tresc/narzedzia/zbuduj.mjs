// Składa całą bazę wiedzy w jeden plik kurs.json, który aplikacja wczytuje offline.
// Użycie: node narzedzia/zbuduj.mjs   (z folderu baza-wiedzy; bez zależności)
//
// Struktura kurs.json:
// {
//   wersja, zbudowano,
//   przedmioty: [{ id, przedmiot, poziom, egzamin, sciezka: [id...], dzialy: [...] }],   // ze spis-tresci.json
//   tresci: { "<id>": { meta: {...frontmatter}, bloki: [Blok] } },                       // gotowe moduły, epoki, lektury
//   motywy, pojecia, slownictwo: { "<id modułu>": [...] },
//   ostrzezenia: [...]                                                                    // brakujące linki itp.
// }
// Blok = { typ: "markdown", md } | { typ: "<nazwa dyrektywy>", atrybuty: {...}, bloki: [Blok] }
// Nazwy dyrektyw i ich znaczenie: README.md. Wzory w treści: `...` i ```wzor (zamiana: wzory.mjs).

import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const walk = (dir) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })
  .flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);

function parseFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return [{}, src];
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*?)\s*(#.*)?$/);
    if (!kv) continue;
    let v = kv[2].replace(/^"(.*)"$/, '$1');
    if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(',').map((x) => x.trim()).filter(Boolean);
    meta[kv[1]] = v;
  }
  return [meta, src.slice(m[0].length)];
}

const attrs = (a) => Object.fromEntries([...(a || '').matchAll(/(\w+)=("([^"]*)"|\S+)/g)].map((m) => [m[1], m[3] ?? m[2]]));

function parseBlocks(body) {
  const root = { bloki: [] };
  const stack = [root];
  let buf = [];
  let inFence = false;
  const flush = () => {
    const md = buf.join('\n').trim();
    if (md) stack.at(-1).bloki.push({ typ: 'markdown', md });
    buf = [];
  };
  for (const line of body.split('\n')) {
    if (line.startsWith('```')) inFence = !inFence;
    const open = !inFence && line.match(/^:{3,4}(\w+)(\{(.*)\})?\s*$/);
    const close = !inFence && /^:{3,4}\s*$/.test(line);
    if (open) { flush(); const b = { typ: open[1], atrybuty: attrs(open[3]), bloki: [] }; stack.at(-1).bloki.push(b); stack.push(b); }
    else if (close) { flush(); if (stack.length > 1) stack.pop(); }
    else buf.push(line);
  }
  flush();
  return root.bloki;
}

const spis = JSON.parse(read('spis-tresci.json'));
const tresci = {};
for (const f of walk('.').filter((f) => f.endsWith('.md') && !/^(README|zalozenia|spis-tresci)\.md$/.test(f) && !f.startsWith('podglad'))) {
  const [meta, body] = parseFrontmatter(read(f));
  if (!meta.id) continue;
  tresci[meta.id] = { plik: f, meta, bloki: parseBlocks(body) };
}

const slownictwo = {};
for (const f of walk('angielski').filter((f) => f.endsWith('-slownictwo.json'))) {
  const d = JSON.parse(read(f));
  slownictwo[d.modul] = d.hasla;
}

// kontrola: linki [[id]] i ścieżki
const known = new Set();
for (const p of spis.przedmioty) for (const d of p.dzialy) { known.add(d.id); for (const x of [...(d.moduly || []), ...(d.lektury || [])]) known.add(x.id); }
const motywy = JSON.parse(read('polski/motywy.json')).motywy;
const motywIds = new Set(motywy.map((m) => m.id));
const ostrzezenia = [];
for (const [id, t] of Object.entries(tresci)) {
  for (const [, l] of read(t.plik).matchAll(/\[\[([^\]]+)\]\]/g)) {
    if (l.startsWith('motyw:') ? !motywIds.has(l.slice(6)) : !known.has(l.split('#')[0])) ostrzezenia.push(`${id}: nieznany link [[${l}]]`);
  }
}
for (const p of spis.przedmioty) {
  const gotowe = p.sciezka.filter((id) => tresci[id]).length;
  ostrzezenia.push(`${p.przedmiot}: gotowe ${gotowe} z ${p.sciezka.length} pozycji ścieżki`);
}

const kurs = {
  wersja: spis.wersja,
  zbudowano: new Date().toISOString().slice(0, 10),
  przedmioty: spis.przedmioty,
  tresci,
  motywy,
  pojecia: JSON.parse(read('polski/pojecia.json')).pojecia,
  slownictwo,
  ostrzezenia,
};
fs.writeFileSync(path.join(ROOT, 'kurs.json'), JSON.stringify(kurs));
console.log(`kurs.json: ${Object.keys(tresci).length} treści, ${kurs.pojecia.length} pojęć, ${Object.values(slownictwo).flat().length} słówek, ${(fs.statSync(path.join(ROOT, 'kurs.json')).size / 1024).toFixed(0)} KB`);
for (const o of ostrzezenia) console.log(' -', o);
