---
id: mat-09-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-09
tytul: Równanie prostej, proste równoległe i prostopadłe
wymagania: [IX.1, IX.2]
powiazania: [mat-05-03, mat-04-01, mat-04-02, mat-09-02, mat-09-03, mat-08-04]
czas_nauki_min: 60
status: gotowy
---

# Równanie prostej, proste równoległe i prostopadłe

**Po co ci to.** Geometria analityczna to na maturze podstawowej zwykle 2–3 zadania zamknięte i często jedno otwarte za 3–4 pkt. Prawie każde zaczyna się od **równania prostej**: przez dwa punkty, równoległej lub prostopadłej do danej, albo od **punktu przecięcia** dwóch prostych. W informatorze CKE są m.in.: prosta równoległa zawierająca bok trapezu, punkt przecięcia przekątnych czworokąta (3 pkt) i wierzchołki równoległoboku (4 pkt). Wszystkie rozwiązuje się tymi samymi narzędziami.

**Wymagania.** IX.1: rozpoznaje wzajemne położenie prostych na podstawie ich równań, znajduje punkt wspólny; IX.2: posługuje się równaniami prostych w postaci kierunkowej i ogólnej, wyznacza równanie prostej o zadanych własnościach (przez dwa punkty, znany współczynnik kierunkowy, równoległość lub prostopadłość).

---

## Część 1. Teoria

### 1.1. Dwie postacie równania prostej

:::teoria
**Postać kierunkowa:** `y = ax + b`. To wykres funkcji liniowej ([[mat-05-03]]):
- `a` to **współczynnik kierunkowy**: o ile rośnie `y`, gdy `x` rośnie o `1`; `a = tg α`, gdzie `α` to kąt nachylenia prostej do osi `Ox`;
- `b` to **punkt przecięcia z osią `Oy`**: `(0, b)`.

**Postać ogólna:** `Ax + By + C = 0` (gdzie `A` i `B` nie są jednocześnie zerami). Opisuje **każdą** prostą, także pionową `x = c`, której nie da się zapisać w postaci kierunkowej.

**Przejście:** z ogólnej do kierunkowej wyznacz `y`. Przykład: `3x − y + 10 = 0` daje `y = 3x + 10`.
:::

### 1.2. Prosta przez dwa punkty

:::wzor{karta=tak}
```wzor
(y − y_A)(x_B − x_A) − (y_B − y_A)(x − x_A) = 0
```
:::

:::teoria
**Szybszy sposób (dla prostej niepionowej):** najpierw współczynnik kierunkowy

```wzor
a = (y_B − y_A) / (x_B − x_A)
```

a potem `b` z podstawienia jednego punktu do `y = ax + b`.

**Dlaczego wzór na `a`:** `a` to „przyrost `y` przez przyrost `x`” między dowolnymi dwoma punktami prostej.

**Przykład.** `A = (1, 3)`, `B = (3, 7)`: `a = (7 − 3) / (3 − 1) = 2`; `3 = 2 · 1 + b`, `b = 1`; prosta `y = 2x + 1`.
:::

### 1.3. Proste równoległe i prostopadłe

:::wzor{karta=tak}
```wzor
a₁ = a₂ (równoległe),   a₁ · a₂ = −1 (prostopadłe)
```
:::

:::teoria
- **Równoległe**: mają ten sam kąt nachylenia, więc ten sam współczynnik `a` (różnią się `b`; gdy też `b` jest równe, proste się pokrywają).
- **Prostopadłe**: `a₂ = −1 / a₁`. **Skąd:** obrót prostej o `90°` zamienia „w prawo o `1`, w górę o `a`” na „w prawo o `a`, w dół o `1`”, więc nowy współczynnik to `−1 / a`.

Przykład: do `y = 2x + 1` równoległa ma `a = 2`, prostopadła `a = −1 / 2`.

**Dla postaci ogólnej:** `A₁x + B₁y + C₁ = 0` i `A₂x + B₂y + C₂ = 0` są prostopadłe, gdy `A₁A₂ + B₁B₂ = 0`.
:::

:::pulapka
Prostopadła to **odwrotność z przeciwnym znakiem**, a nie sama zmiana znaku: do `a = 3` prostopadła ma `a = −1 / 3`, a nie `−3`.
:::

### 1.4. Punkt przecięcia prostych

:::teoria
Punkt wspólny dwóch prostych to **rozwiązanie układu** ich równań ([[mat-04-01]], [[mat-04-02]]). Gdy proste mają postać kierunkową, przyrównaj prawe strony.

**Położenie prostych:**
- różne `a`: przecinają się w **jednym** punkcie;
- to samo `a`, różne `b`: **równoległe**, brak punktów wspólnych (układ sprzeczny);
- to samo `a` i `b`: **pokrywają się** (nieskończenie wiele punktów).
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-09-01-p01 tytul="Prosta równoległa przez punkt (informator, zad. 53)"}
Wierzchołki `A` i `B` trapezu `ABCD` (`AB ∥ CD`) leżą na prostej `3x − y + 10 = 0`, a `C = (3, 15)`. Wyznacz prostą zawierającą bok `CD`.

1. Prosta `AB`: `y = 3x + 10`, więc `a = 3`.
2. `CD ∥ AB`, więc `a = 3`: `y = 3x + b`.
3. Przez `C`: `15 = 9 + b`, `b = 6`. Odpowiedź: `y = 3x + 6`.
:::

:::przyklad{id=mat-09-01-p02 tytul="Punkt przecięcia przekątnych (informator, zad. 54)"}
`A = (−1, −5)`, `B = (2, −7)`, `C = (6, 9)`, `D = (−2, 9)`. Oblicz współrzędne punktu przecięcia przekątnych czworokąta `ABCD`.

1. Prosta `AC`: `a = (9 + 5) / (6 + 1) = 2`; `−5 = −2 + b`, `b = −3`; `y = 2x − 3`.
2. Prosta `BD`: `a = (9 + 7) / (−2 − 2) = −4`; `−7 = −8 + b`, `b = 1`; `y = −4x + 1`.
3. `2x − 3 = −4x + 1`, `6x = 4`, `x = 2 / 3`; `y = 4 / 3 − 3 = −5 / 3`.
4. `P = (2 / 3, −5 / 3)`.
:::

:::przyklad{id=mat-09-01-p03 tytul="Wierzchołki równoległoboku (informator, zad. 55, część)"}
Przekątne równoległoboku `ABCD` przecinają się w `S = (11 / 2, 17 / 2)`. Bok `AB` leży na prostej `y = x − 2`, a bok `AD` na prostej `y = 3x − 6`. Wyznacz `A` i `C`.

1. `A` to przecięcie prostych `AB` i `AD`: `x − 2 = 3x − 6`, `x = 2`, `y = 0`, więc `A = (2, 0)`.
2. Przekątne równoległoboku dzielą się na połowy ([[mat-08-04]]), więc `S` jest środkiem `AC` ([[mat-09-02]]): `C = (2 · 11 / 2 − 2, 2 · 17 / 2 − 0) = (9, 17)`.
:::

:::przyklad{id=mat-09-01-p04 tytul="Prosta prostopadła"}
Wyznacz prostą prostopadłą do `y = −2x + 5` przechodzącą przez `P = (4, 1)`.

1. `a = −1 / (−2) = 1 / 2`.
2. `1 = 1 / 2 · 4 + b`, `b = −1`. Odpowiedź: `y = 1 / 2 · x − 1`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-09-01-z01 typ=abcd pkt=1 trudnosc=1}
Prosta przechodząca przez punkty `A = (0, 2)` i `B = (3, 8)` ma równanie

A. `y = 2x + 2`  B. `y = 3x + 2`  C. `y = 2x + 8`  D. `y = 1 / 2 · x + 2`

:::rozwiazanie
`a = (8 − 2) / 3 = 2`, `b = 2` (punkt `(0, 2)`).
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-09-01-z02 typ=abcd pkt=1 trudnosc=1}
Prosta prostopadła do prostej `y = 4x − 1` ma współczynnik kierunkowy

A. `4`  B. `−4`  C. `1 / 4`  D. `−1 / 4`

:::rozwiazanie
`a₂ = −1 / 4`.
:::
:::odpowiedz{poprawna=D}
:::
::::

::::zadanie{id=mat-09-01-z03 typ=abcd pkt=1 trudnosc=2}
Proste `y = (m − 1)x + 3` i `y = 5x − 2` są równoległe dla

A. `m = 4`  B. `m = 5`  C. `m = 6`  D. `m = −4`

:::rozwiazanie
`m − 1 = 5`, `m = 6`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-09-01-z04 typ=pf pkt=1 trudnosc=2}
Dane są proste `k: 2x + y − 4 = 0` i `l: y = 1 / 2 · x + 1`. Oceń prawdziwość zdań.

1. Proste `k` i `l` są prostopadłe.
2. Prosta `k` przecina oś `Oy` w punkcie `(0, −4)`.

:::rozwiazanie
`k: y = −2x + 4`. 1. P – `−2 · 1 / 2 = −1`. 2. F – w punkcie `(0, 4)`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-09-01-z05 typ=otwarte pkt=3 trudnosc=3}
Dany jest trójkąt o wierzchołkach `A = (−2, 1)`, `B = (4, 3)`, `C = (1, 6)`. Wyznacz równanie prostej zawierającej wysokość opuszczoną z wierzchołka `C` oraz współrzędne spodka tej wysokości.

:::rozwiazanie
Prosta `AB`: `a = (3 − 1) / (4 + 2) = 1 / 3`; `1 = −2 / 3 + b`, `b = 5 / 3`; `y = 1 / 3 · x + 5 / 3`.
Wysokość ⊥ `AB`: `a = −3`; przez `C`: `6 = −3 + b`, `b = 9`; `y = −3x + 9`.
Spodek: `1 / 3 · x + 5 / 3 = −3x + 9`, mnożymy przez `3`: `x + 5 = −9x + 27`, `x = 2,2`; `y = −6,6 + 9 = 2,4`. Spodek `(2,2; 2,4)`.
:::
:::schemat
1 pkt – równanie prostej `AB`.
2 pkt – równanie wysokości `y = −3x + 9`.
3 pkt – spodek `(2,2; 2,4)`.
:::
:::odpowiedz{poprawna="y = −3x + 9, spodek (2,2; 2,4)"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Postać kierunkowa | `y = ax + b` |
| Postać ogólna | `Ax + By + C = 0` |
| Współczynnik kierunkowy z dwóch punktów | `(y_B − y_A) / (x_B − x_A)` |
| `a` a kąt nachylenia | `a = tg α` |
| Proste równoległe | `a₁ = a₂` |
| Proste prostopadłe | `a₁ · a₂ = −1` |
| Prostopadła do `y = 3x` | `a = −1 / 3` |
| Punkt przecięcia prostych | rozwiązanie układu równań |
| Prosta pionowa | `x = c` (tylko postać ogólna) |
