---
id: mat-09-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-09
tytul: Symetrie względem osi i początku układu
wymagania: [IX.5]
powiazania: [mat-09-01, mat-09-03, mat-05-02]
czas_nauki_min: 35
status: gotowy
---

# Symetrie względem osi i początku układu

**Po co ci to.** Symetrie w układzie współrzędnych to szybkie zadania zamknięte: obraz punktu, odcinka, prostej lub okręgu w symetrii względem osi `Ox`, `Oy` albo początku układu. W informatorze CKE jest zadanie o prostej przechodzącej przez obrazy dwóch punktów w symetrii środkowej. Wystarczą trzy reguły zmiany znaków.

**Wymagania.** IX.5: wyznacza obrazy okręgów i wielokątów w symetriach osiowych względem osi układu współrzędnych oraz w symetrii środkowej o środku w początku układu.

---

## Część 1. Teoria

### 1.1. Trzy reguły

:::wzor
```wzor
Ox: (x, y) → (x, −y),   Oy: (x, y) → (−x, y),   O: (x, y) → (−x, −y)
```
:::

:::teoria
| Symetria | Co się zmienia | Dlaczego |
|---|---|---|
| względem osi **`Ox`** | znak **`y`** | punkt „przeskakuje” przez poziomą oś: odległość od `Ox` ta sama, po drugiej stronie |
| względem osi **`Oy`** | znak **`x`** | punkt przeskakuje przez pionową oś |
| względem **początku `O`** | **oba** znaki | to złożenie obu symetrii osiowych (obrót o `180°`) |

Przykład: `P = (3, −2)`. Obrazy: w `Ox`: `(3, 2)`; w `Oy`: `(−3, −2)`; w `O`: `(−3, 2)`.
:::

### 1.2. Obrazy figur

:::teoria
Symetria **nie zmienia kształtu ani rozmiaru** figury (jest izometrią): długości, kąty, pola zostają takie same.
- **Wielokąt**: wyznacz obrazy wszystkich wierzchołków.
- **Okrąg**: wyznacz obraz **środka**; promień się nie zmienia ([[mat-09-03]]).
- **Prosta**: wyznacz obrazy dwóch jej punktów albo zamień w równaniu `y` na `−y` (symetria względem `Ox`), `x` na `−x` (względem `Oy`) lub oba (względem `O`).
:::

:::sztuczka
**Współczynnik kierunkowy prostej:**
- symetria względem `O` **nie zmienia** `a` (prosta obraca się o `180°`, więc ma ten sam kierunek);
- symetria względem `Ox` albo `Oy` zmienia `a` na **`−a`**.

Przykład: `y = 2x + 3` w symetrii względem `O`: `−y = −2x + 3`, czyli `y = 2x − 3`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-09-04-p01 tytul="Prosta przez obrazy punktów (informator, zad. 52)"}
`A = (1, 2)`, `B = (3, 7)`. Punkty `A_O` i `B_O` to ich obrazy w symetrii względem początku układu. Oblicz współczynnik kierunkowy prostej `A_O B_O`.

1. `A_O = (−1, −2)`, `B_O = (−3, −7)`.
2. `a = (−7 + 2) / (−3 + 1) = (−5) / (−2) = 5 / 2`.
3. Zgodnie ze sztuczką: prosta `AB` też ma `a = 5 / 2`, symetria środkowa go nie zmienia.
:::

:::przyklad{id=mat-09-04-p02 tytul="Obraz okręgu"}
Wyznacz obraz okręgu `(x − 2)² + (y + 1)² = 9` w symetrii względem osi `Oy`.

1. Środek `(2, −1)` przechodzi na `(−2, −1)`; promień `3` bez zmian.
2. `(x + 2)² + (y + 1)² = 9`.
:::

:::przyklad{id=mat-09-04-p03 tytul="Obraz prostej"}
Wyznacz obraz prostej `y = −x + 4` w symetrii względem osi `Ox`.

Zamień `y` na `−y`: `−y = −x + 4`, czyli `y = x − 4`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-09-04-z01 typ=abcd pkt=1 trudnosc=1}
Obrazem punktu `(−4, 5)` w symetrii względem osi `Ox` jest punkt

A. `(4, 5)`  B. `(−4, −5)`  C. `(4, −5)`  D. `(5, −4)`

:::rozwiazanie
Zmienia się znak `y`: `(−4, −5)`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-09-04-z02 typ=abcd pkt=1 trudnosc=1}
Obrazem punktu `(2, −7)` w symetrii względem początku układu jest

A. `(−2, 7)`  B. `(2, 7)`  C. `(−2, −7)`  D. `(7, −2)`

:::rozwiazanie
Oba znaki: `(−2, 7)`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-09-04-z03 typ=abcd pkt=1 trudnosc=2}
Obrazem okręgu `x² + (y − 3)² = 4` w symetrii względem osi `Ox` jest okrąg

A. `x² + (y + 3)² = 4`  B. `(x + 3)² + y² = 4`  C. `x² + (y − 3)² = −4`  D. `x² + (y + 3)² = 2`

:::rozwiazanie
Środek `(0, 3)` przechodzi na `(0, −3)`, promień bez zmian.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-09-04-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Obrazem prostej `y = 3x + 1` w symetrii względem osi `Oy` jest prosta `y = −3x + 1`.
2. Symetria względem osi `Ox` zmienia pole trójkąta.

:::rozwiazanie
1. P – `x` zamieniamy na `−x`. 2. F – symetria nie zmienia długości ani pól.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-09-04-z05 typ=otwarte pkt=2 trudnosc=2}
Trójkąt `ABC` ma wierzchołki `A = (1, 1)`, `B = (5, 1)`, `C = (5, 4)`. Wyznacz wierzchołki jego obrazu w symetrii względem początku układu i oblicz pole obrazu.

:::rozwiazanie
`A' = (−1, −1)`, `B' = (−5, −1)`, `C' = (−5, −4)`. Symetria nie zmienia pola: trójkąt prostokątny o przyprostokątnych `4` i `3`, `P = 6`.
:::
:::schemat
1 pkt – poprawne obrazy wierzchołków.
2 pkt – pole `6`.
:::
:::odpowiedz{poprawna="(−1, −1), (−5, −1), (−5, −4); P = 6"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Symetria względem `Ox` | `(x, y) → (x, −y)` |
| Symetria względem `Oy` | `(x, y) → (−x, y)` |
| Symetria względem `O` | `(x, y) → (−x, −y)` |
| Obraz okręgu | obraz środka, ten sam promień |
| Współczynnik `a` po symetrii względem `O` | bez zmian |
| Współczynnik `a` po symetrii względem osi | `−a` |
| Czy symetria zmienia pole? | nie |
