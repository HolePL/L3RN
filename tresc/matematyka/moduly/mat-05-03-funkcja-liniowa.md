---
id: mat-05-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-05
tytul: "Funkcja liniowa: współczynniki, wyznaczanie wzoru"
wymagania: [V.5, V.6]
powiazania: [mat-05-01, mat-05-02, mat-04-02, mat-03-01]
czas_nauki_min: 70
status: gotowy
---

# Funkcja liniowa: współczynniki, wyznaczanie wzoru

**Po co ci to.** Funkcja liniowa to najprostsza i najczęstsza funkcja na maturze. Opisuje wszystko, co rośnie lub maleje **równomiernie**: koszt taksówki (opłata stała + stawka za kilometr), stan wody w zbiorniku, temperaturę zmieniającą się o tyle samo co godzinę. Zadania sprawdzają, czy rozumiesz, **co znaczą liczby `a` i `b`** we wzorze, i czy umiesz wyznaczyć wzór z dwóch punktów.

**Wymagania.** V.5: interpretuje współczynniki we wzorze funkcji liniowej. V.6: wyznacza wzór funkcji liniowej na podstawie informacji o jej wykresie lub własnościach.

---

## Część 1. Teoria

### 1.1. Wzór i wykres

:::teoria
**Funkcja liniowa** to funkcja postaci:

```wzor
f(x) = ax + b
```

gdzie `a` i `b` to liczby rzeczywiste. Dziedziną jest `ℝ`, a wykresem **prosta** (stąd nazwa).

- `a` – **współczynnik kierunkowy**,
- `b` – **wyraz wolny**.

Do narysowania prostej wystarczą **dwa punkty**: wylicz `f` dla dwóch dowolnych argumentów (najwygodniej `x = 0` i jakiegoś innego) i poprowadź przez nie prostą.
:::

### 1.2. Co znaczy b

:::teoria
`f(0) = a · 0 + b = b`. Wyraz wolny to **wartość funkcji dla `x = 0`**, czyli wykres przecina oś `y` w punkcie `(0, b)`.

W zadaniu z treścią `b` to zwykle **wartość początkowa** lub **opłata stała**: ile kosztuje taksówka, zanim przejedzie pierwszy kilometr; ile wody jest w zbiorniku na starcie.
:::

### 1.3. Co znaczy a

:::teoria
`a` mówi, **o ile zmienia się wartość funkcji, gdy argument rośnie o 1**.

Dlaczego: `f(x + 1) − f(x) = a(x + 1) + b − (ax + b) = a`.

Z tego wynika wzór na `a`, gdy znasz dwa punkty wykresu `(x₁, y₁)` i `(x₂, y₂)`:

```wzor
a = (y₂ − y₁) / (x₂ − x₁)
```

To „przyrost wartości podzielony przez przyrost argumentu”. Na wykresie: o ile pójdziesz w górę (lub w dół), idąc w prawo o jedną kratkę.

**Znak `a` decyduje o monotoniczności:**

| `a` | Funkcja | Wykres |
|---|---|---|
| `a > 0` | **rosnąca** | prosta wznosi się w prawo |
| `a < 0` | **malejąca** | prosta opada w prawo |
| `a = 0` | **stała** (`f(x) = b`) | prosta pozioma |

Im większa wartość bezwzględna `a`, tym prosta bardziej stroma.

W zadaniu z treścią `a` to **stawka**: koszt jednego kilometra, przyrost wody na minutę, spadek temperatury na godzinę.
:::

:::wzor
```wzor
f(x) = ax + b
```
```wzor
a = (y₂ − y₁) / (x₂ − x₁)
```
```wzor
miejsce zerowe x₀ = −b / a , gdy a ≠ 0
```
:::

### 1.4. Miejsce zerowe

:::teoria
Rozwiązujesz `ax + b = 0` ([[mat-03-01]]). Dla `a ≠ 0`: `x₀ = −b / a`.

- Gdy `a = 0` i `b ≠ 0`: funkcja stała, **brak** miejsc zerowych (prosta pozioma nad lub pod osią).
- Gdy `a = 0` i `b = 0`: `f(x) = 0`, **każda** liczba jest miejscem zerowym.

Przykład: `f(x) = −2x + 6`; `−2x + 6 = 0`, `x = 3`. Wykres przecina oś `x` w `(3, 0)`.
:::

### 1.5. Wzór z dwóch punktów

:::teoria
**Metoda 1 (przez `a`):**
1. Oblicz `a = (y₂ − y₁) / (x₂ − x₁)`.
2. Wstaw jeden punkt do `y = ax + b` i wylicz `b`.

**Metoda 2 (układ równań, [[mat-04-01]]):** wstaw oba punkty do `y = ax + b`, dostaniesz dwa równania z niewiadomymi `a` i `b`.

Obie dają ten sam wynik. Metoda 1 jest zwykle szybsza.
:::

### 1.6. Proste równoległe

:::teoria
Dwie proste `y = a₁x + b₁` i `y = a₂x + b₂` są **równoległe**, gdy mają **ten sam współczynnik kierunkowy**: `a₁ = a₂` (zob. [[mat-04-02]]). Przesunięcie wykresu w pionie ([[mat-05-02]]) zmienia tylko `b`, więc daje prostą równoległą.

(Warunek prostopadłości `a₁ · a₂ = −1` poznasz w geometrii analitycznej.)
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-05-03-p01 tytul="Wzór z dwóch punktów"}
**Polecenie.** Wyznacz wzór funkcji liniowej, której wykres przechodzi przez punkty `A = (1, 5)` i `B = (4, −1)`.

1. `a = (−1 − 5) / (4 − 1) = −6 / 3 = −2`.
2. Wstawiamy `A`: `5 = −2 · 1 + b`, więc `b = 7`.
3. `f(x) = −2x + 7`.
4. Sprawdzenie `B`: `−2 · 4 + 7 = −1` ✓.
:::

:::przyklad{id=mat-05-03-p02 tytul="Interpretacja współczynników w zadaniu z treścią"}
**Polecenie.** Koszt przejazdu taksówką w zł opisuje funkcja `K(x) = 2,5x + 9`, gdzie `x` to liczba przejechanych kilometrów. Zinterpretuj liczby `2,5` i `9`. Ile kosztuje przejazd 12 km?

- `9` (wyraz wolny) to **opłata początkowa**: tyle płacisz za samo wejście do taksówki (`x = 0`).
- `2,5` (współczynnik kierunkowy) to **stawka za kilometr**: każdy kilometr podnosi koszt o 2,50 zł.
- `K(12) = 2,5 · 12 + 9 = 39` zł.
:::

:::przyklad{id=mat-05-03-p03 tytul="Prosta równoległa przez punkt"}
**Polecenie.** Wyznacz wzór funkcji liniowej, której wykres jest równoległy do prostej `y = 3x − 2` i przechodzi przez punkt `P = (2, 1)`.

1. Równoległa: ten sam `a = 3`. Szukamy `y = 3x + b`.
2. Punkt `P`: `1 = 3 · 2 + b`, `b = −5`.
3. `y = 3x − 5`.
:::

:::przyklad{id=mat-05-03-p04 tytul="Parametr i monotoniczność"}
**Polecenie.** Dla jakich wartości `m` funkcja `f(x) = (2m − 6)x + 1` jest malejąca?

Malejąca, gdy `a < 0`: `2m − 6 < 0`, `m < 3`.
:::

:::przyklad{id=mat-05-03-p05 tytul="Wzór z opisu sytuacji"}
**Polecenie.** W zbiorniku jest 500 litrów wody. Co minutę wypływa z niego 20 litrów. Zapisz wzór funkcji `V(t)` opisującej objętość wody po `t` minutach i podaj dziedzinę w tej sytuacji.

- Wartość początkowa `b = 500`, stawka `a = −20` (ubywa).
- `V(t) = −20t + 500`.
- Woda kończy się, gdy `V(t) = 0`: `t = 25`. Dziedzina: `t ∈ ⟨0, 25⟩`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Odczyt `a` z wykresu.** Znajdź dwa punkty kratowe na prostej. Policz, o ile kratek idziesz w prawo i o ile w górę (albo w dół). `a` = góra / prawo (z minusem, gdy w dół).
:::

:::pulapka
**Kolejność w ułamku.** W `a = (y₂ − y₁) / (x₂ − x₁)` w liczniku są **`y`**, w mianowniku **`x`**, i oba w tej samej kolejności punktów. Zamiana licznika z mianownikiem to najczęstszy błąd.
:::

:::pulapka
**`b` to nie miejsce zerowe.** `b` mówi, gdzie prosta przecina oś `y`. Miejsce zerowe (przecięcie z osią `x`) to `−b / a`.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-05-03-z01 typ=abcd pkt=1 trudnosc=1}
Funkcja liniowa `f(x) = −3x + 4`

A. jest rosnąca i jej wykres przecina oś `y` w punkcie `(0, 4)`.
B. jest malejąca i jej wykres przecina oś `y` w punkcie `(0, 4)`.
C. jest malejąca i jej wykres przecina oś `y` w punkcie `(0, −3)`.
D. jest rosnąca i jej wykres przecina oś `y` w punkcie `(0, −3)`.

:::rozwiazanie
`a = −3 < 0`: malejąca. `b = 4`: punkt `(0, 4)`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-03-z02 typ=abcd pkt=1 trudnosc=1}
Miejscem zerowym funkcji `f(x) = 2x − 8` jest

A. `−8`  B. `−4`  C. `4`  D. `8`

:::rozwiazanie
`2x − 8 = 0`, `x = 4`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-05-03-z03 typ=abcd pkt=1 trudnosc=2}
Wykres funkcji liniowej przechodzi przez punkty `(−1, 3)` i `(2, 9)`. Współczynnik kierunkowy tej funkcji jest równy

A. `2`  B. `−2`  C. `1 / 2`  D. `6`

:::rozwiazanie
`a = (9 − 3) / (2 − (−1)) = 6 / 3 = 2`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-03-z04 typ=abcd pkt=1 trudnosc=2}
Funkcja `f(x) = (m + 2)x − 5` jest stała dla

A. `m = 2`  B. `m = −2`  C. `m = 5`  D. `m = 0`

:::rozwiazanie
Stała, gdy `a = 0`: `m + 2 = 0`, `m = −2`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-03-z05 typ=abcd pkt=1 trudnosc=2}
Prosta równoległa do prostej `y = −x + 3`, przechodząca przez punkt `(4, 0)`, ma równanie

A. `y = −x + 4`  B. `y = x − 4`  C. `y = −x − 4`  D. `y = x + 4`

:::rozwiazanie
`a = −1`; `0 = −4 + b`, `b = 4`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-03-z06 typ=krotka pkt=1 trudnosc=2}
Abonament telefoniczny kosztuje 30 zł miesięcznie i dodatkowo 0,20 zł za każdy SMS ponad pakiet. Pan Adam zapłacił w danym miesiącu 47 zł. Ile SMS-ów ponad pakiet wysłał?

:::rozwiazanie
`0,2x + 30 = 47`, `0,2x = 17`, `x = 85`.
:::
:::odpowiedz{poprawna="85"}
:::
::::

::::zadanie{id=mat-05-03-z07 typ=otwarte pkt=3 trudnosc=3}
Wykres funkcji liniowej `f` przechodzi przez punkty `A = (−2, 7)` i `B = (3, −3)`. Wyznacz wzór funkcji `f`, jej miejsce zerowe oraz zbiór argumentów, dla których `f(x) > 0`.

:::wskazowka
Najpierw `a` ze wzoru, potem `b` z jednego punktu. Funkcja malejąca jest dodatnia na lewo od miejsca zerowego.
:::
:::rozwiazanie
1. `a = (−3 − 7) / (3 − (−2)) = −10 / 5 = −2`.
2. `7 = −2 · (−2) + b`, `b = 3`. `f(x) = −2x + 3`.
3. `−2x + 3 = 0`, `x = 3 / 2`.
4. `−2x + 3 > 0`, `−2x > −3`, `x < 3 / 2`. Zbiór: `(−∞, 3 / 2)`.
:::
:::odpowiedz{poprawna="f(x) = −2x + 3; x₀ = 3/2; (−∞, 3/2)"}
:::
:::schemat
- 1 pkt: poprawny wzór funkcji.
- 2 pkt: poprawne miejsce zerowe.
- 3 pkt: poprawny zbiór, dla którego `f(x) > 0`.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Wzór funkcji liniowej | `f(x) = ax + b` |
| Co oznacza `b`? | wartość dla `x = 0`; przecięcie z osią `y` w `(0, b)`; wartość początkowa |
| Co oznacza `a`? | zmiana wartości przy wzroście argumentu o 1; stawka |
| `a` z dwóch punktów | `(y₂ − y₁) / (x₂ − x₁)` |
| `a > 0` / `a < 0` / `a = 0` | rosnąca / malejąca / stała |
| Miejsce zerowe (`a ≠ 0`) | `−b / a` |
| Proste równoległe | ten sam współczynnik `a` |
