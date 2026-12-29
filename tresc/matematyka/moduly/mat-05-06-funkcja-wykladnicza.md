---
id: mat-05-06
przedmiot: matematyka
poziom: podstawowy
dzial: mat-05
tytul: Funkcja wykładnicza i logarytmiczna w zastosowaniach
wymagania: [V.14, I.1]
powiazania: [mat-01-03, mat-01-04, mat-01-05, mat-05-01]
czas_nauki_min: 60
status: gotowy
---

# Funkcja wykładnicza i logarytmiczna w zastosowaniach

**Po co ci to.** Na maturze podstawowej funkcja wykładnicza pojawia się prawie zawsze **w zadaniu z treścią**: rozpad promieniotwórczy, wzrost liczby bakterii, lokata z procentem składanym, spadek wartości samochodu. Informator CKE ma właśnie takie zadanie: wybór wykresu zależności wykładniczej (1 pkt) i obliczenie wieku znaleziska z datowania węglem (3 pkt). Nie potrzebujesz trudnej teorii, tylko rozumienia, **co znaczy wzrost wykładniczy**, umiejętności czytania wzoru i podstawowych potęg ([[mat-01-03]]) oraz logarytmów ([[mat-01-04]]).

**Wymaganie.** V.14: posługuje się funkcjami wykładniczą i logarytmiczną, w tym ich wykresami, do opisu i interpretacji zagadnień związanych z zastosowaniami praktycznymi.

---

## Część 1. Teoria

### 1.1. Funkcja wykładnicza

:::wzor
```wzor
f(x) = aˣ,   a > 0,   a ≠ 1
```
:::

:::teoria
W funkcji wykładniczej **zmienna jest w wykładniku**. Porównaj: `x²` (zmienna w podstawie, funkcja kwadratowa) i `2ˣ` (zmienna w wykładniku, funkcja wykładnicza).

**Własności:**
- dziedzina: wszystkie liczby rzeczywiste;
- zbiór wartości: `(0, +∞)` – wartości są **zawsze dodatnie**, wykres leży nad osią `x` i nigdy jej nie dotyka;
- wykres przechodzi przez punkt **`(0, 1)`**, bo `a⁰ = 1` dla każdego `a`;
- dla **`a > 1`** funkcja jest **rosnąca** (wzrost wykładniczy), dla **`0 < a < 1`** **malejąca** (zanik wykładniczy).

| `x` | −2 | −1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|
| `2ˣ` | `1 / 4` | `1 / 2` | 1 | 2 | 4 | 8 |
| `(1 / 2)ˣ` | 4 | 2 | 1 | `1 / 2` | `1 / 4` | `1 / 8` |
:::

:::teoria
**Na czym polega wzrost wykładniczy.** W funkcji liniowej ([[mat-05-03]]) w równych odstępach czasu **dodajemy** tę samą liczbę: `2, 4, 6, 8…`. W wykładniczej w równych odstępach czasu **mnożymy** przez tę samą liczbę: `2, 4, 8, 16…`. Dlatego na początku wzrost wygląda niewinnie, a potem jest gwałtowny. Bakteria dzieląca się co 20 minut po dobie daje `2⁷²` potomków.
:::

:::pulapka
Funkcja `aˣ` nigdy nie osiąga zera ani wartości ujemnych. Jeśli w zadaniu wykres wykładniczy „dochodzi” do osi `x` albo pod nią schodzi, to **nie jest** wykres funkcji wykładniczej (w zadaniu z informatora tak odrzuca się błędne rysunki).
:::

### 1.2. Typowe modele

:::teoria
| Zjawisko | Wzór | Co oznaczają litery |
|---|---|---|
| **procent składany** | `Kₙ = K · (1 + p / 100)ⁿ` | `K` – kapitał, `p` – oprocentowanie w procentach, `n` – liczba okresów ([[mat-01-05]]) |
| **spadek o `p%` co okres** | `Wₙ = W · (1 − p / 100)ⁿ` | np. wartość samochodu, który traci `p%` rocznie |
| **podwajanie** | `N(t) = N₀ · 2^(t / T)` | `N₀` – liczba na początku, `T` – czas podwojenia |
| **rozpad promieniotwórczy** | `N(t) = N₀ · (1 / 2)^(t / T)` | `T` – **czas połowicznego rozpadu** (po czasie `T` zostaje połowa) |

**Jak czytać wykładnik `t / T`:** to liczba „okresów”, które minęły. Po czasie `T` mija jeden okres (raz mnożymy), po `2T` dwa okresy (dwa razy), itd.
:::

### 1.3. Logarytm jako „odwrotność” potęgi

:::teoria
Gdy znasz wynik potęgowania, a szukasz **wykładnika**, używasz logarytmu ([[mat-01-04]]):

```wzor
aˣ = b   ⇔   x = logₐ b
```

Na maturze podstawowej zwykle wynik jest „ładny” i wystarczy zapisać liczbę jako potęgę: `2ˣ = 32`, `32 = 2⁵`, więc `x = 5`. Funkcja **logarytmiczna** `y = logₐ x` (dla `a > 1` rosnąca, dziedzina `(0, +∞)`, przechodzi przez `(1, 0)`) to „odbicie” funkcji wykładniczej względem prostej `y = x`. Przydaje się w skalach, gdzie wartości rosną o rzędy wielkości (np. skala decybeli, skala pH, skala Richtera): jeden krok w skali oznacza **mnożenie** wielkości fizycznej.
:::

:::sztuczka
**Potęgi, które warto znać na pamięć:** `2¹⁰ = 1024`, `2⁵ = 32`, `2⁶ = 64`, `3⁴ = 81`, `5³ = 125`. W zadaniach o połowicznym rozpadzie szukaj potęgi dwójki w mianowniku: `1 / 16 = (1 / 2)⁴`, czyli minęły **4** okresy.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-05-06-p01 tytul="Datowanie radiowęglowe (wzór z informatora)"}
Czas połowicznego rozpadu węgla ¹⁴C to około `5700` lat. W znalezisku zostało `1 / 16` początkowej ilości tego izotopu. Ile lat ma znalezisko (z dokładnością do stu lat)?

1. Model: `m = m₀ · (1 / 2)^(t / T)`, więc `1 / 16 = (1 / 2)^(t / T)`.
2. `1 / 16 = (1 / 2)⁴`, więc `t / T = 4`.
3. `t = 4 · 5700 = 22800`.

**Odpowiedź:** ok. `22 800` lat. **Rozumowanie bez wzoru:** po każdych 5700 latach zostaje połowa: `1 / 2`, `1 / 4`, `1 / 8`, `1 / 16`, czyli 4 okresy.
:::

:::przyklad{id=mat-05-06-p02 tytul="Bakterie"}
Liczba bakterii podwaja się co `3` godziny. Na początku było `500` bakterii. Ile będzie ich po `12` godzinach?

1. Liczba okresów: `12 / 3 = 4`.
2. `N = 500 · 2⁴ = 500 · 16 = 8000`.

**Odpowiedź:** `8000` bakterii.
:::

:::przyklad{id=mat-05-06-p03 tytul="Spadek wartości samochodu"}
Samochód kosztował `80 000 zł` i co roku traci `10%` wartości. Ile jest wart po `3` latach?

1. Co roku zostaje `90%`, czyli mnożymy przez `0,9`.
2. `W = 80000 · 0,9³ = 80000 · 0,729 = 58320`.

**Odpowiedź:** `58 320 zł`. Uwaga: to **nie** `80000 − 3 · 8000 = 56000`, bo każdy kolejny spadek liczy się od mniejszej kwoty.
:::

:::przyklad{id=mat-05-06-p04 tytul="Odczytywanie wykresu"}
Na wykresie funkcji `f(x) = aˣ` leży punkt `(2, 9)`. Wyznacz `a` i określ monotoniczność.

1. `a² = 9`, a podstawa musi być dodatnia, więc `a = 3`.
2. `a = 3 > 1`, funkcja **rosnąca**.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-05-06-z01 typ=abcd pkt=1 trudnosc=1}
Wykres funkcji `f(x) = 5ˣ` przecina oś `y` w punkcie

A. `(0, 5)`  B. `(0, 1)`  C. `(1, 0)`  D. `(0, 0)`

:::rozwiazanie
`f(0) = 5⁰ = 1`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-06-z02 typ=abcd pkt=1 trudnosc=1}
Która funkcja jest malejąca?

A. `f(x) = 3ˣ`  B. `f(x) = (3 / 2)ˣ`  C. `f(x) = (2 / 3)ˣ`  D. `f(x) = 10ˣ`

:::rozwiazanie
Malejąca, gdy podstawa jest między `0` a `1`: `2 / 3`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-05-06-z03 typ=abcd pkt=1 trudnosc=2}
Czas połowicznego rozpadu pewnego izotopu wynosi `8` dni. Po ilu dniach z `200 g` tego izotopu zostanie `25 g`?

A. `16`  B. `24`  C. `32`  D. `64`

:::rozwiazanie
`200 → 100 → 50 → 25`: trzy okresy po `8` dni, czyli `24` dni.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-06-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań dotyczących funkcji `f(x) = 2ˣ`.

1. Zbiorem wartości funkcji jest `(0, +∞)`.
2. Dla `x = −3` funkcja przyjmuje wartość ujemną.

:::rozwiazanie
1. P – wartości są zawsze dodatnie.
2. F – `2⁻³ = 1 / 8 > 0`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-05-06-z05 typ=otwarte pkt=3 trudnosc=3}
Pan Nowak wpłacił `10 000 zł` na lokatę z oprocentowaniem `5%` w skali roku, z roczną kapitalizacją odsetek. Sprawdź, czy po `2` latach będzie miał na koncie więcej niż `11 000 zł`, i oblicz, o ile procent wzrósł kapitał po tym czasie. Pomiń podatek.

:::wskazowka
Procent składany: co rok mnożysz przez `1,05`.
:::
:::rozwiazanie
`K₂ = 10000 · 1,05² = 10000 · 1,1025 = 11025`. Tak, `11025 > 11000`.
Wzrost: `1025 / 10000 = 0,1025`, czyli o `10,25%` (więcej niż `10%`, bo w drugim roku odsetki naliczono też od odsetek).
:::
:::schemat
1 pkt – poprawny model `10000 · 1,05²`.
2 pkt – obliczenie `11025 zł` i odpowiedź na pytanie.
3 pkt – wzrost o `10,25%`.
:::
:::odpowiedz{poprawna="11 025 zł (tak); wzrost o 10,25%"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Funkcja wykładnicza | `f(x) = aˣ`, `a > 0`, `a ≠ 1` |
| Punkt wspólny wszystkich wykresów `aˣ` | `(0, 1)` |
| Zbiór wartości `aˣ` | `(0, +∞)` |
| `a > 1` | rosnąca |
| `0 < a < 1` | malejąca |
| Wzrost liniowy a wykładniczy | dodawanie stałej a mnożenie przez stałą |
| Połowiczny rozpad | po czasie `T` zostaje połowa |
| `1 / 16` początkowej ilości | 4 okresy połowicznego rozpadu |
| Procent składany | `K · (1 + p / 100)ⁿ` |
| Spadek o `10%` rocznie przez 3 lata | mnożenie przez `0,9³` |
