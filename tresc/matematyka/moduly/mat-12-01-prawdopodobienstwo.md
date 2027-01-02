---
id: mat-12-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-12
tytul: Prawdopodobieństwo klasyczne
wymagania: [XII.1]
powiazania: [mat-11-01, mat-11-02, mat-12-02]
czas_nauki_min: 55
status: gotowy
---

# Prawdopodobieństwo klasyczne

**Po co ci to.** Na maturze podstawowej jest zawsze jedno lub dwa zadania z prawdopodobieństwa, w tym często **zadanie otwarte za 2–4 pkt** (w informatorze CKE: losowanie liczby czterocyfrowej, 4 pkt). Cała trudność leży w **zliczaniu** ([[mat-11-01]], [[mat-11-02]]): trzeba policzyć wszystkie wyniki i wyniki sprzyjające. Sam wzór jest prosty.

**Wymagania.** XII.1: oblicza prawdopodobieństwo w modelu klasycznym.

---

## Część 1. Teoria

### 1.1. Pojęcia

:::teoria
- **Doświadczenie losowe**: np. rzut kostką, losowanie kuli, losowanie liczby.
- **Zdarzenie elementarne** (wynik): jeden możliwy wynik doświadczenia. Zbiór wszystkich wyników to **`Ω`** (omega).
- **Zdarzenie** `A`: zbiór niektórych wyników (tych, które nas interesują), czyli **zdarzeń sprzyjających**.
- **Model klasyczny**: wszystkie wyniki są **jednakowo prawdopodobne** (kostka uczciwa, losowanie „na ślepo”).
:::

### 1.2. Wzór

:::wzor{karta=tak}
```wzor
P(A) = (|A|) / (|Ω|)
```
:::

:::teoria
`|A|` to liczba wyników sprzyjających, `|Ω|` liczba wszystkich wyników. **Dlaczego:** jeśli każdy z `|Ω|` wyników ma tę samą szansę, to zdarzenie złożone z `|A|` wyników ma szansę `|A|` razy większą niż pojedynczy wynik.

**Własności:**
- `0 ≤ P(A) ≤ 1`; `P(Ω) = 1` (zdarzenie pewne), `P(∅) = 0` (niemożliwe);
- **zdarzenie przeciwne** `A'` („nie `A`”): `P(A') = 1 − P(A)`.
:::

:::sztuczka
**Zdarzenie przeciwne** opłaca się, gdy w treści jest „**co najmniej jeden**”. Przykład: rzucamy 3 razy monetą; „co najmniej jeden orzeł” to przeciwne do „same reszki”: `P = 1 − 1 / 8 = 7 / 8`.
:::

### 1.3. Dwa rzuty kostką, losowanie kilku obiektów

:::teoria
- **Dwa rzuty kostką**: `|Ω| = 6 · 6 = 36` par `(a, b)`. Wygodnie zrobić **tabelę 6 × 6**.
- **Losowanie ze zwracaniem** (wylosowany obiekt wraca): kolejne losowania mają tyle samo możliwości, np. `n · n`.
- **Losowanie bez zwracania**: `n · (n − 1)` (z kolejnością) albo `(n(n − 1)) / 2` (bez kolejności).

Ważne: **licz `Ω` i `A` tym samym sposobem** (oba z kolejnością albo oba bez kolejności).
:::

:::pulapka
- Prawdopodobieństwo **nie może** być większe niż `1` ani ujemne: jeśli wyszło `7 / 5`, gdzieś jest błąd.
- W rzucie dwiema kostkami wyniki `(2, 5)` i `(5, 2)` to **dwa różne** wyniki.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-12-01-p01 tytul="Suma oczek"}
Rzucamy dwa razy kostką. Oblicz prawdopodobieństwo, że suma oczek wyniesie `8`.

1. `|Ω| = 36`.
2. Sprzyjające: `(2, 6)`, `(3, 5)`, `(4, 4)`, `(5, 3)`, `(6, 2)`: `|A| = 5`.
3. `P(A) = 5 / 36`.
:::

:::przyklad{id=mat-12-01-p02 tytul="Kule bez zwracania"}
W urnie są 4 kule białe i 2 czarne. Losujemy bez zwracania dwie kule. Oblicz prawdopodobieństwo, że obie są białe.

1. Pary bez kolejności: `|Ω| = (6 · 5) / 2 = 15`.
2. Pary białych: `(4 · 3) / 2 = 6`.
3. `P = 6 / 15 = 2 / 5`.
:::

:::przyklad{id=mat-12-01-p03 tytul="Liczba czterocyfrowa (informator, zad. 64)"}
Losujemy jedną liczbę czterocyfrową. Oblicz prawdopodobieństwo, że jest parzysta i w jej zapisie występują **dokładnie jedna** cyfra `2` i **dokładnie jedna** cyfra `3`.

1. `|Ω| = 9 · 10 · 10 · 10 = 9000`.
2. **Przypadek I: ostatnia cyfra `2`.** Na trzech pierwszych miejscach jedna `3`, reszta spośród 8 cyfr (bez `2` i `3`), pierwsza cyfra różna od `0`.
   - `3` na pierwszym miejscu: `8 · 8 = 64`;
   - `3` na drugim lub trzecim: pierwsza cyfra z 7 (bez `0`, `2`, `3`), pozostała z 8: `2 · 7 · 8 = 112`.
   - Razem `176`.
3. **Przypadek II: ostatnia cyfra `0`, `4`, `6` albo `8`** (4 możliwości). Na trzech pierwszych miejscach `2`, `3` i jedna inna cyfra (spośród 8).
   - inna cyfra na pierwszym miejscu (7 możliwości, bez `0`), `2` i `3` na dwóch pozostałych w `2` kolejnościach: `14`;
   - inna cyfra na drugim lub trzecim miejscu (8 możliwości), `2` i `3` w `2` kolejnościach: `2 · 8 · 2 = 32`;
   - na jedną końcówkę `46`, razem `4 · 46 = 184`.
4. `|A| = 176 + 184 = 360`, `P(A) = 360 / 9000 = 1 / 25`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-12-01-z01 typ=abcd pkt=1 trudnosc=1}
Ze zbioru `{1, 2, 3, …, 20}` losujemy jedną liczbę. Prawdopodobieństwo wylosowania liczby podzielnej przez `3` jest równe

A. `3 / 20`  B. `1 / 3`  C. `6 / 20`  D. `7 / 20`

:::rozwiazanie
Liczby `3, 6, 9, 12, 15, 18`: `6 / 20` (czyli `3 / 10`).
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-12-01-z02 typ=abcd pkt=1 trudnosc=1}
Rzucamy trzy razy symetryczną monetą. Prawdopodobieństwo otrzymania co najmniej jednej reszki jest równe

A. `1 / 8`  B. `3 / 8`  C. `1 / 2`  D. `7 / 8`

:::rozwiazanie
Przeciwne: trzy orły, `1 / 8`. `1 − 1 / 8 = 7 / 8`.
:::
:::odpowiedz{poprawna=D}
:::
::::

::::zadanie{id=mat-12-01-z03 typ=abcd pkt=1 trudnosc=2}
Rzucamy dwa razy kostką. Prawdopodobieństwo, że iloczyn oczek będzie liczbą nieparzystą, jest równe

A. `1 / 2`  B. `1 / 4`  C. `1 / 3`  D. `1 / 6`

:::rozwiazanie
Iloczyn nieparzysty, gdy oba wyniki nieparzyste: `3 · 3 = 9` z `36`: `1 / 4`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-12-01-z04 typ=otwarte pkt=2 trudnosc=2}
Rzucamy dwa razy kostką. Oblicz prawdopodobieństwo, że liczba oczek w drugim rzucie jest większa niż w pierwszym.

:::rozwiazanie
`|Ω| = 36`. Pary równe: 6. Pozostałe 30 dzielą się po równo na „większa w drugim” i „większa w pierwszym”: `|A| = 15`. `P = 15 / 36 = 5 / 12`.
:::
:::schemat
1 pkt – `|Ω| = 36` i poprawna metoda zliczenia `A`.
2 pkt – `5 / 12`.
:::
:::odpowiedz{poprawna="5/12"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Prawdopodobieństwo klasyczne | liczba wyników sprzyjających / liczba wszystkich |
| Zdarzenie przeciwne | `P(A') = 1 − P(A)` |
| Kiedy użyć zdarzenia przeciwnego? | „co najmniej jeden” |
| Liczba wyników w dwóch rzutach kostką | `36` |
| Liczba wyników w trzech rzutach monetą | `8` |
| Zakres prawdopodobieństwa | od `0` do `1` |
| Zasada liczenia `Ω` i `A` | tym samym sposobem (z kolejnością albo bez) |
