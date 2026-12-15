---
id: baza-wiedzy
wersja: 0.4
data: 2026-12-14
cel: matura 2027 (formuła 2023)
---

# Baza wiedzy L3RN: jak jest zbudowana

Ta paczka to treść kursu, oddzielona od kodu aplikacji. Każdy plik da się czytać jak zwykły tekst i jednocześnie wczytać do aplikacji skryptem.

## Struktura folderów

```
baza-wiedzy/
  README.md                 ten plik: format i znaczniki
  spis-tresci.json          pełny spis treści 3 przedmiotów (do wczytania przez aplikację)
  spis-tresci.md            ten sam spis do czytania
  zalozenia.md              wszystkie założenia [Z] i pytania do Kamila w jednym miejscu
  matematyka/moduly/        jeden plik .md na moduł (lekcję)
  polski/epoki/             jeden plik .md na epokę
  polski/lektury/           jeden plik .md na lekturę
  polski/warsztat/          moduły działu „Warsztat maturalny” (pol-00-NN)
  polski/motywy.json        rejestr motywów i powiązań między lekturami
  polski/pojecia.json       fiszki z pojęciami (vanitas, katharsis...), zakładka Polski → Pojęcia
  kurs.json                 cała baza w jednym pliku dla aplikacji (budowany: node narzedzia/zbuduj.mjs)
  angielski/moduly/         jeden plik .md na moduł + słownictwo w .json
  narzedzia/                zamiana wzorów na skład z kreską ułamkową, podgląd HTML
  podglad/                  wygenerowane strony HTML do obejrzenia modułów
```

## Kolejność nauki

Każdy przedmiot ma w `spis-tresci.json` pole `sciezka`: jedną listę id w kolejności nauki (działy matematyki, epoki z lekturami po kolei, moduły angielskiego przeplatane z umiejętnościami egzaminacyjnymi). Ekran główny pokazuje pierwszy nieukończony element ścieżki każdego przedmiotu, a nie „temat dnia”. Fiszki i powtórki obejmują tylko to, co uczeń już przerobił; pojęcia z epoki odblokowują się razem z epoką.

## Dla programisty

- Wejście aplikacji to `kurs.json` (`node narzedzia/zbuduj.mjs`). Opis struktury jest w nagłówku tego skryptu.
- Id są stałe: postępy ucznia zapisujemy po id, więc zmiana tytułu czy kolejności nie gubi postępów.
- Wzory: `narzedzia/wzory.mjs` zamienia zapis z plików na LaTeX, a KaTeX rysuje go z kreską ułamkową.
- Wzorzec wyglądu: `narzedzia/podglad.mjs` (ramki, kolory tła wzorów i konstrukcji, rozwijane podpowiedzi).

## Format pliku modułu

Markdown z nagłówkiem YAML (frontmatter) i dyrektywami w stylu `remark-directive`. To standard, który obsługuje gotowa biblioteka (unified/remark), więc parser jest prosty.

**Nagłówek** (zawsze):

```yaml
id: mat-05-04                # stały identyfikator, używany w odnośnikach i postępach
przedmiot: matematyka         # matematyka | polski | angielski
poziom: podstawowy            # podstawowy | rozszerzony | oba
dzial: mat-05                 # id działu ze spisu treści
tytul: Funkcja kwadratowa
wymagania: [V.6, V.7, ...]    # numery wymagań z podstawy programowej / informatora CKE
powiazania: [mat-03-02, ...]  # odnośniki do innych modułów
status: wzorcowy              # szkic | wzorcowy | sprawdzony
```

**Dyrektywy w treści:**

| Znacznik | Co oznacza | Jak aplikacja ma to pokazać |
|---|---|---|
| `:::teoria` | blok wyjaśnienia | zwykły tekst kursu |
| `:::przyklad{id=... tytul=...}` | przykład rozwiązany razem z uczniem, z komentarzem | kroki odsłaniane po kolei |
| `:::konstrukcja` | wzór konstrukcji gramatycznej (angielski) | wyróżnione tło, jak ramka wzoru |
| `:::wzor{karta=tak}` | wzór; `karta=tak/nie` mówi, czy jest w karcie wzorów CKE | wyróżnione tło, ikonka „jest w karcie” |
| `:::sztuczka` | skrót rachunkowy lub sposób na zadanie | ramka „sztuczka” |
| `:::pulapka` | typowy błąd | ramka ostrzegawcza |
| `:::wizualizacja{id=... typ=...}` | miejsce na wizualizację; w środku opis, co ma pokazać i dlaczego | komponent interaktywny o danym `id` |
| `::::zadanie{id=... typ=... pkt=...}` | zadanie w stylu CKE | karta zadania |
| `:::wskazowka` | podpowiedź (może być kilka, odkrywane po kolei) | przycisk „Podpowiedź” |
| `:::rozwiazanie` | rozwiązanie krok po kroku | po kliknięciu „Pokaż rozwiązanie” |
| `:::odpowiedz{poprawna=...}` | odpowiedź do automatycznego sprawdzenia | porównanie z odpowiedzią ucznia |
| `:::schemat` | schemat punktowania zadania otwartego | uczeń porównuje swoje rozwiązanie i sam przyznaje punkty |
| `[[id]]`, `[[id#kotwica]]` | odnośnik do modułu, epoki lub lektury (opcjonalnie do sekcji) | klikalny link |
| `[[motyw:id]]` | odnośnik do motywu z `polski/motywy.json` | lista lektur z tym motywem |
| `{poziom=PR}` przy dyrektywie | treść tylko dla poziomu rozszerzonego (angielski) | ukryte dla wybranego poziomu podstawowego |
| `[Z]` | założenie do potwierdzenia | widoczne tylko w trybie redakcji |
| `[DO SPRAWDZENIA]` | fakt lub cytat do sprawdzenia w źródle | widoczne tylko w trybie redakcji |

**Typy zadań** (`typ=`): `abcd` (wybór jednej odpowiedzi), `pf` (prawda/fałsz), `dobieranie`, `krotka` (wpisanie wyniku), `otwarte` (rozwiązanie z punktacją), `luka` (angielski: uzupełnianie), `transformacja` (angielski), `tlumaczenie` (angielski).

## Zapis wzorów

Wzór jest zapisany zwykłymi znakami (x², x₁, √Δ, ≤, −), więc da się go przeczytać w podglądzie pliku. Aplikacja zamienia go na skład jak w karcie wzorów CKE, z kreską ułamkową. Robi to `narzedzia/wzory.mjs` (zamiana na LaTeX, potem KaTeX).

- Wzór w tekście stoi w `odwrotnych apostrofach`: `p = −b / (2a)`.
- Wzór w osobnej linii stoi w bloku ```` ```wzor ````.
- **Ułamek** to ukośnik ze spacjami: `A / B`. Licznik i mianownik to jedna „cegiełka” (`2a`, `−b`, `x₁`) albo grupa w nawiasie, który znika pod kreską: `(−b − √Δ) / (2a)` daje ułamek z −b − √Δ nad kreską i 2a pod nią.
- Gdy licznik ma spację (np. `sin α`), bierzemy go w nawias: `(sin α) / (cos α)`.
- Ukośnik bez spacji zostaje ukośnikiem (`km/h`).
- Pierwiastki wyższych stopni: `∛8`, `∜16`, `ⁿ√a`. Potęga o wykładniku złożonym: `a^(m / n)`. Logarytm: `log₂ 8`, `logₐ b`.
- Wartość bezwzględna w **tabeli** Markdown: kreski w kodzie trzeba poprzedzić ukośnikiem, `\|a\|`, bo inaczej dzielą komórki. `wzory.mjs` traktuje `\|` jak `|`.
- Znak procentu `%` jest zamieniany na `\%`.
- Test: `node narzedzia/wzory.mjs` (przykłady wzorcowe). Sprawdzenie modułu: każdy wzór przechodzi przez KaTeX bez błędu.

## Zasady redakcyjne

1. **Kolejność w module:** teoria (od intuicji do wzoru, z wizualizacjami tam, gdzie coś pokazują) → przykłady rozwiązane z komentarzem → sztuczki i pułapki → zadania → fiszki. Zadania nie pojawiają się przed przykładami.

2. Wizualizacja tylko wtedy, gdy ruch lub zmiana coś wyjaśnia (np. suwak współczynnika). Statyczny rysunek, który powtarza tekst, nie dostaje znacznika.
3. Zadania są pisane od nowa w stylu CKE, nie kopiowane z arkuszy. Tematy wypracowań z poprzednich lat to krótkie cytaty z opisem źródła.
4. Każde zadanie ma co najmniej jedną wskazówkę i pełne rozwiązanie, w którym każdy krok ma liczby, a nie tylko wynik. Rozwiązanie kończy się sprawdzeniem albo wskazaniem pułapki z błędnych odpowiedzi.
5. Każdy wzór i każda konstrukcja gramatyczna mają wyjaśnienie, co znaczą i skąd się biorą (w angielskim: kiedy ich użyć i jak to brzmi po polsku) oraz przykład liczbowy lub zdanie z tłumaczeniem.
6. Cytaty z lektur są oznaczone `[DO SPRAWDZENIA]`, dopóki nie zostaną porównane z konkretnym wydaniem.
