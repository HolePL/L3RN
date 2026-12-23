---
id: mat-03-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-03
tytul: Równania kwadratowe
wymagania: [III.4, III.1]
powiazania: [mat-03-01, mat-02-01, mat-05-04, mat-03-03, mat-03-04]
czas_nauki_min: 75
status: gotowy
---

# Równania kwadratowe

**Po co ci to.** Równanie kwadratowe to najczęstsze „narzędzie” na maturze podstawowej. Rozwiązujesz je w zadaniach o funkcji kwadratowej ([[mat-05-04]]), w nierównościach kwadratowych ([[mat-03-03]]), w równaniach wymiernych, w geometrii (np. gdy bok trójkąta prostokątnego jest niewiadomą) i w zadaniach z treścią. Na arkuszu bywa też zadanie otwarte za 2 punkty: „Rozwiąż równanie…”.

**Wymaganie.** III.4: rozwiązuje równania kwadratowe z jedną niewiadomą. Wzór na `Δ` i na pierwiastki jest w karcie wzorów, ale to nie wystarczy: najwięcej czasu oszczędzasz, gdy **rozpoznasz równanie, którego nie trzeba liczyć deltą**.

---

## Część 1. Teoria

### 1.1. Co to jest równanie kwadratowe

:::teoria
**Równanie kwadratowe** to równanie, które da się sprowadzić do postaci:

```wzor
ax² + bx + c = 0,   a ≠ 0
```

- `a` to współczynnik przy `x²` (musi być różny od zera, inaczej równanie jest liniowe, [[mat-03-01]]),
- `b` to współczynnik przy `x`,
- `c` to wyraz wolny.

**Rozwiązania** (pierwiastki) to liczby, które po podstawieniu za `x` dają `0`. Równanie kwadratowe ma **dwa, jedno albo zero** rozwiązań rzeczywistych. Nigdy trzy: wykresem lewej strony jest parabola ([[mat-05-04]]), a parabola przecina oś `x` co najwyżej dwa razy.
:::

:::pulapka
Zanim odczytasz `a`, `b`, `c`, **uporządkuj równanie**: wszystko na lewą stronę, po prawej `0`. W równaniu `3x − x² = 5` mamy `−x² + 3x − 5 = 0`, czyli `a = −1`, `b = 3`, `c = −5`, a nie `a = 3`.
:::

### 1.2. Najważniejsza zasada: iloczyn równy zero

:::teoria
Prawie każda metoda rozwiązywania opiera się na jednym fakcie:

```wzor
A · B = 0   ⇔   A = 0   lub   B = 0
```

Iloczyn dwóch liczb jest zerem tylko wtedy, gdy któraś z nich jest zerem. Dlatego jeśli uda się zapisać lewą stronę jako **iloczyn**, to równanie rozpada się na dwa proste równania liniowe.

Przykład: `(x − 3)(x + 5) = 0`, więc `x − 3 = 0` lub `x + 5 = 0`, czyli `x = 3` lub `x = −5`.

**Uwaga:** ta zasada działa **tylko dla zera**. Z `(x − 3)(x + 5) = 7` nie wynika, że któryś czynnik równa się `7`. Wtedy trzeba wymnożyć i uporządkować.
:::

### 1.3. Równania niezupełne: bez delty

:::teoria
**Gdy `c = 0`**, np. `2x² − 6x = 0`. Wyłączamy `x` przed nawias:

```wzor
2x² − 6x = 0   ⇔   2x(x − 3) = 0   ⇔   x = 0   lub   x = 3
```

**Gdy `b = 0`**, np. `x² − 9 = 0`. Przenosimy liczbę na prawą stronę albo korzystamy ze wzoru skróconego mnożenia `a² − b² = (a − b)(a + b)` ([[mat-02-01]]):

```wzor
x² − 9 = 0   ⇔   (x − 3)(x + 3) = 0   ⇔   x = 3   lub   x = −3
```

**Gdy `b = 0`, a liczba po przeniesieniu jest ujemna**, np. `x² + 4 = 0`, czyli `x² = −4`: kwadrat liczby rzeczywistej nie może być ujemny, więc **brak rozwiązań**.
:::

:::pulapka
**Nie dziel przez `x`!** Z `x² = 5x` kusi, żeby podzielić przez `x` i dostać `x = 5`. Tracisz wtedy rozwiązanie `x = 0`, bo dzielenie przez `x` zakłada, że `x ≠ 0`. Poprawnie: `x² − 5x = 0`, `x(x − 5) = 0`, czyli `x = 0` lub `x = 5`.

**Pamiętaj o dwóch znakach.** `x² = 16` ma **dwa** rozwiązania: `4` oraz `−4`, bo `(−4)² = 16`.
:::

### 1.4. Wzory skróconego mnożenia i nawias do kwadratu

:::teoria
Jeśli lewa strona jest pełnym kwadratem, równanie rozwiązuje się w jednej linijce.

`x² − 6x + 9 = 0`. To `(x − 3)² = 0`, bo `(x − 3)² = x² − 6x + 9`. Kwadrat jest zerem tylko wtedy, gdy podstawa jest zerem: `x = 3` (jedno rozwiązanie, tzw. **pierwiastek podwójny**).

`(x + 1)² = 25`. Nie wymnażaj! Podstawa do kwadratu daje `25`, więc podstawa to `5` albo `−5`:

```wzor
x + 1 = 5   lub   x + 1 = −5   ⇔   x = 4   lub   x = −6
```
:::

### 1.5. Wzór ogólny: wyróżnik Δ

:::wzor{karta=tak}
```wzor
Δ = b² − 4ac
```

| Δ | Rozwiązania |
|---|---|
| Δ > 0 | dwa: `x₁ = (−b − √Δ) / (2a)`, `x₂ = (−b + √Δ) / (2a)` |
| Δ = 0 | jedno: `x₀ = −b / (2a)` |
| Δ < 0 | brak rozwiązań rzeczywistych |
:::

:::teoria
**Skąd się bierze ten wzór.** Wyprowadzenie nie jest wymagane, ale pokazuje, że wzór to nie magia, tylko metoda z punktu 1.4 zastosowana do dowolnego równania. Na konkretnym przykładzie `x² + 6x + 5 = 0`:

1. Przenosimy wyraz wolny: `x² + 6x = −5`.
2. **Dopełniamy do kwadratu.** Wiemy, że `(x + 3)² = x² + 6x + 9`, więc dodajemy `9` po obu stronach: `x² + 6x + 9 = 4`.
3. Zwijamy: `(x + 3)² = 4`.
4. Jak w 1.4: `x + 3 = 2` lub `x + 3 = −2`, czyli `x = −1` lub `x = −5`.

Gdy zrobisz to samo z literami `a`, `b`, `c` zamiast liczb, po prawej stronie w kroku 3 wychodzi `Δ / (4a²)`. Stąd trzy przypadki: jeśli `Δ` jest ujemna, prawa strona jest ujemna, a kwadrat nie może być ujemny, więc brak rozwiązań; jeśli `Δ = 0`, podstawa kwadratu jest zerem i rozwiązanie jest jedno; jeśli `Δ > 0`, podstawa ma dwie możliwe wartości. Dlatego pod pierwiastkiem we wzorze stoi właśnie `Δ`.
:::

:::przyklad{id=mat-03-02-p00 tytul="Delta krok po kroku"}
Rozwiąż `2x² − 3x − 2 = 0`.

1. Współczynniki: `a = 2`, `b = −3`, `c = −2`.
2. `Δ = (−3)² − 4 · 2 · (−2) = 9 + 16 = 25`, `√Δ = 5`.
3. `x₁ = (3 − 5) / 4 = −2 / 4 = −1 / 2`, `x₂ = (3 + 5) / 4 = 2`.

**Sprawdzenie** dla `x = 2`: `2 · 4 − 3 · 2 − 2 = 8 − 6 − 2 = 0`. Zgadza się.
:::

### 1.6. Postać iloczynowa i jak jej używać

:::teoria
Jeśli `x₁` i `x₂` są rozwiązaniami równania `ax² + bx + c = 0`, to:

```wzor
ax² + bx + c = a(x − x₁)(x − x₂)
```

Dlaczego: obie strony są wielomianami drugiego stopnia z tym samym współczynnikiem `a` i obie zerują się w `x₁` oraz `x₂`. To przydaje się w dwie strony:
- **od rozwiązań do równania**: równanie kwadratowe o rozwiązaniach `2` oraz `−3` i `a = 1` to `(x − 2)(x + 3) = 0`, czyli `x² + x − 6 = 0`;
- **do sprawdzania**: po wyliczeniu pierwiastków wymnóż postać iloczynową. Jeśli wyjdzie wyjściowe równanie, rozwiązania są dobre.
:::

### 1.7. Jak wybrać metodę

:::sztuczka
Zanim policzysz deltę, zadaj sobie trzy pytania (zajmuje to 5 sekund):
1. **Czy `c = 0`?** Wyłącz `x` przed nawias.
2. **Czy `b = 0`?** Przenieś liczbę i wyciągnij pierwiastek (pamiętaj o `±`) albo użyj `a² − b²`.
3. **Czy to pełny kwadrat albo już iloczyn?** Skorzystaj z 1.2 lub 1.4.

Dopiero gdy wszystkie odpowiedzi brzmią „nie”, licz `Δ`. Gdy wszystkie współczynniki dzielą się przez tę samą liczbę, **najpierw podziel**: `3x² − 6x − 9 = 0` to to samo co `x² − 2x − 3 = 0`, a rachunki są mniejsze.
:::

:::pulapka
- `Δ = b² − 4ac` dla `b = −3`: `b² = (−3)² = 9`, **nie** `−9`. Zawsze pisz ujemne `b` w nawiasie.
- We wzorze na pierwiastki mianownik to `2a`, nie `2`. Dla `a = 3` dzielisz przez `6`.
- `−b` dla `b = −4` to `4`.
- Gdy `a < 0`, warto pomnożyć całe równanie przez `−1`: rozwiązania się nie zmienią, a rachunki będą prostsze.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-03-02-p01 tytul="Równanie, które trzeba najpierw uporządkować"}
Rozwiąż `(x − 2)(x + 3) = 2x`.

1. Prawa strona nie jest zerem, więc nie wolno użyć zasady z 1.2. Wymnażamy: `x² + 3x − 2x − 6 = 2x`.
2. Porządkujemy: `x² + x − 6 − 2x = 0`, czyli `x² − x − 6 = 0`.
3. `Δ = 1 + 24 = 25`, `√Δ = 5`.
4. `x₁ = (1 − 5) / 2 = −2`, `x₂ = (1 + 5) / 2 = 3`.

**Odpowiedź:** `x = −2` lub `x = 3`.
:::

:::przyklad{id=mat-03-02-p02 tytul="Delta zero i delta ujemna"}
**a)** `4x² − 12x + 9 = 0`. Zauważ: `(2x − 3)² = 4x² − 12x + 9`. Zatem `2x − 3 = 0`, czyli `x = 3 / 2`. Deltą: `Δ = 144 − 144 = 0`, `x₀ = 12 / 8 = 3 / 2`. To samo.

**b)** `x² + 2x + 5 = 0`. `Δ = 4 − 20 = −16 < 0`. **Brak rozwiązań.** Na maturze zapisz to słowami, a nie tylko „Δ < 0”.
:::

:::przyklad{id=mat-03-02-p03 tytul="Zadanie z treścią"}
Prostokąt ma pole `40 cm²`, a jeden bok jest o `3 cm` dłuższy od drugiego. Oblicz długości boków.

1. Krótszy bok `x`, dłuższy `x + 3`, przy czym `x > 0`.
2. Pole: `x(x + 3) = 40`, czyli `x² + 3x − 40 = 0`.
3. `Δ = 9 + 160 = 169`, `√Δ = 13`.
4. `x₁ = (−3 − 13) / 2 = −8`, `x₂ = (−3 + 13) / 2 = 5`.
5. Długość boku nie może być ujemna, więc odrzucamy `−8`.

**Odpowiedź:** boki mają `5 cm` oraz `8 cm`. Sprawdzenie: `5 · 8 = 40`.
:::

:::przyklad{id=mat-03-02-p04 tytul="Równanie z parametrem w treści"}
Liczba `2` jest rozwiązaniem równania `x² + bx − 6 = 0`. Wyznacz `b` oraz drugie rozwiązanie.

1. Podstawiamy `x = 2`: `4 + 2b − 6 = 0`, czyli `2b = 2`, więc `b = 1`.
2. Równanie: `x² + x − 6 = 0`, czyli `(x − 2)(x + 3) = 0`.
3. Drugie rozwiązanie: `x = −3`.

**Szybciej z Viète’em** (wzór w karcie, [[mat-05-04]]): iloczyn rozwiązań to `c / a = −6`, więc drugie rozwiązanie to `−6 / 2 = −3`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-03-02-z01 typ=abcd pkt=1 trudnosc=1}
Zbiorem wszystkich rozwiązań równania `x² − 7x = 0` jest

A. `{7}`  B. `{0, 7}`  C. `{−7, 7}`  D. `{0, −7}`

:::wskazowka
`c = 0`: wyłącz `x` przed nawias.
:::
:::rozwiazanie
`x(x − 7) = 0`, więc `x = 0` lub `x = 7`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-03-02-z02 typ=abcd pkt=1 trudnosc=1}
Równanie `x² + 16 = 0`

A. ma dwa rozwiązania: `4` oraz `−4`.  B. ma jedno rozwiązanie.  C. nie ma rozwiązań rzeczywistych.  D. ma rozwiązanie `x = −16`.

:::rozwiazanie
`x² = −16`, a kwadrat liczby rzeczywistej nie jest ujemny. Brak rozwiązań.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-03-02-z03 typ=abcd pkt=1 trudnosc=2}
Równanie `(x − 1)² = 9` ma dwa rozwiązania. Ich suma jest równa

A. `2`  B. `−2`  C. `6`  D. `8`

:::rozwiazanie
`x − 1 = 3` lub `x − 1 = −3`, czyli `x = 4` lub `x = −2`. Suma: `4 + (−2) = 2`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-03-02-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań dotyczących równania `x² − 4x + 4 = 0`.

1. Równanie ma dokładnie jedno rozwiązanie.
2. Wyróżnik tego równania jest dodatni.

:::rozwiazanie
`x² − 4x + 4 = (x − 2)²`, więc jedyne rozwiązanie to `x = 2` (zdanie 1: P). `Δ = 16 − 16 = 0`, nie jest dodatni (zdanie 2: F).
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-03-02-z05 typ=otwarte pkt=2 trudnosc=2}
Rozwiąż równanie `3x² − 5x − 2 = 0`.

:::wskazowka
Żadna z szybkich metod nie pasuje: licz deltę. Uważaj na znaki.
:::
:::rozwiazanie
`a = 3`, `b = −5`, `c = −2`.
`Δ = 25 + 24 = 49`, `√Δ = 7`.
`x₁ = (5 − 7) / 6 = −1 / 3`, `x₂ = (5 + 7) / 6 = 2`.
:::
:::schemat
1 pkt – poprawne obliczenie wyróżnika (lub poprawny rozkład na czynniki).
2 pkt – oba rozwiązania poprawne.
:::
:::odpowiedz{poprawna="x = −1/3 lub x = 2"}
:::
::::

::::zadanie{id=mat-03-02-z06 typ=otwarte pkt=2 trudnosc=2}
Rozwiąż równanie `x(x + 2) = 3(x + 2)`.

:::wskazowka
Nie dziel przez `x + 2`. Przenieś wszystko na lewą stronę i wyłącz wspólny czynnik.
:::
:::rozwiazanie
`x(x + 2) − 3(x + 2) = 0`, czyli `(x + 2)(x − 3) = 0`. Stąd `x = −2` lub `x = 3`.
Podzielenie przez `x + 2` dałoby tylko `x = 3` i zgubiło rozwiązanie `−2`.
:::
:::schemat
1 pkt – zapis w postaci iloczynu lub równania uporządkowanego.
2 pkt – oba rozwiązania.
:::
:::odpowiedz{poprawna="x = −2 lub x = 3"}
:::
::::

::::zadanie{id=mat-03-02-z07 typ=otwarte pkt=3 trudnosc=3}
Suma kwadratów dwóch kolejnych liczb naturalnych jest równa `85`. Wyznacz te liczby.

:::wskazowka
Oznacz mniejszą liczbę przez `n`, większą przez `n + 1`. Pamiętaj o warunku, że to liczby naturalne.
:::
:::rozwiazanie
`n² + (n + 1)² = 85`, czyli `2n² + 2n + 1 = 85`, `2n² + 2n − 84 = 0`, po podzieleniu przez 2: `n² + n − 42 = 0`.
`Δ = 1 + 168 = 169`, `√Δ = 13`, `n = (−1 − 13) / 2 = −7` lub `n = (−1 + 13) / 2 = 6`.
`−7` nie jest liczbą naturalną. Liczby to `6` oraz `7`. Sprawdzenie: `36 + 49 = 85`.
:::
:::schemat
1 pkt – poprawne równanie.
2 pkt – rozwiązanie równania.
3 pkt – odrzucenie rozwiązania ujemnego i odpowiedź.
:::
:::odpowiedz{poprawna="6 oraz 7"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Postać ogólna równania kwadratowego | `ax² + bx + c = 0`, `a ≠ 0` |
| Ile rozwiązań może mieć? | dwa, jedno albo zero |
| `A · B = 0` | `A = 0` lub `B = 0` |
| Gdy `c = 0` | wyłącz `x` przed nawias |
| `x² = 16` | `x = 4` lub `x = −4` |
| `x² = −4` | brak rozwiązań |
| `Δ` | `b² − 4ac` |
| `Δ < 0` | brak rozwiązań |
| Postać iloczynowa | `a(x − x₁)(x − x₂)` |
| Czego nie wolno robić z `x² = 5x`? | dzielić przez `x` (gubi się `x = 0`) |
