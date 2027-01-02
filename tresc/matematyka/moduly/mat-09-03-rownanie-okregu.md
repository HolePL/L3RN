---
id: mat-09-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-09
tytul: Równanie okręgu
wymagania: [IX.4]
powiazania: [mat-09-02, mat-09-04, mat-08-05]
czas_nauki_min: 40
status: gotowy
---

# Równanie okręgu

**Po co ci to.** Na maturze podstawowej równanie okręgu to zwykle jedno zadanie zamknięte: odczytaj **środek i promień**, napisz równanie okręgu o danym środku przechodzącego przez punkt albo sprawdź, czy punkt leży na okręgu. W informatorze CKE jest dokładnie takie zadanie (środek i promień z równania). Wystarczy dobrze zrozumieć jeden wzór i uważać na znaki.

**Wymagania.** IX.4: posługuje się równaniem okręgu `(x − a)² + (y − b)² = r²`.

---

## Część 1. Teoria

### 1.1. Równanie okręgu

:::wzor{karta=tak}
```wzor
(x − a)² + (y − b)² = r²
```
:::

:::teoria
To okrąg o **środku `S = (a, b)`** i **promieniu `r`**.

**Skąd:** punkt `P = (x, y)` leży na okręgu, gdy jego odległość od środka jest równa `r`. Ze wzoru na długość odcinka ([[mat-09-02]]): `√((x − a)² + (y − b)²) = r`. Podnosimy obie strony do kwadratu i dostajemy równanie okręgu.
:::

:::pulapka
**Znaki się odwracają.** W równaniu są **minusy**, więc:
- `(x − 2)² + (y + 3)² = 16` to środek `(2, −3)`, bo `y + 3 = y − (−3)`;
- `x² + (y − 1)² = 9` to środek `(0, 1)`.

**Po prawej stronie jest `r²`, nie `r`**: dla `= 16` promień to `4`, a nie `16`. Dla `= 8` promień to `√8 = 2√2`.
:::

### 1.2. Punkt a okrąg

:::teoria
Podstaw współrzędne punktu do lewej strony i porównaj z `r²`:
- **równa** `r²`: punkt leży **na** okręgu;
- **mniejsza**: punkt leży **wewnątrz** koła;
- **większa**: punkt leży **na zewnątrz**.
:::

### 1.3. Okrąg styczny do osi

:::teoria
- Okrąg o środku `(a, b)` jest **styczny do osi `Ox`**, gdy `r` równa się odległości środka od tej osi: `r = |b|`.
- **Styczny do osi `Oy`**, gdy `r = |a|`.

Przykład: okrąg o środku `(3, −5)` styczny do `Ox` ma `r = 5`: `(x − 3)² + (y + 5)² = 25`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-09-03-p01 tytul="Środek i promień (informator, zad. 51)"}
Okrąg ma równanie `(x − 2)² + (y + 3)² = 16`. Podaj środek i promień.

Środek `S = (2, −3)` (znaki odwrócone), promień `r = √16 = 4`.
:::

:::przyklad{id=mat-09-03-p02 tytul="Okrąg przez punkt"}
Napisz równanie okręgu o środku `S = (−1, 4)` przechodzącego przez `P = (2, 0)`.

1. `r = |SP| = √(3² + (−4)²) = 5`.
2. `(x + 1)² + (y − 4)² = 25`.
:::

:::przyklad{id=mat-09-03-p03 tytul="Okrąg o danej średnicy"}
Odcinek `AB`, gdzie `A = (−2, 1)` i `B = (4, 9)`, jest średnicą okręgu. Napisz jego równanie.

1. Środek = środek `AB`: `S = (1, 5)`.
2. `r = |AB| / 2`: `|AB| = √(36 + 64) = 10`, więc `r = 5`.
3. `(x − 1)² + (y − 5)² = 25`.
:::

:::przyklad{id=mat-09-03-p04 tytul="Czy punkt leży na okręgu?"}
Czy punkt `(4, 1)` leży na okręgu `(x − 1)² + (y + 3)² = 25`?

`(4 − 1)² + (1 + 3)² = 9 + 16 = 25`. Tak, leży na okręgu.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-09-03-z01 typ=abcd pkt=1 trudnosc=1}
Środkiem okręgu `(x + 5)² + (y − 2)² = 7` jest punkt

A. `(5, −2)`  B. `(−5, 2)`  C. `(5, 2)`  D. `(−5, −2)`

:::rozwiazanie
Znaki odwrócone: `(−5, 2)`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-09-03-z02 typ=abcd pkt=1 trudnosc=1}
Promień okręgu `x² + (y − 3)² = 12` jest równy

A. `12`  B. `6`  C. `2√3`  D. `3`

:::rozwiazanie
`r = √12 = 2√3`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-09-03-z03 typ=abcd pkt=1 trudnosc=2}
Okrąg o środku `(−4, 2)` jest styczny do osi `Oy`. Jego równanie to

A. `(x + 4)² + (y − 2)² = 4`  B. `(x − 4)² + (y + 2)² = 16`  C. `(x + 4)² + (y − 2)² = 16`  D. `(x + 4)² + (y − 2)² = 2`

:::rozwiazanie
Styczny do `Oy`: `r = |−4| = 4`, `r² = 16`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-09-03-z04 typ=pf pkt=1 trudnosc=2}
Dany jest okrąg `(x − 3)² + y² = 9`. Oceń prawdziwość zdań.

1. Okrąg przechodzi przez początek układu współrzędnych.
2. Punkt `(3, 4)` leży wewnątrz koła ograniczonego tym okręgiem.

:::rozwiazanie
1. P – `9 + 0 = 9`. 2. F – `0 + 16 = 16 > 9`, punkt leży na zewnątrz.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-09-03-z05 typ=otwarte pkt=2 trudnosc=2}
Punkty `A = (1, −2)` i `B = (7, 6)` są końcami średnicy okręgu. Wyznacz równanie tego okręgu i sprawdź, czy punkt `C = (8, −1)` do niego należy.

:::rozwiazanie
`S = (4, 2)`, `|AB| = √(36 + 64) = 10`, `r = 5`. Równanie: `(x − 4)² + (y − 2)² = 25`. Dla `C`: `16 + 9 = 25`, więc `C` leży na okręgu.
:::
:::schemat
1 pkt – środek i promień albo równanie okręgu.
2 pkt – równanie i poprawne sprawdzenie punktu `C`.
:::
:::odpowiedz{poprawna="(x − 4)² + (y − 2)² = 25, C należy"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Równanie okręgu | `(x − a)² + (y − b)² = r²` |
| Środek okręgu `(x + 1)² + (y − 7)² = 4` | `(−1, 7)` |
| Promień, gdy po prawej jest `20` | `√20 = 2√5` |
| Skąd równanie okręgu? | ze wzoru na odległość punktów |
| Punkt wewnątrz koła | lewa strona < `r²` |
| Okrąg styczny do osi `Ox` | promień = odległość środka od osi `Ox` (wartość bezwzględna `b`) |
| Środek okręgu o średnicy `AB` | środek odcinka `AB` |
