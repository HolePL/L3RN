---
id: mat-08-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-08
tytul: "Trójkąty: Pitagoras, nierówność trójkąta, Tales"
wymagania: [VIII.2, VIII.7]
powiazania: [mat-08-01, mat-08-03, mat-07-01, mat-07-04]
czas_nauki_min: 55
status: gotowy
---

# Trójkąty: Pitagoras, nierówność trójkąta, Tales

**Po co ci to.** Twierdzenie Pitagorasa jest w maturze podstawowej **wszędzie**: w planimetrii, geometrii analitycznej (odległość punktów) i stereometrii (przekątne, wysokości). Do tego dochodzi **rozpoznawanie rodzaju trójkąta z długości boków** (VIII.2) i **twierdzenie Talesa** (VIII.7), które w informatorze CKE ma osobne zadanie: równoległe proste przecinające ramiona kąta i obliczenie brakującego odcinka.

**Wymagania.** VIII.2: rozpoznaje trójkąty ostrokątne, prostokątne i rozwartokątne przy danych długościach boków (twierdzenie odwrotne do Pitagorasa, twierdzenie cosinusów); naprzeciw większego kąta leży dłuższy bok. VIII.7: stosuje twierdzenie Talesa.

---

## Część 1. Teoria

### 1.1. Nierówność trójkąta

:::teoria
Z trzech odcinków `a`, `b`, `c` da się zbudować trójkąt **wtedy i tylko wtedy**, gdy każdy z nich jest **krótszy od sumy dwóch pozostałych**:

```wzor
a < b + c,   b < a + c,   c < a + b
```

W praktyce wystarczy sprawdzić **najdłuższy** odcinek: jeśli jest krótszy od sumy dwóch pozostałych, trójkąt istnieje.

**Dlaczego:** najkrótsza droga między dwoma punktami to odcinek. Droga „naokoło” przez trzeci wierzchołek musi być dłuższa. Gdy `c = a + b`, „trójkąt” jest spłaszczony do odcinka.

Przykład: `3, 4, 8` – nie (bo `8 > 3 + 4`); `5, 6, 10` – tak (bo `10 < 11`).
:::

### 1.2. Twierdzenie Pitagorasa

:::wzor
```wzor
a² + b² = c²
```
:::

:::teoria
W trójkącie prostokątnym suma kwadratów przyprostokątnych jest równa kwadratowi przeciwprostokątnej `c`.

**Dlaczego (dowód przez przestawienie).** Weź kwadrat o boku `a + b` i ułóż w nim cztery jednakowe trójkąty prostokątne tak, żeby w środku został przechylony kwadrat o boku `c`. Pole dużego kwadratu: `(a + b)² = 4 · (1 / 2)ab + c²`, czyli `a² + 2ab + b² = 2ab + c²`, stąd `a² + b² = c²`.

**Trójki pitagorejskie** (warto pamiętać): `3, 4, 5`; `5, 12, 13`; `8, 15, 17`; `7, 24, 25` oraz ich wielokrotności (`6, 8, 10`; `9, 12, 15`).
:::

### 1.3. Rodzaj trójkąta z długości boków

:::teoria
Niech `c` będzie **najdłuższym** bokiem. Porównaj `c²` z `a² + b²`:

| Warunek | Trójkąt |
|---|---|
| `c² = a² + b²` | **prostokątny** (twierdzenie odwrotne do Pitagorasa) |
| `c² < a² + b²` | **ostrokątny** |
| `c² > a² + b²` | **rozwartokątny** |

**Skąd:** z twierdzenia cosinusów ([[mat-07-04]]) `c² = a² + b² − 2ab · cos γ`. Gdy `c²` jest większe od `a² + b²`, to `cos γ < 0`, czyli kąt `γ` jest rozwarty.

**Bok a kąt:** w trójkącie **naprzeciw większego kąta leży dłuższy bok** (i odwrotnie). Najdłuższy bok leży naprzeciw największego kąta.
:::

### 1.4. Twierdzenie Talesa

:::teoria
Jeśli ramiona kąta przetniemy **prostymi równoległymi**, to odcinki wyznaczone na jednym ramieniu są **proporcjonalne** do odpowiednich odcinków na drugim ramieniu.

Dla kąta o wierzchołku `A`, gdy proste przez `B, D` i przez `C, E` są równoległe (`B`, `C` na jednym ramieniu, `D`, `E` na drugim):

```wzor
(|AB|) / (|AC|) = (|AD|) / (|AE|)
```

oraz także (odcinki „kolejne”): `(|AB|) / (|BC|) = (|AD|) / (|DE|)`.

**Dlaczego:** równoległe proste tworzą z ramionami **trójkąty podobne** `ABD` i `ACE` ([[mat-08-03]]), a w trójkątach podobnych odpowiednie boki są proporcjonalne.
:::

:::pulapka
Układając proporcję, porównuj odcinki **z tego samego ramienia** w liczniku i mianowniku po jednej stronie, a odpowiadające im odcinki z drugiego ramienia po drugiej. Odcinki na **prostych równoległych** (np. `|BD|` i `|CE|`) są proporcjonalne do odcinków mierzonych **od wierzchołka** (`|AB|` i `|AC|`), a nie do odcinka `|BC|`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-08-02-p01 tytul="Przekątna prostokąta"}
Prostokąt ma boki `9` i `12`. Oblicz długość przekątnej.

`d² = 81 + 144 = 225`, `d = 15` (trójka `9, 12, 15` to `3 · (3, 4, 5)`).
:::

:::przyklad{id=mat-08-02-p02 tytul="Jaki to trójkąt?"}
Czy trójkąt o bokach `6`, `7`, `10` jest ostrokątny, prostokątny czy rozwartokątny?

1. Najdłuższy bok `10`: `10² = 100`.
2. `6² + 7² = 36 + 49 = 85`.
3. `100 > 85`, więc trójkąt jest **rozwartokątny** (kąt naprzeciw boku `10` jest rozwarty).
:::

:::przyklad{id=mat-08-02-p03 tytul="Tales: proste równoległe (jak w informatorze)"}
Proste `k` i `l` przecinają się w punkcie `A`. Trzy równoległe proste przecinają prostą `k` w punktach `B, C, D`, a prostą `l` w punktach `G, F, E` (kolejno). Wiadomo, że `|BC| = 30`, `|CD| = 20`, `|GF| = 21`. Oblicz `|FE|`.

1. Z twierdzenia Talesa odcinki kolejne są proporcjonalne: `(|BC|) / (|CD|) = (|GF|) / (|FE|)`.
2. `30 / 20 = 21 / |FE|`, więc `|FE| = 21 · 20 / 30 = 14`.
:::

:::przyklad{id=mat-08-02-p04 tytul="Wysokość trójkąta równobocznego"}
Oblicz wysokość trójkąta równobocznego o boku `a`.

Wysokość dzieli go na dwa trójkąty prostokątne o przeciwprostokątnej `a` i przyprostokątnej `a / 2`:
`h² = a² − a² / 4 = 3a² / 4`, więc `h = a√3 / 2` (wzór z karty).
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-08-02-z01 typ=abcd pkt=1 trudnosc=1}
Z których odcinków można zbudować trójkąt?

A. `2, 3, 5`  B. `4, 4, 9`  C. `5, 7, 11`  D. `1, 2, 4`

:::rozwiazanie
`11 < 5 + 7 = 12` (C). W A: `5 = 2 + 3` (spłaszczony), B: `9 > 8`, D: `4 > 3`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-08-02-z02 typ=abcd pkt=1 trudnosc=1}
Przeciwprostokątna trójkąta prostokątnego ma długość `13`, a jedna z przyprostokątnych `5`. Druga przyprostokątna ma długość

A. `8`  B. `12`  C. `√194`  D. `18`

:::rozwiazanie
`b² = 169 − 25 = 144`, `b = 12`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-02-z03 typ=abcd pkt=1 trudnosc=2}
Trójkąt o bokach `8`, `15`, `17` jest

A. ostrokątny  B. prostokątny  C. rozwartokątny  D. równoramienny

:::rozwiazanie
`64 + 225 = 289 = 17²`: prostokątny.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-02-z04 typ=pf pkt=1 trudnosc=2}
W trójkącie `ABC` kąty mają miary: przy `A` – `50°`, przy `B` – `70°`. Oceń prawdziwość zdań.

1. Najdłuższym bokiem jest `AB`.
2. Bok `BC` jest krótszy od boku `AC`.

:::rozwiazanie
Kąt przy `C` ma `60°`. Największy kąt (`70°`, przy `B`) leży naprzeciw boku `AC`, więc to `AC` jest najdłuższy.
1. F. 2. P – `BC` leży naprzeciw `50°`, `AC` naprzeciw `70°`.
:::
:::odpowiedz{poprawna="F, P"}
:::
::::

::::zadanie{id=mat-08-02-z05 typ=otwarte pkt=2 trudnosc=2}
Ramiona kąta o wierzchołku `A` przecięto dwiema prostymi równoległymi. Pierwsza przecina ramiona w punktach `B` i `D`, druga w punktach `C` i `E`, przy czym `|AB| = 4`, `|BC| = 6`, `|BD| = 3`. Oblicz `|CE|`.

:::wskazowka
Odcinki na prostych równoległych porównuj z odcinkami mierzonymi od wierzchołka: `|AB|` i `|AC|`.
:::
:::rozwiazanie
`|AC| = 4 + 6 = 10`. Trójkąty `ABD` i `ACE` są podobne: `(|BD|) / (|CE|) = (|AB|) / (|AC|)`, czyli `3 / |CE| = 4 / 10`, więc `|CE| = 7,5`.
:::
:::schemat
1 pkt – poprawna proporcja z odcinkiem `|AC| = 10`.
2 pkt – wynik `7,5`.
:::
:::odpowiedz{poprawna="7,5"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Nierówność trójkąta | najdłuższy bok < suma dwóch pozostałych |
| Twierdzenie Pitagorasa | `a² + b² = c²` |
| Trójki pitagorejskie | `3-4-5`, `5-12-13`, `8-15-17`, `7-24-25` |
| `c² > a² + b²` | trójkąt rozwartokątny |
| `c² < a² + b²` | trójkąt ostrokątny |
| Naprzeciw większego kąta | dłuższy bok |
| Twierdzenie Talesa | równoległe proste → proporcjonalne odcinki na ramionach |
| Skąd Tales? | z podobieństwa trójkątów |
| Wysokość trójkąta równobocznego | `a√3 / 2` |
