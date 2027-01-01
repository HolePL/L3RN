---
id: mat-06-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-06
tytul: Ciągi w zadaniach praktycznych
wymagania: [VI.7, I.1, III.2]
powiazania: [mat-06-02, mat-06-03, mat-01-05, mat-05-06, mat-05-07]
czas_nauki_min: 60
status: gotowy
---

# Ciągi w zadaniach praktycznych

**Po co ci to.** Wymaganie VI.7 mówi wprost: ciągi **również w kontekście praktycznym**. Na maturze podstawowej to zadania o oszczędzaniu, rzędach krzeseł, podwyżkach pensji, lokatach, spadku ceny czy odbijającej się piłce. Wzory znasz z [[mat-06-02]] i [[mat-06-03]]; tutaj uczysz się **rozpoznać, który ciąg jest w treści**, i **czy pytają o jeden wyraz, czy o sumę**.

**Wymagania.** VI.7: wykorzystuje własności ciągów, w tym arytmetycznych i geometrycznych, do rozwiązywania zadań, również osadzonych w kontekście praktycznym; I.1 i III.2: obliczenia i dobór modelu.

---

## Część 1. Teoria

### 1.1. Który ciąg?

:::teoria
| Słowa w treści | Ciąg | Przykład |
|---|---|---|
| „o `5` więcej”, „o `200 zł` więcej”, „co rok dochodzi…” | **arytmetyczny** (`r` = stała kwota) | każdy rząd ma o 2 krzesła więcej |
| „o `5%` więcej”, „`2` razy więcej”, „traci połowę”, „maleje o `10%`” | **geometryczny** (`q` = mnożnik) | cena spada o 10% co miesiąc: `q = 0,9` |

**Procent to mnożenie.** Wzrost o `p%` to mnożnik `q = 1 + p / 100`, spadek o `p%` to `q = 1 − p / 100`. Wzrost o `6%` to `q = 1,06`, spadek o `25%` to `q = 0,75`. To ten sam mechanizm co procent składany ([[mat-01-05]]) i funkcja wykładnicza ([[mat-05-06]]).
:::

### 1.2. Wyraz czy suma?

:::teoria
- „**Ile** krzeseł jest **w ostatnim rzędzie**”, „**jaka** będzie pensja **w 5. roku**”, „**ile** kosztuje **po** 3 miesiącach” → **wyraz** `aₙ`.
- „**Ile łącznie**”, „**razem**”, „**przez** 12 miesięcy”, „**wszystkich** krzeseł” → **suma** `Sₙ`.
:::

:::pulapka
**Numer wyrazu a czas.** „Po 3 latach” na lokacie to `K · q³`, czyli **czwarty** wyraz ciągu, jeśli `a₁ = K` (kwota na starcie). „W trzecim roku pracy” to zwykle **trzeci** wyraz, jeśli `a₁` to pensja z pierwszego roku. Zanim wstawisz do wzoru, zapisz **dwa–trzy pierwsze wyrazy** i sprawdź, co jest czym.
:::

### 1.3. Plan rozwiązania

:::teoria
1. Wypisz `a₁`, `a₂`, `a₃` z treści.
2. Rozpoznaj ciąg: różnica stała (arytmetyczny) czy iloraz stały (geometryczny)?
3. Ustal, czy pytają o wyraz, czy o sumę, i ile wyrazów.
4. Podstaw do wzoru; przy pytaniu „po ilu…” rozwiąż równanie lub nierówność i **zaokrąglij w górę** do liczby naturalnej.
5. Odpowiedz w jednostkach z treści.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-06-04-p01 tytul="Krzesła w amfiteatrze"}
W pierwszym rzędzie amfiteatru jest `20` miejsc, a w każdym następnym o `2` więcej. Rzędów jest `15`. Ile miejsc jest w ostatnim rzędzie, a ile w całym amfiteatrze?

1. Arytmetyczny: `a₁ = 20`, `r = 2`, `n = 15`.
2. Ostatni rząd: `a₁₅ = 20 + 14 · 2 = 48`.
3. Razem: `S₁₅ = (20 + 48) / 2 · 15 = 34 · 15 = 510`.

**Odpowiedź:** `48` miejsc w ostatnim rzędzie, `510` w całym amfiteatrze.
:::

:::przyklad{id=mat-06-04-p02 tytul="Oszczędzanie: po ilu miesiącach?"}
Ola odkłada w styczniu `100 zł`, a w każdym kolejnym miesiącu o `20 zł` więcej niż w poprzednim. Po ilu miesiącach uzbiera co najmniej `1000 zł`?

1. Arytmetyczny: `a₁ = 100`, `r = 20`; pytają o sumę.
2. `Sₙ = (200 + (n − 1) · 20) / 2 · n = (90 + 10n) · n`.
3. `(90 + 10n) · n ≥ 1000`, czyli `n² + 9n − 100 ≥ 0`.
4. `Δ = 81 + 400 = 481`, `√481 ≈ 21,93`, dodatni pierwiastek `n ≈ (−9 + 21,93) / 2 ≈ 6,47`.
5. `n` naturalne, więc `n = 7`. Sprawdzenie: `S₆ = 150 · 6 = 900`, `S₇ = 160 · 7 = 1120`.

**Odpowiedź:** po `7` miesiącach (w lipcu).
:::

:::przyklad{id=mat-06-04-p03 tytul="Dwie oferty podwyżek"}
Firma A płaci `4000 zł` i co roku podnosi pensję o `300 zł`. Firma B płaci `4000 zł` i co roku podnosi pensję o `6%`. Porównaj pensje w 5. i w 10. roku pracy.

1. A – arytmetyczny: `a₁ = 4000`, `r = 300`. B – geometryczny: `b₁ = 4000`, `q = 1,06`.
2. 5. rok: `a₅ = 4000 + 4 · 300 = 5200`; `b₅ = 4000 · 1,06⁴ ≈ 4000 · 1,2625 ≈ 5049,91`.
3. 10. rok: `a₁₀ = 4000 + 9 · 300 = 6700`; `b₁₀ = 4000 · 1,06⁹ ≈ 4000 · 1,6895 ≈ 6757,92`.

**Wniosek:** na początku lepsza jest oferta A, ale wzrost procentowy „rozpędza się” i w 10. roku B płaci więcej. To różnica między dodawaniem a mnożeniem.
:::

:::przyklad{id=mat-06-04-p04 tytul="Odbijająca się piłka"}
Piłkę upuszczono z wysokości `2 m`. Po każdym odbiciu wznosi się na `3 / 4` poprzedniej wysokości. Na jaką wysokość wzniesie się po trzecim odbiciu?

1. Geometryczny: wysokość przed odbiciami `2`, mnożnik `q = 3 / 4`.
2. Po trzecim odbiciu: `2 · (3 / 4)³ = 2 · 27 / 64 = 27 / 32 ≈ 0,84` m.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-06-04-z01 typ=abcd pkt=1 trudnosc=1}
Na pierwszej półce regału stoi `12` książek, a na każdej następnej o `3` więcej. Regał ma `8` półek. Łącznie na regale stoi

A. `168` książek  B. `180` książek  C. `192` książki  D. `264` książki

:::rozwiazanie
`a₈ = 12 + 7 · 3 = 33`, `S₈ = (12 + 33) / 2 · 8 = 180`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-06-04-z02 typ=abcd pkt=1 trudnosc=2}
Telefon kosztował `2000 zł`. Co miesiąc jego cena spada o `10%` w stosunku do ceny z poprzedniego miesiąca. Po dwóch miesiącach kosztuje

A. `1600 zł`  B. `1620 zł`  C. `1800 zł`  D. `1640 zł`

:::rozwiazanie
`2000 · 0,9² = 2000 · 0,81 = 1620`. (`1600` to błąd „dwa razy po 10% z ceny początkowej”.)
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-06-04-z03 typ=pf pkt=1 trudnosc=2}
Na lokatę wpłacono `1000 zł` na `5%` w skali roku z roczną kapitalizacją odsetek (bez podatku). Oceń prawdziwość zdań.

1. Kwoty na lokacie po kolejnych latach tworzą ciąg geometryczny o ilorazie `1,05`.
2. Po dwóch latach na lokacie będzie `1100 zł`.

:::rozwiazanie
1. P – co rok kwota mnoży się przez `1,05`.
2. F – `1000 · 1,05² = 1102,50 zł`; `1100 zł` byłoby przy procencie prostym.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-06-04-z04 typ=otwarte pkt=3 trudnosc=3}
Biegacz pierwszego dnia przebiegł `3 km`, a każdego następnego dnia o `1 km` więcej niż poprzedniego. Po ilu dniach łączny przebiegnięty dystans wyniesie `42 km`?

:::rozwiazanie
Arytmetyczny: `a₁ = 3`, `r = 1`. `Sₙ = (6 + (n − 1)) / 2 · n = (n + 5) · n / 2`.
`(n + 5) · n / 2 = 42`, więc `n² + 5n − 84 = 0`.
`Δ = 25 + 336 = 361`, `√Δ = 19`, `n = (−5 + 19) / 2 = 7` (ujemne odrzucamy).
Sprawdzenie: `3 + 4 + 5 + 6 + 7 + 8 + 9 = 42`.
:::
:::schemat
1 pkt – rozpoznanie ciągu arytmetycznego i zapisanie `Sₙ`.
2 pkt – równanie kwadratowe `n² + 5n − 84 = 0`.
3 pkt – `n = 7` dni.
:::
:::odpowiedz{poprawna="7 dni"}
:::
::::

::::zadanie{id=mat-06-04-z05 typ=otwarte pkt=2 trudnosc=2}
Kolonia liczy `500` bakterii i co godzinę zwiększa się o `20%`. Po ilu pełnych godzinach po raz pierwszy przekroczy `1000` bakterii?

:::rozwiazanie
Geometryczny, `q = 1,2`. Szukamy najmniejszego `n`, dla którego `500 · 1,2ⁿ > 1000`, czyli `1,2ⁿ > 2`.
`1,2³ = 1,728`, `1,2⁴ = 2,0736`. Po `4` godzinach.
:::
:::schemat
1 pkt – model `500 · 1,2ⁿ` i nierówność `1,2ⁿ > 2`.
2 pkt – `n = 4` (z uzasadnieniem, że dla `n = 3` jeszcze nie).
:::
:::odpowiedz{poprawna="po 4 godzinach"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| „o 200 zł więcej” | ciąg arytmetyczny, `r = 200` |
| „o 6% więcej” | ciąg geometryczny, `q = 1,06` |
| „spada o 10%” | `q = 0,9` |
| „ile łącznie” | suma `Sₙ` |
| „ile w 10. rzędzie” | wyraz `a₁₀` |
| „po ilu miesiącach co najmniej…” | nierówność, zaokrąglenie w górę |
| Dwa razy po −10% | `· 0,81`, nie `· 0,8` |
| Dodawanie vs mnożenie na dłuższą metę | wzrost procentowy w końcu wygrywa |
