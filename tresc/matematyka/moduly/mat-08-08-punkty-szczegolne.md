---
id: mat-08-08
przedmiot: matematyka
poziom: podstawowy
dzial: mat-08
tytul: "Punkty szczególne trójkąta: okręgi wpisany i opisany, ortocentrum, środek ciężkości"
wymagania: [VIII.10]
powiazania: [mat-08-01, mat-08-02, mat-08-05, mat-08-06]
czas_nauki_min: 50
status: gotowy
---

# Punkty szczególne trójkąta

**Po co ci to.** Na maturze podstawowej często pojawia się trójkąt z okręgiem wpisanym lub opisanym: trzeba znać **promień** (zwłaszcza w trójkącie równobocznym i prostokątnym) i wiedzieć, **skąd bierze się środek** okręgu. Te cztery punkty (środki okręgów, ortocentrum, środek ciężkości) wracają też w geometrii analitycznej i w ostrosłupach prawidłowych (spodek wysokości).

**Wymagania.** VIII.10: wskazuje podstawowe punkty szczególne w trójkącie: środek okręgu wpisanego w trójkąt, środek okręgu opisanego na trójkącie, ortocentrum, środek ciężkości oraz korzysta z ich własności.

---

## Część 1. Teoria

### 1.1. Cztery punkty i cztery rodziny prostych

:::teoria
| Punkt | Przecięcie | Własność |
|---|---|---|
| **środek okręgu opisanego** `O` | **symetralnych** boków | jednakowo odległy od **wierzchołków** (odległość `R`) |
| **środek okręgu wpisanego** `I` | **dwusiecznych** kątów | jednakowo odległy od **boków**: odległość = `r` |
| **ortocentrum** `H` | **wysokości** (lub ich przedłużeń) | – |
| **środek ciężkości** `G` | **środkowych** | dzieli każdą środkową w stosunku `2 : 1` od wierzchołka |
:::

:::teoria
**Dlaczego symetralne dają środek okręgu opisanego.** Każdy punkt symetralnej odcinka `AB` jest jednakowo odległy od `A` i `B` ([[mat-08-01]]). Punkt wspólny symetralnych `AB` i `BC` jest więc jednakowo odległy od `A`, `B` i `C`: to środek okręgu przez nie przechodzącego.

**Dlaczego dwusieczne dają środek okręgu wpisanego.** Każdy punkt dwusiecznej kąta jest jednakowo odległy od jego ramion. Punkt wspólny dwóch dwusiecznych jest jednakowo odległy od wszystkich trzech boków: to środek okręgu stycznego do boków.
:::

:::teoria
**Gdzie leżą punkty:**
- środek okręgu **wpisanego** i środek **ciężkości** leżą zawsze **wewnątrz** trójkąta;
- środek okręgu **opisanego**: wewnątrz (trójkąt ostrokątny), na **środku przeciwprostokątnej** (prostokątny, [[mat-08-05]]), na zewnątrz (rozwartokątny);
- **ortocentrum**: wewnątrz (ostrokątny), w wierzchołku kąta prostego (prostokątny), na zewnątrz (rozwartokątny).
:::

### 1.2. Trójkąt równoboczny

:::teoria
W trójkącie równobocznym **wszystkie cztery punkty się pokrywają**, bo każda wysokość jest też środkową, symetralną i dwusieczną. Środek ciężkości dzieli wysokość `h = a√3 / 2` w stosunku `2 : 1`, więc:
:::

:::wzor{karta=tak}
```wzor
R = 2 / 3 · h = (a√3) / 3,   r = 1 / 3 · h = (a√3) / 6
```
:::

:::teoria
Zawsze `R = 2r`. Przykład: bok `6`: `h = 3√3`, `R = 2√3`, `r = √3`.
:::

### 1.3. Trójkąt prostokątny

:::teoria
- **Promień okręgu opisanego**: `R = c / 2` (połowa przeciwprostokątnej), bo kąt prosty jest kątem wpisanym opartym na średnicy.
- **Promień okręgu wpisanego**: `r = (a + b − c) / 2`, gdzie `a`, `b` to przyprostokątne.

**Skąd `r = (a + b − c) / 2`:** odcinki stycznych z jednego wierzchołka są równe ([[mat-08-05]]). Przy kącie prostym oba odcinki mają długość `r` (powstaje kwadrat). Z pozostałych wierzchołków: `a − r` i `b − r`, a ich suma to przeciwprostokątna: `(a − r) + (b − r) = c`.

Przykład: `3, 4, 5`: `R = 2,5`, `r = (3 + 4 − 5) / 2 = 1`.
:::

:::sztuczka
**Pole a promień okręgu wpisanego** (dowolny trójkąt): `P = r · p`, gdzie `p` to **połowa obwodu**. **Skąd:** dziel trójkąt odcinkami ze środka `I` do wierzchołków na trzy trójkąty o wysokości `r` i podstawach `a`, `b`, `c`: `P = (a · r) / 2 + (b · r) / 2 + (c · r) / 2`. Dla `3, 4, 5`: `P = 6`, `p = 6`, więc `r = 1`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-08-08-p01 tytul="Okręgi trójkąta równobocznego"}
Trójkąt równoboczny ma bok `12`. Oblicz promienie okręgów wpisanego i opisanego.

1. `h = 12√3 / 2 = 6√3`.
2. `R = 2 / 3 · 6√3 = 4√3`, `r = 1 / 3 · 6√3 = 2√3`.
:::

:::przyklad{id=mat-08-08-p02 tytul="Okrąg wpisany w trójkąt prostokątny"}
Przyprostokątne mają `5` i `12`. Oblicz promienie okręgów wpisanego i opisanego.

1. `c = 13`, więc `R = 6,5`.
2. `r = (5 + 12 − 13) / 2 = 2`. Sprawdzenie: `P = 30`, `p = 15`, `r = 30 / 15 = 2`.
:::

:::przyklad{id=mat-08-08-p03 tytul="Środek ciężkości"}
Środkowa trójkąta ma długość `9`. W jakiej odległości od wierzchołka leży środek ciężkości?

Środek ciężkości dzieli środkową w stosunku `2 : 1` od wierzchołka: `2 / 3 · 9 = 6`.
:::

:::przyklad{id=mat-08-08-p04 tytul="Z promienia do boku"}
Promień okręgu wpisanego w trójkąt równoboczny jest równy `2`. Oblicz bok i pole trójkąta.

1. `r = h / 3`, więc `h = 6`.
2. `a√3 / 2 = 6`, `a = 12 / √3 = 4√3`.
3. `P = (a²√3) / 4 = (48√3) / 4 = 12√3`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-08-08-z01 typ=abcd pkt=1 trudnosc=1}
Środek okręgu opisanego na trójkącie to punkt przecięcia

A. wysokości  B. dwusiecznych kątów  C. symetralnych boków  D. środkowych

:::rozwiazanie
Symetralne: ich punkty są jednakowo odległe od końców boków, czyli od wierzchołków.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-08-08-z02 typ=abcd pkt=1 trudnosc=1}
Promień okręgu opisanego na trójkącie równobocznym o boku `6` jest równy

A. `√3`  B. `2√3`  C. `3√3`  D. `6√3`

:::rozwiazanie
`R = (6√3) / 3 = 2√3`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-08-z03 typ=abcd pkt=1 trudnosc=2}
Promień okręgu wpisanego w trójkąt prostokątny o bokach `8`, `15`, `17` jest równy

A. `2`  B. `3`  C. `6`  D. `8,5`

:::rozwiazanie
`r = (8 + 15 − 17) / 2 = 3`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-08-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Środek okręgu opisanego na trójkącie rozwartokątnym leży poza trójkątem.
2. W każdym trójkącie środek okręgu wpisanego pokrywa się ze środkiem ciężkości.

:::rozwiazanie
1. P. 2. F – pokrywają się tylko w trójkącie równobocznym.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-08-08-z05 typ=otwarte pkt=2 trudnosc=3}
Trójkąt równoramienny ma podstawę `10` i ramiona `13`. Oblicz promień okręgu wpisanego w ten trójkąt.

:::wskazowka
Skorzystaj z `P = r · p`.
:::
:::rozwiazanie
Wysokość na podstawę: `h² = 169 − 25 = 144`, `h = 12`. `P = (10 · 12) / 2 = 60`. `p = (10 + 13 + 13) / 2 = 18`. `r = 60 / 18 = 10 / 3`.
:::
:::schemat
1 pkt – obliczenie pola `60` i połowy obwodu `18`.
2 pkt – `r = 10 / 3`.
:::
:::odpowiedz{poprawna="r = 10/3"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Środek okręgu opisanego | przecięcie symetralnych boków |
| Środek okręgu wpisanego | przecięcie dwusiecznych kątów |
| Ortocentrum | przecięcie wysokości |
| Środek ciężkości | przecięcie środkowych; dzieli je `2 : 1` |
| `R` w trójkącie równobocznym | `(a√3) / 3` |
| `r` w trójkącie równobocznym | `(a√3) / 6` |
| `R` w trójkącie prostokątnym | połowa przeciwprostokątnej |
| `r` w trójkącie prostokątnym | `(a + b − c) / 2` |
| Pole a `r` | `P = r · p` (p = połowa obwodu) |
| Gdzie jest środek okręgu opisanego w trójkącie rozwartokątnym? | poza trójkątem |
