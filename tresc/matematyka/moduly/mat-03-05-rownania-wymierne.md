---
id: mat-03-05
przedmiot: matematyka
poziom: podstawowy
dzial: mat-03
tytul: "Proste równania wymierne: przekształcanie do równania liniowego lub kwadratowego"
wymagania: [III.1]
powiazania: [mat-02-03, mat-03-01, mat-03-02, mat-03-04]
czas_nauki_min: 55
status: gotowy
---

# Proste równania wymierne

**Po co ci to.** Równanie wymierne to równanie, w którym niewiadoma stoi **w mianowniku**, np. `5 / (x + 1) = (x + 3) / (2x − 1)`. Informator CKE podaje dokładnie taki przykład przy wymaganiu III.1 (przekształcanie równań w sposób równoważny). Na maturze podstawowej takie równanie sprowadza się zawsze do **liniowego** ([[mat-03-01]]) albo **kwadratowego** ([[mat-03-02]]). Cała trudność polega na jednym: **nie wolno dzielić przez zero**, więc trzeba pilnować dziedziny.

**Wymaganie.** III.1: przekształca równania i nierówności w sposób równoważny (z przykładem równania wymiernego). Podstawy wyrażeń wymiernych: [[mat-02-03]].

---

## Część 1. Teoria

### 1.1. Dziedzina: zawsze najpierw

:::teoria
Ułamek ma sens tylko wtedy, gdy jego **mianownik jest różny od zera**. Dlatego przed rozwiązywaniem wypisz, jakich liczb `x` **nie wolno** wstawić. To jest **dziedzina** równania.

Dla `5 / (x + 1) = (x + 3) / (2x − 1)`:
- `x + 1 ≠ 0`, czyli `x ≠ −1`,
- `2x − 1 ≠ 0`, czyli `x ≠ 1 / 2`.

Dziedzina: wszystkie liczby rzeczywiste oprócz `−1` oraz `1 / 2`.

**Dlaczego to takie ważne.** Gdy w kolejnych krokach mnożysz obie strony przez mianownik, możesz „wyprodukować” rozwiązanie, które w wyjściowym równaniu daje dzielenie przez zero. Takie rozwiązanie trzeba **odrzucić**. Bez wypisanej dziedziny nie wiesz, co odrzucić.
:::

### 1.2. Mnożenie na krzyż (proporcja)

:::wzor
```wzor
A / B = C / D   ⇔   A · D = B · C     (gdy B ≠ 0 oraz D ≠ 0)
```
:::

:::teoria
**Skąd ta reguła.** Mnożymy obie strony równania przez `B · D` (to wolno, bo w dziedzinie `B · D ≠ 0`). Po lewej skraca się `B`, po prawej `D`:

```wzor
(A / B) · B · D = (C / D) · B · D   ⇔   A · D = C · B
```

Z równania z ułamkami robi się równanie bez ułamków, zwykle liniowe albo kwadratowe.
:::

### 1.3. Ułamek równy zeru

:::teoria
```wzor
A / B = 0   ⇔   A = 0   oraz   B ≠ 0
```

Ułamek jest zerem tylko wtedy, gdy zerem jest **licznik** (a mianownik nie). Przykład: `(x² − 4) / (x − 2) = 0`. Licznik zeruje się dla `x = 2` lub `x = −2`, ale `x = 2` zeruje też mianownik i nie należy do dziedziny. Jedyne rozwiązanie: `x = −2`.
:::

### 1.4. Schemat rozwiązywania

:::teoria
1. **Dziedzina:** wypisz, które `x` zerują mianowniki.
2. **Pozbądź się ułamków:** pomnóż na krzyż albo pomnóż obie strony przez wspólny mianownik.
3. **Rozwiąż** otrzymane równanie liniowe lub kwadratowe.
4. **Sprawdź z dziedziną:** odrzuć rozwiązania, które do niej nie należą.
5. **Odpowiedź.**
:::

:::pulapka
- **Mnożenie przez wyrażenie z `x`** jest bezpieczne tylko w dziedzinie. Krok 4 jest obowiązkowy; bez niego zadanie otwarte zwykle traci punkt.
- **Nie skracaj „przez” sumy.** W `(x + 3) / (x + 1)` nie da się skrócić `x`. Skracać można tylko **czynniki** (to, co jest mnożone), np. `(x(x + 3)) / x = x + 3` dla `x ≠ 0`.
- **Nawiasy przy mnożeniu.** `5(2x − 1) = 10x − 5`, a nie `10x − 1`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-03-05-p01 tytul="Równanie z informatora"}
Rozwiąż `5 / (x + 1) = (x + 3) / (2x − 1)`.

1. Dziedzina: `x ≠ −1` oraz `x ≠ 1 / 2`.
2. Na krzyż: `5(2x − 1) = (x + 3)(x + 1)`.
3. Wymnażamy: `10x − 5 = x² + 4x + 3`.
4. Porządkujemy: `x² − 6x + 8 = 0`, czyli `(x − 2)(x − 4) = 0`.
5. `x = 2` lub `x = 4`. Obie liczby należą do dziedziny.

**Odpowiedź:** `x = 2` lub `x = 4`. Sprawdzenie dla `x = 2`: `5 / 3` oraz `5 / 3`. Zgadza się.
:::

:::przyklad{id=mat-03-05-p02 tytul="Prowadzi do równania liniowego"}
Rozwiąż `(x + 1) / (x − 3) = 2`.

1. Dziedzina: `x ≠ 3`.
2. Mnożymy obie strony przez `(x − 3)`: `x + 1 = 2(x − 3)`.
3. `x + 1 = 2x − 6`, więc `x = 7`.
4. `7 ≠ 3`, należy do dziedziny.

**Odpowiedź:** `x = 7`.
:::

:::przyklad{id=mat-03-05-p03 tytul="Rozwiązanie spoza dziedziny"}
Rozwiąż `(x² − 9) / (x + 3) = 0`.

1. Dziedzina: `x ≠ −3`.
2. Licznik równy zero: `x² − 9 = 0`, czyli `x = 3` lub `x = −3`.
3. `−3` nie należy do dziedziny.

**Odpowiedź:** `x = 3`.
:::

:::przyklad{id=mat-03-05-p04 tytul="Niewiadoma w mianowniku po jednej stronie"}
Rozwiąż `3 / x = x − 2`.

1. Dziedzina: `x ≠ 0`.
2. Mnożymy przez `x`: `3 = x² − 2x`, czyli `x² − 2x − 3 = 0`.
3. `(x − 3)(x + 1) = 0`, więc `x = 3` lub `x = −1`. Oba w dziedzinie.

**Odpowiedź:** `x = 3` lub `x = −1`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-03-05-z01 typ=abcd pkt=1 trudnosc=1}
Równanie `(x − 4) / (x + 2) = 0` ma

A. rozwiązanie `x = 4`.  B. rozwiązanie `x = −2`.  C. dwa rozwiązania: `4` oraz `−2`.  D. nie ma rozwiązań.

:::rozwiazanie
Licznik równy zero dla `x = 4`; mianownik wtedy jest równy `6 ≠ 0`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-03-05-z02 typ=abcd pkt=1 trudnosc=2}
Równanie `(x² − 1) / (x − 1) = 0` ma

A. dwa rozwiązania.  B. dokładnie jedno rozwiązanie: `x = −1`.  C. dokładnie jedno rozwiązanie: `x = 1`.  D. nie ma rozwiązań.

:::rozwiazanie
Licznik zeruje się dla `1` oraz `−1`, ale `x = 1` zeruje mianownik. Zostaje `x = −1`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-03-05-z03 typ=abcd pkt=1 trudnosc=2}
Rozwiązaniem równania `4 / (x − 1) = 2 / (x + 2)` jest liczba

A. `−5`  B. `5`  C. `−1`  D. `3`

:::rozwiazanie
Dziedzina: `x ≠ 1` oraz `x ≠ −2`. Na krzyż: `4(x + 2) = 2(x − 1)`, `4x + 8 = 2x − 2`, `2x = −10`, `x = −5`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-03-05-z04 typ=otwarte pkt=2 trudnosc=2}
Rozwiąż równanie `(2x + 1) / (x − 2) = (x + 5) / 2`.

:::wskazowka
Dziedzina, potem mnożenie na krzyż. Wyjdzie równanie kwadratowe.
:::
:::rozwiazanie
Dziedzina: `x ≠ 2`.
`2(2x + 1) = (x + 5)(x − 2)`, `4x + 2 = x² + 3x − 10`, `x² − x − 12 = 0`, `(x − 4)(x + 3) = 0`.
`x = 4` lub `x = −3`; oba w dziedzinie.
:::
:::schemat
1 pkt – poprawne równanie kwadratowe bez ułamków (z dziedziną).
2 pkt – oba rozwiązania z uwzględnieniem dziedziny.
:::
:::odpowiedz{poprawna="x = 4 lub x = −3"}
:::
::::

::::zadanie{id=mat-03-05-z05 typ=otwarte pkt=2 trudnosc=3}
Rozwiąż równanie `(x² + 2x) / (x + 2) = 3`.

:::wskazowka
Zanim zaczniesz mnożyć, rozłóż licznik na czynniki.
:::
:::rozwiazanie
Dziedzina: `x ≠ −2`. Licznik: `x(x + 2)`. Dla `x ≠ −2` ułamek jest równy `x`, więc `x = 3`. `3` należy do dziedziny.
(Mnożąc na krzyż: `x² + 2x = 3x + 6`, `x² − x − 6 = 0`, `x = 3` lub `x = −2`; `−2` odrzucamy.)
:::
:::schemat
1 pkt – dziedzina i równanie bez ułamka.
2 pkt – rozwiązanie `x = 3` z odrzuceniem `−2`.
:::
:::odpowiedz{poprawna="x = 3"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Pierwszy krok w równaniu wymiernym | dziedzina: mianowniki różne od zera |
| `A / B = C / D` | `A · D = B · C` (w dziedzinie) |
| Kiedy ułamek jest równy zero? | licznik `= 0`, mianownik `≠ 0` |
| Ostatni krok | sprawdzić rozwiązania z dziedziną |
| Co wolno skracać? | czynniki, nie składniki sumy |
| `(x² − 9) / (x + 3) = 0` | `x = 3` |
