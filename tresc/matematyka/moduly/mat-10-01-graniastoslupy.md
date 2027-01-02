---
id: mat-10-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-10
tytul: Graniastosłupy
wymagania: [X.1, X.3, X.5]
powiazania: [mat-08-02, mat-08-04, mat-08-06, mat-10-02, mat-10-04, mat-07-01]
czas_nauki_min: 60
status: gotowy
---

# Graniastosłupy

**Po co ci to.** Stereometria to na maturze podstawowej zwykle jedno duże zadanie otwarte za **4 pkt** i kilka zamkniętych. Graniastosłupy (prostopadłościan, sześcian, graniastosłup prawidłowy trójkątny i sześciokątny) to najczęstsze bryły. W informatorze CKE jest zadanie o prostopadłościanie: trzeba wskazać **kąt między przekątną a ścianą**, a potem z tangensa i dwóch przekątnych obliczyć **pole powierzchni całkowitej** (4 pkt). Cała trudność to znaleźć odpowiedni **trójkąt prostokątny** w bryle.

**Wymagania.** X.1: rozpoznaje wzajemne położenie prostych w przestrzeni; X.3: rozpoznaje w graniastosłupach kąty między odcinkami i kąty między ścianami, oblicza ich miary; X.5: oblicza objętości i pola powierzchni graniastosłupów, również z trygonometrią.

---

## Część 1. Teoria

### 1.1. Pojęcia

:::teoria
- **Graniastosłup**: dwie przystające, równoległe **podstawy** (wielokąty) i **ściany boczne** będące równoległobokami.
- **Graniastosłup prosty**: krawędzie boczne prostopadłe do podstaw; ściany boczne to prostokąty. Na PP prawie zawsze mamy do czynienia z prostymi.
- **Graniastosłup prawidłowy**: prosty, a podstawa to **wielokąt foremny** (trójkąt równoboczny, kwadrat, sześciokąt foremny).
- **Prostopadłościan**: wszystkie ściany to prostokąty; **sześcian**: wszystkie ściany to kwadraty.
- **Wysokość** `H`: odległość między podstawami (w graniastosłupie prostym = długość krawędzi bocznej).
:::

### 1.2. Objętość i pole

:::wzor{karta=tak}
```wzor
V = Pₚ · H,   P_c = 2Pₚ + P_b
```
:::

:::teoria
**Skąd objętość:** graniastosłup to „stos” `H` warstw grubości `1`, każda o polu podstawy `Pₚ`.

**Pole powierzchni bocznej** graniastosłupa prostego: obwód podstawy razy wysokość (po rozcięciu ściany boczne tworzą prostokąt).

**Prostopadłościan** o krawędziach `a`, `b`, `c`: `V = abc`, `P_c = 2ab + 2bc + 2ac`. **Sześcian** o krawędzi `a`: `V = a³`, `P_c = 6a²`.
:::

### 1.3. Przekątne

:::wzor{karta=tak}
```wzor
d = √(a² + b² + c²)
```
:::

:::teoria
**Skąd:** przekątna podstawy `e = √(a² + b²)` (Pitagoras w podstawie), a przekątna bryły jest przeciwprostokątną trójkąta o przyprostokątnych `e` i `c` (krawędź boczna jest prostopadła do podstawy): `d² = e² + c² = a² + b² + c²`.
:::

### 1.4. Kąty w graniastosłupie

:::teoria
**Kąt między prostą a płaszczyzną** to kąt między tą prostą a jej **rzutem** na płaszczyznę. W praktyce:
- kąt **przekątnej bryły z podstawą**: między przekątną bryły a **przekątną podstawy** wychodzącą z tego samego wierzchołka;
- kąt **przekątnej bryły ze ścianą boczną**: między przekątną a **przekątną tej ściany** wychodzącą z tego samego punktu.

Zawsze szukaj **trójkąta prostokątnego**, w którym ten kąt leży, i użyj trygonometrii ([[mat-07-01]]).
:::

:::pulapka
Kąt między przekątną a podstawą to **nie** kąt między przekątną a krawędzią podstawy. Rzutem przekątnej bryły na podstawę jest **przekątna podstawy**.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-10-01-p01 tytul="Pole prostopadłościanu (informator, zad. 57.2)"}
W prostopadłościanie `ABCDEFGH` (`ABCD` i `EFGH` to podstawy) mamy `tg β = 9 / 7`, gdzie `β = ∡GBC`, przekątną ściany bocznej `|BG| = 2√130` i przekątną bryły `|BH| = 2√194`. Oblicz pole powierzchni całkowitej.

1. Oznacz `|AB| = a`, `|BC| = b`, `|CG| = c`. W trójkącie `BCG`: `tg β = c / b = 9 / 7`, więc `c = 9 / 7 · b`.
2. Pitagoras w `BCG`: `b² + (9 / 7 · b)² = 520`, czyli `130 / 49 · b² = 520`, `b² = 196`, `b = 14`, `c = 18`.
3. Trójkąt `BGH` jest prostokątny (kąt prosty przy `G`): `520 + a² = 776`, `a² = 256`, `a = 16`.
4. `P_c = 2 · 16 · 14 + 2 · 14 · 18 + 2 · 16 · 18 = 448 + 504 + 576 = 1528`.
:::

:::przyklad{id=mat-10-01-p02 tytul="Graniastosłup prawidłowy trójkątny"}
Krawędź podstawy graniastosłupa prawidłowego trójkątnego ma `6`, a wysokość `10`. Oblicz objętość i pole powierzchni całkowitej.

1. `Pₚ = (36√3) / 4 = 9√3`.
2. `V = 9√3 · 10 = 90√3`.
3. `P_b = 3 · 6 · 10 = 180`, `P_c = 2 · 9√3 + 180 = 180 + 18√3`.
:::

:::przyklad{id=mat-10-01-p03 tytul="Kąt przekątnej z podstawą"}
Przekątna sześcianu ma długość `6√3`. Oblicz krawędź i cosinus kąta nachylenia przekątnej do podstawy.

1. `a√3 = 6√3`, `a = 6`.
2. Przekątna podstawy `6√2`; `cos α = (6√2) / (6√3) = √2 / √3 = √6 / 3`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-10-01-z01 typ=abcd pkt=1 trudnosc=1}
Objętość sześcianu o przekątnej ściany `4√2` jest równa

A. `16`  B. `32`  C. `64`  D. `128√2`

:::rozwiazanie
`a√2 = 4√2`, `a = 4`, `V = 64`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-10-01-z02 typ=abcd pkt=1 trudnosc=1}
Przekątna prostopadłościanu o krawędziach `2`, `3`, `6` ma długość

A. `7`  B. `11`  C. `√13`  D. `49`

:::rozwiazanie
`√(4 + 9 + 36) = √49 = 7`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-10-01-z03 typ=abcd pkt=1 trudnosc=2}
Graniastosłup prawidłowy czworokątny ma krawędź podstawy `3` i objętość `72`. Jego wysokość jest równa

A. `4`  B. `6`  C. `8`  D. `24`

:::rozwiazanie
`Pₚ = 9`, `H = 72 / 9 = 8`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-10-01-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań o sześcianie o krawędzi `a`.

1. Pole powierzchni całkowitej jest równe `6a²`.
2. Kąt między przekątną sześcianu a podstawą ma `45°`.

:::rozwiazanie
1. P. 2. F – `tg α = a / (a√2) = √2 / 2`, a `tg 45° = 1`; kąt ma ok. `35°`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-10-01-z05 typ=otwarte pkt=4 trudnosc=3}
Podstawą graniastosłupa prostego jest prostokąt o bokach `6` i `8`. Przekątna graniastosłupa tworzy z płaszczyzną podstawy kąt `60°`. Oblicz objętość i pole powierzchni całkowitej.

:::rozwiazanie
Przekątna podstawy `√(36 + 64) = 10`. `tg 60° = H / 10`, `H = 10√3`. `V = 48 · 10√3 = 480√3`. `P_b = 2 · (6 + 8) · 10√3 = 280√3`, `P_c = 96 + 280√3`.
:::
:::schemat
1 pkt – przekątna podstawy `10` i poprawny trójkąt z kątem `60°`.
2 pkt – `H = 10√3`.
3 pkt – objętość `480√3`.
4 pkt – pole `96 + 280√3`.
:::
:::odpowiedz{poprawna="V = 480√3, P_c = 96 + 280√3"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Objętość graniastosłupa | `Pₚ · H` |
| Pole całkowite | `2Pₚ + P_b` |
| Pole boczne graniastosłupa prostego | obwód podstawy · `H` |
| Przekątna prostopadłościanu | `√(a² + b² + c²)` |
| Przekątna sześcianu | `a√3` |
| Graniastosłup prawidłowy | prosty, podstawa to wielokąt foremny |
| Kąt przekątnej bryły z podstawą | z przekątną podstawy |
| Kąt przekątnej bryły ze ścianą boczną | z przekątną tej ściany |
