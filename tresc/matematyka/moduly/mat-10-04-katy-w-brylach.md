---
id: mat-10-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-10
tytul: "Proste w przestrzeni, kąty w bryłach, bryły podobne"
wymagania: [X.1, X.2, X.3, X.4, X.6]
powiazania: [mat-10-01, mat-10-02, mat-10-03, mat-08-03]
czas_nauki_min: 50
status: gotowy
---

# Proste w przestrzeni, kąty w bryłach, bryły podobne

**Po co ci to.** W zadaniach ze stereometrii najtrudniejsze jest zwykle **zobaczenie kąta** na rysunku: między przekątną a ścianą, między ścianami, między krawędziami. W informatorze CKE jest zadanie zamknięte, w którym trzeba wskazać, na którym rysunku poprawnie zaznaczono kąt między przekątną prostopadłościanu a ścianą boczną, oraz zadanie o **bryłach podobnych** (jak zmienia się pole, gdy objętość rośnie 27 razy). Ten moduł zbiera te umiejętności.

**Wymagania.** X.1: rozpoznaje wzajemne położenie prostych w przestrzeni, w szczególności proste prostopadłe nieprzecinające się; X.2: kąt między prostą a płaszczyzną, kąt dwuścienny; X.3 i X.4: kąty w graniastosłupach, ostrosłupach, walcach i stożkach; X.6: zależność między objętościami brył podobnych.

---

## Część 1. Teoria

### 1.1. Położenie prostych w przestrzeni

:::teoria
Dwie proste w przestrzeni mogą być:
- **przecinające się** (jeden punkt wspólny);
- **równoległe** (leżą w jednej płaszczyźnie i nie mają punktów wspólnych albo się pokrywają);
- **skośne**: **nie leżą w jednej płaszczyźnie**, nie przecinają się i nie są równoległe. Przykład: w sześcianie krawędź podstawy dolnej i nierównoległa do niej krawędź podstawy górnej.

Proste skośne mogą być **prostopadłe** (np. w sześcianie `AB` i `CG`, gdzie `CG` to krawędź boczna): kąt między skośnymi to kąt między jedną z nich a prostą równoległą do drugiej, przechodzącą przez punkt pierwszej.
:::

### 1.2. Kąt między prostą a płaszczyzną

:::teoria
To kąt między prostą a jej **rzutem prostokątnym** na płaszczyznę. **Jak go znaleźć:**
1. Z punktu prostej (np. końca przekątnej) opuść prostopadłą na płaszczyznę.
2. Połącz spodek tej prostopadłej z punktem przecięcia prostej z płaszczyzną: to jest rzut.
3. Kąt leży w trójkącie prostokątnym: prosta (przeciwprostokątna), rzut, prostopadła.

**Przykład (informator, zad. 57.1):** w prostopadłościanie `ABCDEFGH` kąt między przekątną `BH` a ścianą boczną `ADHE` to kąt `BHA`, bo `BA` jest prostopadła do tej ściany, więc rzutem `BH` na ścianę jest `AH`.
:::

### 1.3. Kąt dwuścienny (między płaszczyznami)

:::teoria
Kąt między dwiema płaszczyznami (ścianami) mierzymy w płaszczyźnie **prostopadłej do ich krawędzi wspólnej**: z jednego punktu krawędzi prowadzimy w każdej ścianie odcinek **prostopadły do krawędzi**. Kąt między tymi odcinkami to kąt dwuścienny.

**Przykład:** kąt ściany bocznej ostrosłupa prawidłowego z podstawą to kąt między wysokością ściany bocznej a odcinkiem z środka podstawy do środka krawędzi ([[mat-10-02]]).
:::

### 1.4. Bryły podobne

:::wzor
```wzor
(P₂) / (P₁) = k²,   (V₂) / (V₁) = k³
```
:::

:::teoria
Jeśli bryły są podobne w skali `k`, to wszystkie długości rosną `k` razy, **pola** `k²` razy, a **objętości** `k³` razy. **Dlaczego:** objętość to iloczyn **trzech** długości (np. `abc`), więc każda z nich dostaje czynnik `k`. To rozszerzenie zasady z planimetrii ([[mat-08-03]]).

**Odwrotnie:** gdy znasz stosunek objętości, skala to **pierwiastek trzeciego stopnia**: `V₂ / V₁ = 27` daje `k = 3`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-10-04-p01 tytul="Bryły podobne (informator, zad. 58)"}
Prostopadłościany `B₁` i `B₂` są podobne; `V₁ = V`, `V₂ = 27V`, a pole powierzchni całkowitej `B₁` to `P`. Oblicz pole `B₂` i uzasadnij.

1. `k³ = 27`, więc `k = 3`.
2. Stosunek pól powierzchni brył podobnych jest równy **kwadratowi stosunku długości odpowiadających odcinków**: `k² = 9`.
3. Pole `B₂` to `9P`.
:::

:::przyklad{id=mat-10-04-p02 tytul="Kąt przekątnej sześcianu ze ścianą boczną"}
Sześcian `ABCDEFGH` ma krawędź `a`. Oblicz tangens kąta między przekątną `AG` a ścianą `BCGF`.

1. `AB` jest prostopadła do ściany `BCGF`, więc rzutem `AG` na tę ścianę jest `BG`.
2. Trójkąt `ABG` jest prostokątny (kąt prosty przy `B`): `|AB| = a`, `|BG| = a√2`.
3. `tg α = a / (a√2) = √2 / 2`.
:::

:::przyklad{id=mat-10-04-p03 tytul="Proste skośne"}
Które pary krawędzi sześcianu `ABCDEFGH` (dolna podstawa `ABCD`, nad `A` wierzchołek `E`) są skośne: `AB` i `EH`, `AB` i `CG`, `AB` i `EF`?

- `AB` i `EF`: równoległe.
- `AB` i `EH`: skośne (i prostopadłe).
- `AB` i `CG`: skośne (i prostopadłe).
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-10-04-z01 typ=abcd pkt=1 trudnosc=1}
Dwie kule są podobne w skali `2`. Stosunek objętości większej kuli do objętości mniejszej jest równy

A. `2`  B. `4`  C. `6`  D. `8`

:::rozwiazanie
`k³ = 8`.
:::
:::odpowiedz{poprawna=D}
:::
::::

::::zadanie{id=mat-10-04-z02 typ=abcd pkt=1 trudnosc=2}
W prostopadłościanie `ABCDEFGH` (podstawy `ABCD` i `EFGH`, krawędź `AE` boczna) kątem między przekątną `AG` a płaszczyzną podstawy `ABCD` jest kąt

A. `GAB`  B. `GAC`  C. `GAE`  D. `AGC`

:::rozwiazanie
Rzutem `AG` na podstawę jest przekątna `AC`, więc kąt `GAC`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-10-04-z03 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań o sześcianie.

1. Każde dwie krawędzie sześcianu są albo równoległe, albo przecinające się.
2. Przekątne dwóch sąsiednich ścian wychodzące z jednego wierzchołka tworzą kąt `60°`.

:::rozwiazanie
1. F – są też krawędzie skośne. 2. P – te dwie przekątne i przekątna trzeciej ściany tworzą trójkąt równoboczny o boku `a√2`.
:::
:::odpowiedz{poprawna="F, P"}
:::
::::

::::zadanie{id=mat-10-04-z04 typ=otwarte pkt=2 trudnosc=2}
Dwa stożki są podobne. Objętość mniejszego wynosi `16π`, a większego `128π`. Pole powierzchni bocznej mniejszego wynosi `20π`. Oblicz pole powierzchni bocznej większego.

:::rozwiazanie
`k³ = 128 / 16 = 8`, `k = 2`. Pola rosną `k² = 4` razy: `80π`.
:::
:::schemat
1 pkt – skala `k = 2`.
2 pkt – `80π`.
:::
:::odpowiedz{poprawna="80π"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Proste skośne | nie leżą w jednej płaszczyźnie |
| Kąt prostej z płaszczyzną | kąt z jej rzutem na płaszczyznę |
| Rzut przekątnej prostopadłościanu na podstawę | przekątna podstawy |
| Kąt dwuścienny | mierzony prostopadle do wspólnej krawędzi |
| Stosunek pól brył podobnych | `k²` |
| Stosunek objętości brył podobnych | `k³` |
| Skala, gdy objętość rośnie 27 razy | `3` |
