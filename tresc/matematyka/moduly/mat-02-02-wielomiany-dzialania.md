---
id: mat-02-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-02
tytul: Działania na wielomianach, wyłączanie przed nawias
wymagania: [II.2, II.3]
powiazania: [mat-02-01, mat-02-03, mat-03-04, mat-01-02]
czas_nauki_min: 60
status: gotowy
---

# Działania na wielomianach, wyłączanie przed nawias

**Po co ci to.** To „gramatyka” algebry. Każde równanie, dowód i zadanie z funkcją wymaga dodawania, mnożenia i porządkowania wyrażeń. Wyłączanie przed nawias to z kolei najważniejszy ruch przy rozwiązywaniu równań wielomianowych ([[mat-03-04]]) i przy dowodach podzielności ([[mat-01-02]]).

**Wymagania.** II.2: dodaje, odejmuje i mnoży wielomiany jednej i wielu zmiennych. II.3: wyłącza poza nawias jednomian z sumy algebraicznej.

---

## Część 1. Teoria

### 1.1. Słowniczek

:::teoria
- **Jednomian** to iloczyn liczby i liter (z potęgami): `5x²`, `−3ab`, `7`. Liczba przed literami to **współczynnik**.
- **Jednomiany podobne** mają te same litery w tych samych potęgach: `3x²y` i `−8x²y` są podobne, a `3x²y` i `3xy²` nie.
- **Suma algebraiczna** (wielomian) to suma jednomianów: `2x³ − 5x + 1`.
- **Stopień wielomianu jednej zmiennej** to najwyższa potęga zmiennej: `2x³ − 5x + 1` ma stopień 3.

**Redukcja wyrazów podobnych** to dodanie współczynników jednomianów podobnych: `3x² − 8x² = −5x²`. Jednomianów niepodobnych nie da się połączyć: `x² + x` zostaje bez zmian.
:::

### 1.2. Dodawanie i odejmowanie

:::teoria
Opuszczasz nawiasy i redukujesz wyrazy podobne.

**Nawias poprzedzony minusem zmienia znak każdego wyrazu w środku:**

```wzor
(3x² − 2x + 5) − (x² − 4x − 1) = 3x² − 2x + 5 − x² + 4x + 1 = 2x² + 2x + 6
```

To najczęstsze źródło błędów: `−(−1) = +1` i `−(−4x) = +4x`.
:::

### 1.3. Mnożenie

:::teoria
**Jednomian razy suma:** każdy wyraz w nawiasie mnożysz przez jednomian.

```wzor
−2x(3x² − x + 4) = −6x³ + 2x² − 8x
```

**Suma razy suma:** „każdy z każdym”, potem redukcja.

```wzor
(x − 3)(2x + 5) = 2x² + 5x − 6x − 15 = 2x² − x − 15
```

Przy mnożeniu potęg tej samej litery wykładniki się **dodaje**: `x² · x³ = x⁵` ([[mat-01-03]]).

**Kontrola liczby wyrazów:** dwa wyrazy razy dwa wyrazy dają przed redukcją 4 iloczyny, dwa razy trzy dają 6.
:::

### 1.4. Wyłączanie wspólnego czynnika przed nawias

:::teoria
To mnożenie „od tyłu”. Szukasz czegoś, co jest w **każdym** wyrazie, i zapisujesz to przed nawiasem.

**Jak znaleźć wspólny czynnik:**
1. Liczby: największy wspólny dzielnik współczynników.
2. Litery: każda litera obecna we wszystkich wyrazach, w **najniższej** potędze, jaka występuje.

```wzor
6x³ − 9x² + 3x = 3x(2x² − 3x + 1)
```

NWD(6, 9, 3) = 3, najniższa potęga `x` to `x¹`. W nawiasie zostaje każdy wyraz podzielony przez `3x`.

**Sprawdzenie:** wymnóż z powrotem. Musi wyjść wyrażenie wyjściowe.

**Uwaga na ostatni wyraz:** `3x : 3x = 1`, więc w nawiasie zostaje **1**, a nie 0.
:::

:::pulapka
`4x² + 2x = 2x(2x + 1)`, a nie `2x(2x)`. Wyraz, z którego „wyciągnęliśmy wszystko”, zostawia w nawiasie jedynkę.
:::

### 1.5. Wyłączanie przy wyrażeniach z kilku części (grupowanie)

:::teoria
Czasem wspólnym czynnikiem jest cały nawias:

```wzor
x(x − 2) + 5(x − 2) = (x − 2)(x + 5)
```

Albo trzeba najpierw pogrupować wyrazy w pary:

```wzor
x³ − 2x² + 3x − 6 = x²(x − 2) + 3(x − 2) = (x − 2)(x² + 3)
```

Grupowanie to podstawowa metoda rozkładania wielomianu na czynniki na poziomie podstawowym. Potem z postaci iloczynowej łatwo odczytać rozwiązania równania `W(x) = 0` ([[mat-03-04]]).
:::

### 1.6. Wartość wielomianu

:::teoria
Wartość wielomianu dla danej liczby obliczasz, wstawiając ją w miejsce zmiennej. Liczby ujemne zawsze w nawiasie:

```wzor
W(x) = x³ − 2x + 1,   W(−2) = (−2)³ − 2 · (−2) + 1 = −8 + 4 + 1 = −3
```
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-02-02-p01 tytul="Odejmowanie i mnożenie razem"}
**Uprość** `2x(x − 3) − (x + 1)(x − 4)`.

1. `2x(x − 3) = 2x² − 6x`.
2. `(x + 1)(x − 4) = x² − 4x + x − 4 = x² − 3x − 4`.
3. Odejmujemy cały drugi iloczyn: `2x² − 6x − x² + 3x + 4`.
4. Redukcja: `x² − 3x + 4`.
:::

:::przyklad{id=mat-02-02-p02 tytul="Wielomian wielu zmiennych"}
**Uprość** `(a − 2b)(a + b) − a(a − b)`.

1. `(a − 2b)(a + b) = a² + ab − 2ab − 2b² = a² − ab − 2b²`.
2. `a(a − b) = a² − ab`.
3. Różnica: `a² − ab − 2b² − a² + ab = −2b²`.
:::

:::przyklad{id=mat-02-02-p03 tytul="Wyłączanie przed nawias"}
**Wyłącz wspólny czynnik:** `12a³b − 8a²b² + 4a²b`.

1. NWD(12, 8, 4) = 4.
2. `a`: najniższa potęga to `a²`. `b`: najniższa potęga to `b¹`.
3. Czynnik: `4a²b`.
4. `4a²b(3a − 2b + 1)`.
5. Sprawdzenie: `4a²b · 3a = 12a³b` ✓, `4a²b · (−2b) = −8a²b²` ✓, `4a²b · 1 = 4a²b` ✓.
:::

:::przyklad{id=mat-02-02-p04 tytul="Grupowanie i równanie"}
**Rozwiąż** `x³ + 4x² − x − 4 = 0`.

1. Grupujemy: `x²(x + 4) − 1(x + 4) = (x + 4)(x² − 1)`.
2. `x² − 1 = (x − 1)(x + 1)` ([[mat-02-01]]).
3. `(x + 4)(x − 1)(x + 1) = 0`.
4. Iloczyn jest zerem, gdy któryś czynnik jest zerem: `x = −4`, `x = 1`, `x = −1`.
:::

:::przyklad{id=mat-02-02-p05 tytul="Przykład z informatora: dowód podzielności"}
**Wykaż, że liczba** `3⁴⁵ + 9²² + 27¹⁴` **jest podzielna przez 37.**

1. Wspólna podstawa: `9²² = 3⁴⁴`, `27¹⁴ = 3⁴²`.
2. Najniższa potęga: `3⁴²`. Wyłączamy: `3⁴²(3³ + 3² + 1) = 3⁴² · (27 + 9 + 1) = 3⁴² · 37`.
3. `3⁴²` jest liczbą całkowitą, więc liczba dzieli się przez 37.

To zadanie z informatora CKE łączy wyłączanie przed nawias z potęgami i podzielnością.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Kontrola przez podstawienie.** Wstaw `x = 1` do wyrażenia przed i po przekształceniu. Przy `x = 1` każda potęga daje 1, więc rachunek jest szybki.
:::

:::sztuczka
**Wyłącz minus, gdy pierwszy wyraz jest ujemny:** `−x² + 4x = −x(x − 4)`. Łatwiej potem z tym pracować.
:::

:::pulapka
**Znak przed nawiasem przy odejmowaniu iloczynu.** W `A − (x + 1)(x − 4)` najpierw wymnóż nawiasy, **potem** zmień znaki całego wyniku. Nie wolno zmienić znaku tylko w pierwszym nawiasie.
:::

:::pulapka
**Dodawanie wykładników przy dodawaniu wyrazów.** `x² + x³` to nie `x⁵`. Wykładniki dodaje się tylko przy **mnożeniu**.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-02-02-z01 typ=abcd pkt=1 trudnosc=1}
Wyrażenie `(2x² − 3x) − (x² − 5x + 2)` jest równe

A. `x² − 8x + 2`  B. `x² + 2x − 2`  C. `x² + 2x + 2`  D. `3x² − 8x − 2`

:::rozwiazanie
`2x² − 3x − x² + 5x − 2 = x² + 2x − 2`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-02-02-z02 typ=abcd pkt=1 trudnosc=1}
Iloczyn `(x + 4)(x − 2)` jest równy

A. `x² − 8`  B. `x² + 2x − 8`  C. `x² − 2x − 8`  D. `x² + 6x − 8`

:::rozwiazanie
`x² − 2x + 4x − 8 = x² + 2x − 8`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-02-02-z03 typ=abcd pkt=1 trudnosc=2}
Wyrażenie `15x⁴ − 10x³ + 5x²` po wyłączeniu przed nawias największego wspólnego czynnika ma postać

A. `5x(3x³ − 2x² + x)`  B. `5x²(3x² − 2x)`  C. `5x²(3x² − 2x + 1)`  D. `x²(15x² − 10x + 5)`

:::rozwiazanie
NWD współczynników: 5, najniższa potęga: `x²`. `5x²(3x² − 2x + 1)`. A i D to poprawne rozkłady, ale nie z największym czynnikiem; B gubi jedynkę.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-02-02-z04 typ=abcd pkt=1 trudnosc=2}
Dla `W(x) = 2x³ − x² + 3` wartość `W(−1)` jest równa

A. 0  B. 2  C. 4  D. 6

:::rozwiazanie
`2 · (−1)³ − (−1)² + 3 = −2 − 1 + 3 = 0`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-02-02-z05 typ=krotka pkt=2 trudnosc=2}
Rozłóż na czynniki wielomian `W(x) = x³ − 3x² − 4x + 12` i podaj jego pierwiastki.

:::wskazowka
Pogrupuj wyrazy po dwa. Potem różnica kwadratów.
:::
:::rozwiazanie
1. `x²(x − 3) − 4(x − 3) = (x − 3)(x² − 4)`.
2. `x² − 4 = (x − 2)(x + 2)`.
3. `W(x) = (x − 3)(x − 2)(x + 2)`.
4. Pierwiastki: `3`, `2`, `−2`.
:::
:::odpowiedz{poprawna="(x − 3)(x − 2)(x + 2); 3, 2, −2"}
:::
:::schemat
- 1 pkt: poprawne pogrupowanie i postać `(x − 3)(x² − 4)`.
- 2 pkt: pełny rozkład i pierwiastki.
:::
::::

::::zadanie{id=mat-02-02-z06 typ=otwarte pkt=2 trudnosc=3}
Wykaż, że dla każdej liczby całkowitej `n` liczba `n³ + 3n² + 2n` jest podzielna przez 6.

:::wskazowka
Wyłącz `n` przed nawias, a trójmian w nawiasie rozłóż na czynniki. Co to za liczby? Zobacz [[mat-01-02]].
:::
:::rozwiazanie
1. `n³ + 3n² + 2n = n(n² + 3n + 2)`.
2. `n² + 3n + 2 = (n + 1)(n + 2)` (sprawdzenie: `n² + 2n + n + 2`).
3. `n(n + 1)(n + 2)` to iloczyn trzech kolejnych liczb całkowitych.
4. Wśród nich jest liczba parzysta i liczba podzielna przez 3, więc iloczyn dzieli się przez 6.
:::
:::schemat
- 1 pkt: postać `n(n + 1)(n + 2)`.
- 2 pkt: uzasadnienie podzielności przez 2 i 3.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Jednomiany podobne | te same litery w tych samych potęgach |
| `−(x² − 4x − 1)` | `−x² + 4x + 1` |
| `x² · x³` | `x⁵` |
| `x² + x³` | nie da się uprościć |
| Jak wyłączyć wspólny czynnik? | NWD współczynników i najniższa potęga każdej wspólnej litery |
| `4x² + 2x` | `2x(2x + 1)` |
| `x³ − 2x² + 3x − 6` | `(x − 2)(x² + 3)` (grupowanie) |
