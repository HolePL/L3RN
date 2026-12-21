---
id: mat-05-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-05
tytul: "Pojęcie funkcji, dziedzina, zbiór wartości, odczytywanie z wykresu"
wymagania: [V.1, V.2, V.3, V.4]
powiazania: [mat-05-02, mat-05-03, mat-01-01, mat-02-03]
czas_nauki_min: 70
status: gotowy
---

# Pojęcie funkcji, dziedzina, zbiór wartości, odczytywanie z wykresu

**Po co ci to.** Funkcje to największy dział matury. Na poziomie podstawowym kilka zadań w każdym arkuszu polega na **odczytaniu czegoś z wykresu**: dziedziny, zbioru wartości, miejsc zerowych, przedziałów, w których funkcja rośnie albo przyjmuje wartości dodatnie. To są łatwe punkty, jeśli znasz słownictwo i wiesz, gdzie patrzeć: na oś `x` czy na oś `y`. Ten moduł uczy właśnie tego. Kolejne moduły ([[mat-05-02]], [[mat-05-03]]) budują na tym.

**Wymagania.** V.1: określa funkcję za pomocą opisu, tabeli, wykresu, wzoru (także różnymi wzorami na różnych przedziałach). V.2: oblicza wartość funkcji zadanej wzorem. V.3: odczytuje i interpretuje wartości funkcji z tabel, wykresów, wzorów. V.4: odczytuje z wykresu dziedzinę, zbiór wartości, miejsca zerowe, przedziały monotoniczności, przedziały, w których funkcja przyjmuje wartości większe lub mniejsze od danej liczby, największe i najmniejsze wartości w przedziale domkniętym.

---

## Część 1. Teoria

### 1.1. Co to jest funkcja

:::teoria
**Funkcja** to przyporządkowanie, które **każdemu** elementowi jednego zbioru (argumentowi `x`) przypisuje **dokładnie jeden** element drugiego zbioru (wartość `y = f(x)`).

Dwa słowa są kluczowe:
- **każdemu**: żaden argument z dziedziny nie zostaje bez wartości;
- **dokładnie jeden**: jeden argument nie może mieć dwóch wartości.

**Przykład z życia:** każdemu uczniowi klasy przyporządkowujemy jego wzrost. To funkcja: każdy uczeń ma jeden wzrost. Przyporządkowanie „uczeń → jego rodzeństwo” nie jest funkcją, bo ktoś może mieć dwoje rodzeństwa, a ktoś nie mieć żadnego.

**Test pionowej prostej:** wykres przedstawia funkcję, jeśli każda pionowa prosta przecina go **najwyżej raz**. Okrąg nie jest wykresem funkcji: prosta pionowa przecina go w dwóch punktach.

**Sposoby opisu funkcji:**
- **słownie:** „każdej liczbie przyporządkowujemy jej kwadrat”;
- **wzorem:** `f(x) = x²`;
- **tabelą:** dla `x = 1, 2, 3` wartości `1, 4, 9`;
- **wykresem:** zbiór punktów `(x, f(x))` w układzie współrzędnych;
- **grafem:** strzałki od argumentów do wartości.
:::

### 1.2. Słowniczek

:::teoria
| Pojęcie | Co to jest | Gdzie patrzysz na wykresie |
|---|---|---|
| **argument** | liczba `x`, którą „wkładamy” do funkcji | oś `x` (pozioma) |
| **wartość** | liczba `f(x)`, którą dostajemy | oś `y` (pionowa) |
| **dziedzina** `D` | zbiór wszystkich argumentów | **rzut wykresu na oś `x`**: od najbardziej lewego do najbardziej prawego punktu |
| **zbiór wartości** `ZW` | zbiór wszystkich wartości | **rzut wykresu na oś `y`**: od najniższego do najwyższego punktu |
| **miejsce zerowe** | argument, dla którego `f(x) = 0` | punkty, w których wykres **przecina lub dotyka osi `x`**; podajesz samą liczbę `x` |
| **punkt przecięcia z osią `y`** | `(0, f(0))` | gdzie wykres przecina oś `y` |
| **funkcja rosnąca** w przedziale | gdy `x` rośnie, `f(x)` rośnie | wykres „idzie w górę” od lewej do prawej |
| **funkcja malejąca** w przedziale | gdy `x` rośnie, `f(x)` maleje | wykres „idzie w dół” |
| **funkcja stała** w przedziale | wartość się nie zmienia | wykres poziomy |
| **wartość największa / najmniejsza** | najwyższy / najniższy punkt wykresu (w danym przedziale) | podajesz współrzędną `y` |
:::

:::pulapka
**Przedziały monotoniczności podajesz na osi `x`**, nie `y`. „Funkcja rośnie w przedziale `⟨−2, 3⟩`” mówi o argumentach od `−2` do `3`.

**Miejsce zerowe to liczba, nie punkt.** Odpowiedź „miejsce zerowe: `4`”, a nie „`(4, 0)`”. Na wykresie to ten sam punkt, ale CKE pyta o argument.
:::

### 1.3. Wartość funkcji ze wzoru

:::teoria
Obliczyć `f(a)` to wstawić `a` w miejsce `x` we wzorze. Zawsze bierz wstawianą liczbę w nawias, zwłaszcza ujemną:

```wzor
f(x) = x² − 3x ⇒ f(−2) = (−2)² − 3 · (−2) = 4 + 6 = 10
```

**Odwrotne pytanie:** „dla jakiego argumentu funkcja przyjmuje wartość `5`?” to równanie `f(x) = 5`.

**Punkt `(a, b)` należy do wykresu**, gdy `f(a) = b`. Sprawdzasz, wstawiając `a` i porównując wynik z `b`.
:::

### 1.4. Dziedzina funkcji danej wzorem

:::teoria
Jeśli zadanie nie mówi inaczej, dziedzina to **wszystkie liczby, dla których wzór ma sens**. Na poziomie podstawowym są dwie przeszkody:

| Przeszkoda | Warunek | Przykład |
|---|---|---|
| ułamek | mianownik `≠ 0` ([[mat-02-03]]) | `f(x) = 3 / (x − 2)`: `x ≠ 2`, więc `D = ℝ \ {2}` |
| pierwiastek kwadratowy | wyrażenie pod pierwiastkiem `≥ 0` | `f(x) = √(x + 4)`: `x + 4 ≥ 0`, więc `D = ⟨−4, +∞)` |

Wielomian (np. `x² − 5x + 1`) jest określony dla każdej liczby: `D = ℝ`.
:::

### 1.5. Funkcja określona różnymi wzorami na różnych przedziałach

:::teoria
Czasem funkcja ma **kilka wzorów**, każdy dla innego przedziału argumentów. Przykład: opłata za parking.

```wzor
f(x) = 5 dla x ∈ (0, 1⟩
f(x) = 5 + 3(x − 1) dla x ∈ (1, 6⟩
```

gdzie `x` to czas w godzinach, a `f(x)` to opłata w zł. Pierwsza godzina kosztuje 5 zł, każda następna 3 zł.

**Jak liczyć:** najpierw sprawdź, do którego przedziału należy argument, potem użyj **tylko tego** wzoru. Dla `x = 4`: `4 ∈ (1, 6⟩`, więc `f(4) = 5 + 3 · 3 = 14`.
:::

### 1.6. Odczytywanie nierówności z wykresu

:::teoria
Pytanie „dla jakich argumentów `f(x) > 0`?” znaczy: gdzie wykres leży **nad osią `x`**? Odpowiedź to przedziały na osi `x`.

| Pytanie | Gdzie patrzysz |
|---|---|
| `f(x) > 0` | wykres nad osią `x` (bez miejsc zerowych) |
| `f(x) ≥ 0` | wykres nad osią lub na niej (z miejscami zerowymi) |
| `f(x) < 0` | wykres pod osią `x` |
| `f(x) > 2` | wykres nad poziomą prostą `y = 2` |

Końce przedziałów: dla `>` i `<` nawiasy otwarte, dla `≥` i `≤` domknięte (o ile punkt należy do dziedziny).
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

Wykresy w aplikacji opisujemy punktami. Narysuj je sobie na kartce w kratkę: łącz kolejne punkty odcinkami.

:::przyklad{id=mat-05-01-p01 tytul="Pełny odczyt z wykresu"}
**Wykres funkcji `f`** to łamana o kolejnych wierzchołkach: `(−4, 2)`, `(−2, −2)`, `(1, 4)`, `(5, 0)`. Oba końce należą do wykresu.

1. **Dziedzina:** od `x = −4` do `x = 5`: `D = ⟨−4, 5⟩`.
2. **Zbiór wartości:** najniżej `−2`, najwyżej `4`: `ZW = ⟨−2, 4⟩`.
3. **Miejsca zerowe:** na odcinku od `(−4, 2)` do `(−2, −2)` wykres przecina oś `x` w połowie, czyli dla `x = −3`. Na końcu `(5, 0)`: `x = 5`. Na odcinku od `(−2, −2)` do `(1, 4)`: wartość rośnie o `6` na długości `3`, czyli o `2` na jednostkę; z `−2` do `0` potrzeba jednej jednostki, więc `x = −1`. Miejsca zerowe: `−3`, `−1`, `5`.
4. **Monotoniczność:** maleje w `⟨−4, −2⟩`, rośnie w `⟨−2, 1⟩`, maleje w `⟨1, 5⟩`.
5. **Wartość największa:** `4` (dla `x = 1`); **najmniejsza:** `−2` (dla `x = −2`).
6. **`f(x) > 0`:** wykres nad osią dla `x ∈ ⟨−4, −3)` oraz `x ∈ (−1, 5)`.
:::

:::przyklad{id=mat-05-01-p02 tytul="Dziedzina ze wzoru"}
**Polecenie.** Wyznacz dziedzinę funkcji `f(x) = (x + 1) / (x² − 9)`.

1. Mianownik nie może być zerem: `x² − 9 ≠ 0`.
2. `(x − 3)(x + 3) ≠ 0`, więc `x ≠ 3` i `x ≠ −3`.
3. `D = ℝ \ {−3, 3}`.
:::

:::przyklad{id=mat-05-01-p03 tytul="Wartość i argument"}
**Polecenie.** Dana jest funkcja `f(x) = 2x − 7`. Oblicz `f(−3)` i wyznacz argument, dla którego `f(x) = 5`.

1. `f(−3) = 2 · (−3) − 7 = −13`.
2. `2x − 7 = 5`, `2x = 12`, `x = 6`.
:::

:::przyklad{id=mat-05-01-p04 tytul="Funkcja z tabeli"}
**Polecenie.** Funkcja `g` jest określona tabelą:

| `x` | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| `g(x)` | 3 | 0 | −1 | 0 | 3 |

Podaj dziedzinę, zbiór wartości i miejsca zerowe.

- `D = {−2, −1, 0, 1, 2}` (tylko te pięć liczb, nie przedział!).
- `ZW = {−1, 0, 3}` (każdą wartość wypisujemy raz).
- Miejsca zerowe: `−1` i `1`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Rzut na osie.** Wyobraź sobie, że wykres „rzuca cień”. Cień na oś `x` (światło z góry) to dziedzina. Cień na oś `y` (światło z boku) to zbiór wartości.
:::

:::pulapka
**Kółko puste i pełne.** Na wykresie kółko pełne oznacza, że punkt **należy** do wykresu (nawias domknięty), puste, że **nie należy** (nawias otwarty). To samo dotyczy zbioru wartości: jeśli najniższy punkt jest pustym kółkiem, ta wartość nie należy do `ZW`.
:::

:::pulapka
**Dziedzina a „dziura”.** Gdy w środku wykresu jest puste kółko, a nad nim lub pod nim nie ma innego punktu o tym samym `x`, ten argument **nie należy** do dziedziny: `D = ⟨−3, 1) ∪ (1, 4⟩`.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-05-01-z01 typ=abcd pkt=1 trudnosc=1}
Dana jest funkcja `f(x) = x² − 4x`. Wartość `f(−1)` jest równa

A. `−5`  B. `−3`  C. `3`  D. `5`

:::rozwiazanie
`(−1)² − 4 · (−1) = 1 + 4 = 5`.
:::
:::odpowiedz{poprawna=D}
:::
::::

::::zadanie{id=mat-05-01-z02 typ=abcd pkt=1 trudnosc=1}
Dziedziną funkcji `f(x) = 5 / (x + 2)` jest zbiór

A. `ℝ`  B. `ℝ \ {2}`  C. `ℝ \ {−2}`  D. `ℝ \ {0}`

:::rozwiazanie
`x + 2 ≠ 0`, czyli `x ≠ −2`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-05-01-z03 typ=abcd pkt=1 trudnosc=2}
Wykres funkcji `f` to łamana o kolejnych wierzchołkach `(−3, −1)`, `(0, 5)`, `(2, 1)`, `(4, 3)`; oba końce należą do wykresu. Zbiorem wartości funkcji `f` jest

A. `⟨−3, 4⟩`  B. `⟨−1, 5⟩`  C. `⟨1, 5⟩`  D. `⟨−1, 3⟩`

:::rozwiazanie
Najniższa wartość `−1`, najwyższa `5`. A to dziedzina (pułapka: oś `x`).
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-01-z04 typ=abcd pkt=1 trudnosc=2}
Dla funkcji z zadania 3 przedział, w którym funkcja jest malejąca, to

A. `⟨0, 2⟩`  B. `⟨−3, 0⟩`  C. `⟨2, 4⟩`  D. `⟨1, 5⟩`

:::rozwiazanie
Od `(0, 5)` do `(2, 1)` wartości spadają. Przedział na osi `x`: `⟨0, 2⟩`. D to przedział na osi `y` (pułapka).
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-01-z05 typ=pf pkt=1 trudnosc=2}
Funkcja `f` jest określona wzorem `f(x) = √(x − 1)`. Oceń prawdziwość zdań.

1. Dziedziną funkcji jest przedział `⟨1, +∞)`.
2. Punkt `(10, 3)` należy do wykresu funkcji `f`.

:::rozwiazanie
1. `x − 1 ≥ 0`, czyli `x ≥ 1`. **Prawda.**
2. `f(10) = √9 = 3`. **Prawda.**
:::
:::odpowiedz{poprawna="P,P"}
:::
::::

::::zadanie{id=mat-05-01-z06 typ=krotka pkt=1 trudnosc=2}
Opłata za wypożyczenie roweru wynosi 8 zł za pierwszą godzinę i 4 zł za każdą kolejną rozpoczętą godzinę. Ile zapłaci osoba, która wypożyczyła rower na 5 godzin?

:::rozwiazanie
`8 + 4 · 4 = 24` zł (pierwsza godzina i cztery kolejne).
:::
:::odpowiedz{poprawna="24"}
:::
::::

::::zadanie{id=mat-05-01-z07 typ=otwarte pkt=2 trudnosc=3}
Wykres funkcji `f` to łamana o kolejnych wierzchołkach `(−5, 3)`, `(−2, −3)`, `(2, 1)`, `(6, −1)`; oba końce należą do wykresu. Podaj: (a) miejsca zerowe funkcji, (b) zbiór argumentów, dla których `f(x) ≤ 0`.

:::wskazowka
Na każdym odcinku, który zmienia znak, znajdź punkt przecięcia z osią `x`: o ile zmienia się wartość na jednostkę długości?
:::
:::rozwiazanie
**(a)** Odcinek `(−5, 3)`–`(−2, −3)`: wartość spada o `6` na długości `3`, czyli o `2` na jednostkę; z `3` do `0` trzeba `1,5` jednostki: `x = −3,5`.
Odcinek `(−2, −3)`–`(2, 1)`: rośnie o `4` na długości `4`, czyli o `1` na jednostkę; z `−3` do `0` trzeba `3`: `x = 1`.
Odcinek `(2, 1)`–`(6, −1)`: spada o `2` na długości `4`, o `0,5` na jednostkę; z `1` do `0` trzeba `2`: `x = 4`.
Miejsca zerowe: `−3,5`, `1`, `4`.

**(b)** Wykres na osi lub pod nią: `⟨−3,5; 1⟩` oraz `⟨4, 6⟩`.
:::
:::odpowiedz{poprawna="(a) −3,5; 1; 4  (b) ⟨−3,5; 1⟩ ∪ ⟨4, 6⟩"}
:::
:::schemat
- 1 pkt: poprawne trzy miejsca zerowe.
- 2 pkt: poprawny zbiór w (b).
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Definicja funkcji | każdemu argumentowi dokładnie jedna wartość |
| Dziedzina na wykresie | rzut na oś `x` |
| Zbiór wartości na wykresie | rzut na oś `y` |
| Miejsce zerowe | argument, dla którego `f(x) = 0` (liczba, nie punkt) |
| Przedziały monotoniczności podaje się na osi… | `x` |
| `f(x) > 0` na wykresie | wykres nad osią `x` |
| Dziedzina `f(x) = 1 / (x − a)` | `ℝ \ {a}` |
| Dziedzina `f(x) = √(x − a)` | `⟨a, +∞)` |
| Kółko puste na wykresie | punkt nie należy do wykresu |
