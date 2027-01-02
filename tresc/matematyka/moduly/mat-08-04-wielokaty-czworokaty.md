---
id: mat-08-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-08
tytul: "Wielokąty foremne i czworokąty: kąty i przekątne"
wymagania: [VIII.3, VIII.4]
powiazania: [mat-08-01, mat-08-02, mat-08-03, mat-08-06]
czas_nauki_min: 55
status: gotowy
---

# Wielokąty foremne i czworokąty: kąty i przekątne

**Po co ci to.** Na maturze podstawowej prawie zawsze jest zadanie zamknięte z czworokątem (romb, równoległobok, trapez) albo wielokątem foremnym: policz kąt, przekątną lub liczbę przekątnych. Do tego czworokąty są podstawą graniastosłupów i ostrosłupów w stereometrii, a równoległobok i trapez wracają w geometrii analitycznej (w informatorze CKE: punkt przecięcia przekątnych czworokąta, trapez w układzie współrzędnych). Trzeba znać **własności boków, kątów i przekątnych** każdego czworokąta.

**Wymagania.** VIII.3 i VIII.4: stosuje własności wielokątów foremnych oraz czworokątów (kąty, przekątne, boki). Pola czworokątów ćwiczymy osobno w [[mat-08-06]].

---

## Część 1. Teoria

### 1.1. Wielokąty: kąty i przekątne

:::teoria
**Suma kątów wewnętrznych** `n`-kąta wypukłego: `(n − 2) · 180°` ([[mat-08-01]]). **Skąd:** z jednego wierzchołka poprowadź wszystkie przekątne; dzielą wielokąt na `n − 2` trójkąty, a każdy ma `180°`.

**Liczba przekątnych** `n`-kąta:
:::

:::wzor
```wzor
(n(n − 3)) / 2
```
:::

:::teoria
**Skąd:** z każdego z `n` wierzchołków wychodzi `n − 3` przekątnych (nie do siebie i nie do dwóch sąsiadów). To daje `n(n − 3)`, ale każdą przekątną liczymy dwa razy (z obu końców), więc dzielimy przez `2`.

Przykład: sześciokąt ma `(6 · 3) / 2 = 9` przekątnych.
:::

### 1.2. Wielokąty foremne

:::teoria
**Wielokąt foremny** ma **wszystkie boki równe i wszystkie kąty równe** (np. trójkąt równoboczny, kwadrat, sześciokąt foremny). Kąt wewnętrzny:

```wzor
α = ((n − 2) · 180°) / n
```

| `n` | figura | kąt wewnętrzny |
|---|---|---|
| 3 | trójkąt równoboczny | `60°` |
| 4 | kwadrat | `90°` |
| 5 | pięciokąt foremny | `108°` |
| 6 | sześciokąt foremny | `120°` |
| 8 | ośmiokąt foremny | `135°` |

**Kąt zewnętrzny** wielokąta foremnego to `360° / n` (suma kątów zewnętrznych każdego wielokąta wypukłego to `360°`). Często szybciej: kąt wewnętrzny = `180° − 360° / n`.
:::

:::sztuczka
**Sześciokąt foremny** o boku `a` dzieli się na **6 trójkątów równobocznych** o boku `a` (ze środka do wierzchołków). Stąd:
- dłuższa przekątna = `2a`;
- krótsza przekątna = `a√3` (dwie wysokości trójkąta równobocznego);
- pole = `6 · (a²√3) / 4 = (3a²√3) / 2`.
:::

### 1.3. Czworokąty: własności

:::teoria
| Czworokąt | Boki | Kąty | Przekątne |
|---|---|---|---|
| **równoległobok** | przeciwległe równoległe i równe | przeciwległe równe; sąsiednie dają `180°` | **dzielą się na połowy** |
| **romb** | wszystkie równe | jak w równoległoboku | dzielą się na połowy, **są prostopadłe**, są **dwusiecznymi** kątów |
| **prostokąt** | przeciwległe równe | wszystkie `90°` | dzielą się na połowy, **są równe** |
| **kwadrat** | wszystkie równe | wszystkie `90°` | równe, prostopadłe, dzielą się na połowy; `d = a√2` |
| **trapez** | co najmniej jedna para boków równoległych (**podstawy**) | kąty przy tym samym ramieniu dają `180°` | – |
| **trapez równoramienny** | ramiona równe | kąty przy tej samej podstawie równe | **równe** |
| **deltoid** | dwie pary sąsiednich boków równych | jedna para przeciwległych kątów równa | **prostopadłe**; jedna dzieli drugą na połowy |
:::

:::teoria
**Hierarchia:** kwadrat jest jednocześnie prostokątem i rombem; prostokąt i romb są równoległobokami; równoległobok jest trapezem (ma parę boków równoległych). Każda własność „wyższej” figury przechodzi na „niższą”.

**Dlaczego w równoległoboku sąsiednie kąty dają `180°`:** bok jest sieczną dwóch prostych równoległych, a te kąty to **kąty jednostronne** ([[mat-08-01]]). Z tego samego powodu w trapezie kąty przy jednym ramieniu dają `180°`.
:::

:::pulapka
- W rombie przekątne są **prostopadłe**, ale **nie są równe** (chyba że romb jest kwadratem).
- W prostokącie przekątne są **równe**, ale **nie są prostopadłe** (chyba że to kwadrat).
- Wysokość trapezu **nie** jest równa ramieniu (poza trapezem prostokątnym).
:::

### 1.4. Przydatne zależności

:::teoria
- **Romb:** przekątne `e`, `f` i bok `a` tworzą cztery trójkąty prostokątne o przyprostokątnych `e / 2` i `f / 2`, więc `a² = (e / 2)² + (f / 2)²`.
- **Trapez równoramienny:** rzut ramienia na dłuższą podstawę ma długość `(a − b) / 2`, gdzie `a > b` to podstawy. Z tego i ramienia liczymy wysokość (Pitagoras) albo kąt (trygonometria).
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-08-04-p01 tytul="Kąt wielokąta foremnego"}
Ile boków ma wielokąt foremny, którego kąt wewnętrzny ma `140°`?

1. Kąt zewnętrzny: `180° − 140° = 40°`.
2. `360° / n = 40°`, więc `n = 9`.
:::

:::przyklad{id=mat-08-04-p02 tytul="Liczba przekątnych"}
Wielokąt ma `35` przekątnych. Ile ma boków?

1. `(n(n − 3)) / 2 = 35`, czyli `n² − 3n − 70 = 0`.
2. `Δ = 9 + 280 = 289`, `√Δ = 17`, `n = (3 + 17) / 2 = 10` (drugie rozwiązanie ujemne).
3. To dziesięciokąt.
:::

:::przyklad{id=mat-08-04-p03 tytul="Romb z przekątnych"}
Przekątne rombu mają długości `12` i `16`. Oblicz długość boku.

`a² = 6² + 8² = 100`, `a = 10`.
:::

:::przyklad{id=mat-08-04-p04 tytul="Trapez równoramienny"}
Podstawy trapezu równoramiennego mają długości `14` i `6`, a ramię `5`. Oblicz wysokość i kąt ostry trapezu.

1. Rzut ramienia: `(14 − 6) / 2 = 4`.
2. Wysokość: `h² = 25 − 16 = 9`, `h = 3`.
3. `cos α = 4 / 5 = 0,8`, z tablic `α ≈ 37°`.
:::

:::przyklad{id=mat-08-04-p05 tytul="Kąty w równoległoboku"}
W równoległoboku jeden kąt jest o `40°` większy od drugiego. Oblicz kąty.

Sąsiednie kąty dają `180°`: `α + α + 40° = 180°`, `α = 70°`. Kąty: `70°`, `110°`, `70°`, `110°`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-08-04-z01 typ=abcd pkt=1 trudnosc=1}
Kąt wewnętrzny ośmiokąta foremnego ma miarę

A. `120°`  B. `135°`  C. `140°`  D. `150°`

:::rozwiazanie
`(6 · 180°) / 8 = 135°`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-04-z02 typ=abcd pkt=1 trudnosc=1}
Liczba przekątnych siedmiokąta wypukłego jest równa

A. `7`  B. `14`  C. `21`  D. `28`

:::rozwiazanie
`(7 · 4) / 2 = 14`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-04-z03 typ=abcd pkt=1 trudnosc=2}
Sześciokąt foremny ma bok długości `4`. Jego dłuższa przekątna ma długość

A. `4`  B. `4√3`  C. `8`  D. `8√3`

:::rozwiazanie
Dłuższa przekątna to dwa boki trójkątów równobocznych: `2 · 4 = 8`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-08-04-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Przekątne każdego rombu są równej długości.
2. Przekątne każdego prostokąta dzielą się na połowy.

:::rozwiazanie
1. F – są prostopadłe, ale równe tylko w kwadracie.
2. P – prostokąt jest równoległobokiem.
:::
:::odpowiedz{poprawna="F, P"}
:::
::::

::::zadanie{id=mat-08-04-z05 typ=otwarte pkt=2 trudnosc=2}
W trapezie równoramiennym podstawy mają długości `10` i `4`, a kąt ostry ma miarę `60°`. Oblicz długość ramienia i wysokość trapezu.

:::rozwiazanie
Rzut ramienia: `(10 − 4) / 2 = 3`. `cos 60° = 3 / c`, więc `c = 6`. Wysokość: `h = c · sin 60° = 6 · √3 / 2 = 3√3`.
:::
:::schemat
1 pkt – rzut ramienia `3` i zależność trygonometryczna.
2 pkt – ramię `6` i wysokość `3√3`.
:::
:::odpowiedz{poprawna="ramię 6, h = 3√3"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Suma kątów `n`-kąta | `(n − 2) · 180°` |
| Liczba przekątnych `n`-kąta | `(n(n − 3)) / 2` |
| Kąt wewnętrzny `n`-kąta foremnego | `((n − 2) · 180°) / n` |
| Kąt zewnętrzny wielokąta foremnego | `360° / n` |
| Kąt sześciokąta foremnego | `120°` |
| Sześciokąt foremny składa się z | 6 trójkątów równobocznych |
| Przekątne rombu | prostopadłe, dzielą się na połowy |
| Przekątne prostokąta | równe, dzielą się na połowy |
| Przekątna kwadratu | `a√2` |
| Sąsiednie kąty równoległoboku | suma `180°` |
| Rzut ramienia trapezu równoramiennego | `(a − b) / 2` |
