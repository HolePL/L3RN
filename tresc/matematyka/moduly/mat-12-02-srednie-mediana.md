---
id: mat-12-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-12
tytul: "Średnia arytmetyczna i ważona, mediana, dominanta"
wymagania: [XII.2]
powiazania: [mat-12-01, mat-01-05]
czas_nauki_min: 45
status: gotowy
---

# Średnia arytmetyczna i ważona, mediana, dominanta

**Po co ci to.** Statystyka to pewne punkty: zwykle 1–2 zadania zamknięte, często z **wykresem lub tabelą** (w informatorze CKE: wykres słupkowy zarobków w firmie i pytania o dominantę, medianę i średnią). Trzeba umieć odczytać dane i policzyć **średnią** (także ważoną), **medianę** i **dominantę**. Od 2025 r. odchylenie standardowe nie jest wymagane na poziomie podstawowym.

**Wymagania.** XII.2: oblicza średnią arytmetyczną i średnią ważoną, znajduje medianę i dominantę, także dla danych przedstawionych w tabeli lub na diagramie.

---

## Część 1. Teoria

### 1.1. Średnia arytmetyczna

:::wzor{karta=tak}
```wzor
x̄ = (x₁ + x₂ + … + xₙ) / n
```
:::

:::teoria
Suma wszystkich danych podzielona przez ich liczbę. **Przydatne przekształcenie:** suma danych = średnia · liczba danych. Dzięki temu łatwo policzyć, co się stanie, gdy dopiszemy albo usuniemy jedną wartość.

Przykład: średnia 5 ocen to `4`, więc ich suma to `20`. Po dopisaniu `6` średnia to `26 / 6 ≈ 4,33`.
:::

### 1.2. Średnia ważona

:::wzor{karta=tak}
```wzor
x̄ = (w₁x₁ + w₂x₂ + … + wₙxₙ) / (w₁ + w₂ + … + wₙ)
```
:::

:::teoria
Każda wartość ma swoją **wagę** (np. liczbę osób, liczbę godzin, znaczenie oceny). Mnożymy wartości przez wagi, dodajemy i dzielimy przez **sumę wag**.

**Dane w tabeli liczebności** to też średnia ważona: wagą jest liczba wystąpień. Przykład: 3 osoby zarabiają `4` tys., 2 osoby `6` tys.: średnia `(3 · 4 + 2 · 6) / 5 = 24 / 5 = 4,8` tys.
:::

### 1.3. Mediana

:::teoria
**Mediana** to „środkowa” wartość **po uporządkowaniu** danych rosnąco:
- `n` **nieparzyste**: środkowa liczba (na miejscu `(n + 1) / 2`);
- `n` **parzyste**: średnia dwóch środkowych (z miejsc `n / 2` i `n / 2 + 1`).

Przykład: `3, 7, 1, 9, 4` → po uporządkowaniu `1, 3, 4, 7, 9` → mediana `4`. Dla `2, 5, 8, 10`: `(5 + 8) / 2 = 6,5`.

**Po co mediana:** nie reaguje na wartości skrajne. Gdy jedna osoba zarabia bardzo dużo, średnia rośnie, a mediana prawie się nie zmienia.
:::

### 1.4. Dominanta

:::teoria
**Dominanta** (moda) to wartość występująca **najczęściej**. Na wykresie słupkowym to wartość z **najwyższym słupkiem**. Może być kilka dominant albo żadna (gdy wszystkie wartości występują tyle samo razy).
:::

:::pulapka
- Mediana wymaga **uporządkowania** danych. Nie bierz środkowej liczby z nieuporządkowanej listy.
- Dominanta to **wartość** (np. `4` tys. zł), a nie liczba osób, które ją mają.
- Przy danych z tabeli mediana to środkowa **obserwacja**, więc licz wszystkie osoby, nie wiersze tabeli.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-12-02-p01 tytul="Dane z tabeli"}
Oceny w klasie: `2` – 3 osoby, `3` – 6 osób, `4` – 8 osób, `5` – 3 osoby. Oblicz średnią, medianę i dominantę.

1. Liczba osób `20`; średnia: `(6 + 18 + 32 + 15) / 20 = 71 / 20 = 3,55`.
2. Mediana: średnia 10. i 11. obserwacji. Pierwsze 3 to dwójki, kolejne 6 (miejsca 4–9) trójki, miejsca 10–17 czwórki. Mediana `(4 + 4) / 2 = 4`.
3. Dominanta: `4` (8 osób).
:::

:::przyklad{id=mat-12-02-p02 tytul="Brakująca wartość"}
Średnia liczb `3, 8, x, 5, 9` jest równa `6`. Oblicz `x`.

Suma = `6 · 5 = 30`, więc `25 + x = 30`, `x = 5`.
:::

:::przyklad{id=mat-12-02-p03 tytul="Średnia ważona ocen"}
Sprawdzian ma wagę `3`, kartkówka `2`, odpowiedź `1`. Uczeń dostał `4` ze sprawdzianu, `5` z kartkówki i `3` z odpowiedzi. Oblicz średnią ważoną.

`(3 · 4 + 2 · 5 + 1 · 3) / (3 + 2 + 1) = 25 / 6 ≈ 4,17`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-12-02-z01 typ=abcd pkt=1 trudnosc=1}
Mediana danych `7, 2, 9, 4, 4, 10` jest równa

A. `4`  B. `5,5`  C. `6`  D. `6,5`

:::rozwiazanie
Uporządkowane: `2, 4, 4, 7, 9, 10`; `(4 + 7) / 2 = 5,5`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-12-02-z02 typ=abcd pkt=1 trudnosc=1}
Średnia arytmetyczna liczb `2, 4, 6, 8, a` jest równa `6`. Liczba `a` jest równa

A. `6`  B. `8`  C. `10`  D. `12`

:::rozwiazanie
`20 + a = 30`, `a = 10`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-12-02-z03 typ=pf pkt=1 trudnosc=2}
Dane: `1, 1, 2, 3, 3, 3, 10`. Oceń prawdziwość zdań.

1. Dominanta jest równa `3`.
2. Średnia arytmetyczna jest mniejsza od mediany.

:::rozwiazanie
1. P. 2. F – średnia `23 / 7 ≈ 3,29`, mediana `3`; średnia jest większa (przez wartość `10`).
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-12-02-z04 typ=otwarte pkt=2 trudnosc=2}
Średnia wieku 12 zawodników drużyny wynosi `20` lat. Po dołączeniu trenera średnia wieku całej grupy wzrosła do `22` lat. Ile lat ma trener?

:::rozwiazanie
Suma wieku zawodników `240`. Po dołączeniu trenera: `13 · 22 = 286`. Trener ma `286 − 240 = 46` lat.
:::
:::schemat
1 pkt – obliczenie obu sum (`240` i `286`).
2 pkt – `46` lat.
:::
:::odpowiedz{poprawna="46"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Średnia arytmetyczna | suma / liczba danych |
| Suma danych ze średniej | średnia · liczba danych |
| Średnia ważona | suma (waga · wartość) / suma wag |
| Mediana | środkowa wartość po uporządkowaniu |
| Mediana dla parzystej liczby danych | średnia dwóch środkowych |
| Dominanta | wartość występująca najczęściej |
| Dominanta na wykresie słupkowym | wartość z najwyższym słupkiem |
| Odchylenie standardowe na PP | niewymagane od 2025 |
