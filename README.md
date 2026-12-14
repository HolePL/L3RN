# L3RN

Aplikacja do nauki pod maturę 2027 (matematyka podstawowa, polski podstawowy, angielski PP i PR). PWA działająca w całości offline, bez kont i serwera. Postępy zapisują się w IndexedDB na urządzeniu.

## Technologia
Vite, TypeScript, Preact (+ signals), KaTeX (wzory z kreską ułamkową), vite-plugin-pwa, czcionki z `@fontsource` (woff2, offline).

## Uruchomienie
```
npm install
npm run dev        # serwer deweloperski
npm run build      # produkcyjna wersja w dist/ (z service workerem)
npm run kurs       # przebudowa src/data/kurs.json z folderu tresc/
```

## Struktura
- `tresc/` – baza wiedzy (Markdown + YAML, opis formatu w `tresc/README.md`), źródło prawdy dla treści.
- `src/data/kurs.json` – zbudowana baza wczytywana przez aplikację (`npm run kurs`).
- `src/kurs.ts` – dostęp do treści i kolejności nauki; `src/store.ts` – postępy i ustawienia.
- `src/ui/` – ekrany (Dziś, Kurs, Lekcja, Ustawienia) i renderer bloków (`Blocks.tsx`).

Ekran Dziś pokazuje następny nieukończony temat ze ścieżki każdego przedmiotu. Zadania, fiszki, postępy z kalendarzem i gra Rachunki dochodzą w kolejnych etapach.
