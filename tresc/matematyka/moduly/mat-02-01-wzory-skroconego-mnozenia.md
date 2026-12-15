---
id: mat-02-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-02
tytul: Wzory skróconego mnożenia
wymagania: [II.1]
powiazania: [mat-01-03, mat-02-02, mat-05-04, mat-03-02]
czas_nauki_min: 60
status: gotowy
---

# Wzory skróconego mnożenia

**Po co ci to.** Trzy wzory z tego modułu są w co drugim zadaniu na maturze: przy upraszczaniu wyrażeń, usuwaniu niewymierności z mianownika, w dowodach „wykaż, że”, przy funkcji kwadratowej i równaniach. Kto zna je „w obie strony” (rozwijanie i zwijanie), oszczędza mnóstwo czasu.

**Wymaganie (II.1).** Uczeń stosuje wzory skróconego mnożenia na `(a + b)²`, `(a − b)²` i `a² − b²`. Wzory na sześciany nie są wymagane na poziomie podstawowym.

---

## Część 1. Teoria

### 1.1. Skąd się biorą: mnożenie nawiasów

:::teoria
Wszystkie trzy wzory to po prostu wymnożenie nawiasów „każdy z każdym”, zapisane raz na zawsze. Zobacz:

```wzor
(a + b)² = (a + b)(a + b) = a² + ab + ba + b² = a² + 2ab + b²
```

Wyrazy `ab` i `ba` są takie same, więc łączą się w `2ab`. Ten „podwojony iloczyn” to coś, o czym najczęściej się zapomina.

**Obraz.** Kwadrat o boku `a + b` dzieli się na cztery części: kwadrat `a²`, kwadrat `b²` i dwa prostokąty `a · b`. Razem `a² + 2ab + b²`. Dlatego `(a + b)²` jest **większe** niż `a² + b²` o te dwa prostokąty.
:::

### 1.2. Trzy wzory

:::wzor{karta=tak}
```wzor
(a + b)² = a² + 2ab + b²
```
```wzor
(a − b)² = a² − 2ab + b²
```
```wzor
a² − b² = (a − b)(a + b)
```
:::

:::teoria
**Jak je czytać słowami** (tak łatwiej zapamiętać):

1. **Kwadrat sumy** = kwadrat pierwszego plus podwojony iloczyn plus kwadrat drugiego.
2. **Kwadrat różnicy** = kwadrat pierwszego minus podwojony iloczyn plus kwadrat drugiego. Ostatni wyraz jest zawsze **plus**, bo `(−b)² = b²`.
3. **Różnica kwadratów** = iloczyn różnicy i sumy.

**Skąd trzeci wzór.** `(a − b)(a + b) = a² + ab − ab − b² = a² − b²`. Wyrazy środkowe się znoszą.
:::

:::pulapka
`(a + b)² ≠ a² + b²`. Sprawdź na liczbach: `(2 + 3)² = 25`, a `2² + 3² = 13`. Brakuje `2 · 2 · 3 = 12`.
:::

### 1.3. Wzory z liczbami, pierwiastkami i współczynnikami

:::teoria
Za `a` i `b` możesz wstawić wszystko: liczby, pierwiastki, wyrażenia z literami. Najważniejsze, żeby **cały** składnik podnieść do kwadratu.

- `(x + 3)² = x² + 2 · x · 3 + 3² = x² + 6x + 9`
- `(2x − 5)² = (2x)² − 2 · 2x · 5 + 5² = 4x² − 20x + 25`
- `(√3 + 1)² = 3 + 2√3 + 1 = 4 + 2√3`
- `(2√2 − 3)² = 8 − 12√2 + 9 = 17 − 12√2`

Przy `(2x)²` kwadrat dotyczy **i** liczby, **i** litery: `4x²`, a nie `2x²`.
:::

### 1.4. Zwijanie: od sumy do iloczynu

:::teoria
Na maturze równie często trzeba iść w drugą stronę, czyli rozpoznać wzór w gotowym wyrażeniu.

**Różnica kwadratów** to najłatwiejsza do zauważenia: dwa kwadraty i minus między nimi.
- `x² − 49 = (x − 7)(x + 7)`
- `9x² − 4 = (3x − 2)(3x + 2)`
- `x² − 5 = (x − √5)(x + √5)`

**Kwadrat sumy lub różnicy:** trzy wyrazy, z których dwa skrajne są kwadratami, a środkowy to ich podwojony iloczyn.
- `x² + 10x + 25`: `x²` i `25 = 5²`; środkowy: `2 · x · 5 = 10x`. Więc to `(x + 5)²`.
- `4x² − 12x + 9`: `(2x)²` i `3²`; środkowy: `2 · 2x · 3 = 12x`, ze znakiem minus. Więc `(2x − 3)²`.

**Test:** jeśli środkowy wyraz nie jest podwojonym iloczynem, to nie jest pełny kwadrat. `x² + 6x + 4` nie jest kwadratem, bo `2 · x · 2 = 4x ≠ 6x`.
:::

### 1.5. Zastosowania

:::teoria
1. **Szybkie liczenie w pamięci:** `51² = (50 + 1)² = 2500 + 100 + 1 = 2601`; `49 · 51 = (50 − 1)(50 + 1) = 2500 − 1 = 2499`.
2. **Usuwanie niewymierności z mianownika** ([[mat-01-03]]): mnożymy przez sprzężenie, bo `(√5 − 2)(√5 + 2) = 5 − 4 = 1`.
3. **Dowody:** przekształcenie do postaci, w której widać podzielność albo znak, np. `x² − 6x + 10 = (x − 3)² + 1 > 0` (kwadrat nigdy nie jest ujemny).
4. **Postać kanoniczna funkcji kwadratowej** ([[mat-05-04]]) bierze się właśnie z „dopełniania do kwadratu”.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-02-01-p01 tytul="Rozwijanie z pierwiastkiem"}
**Oblicz** `(3 − √2)² − (3 + √2)²`.

1. `(3 − √2)² = 9 − 6√2 + 2 = 11 − 6√2`.
2. `(3 + √2)² = 9 + 6√2 + 2 = 11 + 6√2`.
3. Różnica: `11 − 6√2 − 11 − 6√2 = −12√2`.

**Szybciej:** to różnica kwadratów `A² − B²` z `A = 3 − √2`, `B = 3 + √2`: `(A − B)(A + B) = (−2√2) · 6 = −12√2`.
:::

:::przyklad{id=mat-02-01-p02 tytul="Upraszczanie wyrażenia"}
**Uprość** `(x + 2)² − (x − 1)(x + 1)`.

1. `(x + 2)² = x² + 4x + 4`.
2. `(x − 1)(x + 1) = x² − 1`.
3. `x² + 4x + 4 − (x² − 1) = x² + 4x + 4 − x² + 1 = 4x + 5`.

**Uwaga na nawias** przy odejmowaniu: `−(x² − 1) = −x² + 1`.
:::

:::przyklad{id=mat-02-01-p03 tytul="Zwijanie do kwadratu"}
**Zapisz** `x² − 8x + 16` w postaci kwadratu.

1. Skrajne: `x²` i `16 = 4²`.
2. Podwojony iloczyn: `2 · x · 4 = 8x`, w wyrażeniu jest `−8x`.
3. Wynik: `(x − 4)²`.
:::

:::przyklad{id=mat-02-01-p04 tytul="Dowód z kwadratem"}
**Wykaż, że dla każdej liczby rzeczywistej `x` zachodzi** `x² + 4 ≥ 4x`.

1. Przenosimy wszystko na jedną stronę: `x² − 4x + 4 ≥ 0`.
2. Lewa strona to `(x − 2)²`.
3. Kwadrat liczby rzeczywistej jest zawsze nieujemny, więc `(x − 2)² ≥ 0`. To kończy dowód.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Sprawdzenie na liczbie.** Po przekształceniu podstaw `x = 1` (albo `x = 2`) do wyrażenia przed i po. Jeśli wyniki się różnią, gdzieś jest błąd.
:::

:::sztuczka
**Kwadraty, które warto znać:** `11² = 121`, `12² = 144`, `13² = 169`, `14² = 196`, `15² = 225`, `16² = 256`, `25² = 625`.
:::

:::pulapka
**`(x − 3)²` to nie `x² − 9`.** To `x² − 6x + 9`. A `x² − 9` to `(x − 3)(x + 3)`.
:::

:::pulapka
**`−(a + b)²` a `(−a − b)²`.** Pierwsze to `−a² − 2ab − b²` (minus przed całym kwadratem). Drugie to `a² + 2ab + b²`, bo kwadrat „zjada” minus.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-02-01-z01 typ=abcd pkt=1 trudnosc=1}
Wyrażenie `(x − 5)²` jest równe

A. `x² − 25`  B. `x² + 25`  C. `x² − 10x + 25`  D. `x² − 5x + 25`

:::rozwiazanie
Kwadrat różnicy: `x² − 2 · 5x + 25 = x² − 10x + 25`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-02-01-z02 typ=abcd pkt=1 trudnosc=1}
Liczba `(√5 + 2)(√5 − 2)` jest równa

A. 1  B. 3  C. 9  D. `5 − 2√5`

:::rozwiazanie
Różnica kwadratów: `5 − 4 = 1`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-02-01-z03 typ=abcd pkt=1 trudnosc=2}
Liczba `(2√3 − 1)²` jest równa

A. 11  B. `13 − 4√3`  C. `12 − 4√3`  D. `13 − 2√3`

:::rozwiazanie
`(2√3)² − 2 · 2√3 · 1 + 1 = 12 − 4√3 + 1 = 13 − 4√3`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-02-01-z04 typ=abcd pkt=1 trudnosc=2}
Wyrażenie `9x² − 30x + 25` można zapisać jako

A. `(3x − 5)²`  B. `(9x − 5)²`  C. `(3x + 5)²`  D. `(3x − 5)(3x + 5)`

:::rozwiazanie
`9x² = (3x)²`, `25 = 5²`, `2 · 3x · 5 = 30x` ze znakiem minus: `(3x − 5)²`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-02-01-z05 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. `101² = 10 201`
2. `98 · 102 = 9996`
3. `(a + 1)² − (a − 1)² = 2a`

:::rozwiazanie
1. `(100 + 1)² = 10 000 + 200 + 1 = 10 201`. **Prawda.**
2. `(100 − 2)(100 + 2) = 10 000 − 4 = 9996`. **Prawda.**
3. `a² + 2a + 1 − (a² − 2a + 1) = 4a`. **Fałsz.**
:::
:::odpowiedz{poprawna="P,P,F"}
:::
::::

::::zadanie{id=mat-02-01-z06 typ=otwarte pkt=2 trudnosc=3}
Wykaż, że dla dowolnych liczb rzeczywistych `a` i `b` zachodzi nierówność `a² + b² ≥ 2ab`.

:::wskazowka
Przenieś `2ab` na lewą stronę i rozpoznaj wzór.
:::
:::rozwiazanie
1. `a² + b² − 2ab ≥ 0`.
2. `a² − 2ab + b² = (a − b)²`.
3. `(a − b)² ≥ 0` dla dowolnych `a`, `b`, bo kwadrat liczby rzeczywistej jest nieujemny.
4. Zatem `a² + b² ≥ 2ab`.
:::
:::schemat
- 1 pkt: przekształcenie do postaci `(a − b)² ≥ 0`.
- 2 pkt: uzasadnienie, że kwadrat jest nieujemny, i wniosek.
:::
::::

::::zadanie{id=mat-02-01-z07 typ=otwarte pkt=2 trudnosc=3}
Liczby `x` i `y` spełniają warunki `x + y = 7` oraz `xy = 10`. Oblicz `x² + y²`.

:::wskazowka
`(x + y)² = x² + 2xy + y²`. Co z tego możesz wyznaczyć?
:::
:::rozwiazanie
1. `(x + y)² = x² + y² + 2xy`.
2. `49 = x² + y² + 20`.
3. `x² + y² = 29`.

Sprawdzenie: `x = 2`, `y = 5` spełniają warunki, `4 + 25 = 29`.
:::
:::odpowiedz{poprawna="29"}
:::
:::schemat
- 1 pkt: zastosowanie wzoru na kwadrat sumy.
- 2 pkt: wynik 29.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| `(a + b)²` | `a² + 2ab + b²` |
| `(a − b)²` | `a² − 2ab + b²` |
| `a² − b²` | `(a − b)(a + b)` |
| `(2x)²` | `4x²` |
| `x² − 16` jako iloczyn | `(x − 4)(x + 4)` |
| `x² + 6x + 9` jako kwadrat | `(x + 3)²` |
| `49 · 51` w pamięci | `(50 − 1)(50 + 1) = 2499` |
| Jak pokazać, że `x² − 2x + 2 > 0`? | `(x − 1)² + 1 > 0` |
