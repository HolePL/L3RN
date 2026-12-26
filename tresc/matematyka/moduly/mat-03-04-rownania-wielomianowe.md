---
id: mat-03-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-03
tytul: Równania wielomianowe w postaci iloczynowej
wymagania: [III.5, II.2, II.3]
powiazania: [mat-03-02, mat-02-01, mat-02-02, mat-03-05]
czas_nauki_min: 60
status: gotowy
---

# Równania wielomianowe w postaci iloczynowej

**Po co ci to.** Na maturze podstawowej pojawia się równanie trzeciego (czasem czwartego) stopnia, np. `x³ − 4x = 0` albo `(x − 2)(x² − 9) = 0`. Nie ma wzoru jak delta dla takich równań, ale **nie jest on potrzebny**: CKE wymaga tylko równań, które da się sprowadzić do **postaci iloczynowej** prostymi sposobami. Kluczowa jest ta sama zasada co w równaniach kwadratowych ([[mat-03-02]]): iloczyn jest zerem, gdy któryś czynnik jest zerem.

**Wymaganie.** III.5: rozwiązuje równania wielomianowe postaci `W(x) = 0` dla wielomianów doprowadzonych do postaci iloczynowej. Do tego potrzebujesz wyłączania przed nawias i wzorów skróconego mnożenia ([[mat-02-01]], [[mat-02-02]]).

---

## Część 1. Teoria

### 1.1. Wielomian i jego stopień

:::teoria
**Wielomian** jednej zmiennej to suma wyrazów postaci `a · xⁿ`, gdzie `n` jest liczbą naturalną, np. `W(x) = 2x³ − 5x² + x − 7`. **Stopień** wielomianu to najwyższa potęga `x` z niezerowym współczynnikiem (tu: 3).
- stopień 1: funkcja liniowa (`ax + b`),
- stopień 2: trójmian kwadratowy (`ax² + bx + c`),
- stopień 3 i wyżej: „prawdziwe” wielomiany.

**Pierwiastek wielomianu** to liczba, dla której `W(x) = 0`. Równanie wielomianowe stopnia `n` ma **co najwyżej `n`** pierwiastków.
:::

### 1.2. Zasada iloczynu

:::wzor
```wzor
A · B · C = 0   ⇔   A = 0   lub   B = 0   lub   C = 0
```
:::

:::teoria
Dla dowolnej liczby czynników: iloczyn jest równy zero wtedy i tylko wtedy, gdy **przynajmniej jeden** czynnik jest równy zero. Dlatego gdy równanie ma postać iloczynu, **każdy czynnik przyrównujesz do zera osobno** i rozwiązujesz proste równania: liniowe albo kwadratowe.

Przykład: `(x − 1)(x + 3)(2x − 5) = 0`, więc `x = 1` lub `x = −3` lub `x = 5 / 2`.
:::

:::pulapka
**Czynnik bez pierwiastka.** W `(x − 2)(x² + 4) = 0` drugi czynnik nigdy nie jest zerem (`x² + 4 ≥ 4`), więc jedyne rozwiązanie to `x = 2`. Nie dopisuj nieistniejących rozwiązań.

**Czynnik kwadratowy rozkładaj dalej.** W `(x + 1)(x² − 9) = 0` drugi czynnik daje **dwa** rozwiązania: `3` oraz `−3`. Razem trzy rozwiązania.
:::

### 1.3. Jak sprowadzić wielomian do postaci iloczynowej

:::teoria
Na maturze podstawowej wystarczą trzy sposoby. Zawsze najpierw przenieś wszystko na lewą stronę, tak by po prawej było `0`.

**Sposób 1. Wyłączanie wspólnego czynnika przed nawias.**
`x³ − 4x² = 0`. Wspólny czynnik to `x²`: `x²(x − 4) = 0`, więc `x = 0` lub `x = 4`.

**Sposób 2. Wzory skróconego mnożenia.**
- `a² − b² = (a − b)(a + b)`: `x² − 25 = (x − 5)(x + 5)`,
- `(a − b)² = a² − 2ab + b²` i `(a + b)²`: `x² + 6x + 9 = (x + 3)²`.

Często łączy się je ze sposobem 1: `x³ − 9x = x(x² − 9) = x(x − 3)(x + 3)`.

**Sposób 3. Grupowanie wyrazów.** Gdy wielomian ma cztery wyrazy, połącz je w pary, z każdej pary wyłącz wspólny czynnik, a potem wyłącz wspólny nawias:

```wzor
x³ − 2x² − 9x + 18 = x²(x − 2) − 9(x − 2) = (x − 2)(x² − 9) = (x − 2)(x − 3)(x + 3)
```

Pierwiastki: `2`, `3`, `−3`.
:::

:::sztuczka
**Grupowanie działa, gdy w obu parach „wychodzi” ten sam nawias.** Jeśli w pierwszej parze masz `(x − 2)`, a w drugiej `(2 − x)`, wyłącz z drugiej pary minus: `−9x + 18 = −9(x − 2)`. Jeśli mimo to nawiasy są różne, spróbuj połączyć wyrazy w inne pary (pierwszy z trzecim, drugi z czwartym).

**Sprawdzenie.** Każdy otrzymany pierwiastek wstaw do wyjściowego równania. Dla `x = 3` w `x³ − 2x² − 9x + 18`: `27 − 18 − 27 + 18 = 0`. Zgadza się.
:::

### 1.4. Pierwiastki wielokrotne

:::teoria
W równaniu `x²(x − 4) = 0` czynnik `x²` to `x · x`, więc pierwiastek `0` „pojawia się dwa razy”. Mówimy, że `0` jest **pierwiastkiem dwukrotnym**. W odpowiedzi na pytanie „rozwiąż równanie” podajesz go **raz**: zbiór rozwiązań to `{0, 4}`.

Na maturze podstawowej krotność przydaje się w pytaniach typu „ile **różnych** rozwiązań ma równanie”. `(x − 1)²(x + 2)³ = 0` ma dwa różne rozwiązania: `1` oraz `−2`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-03-04-p01 tytul="Wyłączenie przed nawias i wzór"}
Rozwiąż `2x³ − 18x = 0`.

1. Wspólny czynnik `2x`: `2x(x² − 9) = 0`.
2. Wzór na różnicę kwadratów: `2x(x − 3)(x + 3) = 0`.
3. `2x = 0` lub `x − 3 = 0` lub `x + 3 = 0`.

**Odpowiedź:** `x = 0` lub `x = 3` lub `x = −3`.
:::

:::przyklad{id=mat-03-04-p02 tytul="Grupowanie"}
Rozwiąż `x³ + 3x² − 4x − 12 = 0`.

1. Pary: `(x³ + 3x²) + (−4x − 12)`.
2. Wyłączamy: `x²(x + 3) − 4(x + 3)`.
3. Wspólny nawias: `(x + 3)(x² − 4) = (x + 3)(x − 2)(x + 2)`.

**Odpowiedź:** `x = −3` lub `x = 2` lub `x = −2`.
:::

:::przyklad{id=mat-03-04-p03 tytul="Czynnik kwadratowy z deltą"}
Rozwiąż `(x − 1)(x² − 5x + 6) = 0`.

1. `x − 1 = 0`, czyli `x = 1`.
2. `x² − 5x + 6 = 0`: `Δ = 25 − 24 = 1`, `x = (5 − 1) / 2 = 2` lub `x = (5 + 1) / 2 = 3`.

**Odpowiedź:** `x ∈ {1, 2, 3}`.
:::

:::przyklad{id=mat-03-04-p04 tytul="Zadanie w stylu informatora: rozkład i warunki"}
Liczby `a` oraz `b` są różne od zera i spełniają równanie `a²b + ab² = 0`. Oblicz `a / b`.

1. Wyłączamy `ab`: `ab(a + b) = 0`.
2. `a = 0` lub `b = 0` lub `a + b = 0`.
3. Z warunków zadania `a ≠ 0` oraz `b ≠ 0`, więc zostaje `a = −b`.
4. `a / b = (−b) / b = −1`.

**Odpowiedź:** `a / b = −1`. Ten sam schemat (rozkład, zasada iloczynu, odrzucenie przypadków sprzecznych z warunkami) jest w przykładowym zadaniu za 3 punkty w informatorze CKE.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-03-04-z01 typ=abcd pkt=1 trudnosc=1}
Zbiorem wszystkich rozwiązań równania `x(x − 2)(x + 5) = 0` jest

A. `{2, −5}`  B. `{0, 2, −5}`  C. `{0, −2, 5}`  D. `{−2, 5}`

:::rozwiazanie
Każdy czynnik przyrównujemy do zera: `x = 0`, `x = 2`, `x = −5`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-03-04-z02 typ=abcd pkt=1 trudnosc=1}
Równanie `(x + 4)(x² + 1) = 0` ma

A. dokładnie jedno rozwiązanie.  B. dokładnie dwa rozwiązania.  C. dokładnie trzy rozwiązania.  D. nie ma rozwiązań.

:::rozwiazanie
`x² + 1 > 0` dla każdego `x`, więc jedyne rozwiązanie to `x = −4`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-03-04-z03 typ=abcd pkt=1 trudnosc=2}
Ile różnych rozwiązań ma równanie `x³ − 6x² + 9x = 0`?

A. 1  B. 2  C. 3  D. 0

:::rozwiazanie
`x(x² − 6x + 9) = x(x − 3)² = 0`, więc `x = 0` lub `x = 3`. Dwa różne rozwiązania (`3` jest dwukrotne).
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-03-04-z04 typ=otwarte pkt=2 trudnosc=2}
Rozwiąż równanie `x³ − 5x² − 4x + 20 = 0`.

:::wskazowka
Pogrupuj wyrazy parami: pierwsze dwa i ostatnie dwa.
:::
:::rozwiazanie
`x²(x − 5) − 4(x − 5) = 0`, czyli `(x − 5)(x² − 4) = 0`, czyli `(x − 5)(x − 2)(x + 2) = 0`.
Rozwiązania: `x = 5`, `x = 2`, `x = −2`.
:::
:::schemat
1 pkt – zapisanie lewej strony w postaci iloczynu, np. `(x − 5)(x² − 4)`.
2 pkt – wszystkie trzy rozwiązania.
:::
:::odpowiedz{poprawna="x ∈ {−2, 2, 5}"}
:::
::::

::::zadanie{id=mat-03-04-z05 typ=otwarte pkt=2 trudnosc=2}
Rozwiąż równanie `x⁴ = 16x²`.

:::wskazowka
Nie dziel przez `x²`. Przenieś wszystko na lewą stronę.
:::
:::rozwiazanie
`x⁴ − 16x² = 0`, `x²(x² − 16) = 0`, `x²(x − 4)(x + 4) = 0`.
Rozwiązania: `x = 0`, `x = 4`, `x = −4`. Podzielenie przez `x²` zgubiłoby `x = 0`.
:::
:::schemat
1 pkt – postać iloczynowa.
2 pkt – wszystkie rozwiązania, w tym `0`.
:::
:::odpowiedz{poprawna="x ∈ {−4, 0, 4}"}
:::
::::

::::zadanie{id=mat-03-04-z06 typ=otwarte pkt=3 trudnosc=3}
Rozwiąż równanie `(x² − 4)(x + 1) = 3(x + 1)`.

:::wskazowka
Nie dziel przez `x + 1`. Przenieś prawą stronę na lewą i wyłącz wspólny nawias.
:::
:::rozwiazanie
`(x² − 4)(x + 1) − 3(x + 1) = 0`, czyli `(x + 1)(x² − 4 − 3) = 0`, czyli `(x + 1)(x² − 7) = 0`.
`x + 1 = 0` daje `x = −1`; `x² = 7` daje `x = √7` lub `x = −√7`.
Podzielenie przez `x + 1` zgubiłoby rozwiązanie `x = −1`.
:::
:::schemat
1 pkt – zapis `(x + 1)(x² − 7) = 0` (lub równoważny iloczyn).
2 pkt – rozwiązania `√7` oraz `−√7`.
3 pkt – wszystkie trzy rozwiązania, w tym `−1`.
:::
:::odpowiedz{poprawna="x ∈ {−1, −√7, √7}"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Stopień wielomianu | najwyższa potęga `x` z niezerowym współczynnikiem |
| Ile pierwiastków ma wielomian stopnia `n`? | co najwyżej `n` |
| `A · B · C = 0` | któryś czynnik jest zerem |
| Trzy sposoby rozkładu | wyłączanie przed nawias, wzory skróconego mnożenia, grupowanie |
| `x³ − 9x` | `x(x − 3)(x + 3)` |
| `x² + 4 = 0` | brak rozwiązań |
| Pierwiastek dwukrotny w odpowiedzi | podajesz raz |
| Czy dzielić przez `x`? | nie (gubisz `x = 0`) |
