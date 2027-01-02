---
id: mat-10-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-10
tytul: "Bryły obrotowe: walec, stożek, kula"
wymagania: [X.4, X.5]
powiazania: [mat-10-01, mat-10-02, mat-10-04, mat-08-06]
czas_nauki_min: 55
status: gotowy
---

# Bryły obrotowe: walec, stożek, kula

**Po co ci to.** Walec, stożek i kula pojawiają się na maturze w zadaniach zamkniętych (objętość, pole) i czasem w otwartych z trygonometrią (kąt rozwarcia stożka, przekrój osiowy). W informatorze CKE są m.in.: objętość walca z pola powierzchni bocznej oraz czapeczka w kształcie stożka zrobiona z wycinka koła ([[mat-08-06]]). Wzory są na karcie; trzeba umieć **narysować przekrój osiowy** i znaleźć w nim trójkąt prostokątny.

**Wymagania.** X.4: rozpoznaje w walcach i stożkach kąt między odcinkami oraz kąt między odcinkami i płaszczyznami (np. kąt rozwarcia stożka, kąt między tworzącą a podstawą), oblicza ich miary; X.5: oblicza objętości i pola powierzchni walca, stożka i kuli, również z trygonometrią.

---

## Część 1. Teoria

### 1.1. Walec

:::wzor{karta=tak}
```wzor
V = πr²H,   P_b = 2πrH,   P_c = 2πr² + 2πrH
```
:::

:::teoria
Walec powstaje z obrotu **prostokąta** wokół boku. To „okrągły graniastosłup”: objętość = pole podstawy (koło `πr²`) razy wysokość. **Powierzchnia boczna** po rozwinięciu to prostokąt o bokach `2πr` (obwód podstawy) i `H`.

**Przekrój osiowy** walca (przez oś): prostokąt `2r × H`.
:::

### 1.2. Stożek

:::wzor{karta=tak}
```wzor
V = 1 / 3 · πr²H,   P_b = πrl,   P_c = πr² + πrl
```
:::

:::teoria
Stożek powstaje z obrotu **trójkąta prostokątnego** wokół przyprostokątnej. `l` to **tworząca** (odcinek od wierzchołka do okręgu podstawy). Jak w ostrosłupie: objętość to `1 / 3` walca o tej samej podstawie i wysokości.

**Trójkąt prostokątny w stożku:** `H`, `r` i `l`, więc `l² = r² + H²`.

**Przekrój osiowy**: trójkąt równoramienny o podstawie `2r` i ramionach `l`. Kąt przy wierzchołku to **kąt rozwarcia** stożka; kąt między tworzącą a podstawą to **kąt nachylenia tworzącej**.

**Skąd `P_b = πrl`:** po rozwinięciu powierzchnia boczna to wycinek koła o promieniu `l` i łuku `2πr`. Jego pole to ułamek `(2πr) / (2πl) = r / l` pola koła `πl²`, czyli `πrl`.
:::

### 1.3. Kula

:::wzor{karta=tak}
```wzor
V = 4 / 3 · πr³,   P = 4πr²
```
:::

:::teoria
Kula powstaje z obrotu **półkola** wokół średnicy. Pole powierzchni kuli to dokładnie **cztery pola koła wielkiego** (przekroju przez środek).
:::

:::pulapka
- W stożku **nie myl** wysokości `H` z tworzącą `l`.
- Kąt **rozwarcia** stożka to kąt przy wierzchołku przekroju osiowego, czyli **dwa razy** kąt między tworzącą a wysokością.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-10-03-p01 tytul="Walec z pola bocznego (informator, zad. 61)"}
Pole powierzchni bocznej walca wynosi `16π`, a promień podstawy `2`. Oblicz objętość.

1. `2π · 2 · H = 16π`, więc `H = 4`.
2. `V = π · 4 · 4 = 16π`.
:::

:::przyklad{id=mat-10-03-p02 tytul="Stożek z kątem rozwarcia"}
Kąt rozwarcia stożka ma `60°`, a tworząca `8`. Oblicz objętość i pole powierzchni bocznej.

1. Przekrój osiowy jest trójkątem równobocznym (kąt `60°` przy wierzchołku, ramiona równe), więc `2r = 8`, `r = 4`.
2. `H = (8√3) / 2 = 4√3` (wysokość trójkąta równobocznego).
3. `V = 1 / 3 · π · 16 · 4√3 = (64√3π) / 3`; `P_b = π · 4 · 8 = 32π`.
:::

:::przyklad{id=mat-10-03-p03 tytul="Kula"}
Pole powierzchni kuli wynosi `36π`. Oblicz jej objętość.

1. `4πr² = 36π`, `r = 3`.
2. `V = 4 / 3 · π · 27 = 36π`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-10-03-z01 typ=abcd pkt=1 trudnosc=1}
Objętość stożka o promieniu podstawy `3` i wysokości `5` jest równa

A. `15π`  B. `45π`  C. `5π`  D. `9π`

:::rozwiazanie
`1 / 3 · π · 9 · 5 = 15π`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-10-03-z02 typ=abcd pkt=1 trudnosc=1}
Tworząca stożka o promieniu `6` i wysokości `8` ma długość

A. `10`  B. `14`  C. `√28`  D. `100`

:::rozwiazanie
`l² = 36 + 64 = 100`, `l = 10`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-10-03-z03 typ=abcd pkt=1 trudnosc=2}
Przekrój osiowy walca jest kwadratem o boku `6`. Objętość walca jest równa

A. `36π`  B. `54π`  C. `108π`  D. `216π`

:::rozwiazanie
`2r = 6`, `r = 3`, `H = 6`: `V = 9π · 6 = 54π`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-10-03-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Jeśli promień kuli zwiększymy dwa razy, to jej objętość zwiększy się osiem razy.
2. Pole powierzchni bocznej stożka o promieniu `r` i tworzącej `l` jest równe `2πrl`.

:::rozwiazanie
1. P – `2³ = 8`. 2. F – `P_b = πrl`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-10-03-z05 typ=otwarte pkt=4 trudnosc=3}
Tworząca stożka ma długość `12` i jest nachylona do płaszczyzny podstawy pod kątem `30°`. Oblicz objętość i pole powierzchni całkowitej stożka.

:::rozwiazanie
`H = 12 · sin 30° = 6`, `r = 12 · cos 30° = 6√3`. `V = 1 / 3 · π · 108 · 6 = 216π`. `P_c = π · 108 + π · 6√3 · 12 = 108π + 72√3π`.
:::
:::schemat
1 pkt – poprawny trójkąt prostokątny z kątem `30°`.
2 pkt – `H = 6` i `r = 6√3`.
3 pkt – `V = 216π`.
4 pkt – `P_c = 108π + 72√3π`.
:::
:::odpowiedz{poprawna="V = 216π, P_c = 108π + 72√3π"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Objętość walca | `πr²H` |
| Pole boczne walca | `2πrH` |
| Objętość stożka | `1 / 3 · πr²H` |
| Pole boczne stożka | `πrl` |
| Związek w stożku | `l² = r² + H²` |
| Objętość kuli | `4 / 3 · πr³` |
| Pole powierzchni kuli | `4πr²` |
| Przekrój osiowy stożka | trójkąt równoramienny o podstawie `2r` |
| Kąt rozwarcia stożka | kąt przy wierzchołku przekroju osiowego |
