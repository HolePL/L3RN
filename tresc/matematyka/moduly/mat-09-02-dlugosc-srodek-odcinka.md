---
id: mat-09-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-09
tytul: Długość i środek odcinka
wymagania: [IX.3]
powiazania: [mat-09-01, mat-09-03, mat-08-02]
czas_nauki_min: 40
status: gotowy
---

# Długość i środek odcinka

**Po co ci to.** Dwa najprostsze i najczęściej używane wzory geometrii analitycznej. **Środek odcinka** pojawia się w prawie każdym arkuszu (np. środek przekątnej równoległoboku, środek średnicy okręgu), a **długość odcinka** pozwala obliczyć boki, obwód, promień okręgu i sprawdzić, czy trójkąt jest prostokątny lub równoramienny.

**Wymagania.** IX.3: oblicza odległość dwóch punktów w układzie współrzędnych; wyznaczanie współrzędnych środka odcinka (IX).

---

## Część 1. Teoria

### 1.1. Środek odcinka

:::wzor{karta=tak}
```wzor
S = ((x_A + x_B) / 2, (y_A + y_B) / 2)
```
:::

:::teoria
Współrzędne środka to **średnie** współrzędnych końców. **Dlaczego:** na osi liczbowej środek między `2` i `8` to `5 = (2 + 8) / 2`; w układzie współrzędnych robimy to osobno dla `x` i dla `y`.

**Odwrotnie (gdy znamy środek i jeden koniec):** `x_B = 2x_S − x_A`, `y_B = 2y_S − y_A`. Przydaje się, gdy `S` to środek przekątnej, a szukamy przeciwległego wierzchołka.
:::

### 1.2. Długość odcinka

:::wzor{karta=tak}
```wzor
|AB| = √((x_B − x_A)² + (y_B − y_A)²)
```
:::

:::teoria
**Skąd:** narysuj trójkąt prostokątny o przeciwprostokątnej `AB` i przyprostokątnych równoległych do osi. Przyprostokątne mają długości `|x_B − x_A|` i `|y_B − y_A|`, więc wzór to po prostu **twierdzenie Pitagorasa** ([[mat-08-02]]).

**Kolejność punktów nie ma znaczenia**, bo różnice podnosimy do kwadratu.
:::

:::pulapka
- Pamiętaj o **pierwiastku** na końcu. Częsty błąd to podanie `|AB|²` zamiast `|AB|`.
- Uważaj na minusy: `(−1 − 3)² = (−4)² = 16`.
:::

### 1.3. Zastosowania

:::teoria
- **Obwód wielokąta**: suma długości boków.
- **Rodzaj trójkąta**: porównaj długości boków (równoramienny?) albo kwadraty boków (prostokątny? twierdzenie odwrotne do Pitagorasa).
- **Promień okręgu**: odległość środka od punktu okręgu ([[mat-09-03]]).
- **Środek okręgu opisanego na trójkącie prostokątnym**: środek przeciwprostokątnej ([[mat-08-05]]).
- **Równoległobok**: przekątne mają wspólny środek.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-09-02-p01 tytul="Środek i długość"}
`A = (−3, 2)`, `B = (5, −4)`. Oblicz współrzędne środka i długość odcinka `AB`.

1. `S = ((−3 + 5) / 2, (2 − 4) / 2) = (1, −1)`.
2. `|AB| = √(8² + (−6)²) = √100 = 10`.
:::

:::przyklad{id=mat-09-02-p02 tytul="Brakujący koniec odcinka"}
Punkt `S = (2, 5)` jest środkiem odcinka `AB`, a `A = (−1, 3)`. Wyznacz `B`.

`x_B = 2 · 2 − (−1) = 5`, `y_B = 2 · 5 − 3 = 7`. `B = (5, 7)`.
:::

:::przyklad{id=mat-09-02-p03 tytul="Czy trójkąt jest prostokątny?"}
`A = (0, 0)`, `B = (4, 2)`, `C = (1, 8)`. Sprawdź, czy trójkąt `ABC` jest prostokątny.

1. `|AB|² = 16 + 4 = 20`, `|BC|² = 9 + 36 = 45`, `|AC|² = 1 + 64 = 65`.
2. `20 + 45 = 65`, więc z twierdzenia odwrotnego do Pitagorasa kąt przy `B` jest prosty.
:::

:::przyklad{id=mat-09-02-p04 tytul="Czwarty wierzchołek równoległoboku"}
`A = (1, 1)`, `B = (6, 2)`, `C = (8, 6)` to kolejne wierzchołki równoległoboku `ABCD`. Wyznacz `D`.

1. Środek przekątnej `AC`: `S = (9 / 2, 7 / 2)`.
2. `S` jest też środkiem `BD`: `x_D = 9 − 6 = 3`, `y_D = 7 − 2 = 5`. `D = (3, 5)`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-09-02-z01 typ=abcd pkt=1 trudnosc=1}
Środkiem odcinka o końcach `(−4, 6)` i `(2, −2)` jest punkt

A. `(−1, 2)`  B. `(−2, 4)`  C. `(3, −4)`  D. `(−1, 4)`

:::rozwiazanie
`((−4 + 2) / 2, (6 − 2) / 2) = (−1, 2)`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-09-02-z02 typ=abcd pkt=1 trudnosc=1}
Długość odcinka o końcach `(1, −2)` i `(4, 2)` jest równa

A. `3`  B. `4`  C. `5`  D. `7`

:::rozwiazanie
`√(9 + 16) = 5`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-09-02-z03 typ=abcd pkt=1 trudnosc=2}
Punkty `A = (2, 3)` i `B = (m, 7)` są odległe o `5`. Liczba `m` może być równa

A. `−3`  B. `3`  C. `5`  D. `7`

:::rozwiazanie
`(m − 2)² + 16 = 25`, `(m − 2)² = 9`, więc `m = 5` lub `m = −1`. Wśród odpowiedzi jest tylko `5`. Pamiętaj, że takie równanie ma zwykle **dwa** rozwiązania.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-09-02-z04 typ=pf pkt=1 trudnosc=2}
Dane są punkty `A = (−2, 0)`, `B = (2, 0)`, `C = (0, 2√3)`. Oceń prawdziwość zdań.

1. Trójkąt `ABC` jest równoboczny.
2. Środek odcinka `AC` ma współrzędne `(−1, √3)`.

:::rozwiazanie
`|AB| = 4`, `|AC| = √(4 + 12) = 4`, `|BC| = 4`: P. Środek `AC`: `((−2 + 0) / 2, (0 + 2√3) / 2) = (−1, √3)`: P.
:::
:::odpowiedz{poprawna="P, P"}
:::
::::

::::zadanie{id=mat-09-02-z05 typ=otwarte pkt=2 trudnosc=2}
Punkty `A = (−1, 2)` i `C = (5, 6)` są przeciwległymi wierzchołkami kwadratu `ABCD`. Oblicz pole kwadratu i współrzędne środka okręgu opisanego na nim.

:::rozwiazanie
Przekątna `|AC| = √(36 + 16) = √52`. Pole kwadratu z przekątnej: `d² / 2 = 52 / 2 = 26`. Środek okręgu opisanego to środek przekątnej: `(2, 4)`.
:::
:::schemat
1 pkt – długość przekątnej lub środek `(2, 4)`.
2 pkt – pole `26` i środek `(2, 4)`.
:::
:::odpowiedz{poprawna="P = 26, środek (2, 4)"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Środek odcinka | średnie współrzędnych końców |
| Koniec odcinka ze środka | `x_B = 2x_S − x_A` |
| Długość odcinka | `√((x_B − x_A)² + (y_B − y_A)²)` |
| Skąd wzór na długość? | z twierdzenia Pitagorasa |
| Przekątne równoległoboku | mają wspólny środek |
| Środek okręgu opisanego na kwadracie | środek przekątnej |
