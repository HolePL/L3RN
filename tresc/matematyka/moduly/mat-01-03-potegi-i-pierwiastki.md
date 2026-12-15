---
id: mat-01-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-01
tytul: Potęgi i pierwiastki
wymagania: [I.1, I.3, I.4, I.5]
powiazania: [mat-01-01, mat-01-04, mat-01-05, mat-02-01, mat-07-01]
czas_nauki_min: 90
status: gotowy
---

# Potęgi i pierwiastki

**Po co ci to.** Na każdej maturze są 1–3 zadania zamknięte, w których trzeba uprościć wyrażenie typu `(2⁵ · 4³) / 8⁴` albo `∛54 − ∛16`. To łatwe punkty, ale tylko wtedy, gdy prawa działań na potęgach masz w małym palcu. Potęgi wracają potem w ciągu geometrycznym, w funkcji wykładniczej i w logarytmach, więc ten moduł jest fundamentem.

**Co musisz umieć (wymagania I.3–I.5).** Stosować prawa działań na potęgach o wykładnikach całkowitych i wymiernych, stosować własności pierwiastków dowolnego stopnia (w tym pierwiastków stopnia nieparzystego z liczb ujemnych), zamieniać pierwiastek na potęgę i porównywać potęgi, korzystając z monotoniczności potęgowania.

---

## Część 1. Teoria

### 1.1. Potęga o wykładniku naturalnym

:::teoria
Potęga to skrócony zapis mnożenia tej samej liczby przez siebie:

```wzor
aⁿ = a · a · … · a   (n czynników)
```

Liczbę `a` nazywamy **podstawą**, a `n` **wykładnikiem**. Na przykład `2⁵ = 2 · 2 · 2 · 2 · 2 = 32`.

Umowy:
- `a¹ = a`,
- `a⁰ = 1` dla `a ≠ 0` (dlaczego, zobaczysz w punkcie 1.3),
- `0⁰` nie jest określone.

**Znak potęgi liczby ujemnej.** Liczba ujemna podniesiona do potęgi parzystej daje wynik dodatni, a do nieparzystej ujemny, bo każda para minusów daje plus:

- `(−2)⁴ = 16`,
- `(−2)³ = −8`.
:::

:::pulapka
`(−3)² = 9`, ale `−3² = −9`. W zapisie `−3²` potęga dotyczy tylko liczby 3, a minus stoi przed całością. Kalkulator i egzaminator czytają to tak samo.
:::

### 1.2. Prawa działań na potęgach

:::teoria
Wszystkie prawa wynikają z liczenia czynników. Przykład: `2³ · 2⁴ = (2 · 2 · 2) · (2 · 2 · 2 · 2)`, czyli razem 7 dwójek, `2⁷`. Stąd pierwsze prawo: przy mnożeniu wykładniki się dodaje.
:::

:::wzor{karta=tak}
```wzor
aᵐ · aⁿ = aᵐ⁺ⁿ
```
```wzor
aᵐ / aⁿ = aᵐ⁻ⁿ
```
```wzor
(aᵐ)ⁿ = a^(m · n)
```
```wzor
(a · b)ⁿ = aⁿ · bⁿ
```
```wzor
(a / b)ⁿ = aⁿ / bⁿ
```
:::

:::teoria
**Skąd każde z nich.**

1. **Mnożenie** potęg o tej samej podstawie: liczby czynników się sumują.
2. **Dzielenie**: `2⁵ / 2² = (2 · 2 · 2 · 2 · 2) / (2 · 2)`. Dwie dwójki się skracają, zostają trzy, więc `2³`. Wykładniki się odejmuje.
3. **Potęga potęgi**: `(2³)² = 2³ · 2³ = 2⁶`. Wykładniki się mnoży.
4. **Potęga iloczynu**: `(2 · 5)³ = (2 · 5)(2 · 5)(2 · 5) = 2³ · 5³`. Każdy czynnik osobno.
5. **Potęga ilorazu**: tak samo jak iloczynu, tylko z kreską ułamkową.

**Czego nie ma.** Nie ma prawa na sumę: `(a + b)² ≠ a² + b²` (to robią wzory skróconego mnożenia, moduł [[mat-02-01]]), a `2³ + 2⁴` nie jest równe `2⁷`. Prawa działają tylko przy mnożeniu i dzieleniu.
:::

### 1.3. Wykładnik zero i wykładnik ujemny

:::teoria
Skoro dzielenie odejmuje wykładniki, to `2³ / 2³ = 2⁰`. Ale każda liczba podzielona przez siebie daje 1. Dlatego **`a⁰ = 1`**.

Podobnie `2² / 2⁵ = 2⁻³`. Z drugiej strony `(2 · 2) / (2 · 2 · 2 · 2 · 2) = 1 / 2³`. Stąd:
:::

:::wzor{karta=tak}
```wzor
a⁻ⁿ = 1 / aⁿ,   a ≠ 0
```
```wzor
(a / b)⁻ⁿ = (b / a)ⁿ
```
:::

:::teoria
**Jak to czytać.** Minus w wykładniku nie robi liczby ujemnej. Oznacza „odwróć”. Na przykład:

- `2⁻³ = 1 / 8`,
- `(2 / 3)⁻² = (3 / 2)² = 9 / 4`,
- `10⁻² = 0,01`.

Wszystkie prawa z punktu 1.2 działają także dla wykładników ujemnych i zera.
:::

:::pulapka
`2⁻³` to nie `−8` ani `−6`. To `1 / 8`, liczba dodatnia.
:::

### 1.4. Pierwiastek kwadratowy

:::teoria
**Pierwiastek kwadratowy** z liczby `a ≥ 0` to ta **nieujemna** liczba, która podniesiona do kwadratu daje `a`:

```wzor
√a = b   ⇔   b² = a  oraz  b ≥ 0
```

Na przykład `√49 = 7`, bo `7² = 49` i `7 ≥ 0`. Liczba −7 też daje 49 po podniesieniu do kwadratu, ale pierwiastek z definicji jest nieujemny, więc `√49 ≠ −7`.

Pierwiastek kwadratowy z liczby ujemnej nie istnieje wśród liczb rzeczywistych, bo kwadrat żadnej liczby nie jest ujemny.

**Ważna własność.** `√(a²) = |a|`, a nie `a`. Na przykład `√((−5)²) = √25 = 5 = |−5|`. To jest punkt styku z wartością bezwzględną ([[mat-01-06]]).
:::

### 1.5. Pierwiastek dowolnego stopnia

:::teoria
**Pierwiastek stopnia `n`** z liczby `a` to liczba, która podniesiona do potęgi `n` daje `a`.

- `∛8 = 2`, bo `2³ = 8`,
- `∜81 = 3`, bo `3⁴ = 81`.

**Stopień parzysty i nieparzysty zachowują się inaczej.**

| | Stopień parzysty (`√`, `∜`, …) | Stopień nieparzysty (`∛`, …) |
|---|---|---|
| Z liczby ujemnej | nie istnieje | **istnieje** i jest ujemny |
| Przykład | `∜(−16)` nie istnieje | `∛(−8) = −2`, bo `(−2)³ = −8` |
| Wynik | zawsze `≥ 0` | ma taki znak jak liczba pod pierwiastkiem |

To jest wymaganie wprost z podstawy: musisz umieć policzyć `∛(−27) = −3` i wiedzieć, że `∛(−a) = −∛a`.
:::

### 1.6. Prawa działań na pierwiastkach

:::wzor{karta=tak}
```wzor
√(a · b) = √a · √b
```
```wzor
√(a / b) = √a / √b
```
```wzor
(√a)² = a
```
:::

:::teoria
Te same prawa działają dla pierwiastków wyższych stopni: `∛(a · b) = ∛a · ∛b`. Dla stopnia parzystego liczby pod pierwiastkiem muszą być nieujemne, dla nieparzystego mogą być dowolne.

**Dlaczego działa prawo iloczynu.** `(√a · √b)² = (√a)² · (√b)² = a · b`. Liczba `√a · √b` jest nieujemna i jej kwadrat to `ab`, więc z definicji jest pierwiastkiem z `ab`.

**Wyłączanie czynnika spod pierwiastka.** Szukasz pod pierwiastkiem największego kwadratu (lub sześcianu przy `∛`):

- `√50 = √(25 · 2) = 5√2`,
- `√72 = √(36 · 2) = 6√2`,
- `∛54 = ∛(27 · 2) = 3∛2`.

**Dodawanie pierwiastków.** Dodać można tylko „podobne” pierwiastki, tak jak `2x + 3x = 5x`:

- `√50 + √8 = 5√2 + 2√2 = 7√2`,
- ale `√2 + √3` zostaje bez zmian.
:::

:::pulapka
`√(a + b) ≠ √a + √b`. Sprawdź: `√(9 + 16) = √25 = 5`, a `√9 + √16 = 3 + 4 = 7`.
:::

### 1.7. Usuwanie niewymierności z mianownika

:::teoria
Wynik z pierwiastkiem w mianowniku jest poprawny, ale w odpowiedziach CKE zwykle jest „wyczyszczony”. Mnożymy licznik i mianownik przez to samo, więc wartość się nie zmienia.

**Jeden pierwiastek w mianowniku:** mnożymy przez ten pierwiastek.

```wzor
6 / √3 = (6 · √3) / (√3 · √3) = (6√3) / 3 = 2√3
```

**Suma lub różnica w mianowniku:** mnożymy przez „sprzężenie”, czyli to samo wyrażenie z przeciwnym znakiem. Korzystamy z `(a − b)(a + b) = a² − b²`, który usuwa pierwiastek.

```wzor
1 / (√5 − 2) = (√5 + 2) / ((√5 − 2)(√5 + 2)) = (√5 + 2) / (5 − 4) = √5 + 2
```
:::

### 1.8. Potęga o wykładniku wymiernym

:::teoria
Pierwiastek można zapisać jako potęgę. Skoro `(a^(1 / 2))² = a¹ = a` (prawo potęgi potęgi), to `a^(1 / 2)` musi być równe `√a`. Ogólnie:
:::

:::wzor{karta=tak}
```wzor
a^(1 / n) = ⁿ√a
```
```wzor
a^(m / n) = ⁿ√(aᵐ) = (ⁿ√a)ᵐ
```
:::

:::teoria
Na maturze podstawowej `a > 0`, gdy wykładnik jest ułamkiem.

**Jak liczyć.** Mianownik wykładnika to stopień pierwiastka, licznik to potęga. Najpierw pierwiastek, potem potęga, bo liczby są mniejsze:

- `8^(2 / 3) = (∛8)² = 2² = 4`,
- `27^(−1 / 3) = 1 / ∛27 = 1 / 3`,
- `16^(3 / 4) = (∜16)³ = 2³ = 8`.

**Po co zamieniać pierwiastki na potęgi.** Bo wtedy działają wszystkie prawa z 1.2 i można łączyć różne pierwiastki:

```wzor
√2 · ∛2 = 2^(1 / 2) · 2^(1 / 3) = 2^(5 / 6)
```
:::

### 1.9. Sprowadzanie do wspólnej podstawy

:::teoria
Najczęstszy typ zadania zamkniętego: wyrażenie z różnymi podstawami, które są potęgami tej samej liczby. Plan:

1. Zapisz każdą podstawę jako potęgę liczby pierwszej: `4 = 2²`, `8 = 2³`, `16 = 2⁴`, `32 = 2⁵`, `9 = 3²`, `27 = 3³`, `81 = 3⁴`, `25 = 5²`, `125 = 5³`.
2. Użyj prawa potęgi potęgi: `8⁴ = (2³)⁴ = 2¹²`.
3. Dodaj i odejmij wykładniki.

Przykład:

```wzor
(4³ · 2⁵) / 8⁴ = (2⁶ · 2⁵) / 2¹² = 2¹¹ / 2¹² = 2⁻¹ = 1 / 2
```
:::

### 1.10. Porównywanie potęg (monotoniczność)

:::teoria
Jak sprawdzić bez kalkulatora, czy `2³⁰⁰` jest większe od `3²⁰⁰`? Albo czy `0,5⁷` jest większe od `0,5⁹`?

**Ta sama podstawa, różne wykładniki.**
- Jeśli `a > 1`, to większy wykładnik daje większą potęgę: `2⁷ < 2⁹`. Mnożysz przez liczbę większą od 1, więc rośnie.
- Jeśli `0 < a < 1`, to jest odwrotnie: `0,5⁷ > 0,5⁹`. Każde kolejne mnożenie przez 0,5 zmniejsza wynik o połowę.

**Ten sam wykładnik, różne podstawy.** Dla dodatnich podstaw i dodatniego wykładnika większa podstawa daje większą potęgę: `3⁵ > 2⁵`.

**Różne podstawy i wykładniki.** Sprowadź do wspólnego wykładnika:

```wzor
2³⁰⁰ = (2³)¹⁰⁰ = 8¹⁰⁰,   3²⁰⁰ = (3²)¹⁰⁰ = 9¹⁰⁰
```

`8 < 9`, więc `2³⁰⁰ < 3²⁰⁰`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-01-03-p01 tytul="Wspólna podstawa"}
**Polecenie.** Oblicz `(9² · 27) / 3⁶`.

1. Podstawy jako potęgi trójki: `9 = 3²`, `27 = 3³`.
2. `9² = (3²)² = 3⁴`.
3. Licznik: `3⁴ · 3³ = 3⁷`.
4. `3⁷ / 3⁶ = 3¹ = 3`.
:::

:::przyklad{id=mat-01-03-p02 tytul="Wykładnik ujemny i ułamek"}
**Polecenie.** Oblicz `(2 / 5)⁻² + 4⁰ − 2⁻¹`.

1. `(2 / 5)⁻² = (5 / 2)² = 25 / 4`.
2. `4⁰ = 1`.
3. `2⁻¹ = 1 / 2 = 2 / 4`.
4. `25 / 4 + 4 / 4 − 2 / 4 = 27 / 4`.
:::

:::przyklad{id=mat-01-03-p03 tytul="Pierwiastki sześcienne, także z liczb ujemnych"}
**Polecenie.** Oblicz `∛(−54) + ∛16`.

1. `∛(−54) = −∛54 = −∛(27 · 2) = −3∛2`.
2. `∛16 = ∛(8 · 2) = 2∛2`.
3. `−3∛2 + 2∛2 = −∛2`.
:::

:::przyklad{id=mat-01-03-p04 tytul="Wykładnik wymierny"}
**Polecenie.** Zapisz `(∛4 · √2) / 2` jako potęgę liczby 2.

1. `∛4 = (2²)^(1 / 3) = 2^(2 / 3)`.
2. `√2 = 2^(1 / 2)`.
3. Licznik: `2^(2 / 3 + 1 / 2) = 2^(7 / 6)`.
4. Dzielimy przez `2 = 2¹`: `2^(7 / 6 − 1) = 2^(1 / 6)`.
:::

:::przyklad{id=mat-01-03-p05 tytul="Niewymierność w mianowniku"}
**Polecenie.** Usuń niewymierność z mianownika: `4 / (3 + √5)`.

1. Mnożymy licznik i mianownik przez `3 − √5`.
2. Mianownik: `(3 + √5)(3 − √5) = 9 − 5 = 4`.
3. Licznik: `4(3 − √5)`.
4. Wynik: `(4(3 − √5)) / 4 = 3 − √5`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Tabela potęg do zapamiętania.** `2¹⁰ = 1024`, `2⁶ = 64`, `3⁴ = 81`, `3⁵ = 243`, `5³ = 125`, `5⁴ = 625`. Rozpoznawanie ich w zadaniu oszczędza czas.
:::

:::sztuczka
**Wyciąganie wspólnej potęgi przy sumie.** `2¹⁰ + 2¹⁰ = 2 · 2¹⁰ = 2¹¹`, a `3⁸ + 3⁸ + 3⁸ = 3 · 3⁸ = 3⁹`. Podobnie `5¹² − 5¹¹ = 5¹¹(5 − 1) = 4 · 5¹¹`.
:::

:::sztuczka
**Kontrola przez przybliżenie.** `√2 ≈ 1,41`, `√3 ≈ 1,73`, `√5 ≈ 2,24`. Jeśli wynik zadania zamkniętego jest liczbą, sprawdź przybliżenie z każdą odpowiedzią.
:::

:::pulapka
**Mnożenie podstaw zamiast dodawania wykładników.** `2³ · 2⁴ ≠ 4⁷`. Podstawa zostaje, wykładniki się dodaje: `2⁷`.
:::

:::pulapka
**Potęga sumy.** `(2 + 3)² = 25`, a nie `4 + 9 = 13`.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-01-03-z01 typ=abcd pkt=1 trudnosc=1}
Liczba `(8³ · 4²) / 2¹⁰` jest równa

A. 2  B. 4  C. 8  D. 16

:::wskazowka
Zamień 8 i 4 na potęgi dwójki.
:::
:::rozwiazanie
1. `8³ = 2⁹`, `4² = 2⁴`.
2. Licznik: `2¹³`.
3. `2¹³ / 2¹⁰ = 2³ = 8`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-01-03-z02 typ=abcd pkt=1 trudnosc=1}
Liczba `∛(−125) + √16` jest równa

A. −9  B. −1  C. 1  D. 9

:::wskazowka
Pierwiastek nieparzystego stopnia z liczby ujemnej jest ujemny.
:::
:::rozwiazanie
1. `∛(−125) = −5`, bo `(−5)³ = −125`.
2. `√16 = 4`.
3. `−5 + 4 = −1`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-03-z03 typ=abcd pkt=1 trudnosc=2}
Liczba `27^(2 / 3) · 9^(−1 / 2)` jest równa

A. 1  B. 3  C. 6  D. 9

:::wskazowka
Mianownik wykładnika to stopień pierwiastka. Najpierw pierwiastek, potem potęga.
:::
:::rozwiazanie
1. `27^(2 / 3) = (∛27)² = 3² = 9`.
2. `9^(−1 / 2) = 1 / √9 = 1 / 3`.
3. `9 · 1 / 3 = 3`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-03-z04 typ=abcd pkt=1 trudnosc=2}
Liczba `√50 − √18 + √8` jest równa

A. `√40`  B. `4√2`  C. `6√2`  D. `2√10`

:::wskazowka
Wyłącz największy kwadrat spod każdego pierwiastka.
:::
:::rozwiazanie
1. `√50 = 5√2`, `√18 = 3√2`, `√8 = 2√2`.
2. `5√2 − 3√2 + 2√2 = 4√2`.
3. Odpowiedź A to błąd „odejmuję i dodaję liczby pod pierwiastkiem”.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-03-z05 typ=abcd pkt=1 trudnosc=2}
Liczba `3¹⁰ + 3¹⁰ + 3¹⁰` jest równa

A. `3¹¹`  B. `3³⁰`  C. `9¹⁰`  D. `9³⁰`

:::wskazowka
Trzy razy ta sama liczba to 3 razy ta liczba.
:::
:::rozwiazanie
`3¹⁰ + 3¹⁰ + 3¹⁰ = 3 · 3¹⁰ = 3¹¹`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-01-03-z06 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. `0,3⁵ > 0,3⁴`
2. `2⁴⁰ < 3³⁰`
3. `√((−7)²) = −7`

:::wskazowka
1: podstawa mniejsza od 1. 2: sprowadź do wspólnego wykładnika 10. 3: pierwiastek kwadratowy jest nieujemny.
:::
:::rozwiazanie
1. Podstawa `0,3 < 1`, więc większy wykładnik daje mniejszą liczbę: `0,3⁵ < 0,3⁴`. **Fałsz.**
2. `2⁴⁰ = 16¹⁰`, `3³⁰ = 27¹⁰`, `16 < 27`. **Prawda.**
3. `√((−7)²) = √49 = 7`. **Fałsz.**
:::
:::odpowiedz{poprawna="F,P,F"}
:::
::::

::::zadanie{id=mat-01-03-z07 typ=krotka pkt=2 trudnosc=2}
Usuń niewymierność z mianownika i podaj wynik w najprostszej postaci: `(2√3) / (√3 − 1)`.

:::wskazowka
Pomnóż licznik i mianownik przez `√3 + 1`.
:::
:::rozwiazanie
1. Mianownik: `(√3 − 1)(√3 + 1) = 3 − 1 = 2`.
2. Licznik: `2√3(√3 + 1) = 2 · 3 + 2√3 = 6 + 2√3`.
3. `(6 + 2√3) / 2 = 3 + √3`.
:::
:::odpowiedz{poprawna="3 + √3"}
:::
:::schemat
- 1 pkt: pomnożenie przez sprzężenie i poprawny mianownik.
- 2 pkt: wynik `3 + √3`.
:::
::::

::::zadanie{id=mat-01-03-z08 typ=otwarte pkt=2 trudnosc=3}
Wykaż, że liczba `5¹⁰⁰ − 5⁹⁹ − 5⁹⁸` jest podzielna przez 19.

:::wskazowka
Wyłącz przed nawias najmniejszą potęgę, `5⁹⁸`. Połącz z modułem [[mat-01-02]].
:::
:::rozwiazanie
1. `5¹⁰⁰ = 5² · 5⁹⁸`, `5⁹⁹ = 5 · 5⁹⁸`.
2. `5¹⁰⁰ − 5⁹⁹ − 5⁹⁸ = 5⁹⁸(25 − 5 − 1) = 5⁹⁸ · 19`.
3. `5⁹⁸` jest liczbą całkowitą, więc liczba ma postać `19 · k`, czyli dzieli się przez 19.
:::
:::schemat
- 1 pkt: wyłączenie `5⁹⁸` przed nawias.
- 2 pkt: postać `19 · 5⁹⁸` i wniosek.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| `aᵐ · aⁿ` | `aᵐ⁺ⁿ` |
| `(aᵐ)ⁿ` | `a^(m · n)` |
| `a⁻ⁿ` | `1 / aⁿ` |
| `a⁰` (dla `a ≠ 0`) | 1 |
| `a^(m / n)` | `ⁿ√(aᵐ)` |
| `∛(−8)` | −2 |
| `√((−3)²)` | 3, bo `√(a²) = \|a\|` |
| `0,5⁷` czy `0,5⁹` większe? | `0,5⁷` (podstawa < 1) |
| Jak usunąć `√5 − 2` z mianownika? | pomnożyć przez `√5 + 2` |
