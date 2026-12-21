---
id: mat-04-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-04
tytul: Interpretacja graficzna układu równań
wymagania: [IV.1]
powiazania: [mat-04-01, mat-04-03, mat-05-03, mat-03-01]
czas_nauki_min: 45
status: gotowy
---

# Interpretacja graficzna układu równań

**Po co ci to.** Każde równanie liniowe z dwiema niewiadomymi to **prosta** w układzie współrzędnych. Układ dwóch takich równań to dwie proste, a jego rozwiązanie to ich **punkt wspólny**. Dzięki temu rozumiesz, dlaczego układ ma jedno rozwiązanie, nie ma żadnego albo ma nieskończenie wiele, i potrafisz rozwiązać zadanie typu „wykresy funkcji przecinają się w punkcie…” bez rysowania.

**Wymagania.** IV.1: rozwiązuje układy równań liniowych z dwiema niewiadomymi, podaje **interpretację geometryczną** układów oznaczonych, nieoznaczonych i sprzecznych.

---

## Część 1. Teoria

### 1.1. Równanie z dwiema niewiadomymi to prosta

:::teoria
Weź równanie `x + y = 4`. Spełnia je wiele par: `(0, 4)`, `(1, 3)`, `(4, 0)`, `(−1, 5)`… Jeśli zaznaczysz każdą parę jako punkt w układzie współrzędnych, wszystkie ułożą się na **jednej prostej**. Ta prosta to „obraz” równania.

Żeby łatwo ją narysować i porównać z inną, przekształcamy równanie do **postaci kierunkowej** ([[mat-02-04]]):

```wzor
y = ax + b
```

- `a` to **współczynnik kierunkowy**: mówi, jak stromo i w którą stronę biegnie prosta (o ile rośnie `y`, gdy `x` rośnie o `1`).
- `b` to **wyraz wolny**: prosta przecina oś `y` w punkcie `(0, b)`.

Przykład: `x + y = 4` ⇒ `y = −x + 4`. Współczynnik `a = −1` (prosta opada), `b = 4` (przecina oś `y` w `(0, 4)`). Więcej o funkcji liniowej w [[mat-05-03]].
:::

### 1.2. Trzy położenia dwóch prostych

:::teoria
Dwie proste na płaszczyźnie mogą się ułożyć tylko na trzy sposoby. Każdemu odpowiada jeden rodzaj układu ([[mat-04-01]]):

| Położenie prostych | Porównanie `a` i `b` | Układ | Rozwiązania |
|---|---|---|---|
| **przecinają się** w jednym punkcie | różne `a` | **oznaczony** | jedno: współrzędne punktu przecięcia |
| **równoległe**, rozłączne | to samo `a`, różne `b` | **sprzeczny** | brak |
| **pokrywają się** (to ta sama prosta) | to samo `a` i to samo `b` | **nieoznaczony** | nieskończenie wiele: każdy punkt prostej |

**Dlaczego tak:** rozwiązanie układu musi leżeć na **obu** prostych naraz. Proste przecinające się mają dokładnie jeden taki punkt. Równoległe nie mają żadnego. Pokrywające się mają wszystkie punkty wspólne.

**Wniosek, który wystarczy na zadania zamknięte:** sprowadź oba równania do postaci `y = ax + b` i porównaj `a` oraz `b`. Nie musisz nic rozwiązywać.
:::

:::wzor
```wzor
y = a₁x + b₁ oraz y = a₂x + b₂
```
```wzor
a₁ ≠ a₂ ⇒ jedno rozwiązanie
```
```wzor
a₁ = a₂ oraz b₁ ≠ b₂ ⇒ brak rozwiązań
```
```wzor
a₁ = a₂ oraz b₁ = b₂ ⇒ nieskończenie wiele rozwiązań
```
:::

### 1.3. Rozwiązanie z wykresu i wykres z rozwiązania

:::teoria
**Odczytanie z wykresu.** Jeśli widzisz dwie proste przecinające się w punkcie `(2, 3)`, to rozwiązaniem układu ich równań jest `x = 2`, `y = 3`. Uwaga: odczyt z rysunku bywa niedokładny, dlatego w zadaniach otwartych zawsze **potwierdź go rachunkiem**.

**Punkt przecięcia wykresów funkcji.** Gdy pytają, gdzie przecinają się wykresy `f(x) = 2x − 1` i `g(x) = −x + 5`, rozwiązujesz układ, czyli przyrównujesz wzory: `2x − 1 = −x + 5`. Stąd `x = 2` i `y = f(2) = 3`. Punkt przecięcia: `(2, 3)`.

**Punkt leży na prostej**, gdy jego współrzędne spełniają równanie prostej. Sprawdzasz to, wstawiając `x` i `y`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-04-02-p01 tytul="Ile rozwiązań? Bez rozwiązywania"}
**Polecenie.** Ile rozwiązań ma układ `2x − y = 3` i `−6x + 3y = 9`?

1. Pierwsze: `y = 2x − 3`. Mamy `a = 2`, `b = −3`.
2. Drugie: `3y = 6x + 9`, czyli `y = 2x + 3`. Mamy `a = 2`, `b = 3`.
3. Takie samo `a`, różne `b`: proste **równoległe**, układ **sprzeczny**, brak rozwiązań.
:::

:::przyklad{id=mat-04-02-p02 tytul="Punkt przecięcia wykresów"}
**Polecenie.** Wyznacz współrzędne punktu przecięcia prostych `y = 3x − 4` i `y = −2x + 6`.

1. W punkcie przecięcia `y` jest takie samo: `3x − 4 = −2x + 6`.
2. `5x = 10`, `x = 2`.
3. `y = 3 · 2 − 4 = 2`.
4. Sprawdzenie w drugim równaniu: `−4 + 6 = 2` ✓.

**Odpowiedź:** `(2, 2)`.
:::

:::przyklad{id=mat-04-02-p03 tytul="Parametr: kiedy proste są równoległe?"}
**Polecenie.** Dla jakiej wartości `m` układ `y = (m − 1)x + 2` i `y = 3x − 5` nie ma rozwiązań?

1. Brak rozwiązań to proste równoległe: równe `a`, różne `b`.
2. `b` już są różne (`2 ≠ −5`). Potrzeba `m − 1 = 3`, czyli `m = 4`.

**Odpowiedź:** `m = 4`.
:::

:::przyklad{id=mat-04-02-p04 tytul="Opis rysunku w zadaniu"}
**Polecenie.** Prosta `k` przechodzi przez punkty `(0, 1)` i `(2, 5)`, a prosta `l` przez `(0, 4)` i `(4, 0)`. Wskaż układ równań, którego interpretacją są te proste, i jego rozwiązanie.

1. Prosta `k`: `b = 1`; od `x = 0` do `x = 2` wartość rośnie o `4`, więc `a = 4 / 2 = 2`. Równanie `y = 2x + 1`.
2. Prosta `l`: `b = 4`; od `x = 0` do `x = 4` wartość maleje o `4`, więc `a = −1`. Równanie `y = −x + 4`.
3. `2x + 1 = −x + 4`, `x = 1`, `y = 3`.

**Odpowiedź:** układ `y = 2x + 1` i `y = −x + 4`; rozwiązanie `(1, 3)`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Proporcja współczynników.** Dla układu `a₁x + b₁y = c₁` i `a₂x + b₂y = c₂` można też porównać liczby bez przekształcania: jeśli wszystkie trzy pary są proporcjonalne (np. drugie równanie to pierwsze razy `3`), proste się pokrywają. Jeśli proporcjonalne są tylko współczynniki przy `x` i `y`, a wyrazy po prawej nie, proste są równoległe.
:::

:::pulapka
**Prosta pionowa.** Równanie `x = 3` to też prosta, ale pionowa; nie da się jej zapisać jako `y = ax + b`. Układ `x = 3` i `y = 2x` ma jedno rozwiązanie `(3, 6)`.
:::

:::pulapka
**Kolejność współrzędnych.** Punkt to `(x, y)`: najpierw pozioma, potem pionowa. `(2, 5)` to nie to samo co `(5, 2)`.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-04-02-z01 typ=abcd pkt=1 trudnosc=1}
Proste o równaniach `y = 2x + 1` i `y = 2x − 3`

A. przecinają się w punkcie `(0, 1)`.  B. są równoległe.  C. pokrywają się.  D. przecinają się w punkcie `(1, −1)`.

:::rozwiazanie
Ten sam współczynnik kierunkowy `2`, różne wyrazy wolne. Proste równoległe.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-04-02-z02 typ=abcd pkt=1 trudnosc=1}
Wykresy funkcji `f(x) = x + 2` i `g(x) = −x + 6` przecinają się w punkcie

A. `(2, 4)`  B. `(4, 2)`  C. `(2, 6)`  D. `(0, 2)`

:::rozwiazanie
`x + 2 = −x + 6`, `x = 2`, `y = 4`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-04-02-z03 typ=abcd pkt=1 trudnosc=2}
Układ równań `y = 3x − 1` i `y = ax + 2` jest sprzeczny dla

A. `a = −1`  B. `a = 2`  C. `a = 3`  D. `a = −3`

:::rozwiazanie
Sprzeczny = proste równoległe = równe współczynniki kierunkowe (wyrazy wolne `−1` i `2` są różne). `a = 3`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-04-02-z04 typ=abcd pkt=1 trudnosc=2}
Ilustracją graficzną układu równań `x − 2y = 4` i `−3x + 6y = −12` są dwie proste, które

A. przecinają się w jednym punkcie.  B. są równoległe i rozłączne.  C. pokrywają się.  D. są prostopadłe.

:::rozwiazanie
Drugie równanie to pierwsze pomnożone przez `−3`. Te same proste.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-04-02-z05 typ=pf pkt=1 trudnosc=2}
Dane są proste `k: y = −2x + 5` i `l: y = x − 1`. Oceń prawdziwość zdań.

1. Punkt `(2, 1)` należy do obu prostych.
2. Proste `k` i `l` są równoległe.

:::rozwiazanie
1. `k`: `−4 + 5 = 1` ✓; `l`: `2 − 1 = 1` ✓. **Prawda.**
2. Współczynniki `−2` i `1` są różne, więc proste się przecinają. **Fałsz.**
:::
:::odpowiedz{poprawna="P,F"}
:::
::::

::::zadanie{id=mat-04-02-z06 typ=otwarte pkt=2 trudnosc=3}
Prosta `k` przechodzi przez punkty `A = (0, −2)` i `B = (3, 4)`. Prosta `l` ma równanie `y = −x + 7`. Oblicz współrzędne punktu wspólnego prostych `k` i `l`.

:::wskazowka
Najpierw wyznacz równanie prostej `k`: `b` odczytasz z punktu `A`, a `a` z przyrostu wartości między `A` i `B`.
:::
:::rozwiazanie
1. `b = −2` (punkt na osi `y`). Od `x = 0` do `x = 3` wartość rośnie z `−2` do `4`, czyli o `6`. `a = 6 / 3 = 2`. Prosta `k`: `y = 2x − 2`.
2. `2x − 2 = −x + 7`, `3x = 9`, `x = 3`.
3. `y = −3 + 7 = 4`.

Punkt wspólny to `(3, 4)`, czyli punkt `B`. (Sprawdzenie: `B` leży na `l`, bo `−3 + 7 = 4`.)
:::
:::odpowiedz{poprawna="(3, 4)"}
:::
:::schemat
- 1 pkt: poprawne równanie prostej `k`.
- 2 pkt: poprawne współrzędne punktu wspólnego.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Czym jest graficznie równanie `ax + by = c`? | prostą |
| Rozwiązanie układu na wykresie | punkt wspólny prostych |
| Różne współczynniki kierunkowe | proste się przecinają; układ oznaczony |
| To samo `a`, różne `b` | proste równoległe; układ sprzeczny |
| To samo `a` i to samo `b` | proste się pokrywają; układ nieoznaczony |
| Jak znaleźć punkt przecięcia wykresów `f` i `g`? | rozwiązać `f(x) = g(x)`, potem obliczyć `y` |
| Co oznacza `b` w `y = ax + b`? | prosta przecina oś `y` w punkcie `(0, b)` |
