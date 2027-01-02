---
id: mat-10-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-10
tytul: Ostrosłupy
wymagania: [X.3, X.5]
powiazania: [mat-10-01, mat-10-04, mat-08-08, mat-07-01]
czas_nauki_min: 60
status: gotowy
---

# Ostrosłupy

**Po co ci to.** Ostrosłup prawidłowy (czworokątny lub trójkątny) to obok prostopadłościanu najczęstsza bryła w zadaniu otwartym za 4 pkt. W informatorze CKE jest zadanie: ostrosłup prawidłowy czworokątny, ściana boczna nachylona do podstawy pod kątem `30°`, krawędź podstawy `6√3`; trzeba obliczyć **objętość i pole całkowite**. Kluczem jest **trójkąt prostokątny** z wysokością bryły, wysokością ściany bocznej i odcinkiem w podstawie.

**Wymagania.** X.3: rozpoznaje w ostrosłupach kąty między odcinkami i ścianami, oblicza ich miary; X.5: oblicza objętości i pola powierzchni ostrosłupów, również z trygonometrią.

---

## Część 1. Teoria

### 1.1. Pojęcia

:::teoria
- **Ostrosłup**: podstawa (wielokąt) i ściany boczne (trójkąty) o wspólnym **wierzchołku** `S`.
- **Wysokość ostrosłupa** `H`: odcinek z wierzchołka prostopadły do podstawy; jego koniec to **spodek wysokości**.
- **Ostrosłup prawidłowy**: podstawa to wielokąt foremny, a spodek wysokości to **środek podstawy** (środek okręgu opisanego i wpisanego, [[mat-08-08]]). Wszystkie krawędzie boczne są równe, a ściany boczne to przystające trójkąty równoramienne.
- **Wysokość ściany bocznej** `h` (apotema): wysokość trójkąta ściany, opuszczona z wierzchołka na krawędź podstawy.
:::

### 1.2. Objętość i pole

:::wzor{karta=tak}
```wzor
V = 1 / 3 · Pₚ · H,   P_c = Pₚ + P_b
```
:::

:::teoria
**Skąd `1 / 3`:** sześcian można rozciąć na **trzy** przystające ostrosłupy o podstawie równej ścianie sześcianu i wysokości równej krawędzi (wierzchołek w jednym rogu sześcianu). Każdy ma więc objętość `1 / 3` graniastosłupa o tej samej podstawie i wysokości.

**Pole boczne ostrosłupa prawidłowego:** `n` jednakowych trójkątów: `P_b = n · (a · h) / 2`.
:::

### 1.3. Trzy trójkąty prostokątne w ostrosłupie prawidłowym

:::teoria
Niech `O` to środek podstawy, `S` wierzchołek, `M` środek krawędzi podstawy.

| Trójkąt | Przyprostokątne | Przeciwprostokątna | Kąt |
|---|---|---|---|
| `SOM` | `H` i odległość `O` od boku (**promień okręgu wpisanego** `r`) | wysokość ściany `h` | kąt **ściany bocznej z podstawą** (przy `M`) |
| `SOA` | `H` i odległość `O` od wierzchołka (**promień okręgu opisanego** `R`) | krawędź boczna `b` | kąt **krawędzi bocznej z podstawą** (przy `A`) |
| `SMA` | `h` i połowa krawędzi podstawy | krawędź boczna `b` | – |

**Dla podstawy kwadratowej o boku `a`:** `r = a / 2`, `R = (a√2) / 2`.
**Dla podstawy trójkątnej (równobocznej):** `r = (a√3) / 6`, `R = (a√3) / 3`.
:::

:::pulapka
**Kąt ściany bocznej z podstawą** leży przy środku krawędzi podstawy (trójkąt `SOM`), a **kąt krawędzi bocznej z podstawą** przy wierzchołku podstawy (trójkąt `SOA`). Pomylenie tych trójkątów to najczęstszy błąd.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-10-02-p01 tytul="Ostrosłup prawidłowy czworokątny (informator, zad. 60)"}
Ściana boczna ostrosłupa prawidłowego czworokątnego jest nachylona do podstawy pod kątem `30°`, a krawędź podstawy ma długość `6√3`. Oblicz objętość i pole powierzchni całkowitej.

1. Trójkąt `SOM`: `|OM| = a / 2 = 3√3`, kąt przy `M` ma `30°`.
2. `H = 3√3 · tg 30° = 3√3 · √3 / 3 = 3`.
3. `h = (3√3) / (cos 30°) = (3√3) / (√3 / 2) = 6`.
4. `Pₚ = (6√3)² = 108`, `V = 1 / 3 · 108 · 3 = 108`.
5. `P_b = 4 · (6√3 · 6) / 2 = 72√3`, `P_c = 108 + 72√3`.
:::

:::przyklad{id=mat-10-02-p02 tytul="Kąt krawędzi bocznej z podstawą"}
Ostrosłup prawidłowy czworokątny ma krawędź podstawy `4` i wysokość `2√2`. Oblicz kąt nachylenia krawędzi bocznej do podstawy.

1. `R = (4√2) / 2 = 2√2`.
2. `tg α = H / R = 1`, więc `α = 45°`.
:::

:::przyklad{id=mat-10-02-p03 tytul="Czworościan foremny"}
Oblicz wysokość ostrosłupa prawidłowego trójkątnego, w którym wszystkie krawędzie mają długość `6` (czworościan foremny).

1. `R = (6√3) / 3 = 2√3`.
2. `H² = 36 − 12 = 24`, `H = 2√6`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-10-02-z01 typ=abcd pkt=1 trudnosc=1}
Objętość ostrosłupa o polu podstawy `15` i wysokości `4` jest równa

A. `60`  B. `30`  C. `20`  D. `15`

:::rozwiazanie
`1 / 3 · 15 · 4 = 20`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-10-02-z02 typ=abcd pkt=1 trudnosc=2}
Ostrosłup prawidłowy czworokątny ma krawędź podstawy `6` i wysokość `4`. Wysokość ściany bocznej jest równa

A. `5`  B. `√52`  C. `7`  D. `√34`

:::rozwiazanie
Trójkąt `SOM`: `h² = 16 + 9 = 25`, `h = 5`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-10-02-z03 typ=abcd pkt=1 trudnosc=2}
W ostrosłupie prawidłowym czworokątnym kątem nachylenia ściany bocznej do podstawy jest kąt między

A. krawędzią boczną a przekątną podstawy  B. wysokością ściany bocznej a odcinkiem łączącym środek podstawy ze środkiem krawędzi podstawy  C. krawędzią boczną a krawędzią podstawy  D. dwiema krawędziami bocznymi

:::rozwiazanie
To kąt w trójkącie `SOM` przy `M`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-10-02-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Objętość ostrosłupa jest trzy razy mniejsza od objętości graniastosłupa o tej samej podstawie i wysokości.
2. W ostrosłupie prawidłowym spodek wysokości leży w środku podstawy.

:::rozwiazanie
1. P. 2. P.
:::
:::odpowiedz{poprawna="P, P"}
:::
::::

::::zadanie{id=mat-10-02-z05 typ=otwarte pkt=4 trudnosc=3}
Krawędź boczna ostrosłupa prawidłowego czworokątnego ma długość `10` i jest nachylona do podstawy pod kątem `60°`. Oblicz objętość ostrosłupa.

:::rozwiazanie
Trójkąt `SOA`: `H = 10 · sin 60° = 5√3`, `R = 10 · cos 60° = 5`. Przekątna podstawy `2R = 10`, więc `a√2 = 10`, `a = 5√2`, `Pₚ = 50`. `V = 1 / 3 · 50 · 5√3 = (250√3) / 3`.
:::
:::schemat
1 pkt – poprawny trójkąt `SOA` z kątem `60°`.
2 pkt – `H = 5√3` i `R = 5`.
3 pkt – pole podstawy `50`.
4 pkt – `V = (250√3) / 3`.
:::
:::odpowiedz{poprawna="V = 250√3 / 3"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Objętość ostrosłupa | `1 / 3 · Pₚ · H` |
| Ostrosłup prawidłowy | podstawa foremna, spodek wysokości w środku podstawy |
| Kąt ściany bocznej z podstawą | trójkąt `SOM` (przy środku krawędzi podstawy) |
| Kąt krawędzi bocznej z podstawą | trójkąt `SOA` (przy wierzchołku podstawy) |
| `OM` dla podstawy kwadratowej | `a / 2` |
| `OA` dla podstawy kwadratowej | `(a√2) / 2` |
| `OA` dla podstawy trójkątnej | `(a√3) / 3` |
| Czworościan foremny | wszystkie krawędzie równe |
