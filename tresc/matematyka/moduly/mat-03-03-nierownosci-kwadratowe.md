---
id: mat-03-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-03
tytul: Nierówności kwadratowe
wymagania: [III.5, III.1]
powiazania: [mat-03-02, mat-05-04, mat-03-01, mat-01-01]
czas_nauki_min: 60
status: gotowy
---

# Nierówności kwadratowe

**Po co ci to.** Nierówność kwadratowa jest na prawie każdej maturze podstawowej, często jako zadanie otwarte za 2 punkty: „Rozwiąż nierówność `x² − 3x − 10 ≤ 0`”. Schemat jest zawsze taki sam i jeśli go opanujesz, to są pewne punkty. Potrzebujesz: rozwiązywania równań kwadratowych ([[mat-03-02]]), wyobrażenia, jak wygląda parabola ([[mat-05-04]]), i zapisu przedziałów ([[mat-01-01]]).

**Wymaganie.** III.5: rozwiązuje nierówności kwadratowe z jedną niewiadomą.

---

## Część 1. Teoria

### 1.1. O co pyta nierówność kwadratowa

:::teoria
Nierówność `ax² + bx + c > 0` (albo `≥`, `<`, `≤`) pyta: **dla jakich `x` parabola `y = ax² + bx + c` leży nad osią `x`** (albo pod nią).

To najważniejsza myśl tego modułu. Nie rozwiązujemy nierówności „przekształceniami” jak w liniowych ([[mat-03-01]]). Zamiast tego:
1. znajdujemy miejsca, gdzie parabola przecina oś `x` (miejsca zerowe),
2. sprawdzamy, w którą stronę są skierowane ramiona,
3. odczytujemy z rysunku, gdzie wykres jest nad osią, a gdzie pod nią.

| Znak | Pytanie | Co odczytujesz z wykresu |
|---|---|---|
| `> 0` | gdzie wykres jest **nad** osią? | bez miejsc zerowych |
| `≥ 0` | gdzie jest nad osią **lub na niej**? | z miejscami zerowymi |
| `< 0` | gdzie jest **pod** osią? | bez miejsc zerowych |
| `≤ 0` | gdzie jest pod osią **lub na niej**? | z miejscami zerowymi |
:::

### 1.2. Schemat w czterech krokach

:::teoria
1. **Uporządkuj:** wszystko na lewą stronę, po prawej `0`.
2. **Miejsca zerowe:** rozwiąż równanie `ax² + bx + c = 0` (najlepiej szybką metodą, [[mat-03-02]]).
3. **Szkic:** zaznacz miejsca zerowe na osi i narysuj parabolę. Ramiona **w górę**, gdy `a > 0`; **w dół**, gdy `a < 0`. Nie musisz rysować dokładnie: liczy się, przez które punkty przechodzi i w którą stronę idą ramiona.
4. **Odczytaj** odpowiedź i zapisz ją jako przedział lub sumę przedziałów. Przy `≥` oraz `≤` końce **domknięte** (nawias kwadratowy), przy `>` oraz `<` **otwarte**.
:::

:::sztuczka
**Reguła „uśmiechu”** dla `a > 0` z dwoma miejscami zerowymi `x₁ < x₂`:
- parabola jest **pod osią między** miejscami zerowymi, więc `< 0` daje przedział `(x₁, x₂)`;
- parabola jest **nad osią na zewnątrz**, więc `> 0` daje `(−∞, x₁) ∪ (x₂, +∞)`.

Dla `a < 0` jest dokładnie na odwrót. Jeśli się zawahasz, **narysuj szkic**: zajmuje 10 sekund, a egzaminator i tak lubi go widzieć.
:::

### 1.3. Trzy sytuacje: Δ > 0, Δ = 0, Δ < 0

:::teoria
**`Δ > 0` (dwa miejsca zerowe).** Typowa sytuacja, schemat z 1.2.

**`Δ = 0` (jedno miejsce zerowe `x₀`).** Parabola **dotyka** osi w jednym punkcie. Dla `a > 0`, np. `(x − 2)² ≥ 0`:
- `(x − 2)² > 0`: wszystkie `x` oprócz `2`, czyli `ℝ \ {2}`,
- `(x − 2)² ≥ 0`: każda liczba rzeczywista, `ℝ`,
- `(x − 2)² < 0`: **brak rozwiązań** (kwadrat nie jest ujemny),
- `(x − 2)² ≤ 0`: tylko `x = 2`.

**`Δ < 0` (brak miejsc zerowych).** Parabola w ogóle nie dotyka osi: cała leży nad nią (`a > 0`) albo cała pod nią (`a < 0`). Np. `x² + 1 > 0` jest prawdziwa dla **każdego** `x`, a `x² + 1 < 0` nie ma **żadnego** rozwiązania.
:::

:::pulapka
- **Nie dziel przez `x` ani przez wyrażenie z `x`.** Z `x² < 3x` nie wynika `x < 3`, bo nie wiesz, czy `x` jest dodatnie. Poprawnie: `x² − 3x < 0`, `x(x − 3) < 0`, odpowiedź `(0, 3)`.
- **Nie pierwiastkuj jak w równaniu.** `x² > 9` to **nie** `x > 3`. Parabola `x² − 9` jest nad osią na zewnątrz miejsc zerowych: `x ∈ (−∞, −3) ∪ (3, +∞)`.
- **Gdy `a < 0`**, możesz pomnożyć nierówność przez `−1`, ale wtedy **zmień zwrot** znaku nierówności. `−x² + 4 > 0` to to samo co `x² − 4 < 0`.
- Zapis `−3 < x > 3` jest błędny. Sumę przedziałów zapisuj znakiem `∪` albo słowami „`x < −3` lub `x > 3`”.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-03-03-p01 tytul="Klasyczna nierówność z deltą"}
Rozwiąż `x² − 3x − 10 ≤ 0`.

1. Już uporządkowana.
2. `Δ = 9 + 40 = 49`, `√Δ = 7`, `x₁ = (3 − 7) / 2 = −2`, `x₂ = (3 + 7) / 2 = 5`.
3. `a = 1 > 0`, ramiona w górę. Szkic: parabola przechodzi przez `−2` oraz `5`, między nimi jest pod osią.
4. Szukamy `≤ 0`: pod osią lub na niej, czyli między miejscami zerowymi, z końcami.

**Odpowiedź:** `x ∈ [−2, 5]`.
:::

:::przyklad{id=mat-03-03-p02 tytul="Ramiona w dół"}
Rozwiąż `−2x² + 8x > 0`.

1. `−2x(x − 4) > 0`, miejsca zerowe `0` oraz `4`.
2. `a = −2 < 0`, ramiona w dół: parabola jest **nad** osią między miejscami zerowymi.
3. Szukamy `> 0`, końce otwarte.

**Odpowiedź:** `x ∈ (0, 4)`.

**Inny sposób:** dzielimy przez `−2` i zmieniamy zwrot: `x² − 4x < 0`, czyli `x(x − 4) < 0`. Ramiona w górę, pod osią między `0` a `4`. Ten sam wynik.
:::

:::przyklad{id=mat-03-03-p03 tytul="Nierówność, którą trzeba uporządkować"}
Rozwiąż `x² ≥ 2x + 3`.

1. `x² − 2x − 3 ≥ 0`.
2. `Δ = 4 + 12 = 16`, `x₁ = (2 − 4) / 2 = −1`, `x₂ = (2 + 4) / 2 = 3`.
3. Ramiona w górę: nad osią na zewnątrz miejsc zerowych.

**Odpowiedź:** `x ∈ (−∞, −1] ∪ [3, +∞)`.
:::

:::przyklad{id=mat-03-03-p04 tytul="Delta ujemna"}
Rozwiąż `x² − 2x + 5 < 0`.

`Δ = 4 − 20 = −16 < 0`, brak miejsc zerowych. `a = 1 > 0`, więc cała parabola leży **nad** osią. Nigdzie nie jest pod osią.

**Odpowiedź:** nierówność nie ma rozwiązań (zbiór pusty, `∅`).
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-03-03-z01 typ=abcd pkt=1 trudnosc=1}
Zbiorem wszystkich rozwiązań nierówności `(x − 1)(x + 4) < 0` jest

A. `(−4, 1)`  B. `(−1, 4)`  C. `(−∞, −4) ∪ (1, +∞)`  D. `[−4, 1]`

:::rozwiazanie
Miejsca zerowe `1` oraz `−4`, ramiona w górę (po wymnożeniu współczynnik przy `x²` to `1`). Pod osią między miejscami zerowymi, końce otwarte.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-03-03-z02 typ=abcd pkt=1 trudnosc=1}
Nierówność `x² > 16` jest spełniona przez

A. wszystkie `x > 4`.  B. wszystkie `x ∈ (−4, 4)`.  C. wszystkie `x ∈ (−∞, −4) ∪ (4, +∞)`.  D. tylko `x = 4` oraz `x = −4`.

:::rozwiazanie
`x² − 16 > 0`, miejsca zerowe `±4`, ramiona w górę: nad osią na zewnątrz. Odpowiedź A gubi liczby mniejsze od `−4` (np. `(−5)² = 25 > 16`).
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-03-03-z03 typ=abcd pkt=1 trudnosc=2}
Ile liczb całkowitych spełnia nierówność `x² − 2x − 8 ≤ 0`?

A. 5  B. 6  C. 7  D. nieskończenie wiele

:::rozwiazanie
Miejsca zerowe: `Δ = 4 + 32 = 36`, `x₁ = −2`, `x₂ = 4`. Rozwiązanie: `[−2, 4]`. Liczby całkowite: `−2, −1, 0, 1, 2, 3, 4`, czyli 7.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-03-03-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Nierówność `x² + 4 > 0` jest spełniona przez każdą liczbę rzeczywistą.
2. Nierówność `(x − 3)² < 0` ma dokładnie jedno rozwiązanie.

:::rozwiazanie
1. P – `x² ≥ 0`, więc `x² + 4 ≥ 4 > 0`.
2. F – kwadrat nie jest ujemny, więc nierówność nie ma rozwiązań. Jedno rozwiązanie (`x = 3`) miałaby nierówność `(x − 3)² ≤ 0`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-03-03-z05 typ=otwarte pkt=2 trudnosc=2}
Rozwiąż nierówność `2x² − 5x + 2 ≥ 0`.

:::wskazowka
Policz deltę, zaznacz miejsca zerowe na osi, narysuj parabolę z ramionami w górę.
:::
:::rozwiazanie
`Δ = 25 − 16 = 9`, `√Δ = 3`, `x₁ = (5 − 3) / 4 = 1 / 2`, `x₂ = (5 + 3) / 4 = 2`.
`a = 2 > 0`, ramiona w górę, nad osią na zewnątrz miejsc zerowych, końce domknięte.
`x ∈ (−∞, 1 / 2] ∪ [2, +∞)`.
:::
:::schemat
1 pkt – poprawne miejsca zerowe (lub poprawny szkic z nimi).
2 pkt – poprawny zbiór rozwiązań.
:::
:::odpowiedz{poprawna="x ∈ (−∞, 1/2] ∪ [2, +∞)"}
:::
::::

::::zadanie{id=mat-03-03-z06 typ=otwarte pkt=2 trudnosc=2}
Rozwiąż nierówność `3x − x² > −10`.

:::wskazowka
Przenieś `−10` na lewą stronę. Uważaj: współczynnik przy `x²` jest ujemny.
:::
:::rozwiazanie
`−x² + 3x + 10 > 0`. Mnożymy przez `−1` i zmieniamy zwrot: `x² − 3x − 10 < 0`.
Miejsca zerowe: `−2` oraz `5` (jak w przykładzie 1). Ramiona w górę, pod osią między miejscami zerowymi.
`x ∈ (−2, 5)`.
:::
:::schemat
1 pkt – poprawne miejsca zerowe.
2 pkt – poprawny zbiór rozwiązań (z uwzględnieniem znaku `a` lub zmiany zwrotu).
:::
:::odpowiedz{poprawna="x ∈ (−2, 5)"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Co znaczy `ax² + bx + c > 0`? | gdzie parabola jest nad osią `x` |
| Cztery kroki | uporządkuj, miejsca zerowe, szkic, odczytaj |
| `a > 0`, szukamy `< 0` | między miejscami zerowymi |
| `a > 0`, szukamy `> 0` | na zewnątrz miejsc zerowych |
| `≥` oraz `≤` | końce domknięte |
| `x² > 9` | `x ∈ (−∞, −3) ∪ (3, +∞)` |
| `x² + 1 < 0` | brak rozwiązań |
| `(x − 2)² > 0` | `ℝ \ {2}` |
| Mnożenie przez liczbę ujemną | zmień zwrot nierówności |
| Czy wolno podzielić `x² < 3x` przez `x`? | nie |
