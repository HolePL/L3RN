---
id: mat-06-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-06
tytul: Ciąg arytmetyczny
wymagania: [VI.4, VI.5, VI.7]
powiazania: [mat-06-01, mat-06-03, mat-06-04, mat-05-03]
czas_nauki_min: 60
status: gotowy
---

# Ciąg arytmetyczny

**Po co ci to.** Ciąg arytmetyczny jest na maturze podstawowej **co roku**: zwykle 1–2 zadania zamknięte (wyraz ogólny, różnica, suma) i czasem zadanie otwarte. W informatorze CKE jest zadanie za 2 pkt: **wykaż, że ciąg `aₙ = 4n − 9` jest arytmetyczny**. Wszystko opiera się na dwóch wzorach z karty wzorów i jednej własności trzech kolejnych wyrazów, więc to jeden z najbardziej „opłacalnych” tematów.

**Wymagania.** VI.4: sprawdza, czy dany ciąg jest arytmetyczny lub geometryczny; VI.5: stosuje wzór na `n`-ty wyraz i na sumę `n` początkowych wyrazów ciągu arytmetycznego; VI.7: wykorzystuje własności ciągów do rozwiązywania zadań, również w kontekście praktycznym.

---

## Część 1. Teoria

### 1.1. Definicja

:::teoria
Ciąg jest **arytmetyczny**, gdy każdy następny wyraz powstaje z poprzedniego przez **dodanie tej samej liczby** `r`, zwanej **różnicą ciągu**:

```wzor
aₙ₊₁ = aₙ + r,   czyli   aₙ₊₁ − aₙ = r   dla każdego n
```

Przykłady: `3, 7, 11, 15, …` (`r = 4`); `10, 7, 4, 1, …` (`r = −3`); `5, 5, 5, …` (`r = 0`).

**Monotoniczność** ([[mat-06-01]]) wynika od razu z różnicy: `r > 0` – rosnący, `r < 0` – malejący, `r = 0` – stały.
:::

:::teoria
**Skąd to się bierze.** Ciąg arytmetyczny to „funkcja liniowa na liczbach naturalnych”: co krok dodajemy to samo, tak jak w funkcji liniowej `y = ax + b` co jednostkę dodajemy `a` ([[mat-05-03]]). Dlatego wzór ogólny ciągu arytmetycznego zawsze ma postać `aₙ = rn + b`, a jego punkty `(n, aₙ)` leżą na jednej prostej.
:::

### 1.2. Wzór na n-ty wyraz

:::wzor{karta=tak}
```wzor
aₙ = a₁ + (n − 1)r
```
:::

:::teoria
**Skąd `(n − 1)`.** Żeby z `a₁` dojść do `aₙ`, robisz `n − 1` kroków: do `a₂` jeden krok, do `a₃` dwa kroki, do `a₁₀` dziewięć kroków. Każdy krok dodaje `r`.

Przykład: `a₁ = 3`, `r = 4`. Wtedy `a₂₀ = 3 + 19 · 4 = 79`.

**Wzór między dowolnymi wyrazami:** `aₙ = aₖ + (n − k)r`. Np. `a₁₀ = a₄ + 6r`. Dzięki temu z dwóch znanych wyrazów od razu obliczysz `r`: jeśli `a₄ = 10` i `a₁₀ = 28`, to `6r = 18`, `r = 3`.
:::

### 1.3. Własność trzech kolejnych wyrazów

:::wzor{karta=tak}
```wzor
aₙ = (aₙ₋₁ + aₙ₊₁) / 2
```
:::

:::teoria
Każdy wyraz (oprócz pierwszego) jest **średnią arytmetyczną sąsiadów**. Stąd nazwa ciągu. W zadaniach najczęściej w wersji: liczby `a, b, c` (w tej kolejności) tworzą ciąg arytmetyczny wtedy i tylko wtedy, gdy

```wzor
2b = a + c
```

**Dlaczego:** `b − a = r` i `c − b = r`, więc `b − a = c − b`, czyli `2b = a + c`.
:::

:::sztuczka
Zadanie typu „dla jakiego `x` liczby `x − 1, 5, 2x + 3` tworzą ciąg arytmetyczny” rozwiązujesz jednym równaniem: `2 · 5 = (x − 1) + (2x + 3)`, czyli `10 = 3x + 2`, `x = 8 / 3`. Nie trzeba szukać `r`.
:::

### 1.4. Suma n początkowych wyrazów

:::wzor{karta=tak}
```wzor
Sₙ = (a₁ + aₙ) / 2 · n
```

```wzor
Sₙ = (2a₁ + (n − 1)r) / 2 · n
```
:::

:::teoria
**Skąd wzór (pomysł młodego Gaussa).** Dodaj `1 + 2 + … + 100`. Zapisz sumę dwa razy: raz od przodu, raz od tyłu, i dodaj w parach: `1 + 100 = 101`, `2 + 99 = 101`, … Każda z `100` par daje `101`, a policzyłeś sumę dwa razy, więc `S = 101 · 100 / 2 = 5050`.

W ciągu arytmetycznym to samo działa zawsze: pierwszy i ostatni, drugi i przedostatni… mają **tę samą sumę** `a₁ + aₙ`. Stąd `Sₙ` to **średnia z pierwszego i ostatniego wyrazu razy liczba wyrazów**. Drugi wzór dostajesz, wstawiając `aₙ = a₁ + (n − 1)r`.

**Którego wzoru użyć:** gdy znasz ostatni wyraz, pierwszego; gdy znasz różnicę, drugiego.
:::

:::pulapka
- `Sₙ` to **suma `n` wyrazów**, a nie `n`-ty wyraz. `S₅ = a₁ + a₂ + a₃ + a₄ + a₅`.
- Przy sumie „od `a₅` do `a₁₂`” policz **liczbę wyrazów**: `12 − 5 + 1 = 8`, a nie `7`.
- W zadaniach z treścią sprawdź, czy pytają o **`n`-ty wyraz** (ile w 10. miesiącu), czy o **sumę** (ile łącznie przez 10 miesięcy).
:::

### 1.5. Jak wykazać, że ciąg jest arytmetyczny

:::teoria
Oblicz `aₙ₊₁ − aₙ` dla dowolnego `n`. Jeśli wyjdzie **liczba niezależna od `n`**, ciąg jest arytmetyczny, a ta liczba to `r`. Jeśli w wyniku zostaje `n`, ciąg **nie jest** arytmetyczny.

Sprawdzenie kilku wyrazów to tylko **przykład**, nie dowód (CKE daje za to 0 pkt w zadaniu „wykaż”).
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-06-02-p01 tytul="Wykaż, że ciąg jest arytmetyczny (informator)"}
Dany jest ciąg `aₙ = 4n − 9` dla `n ≥ 1`. Wykaż, że jest arytmetyczny.

1. `aₙ₊₁ = 4(n + 1) − 9 = 4n − 5`.
2. `aₙ₊₁ − aₙ = 4n − 5 − (4n − 9) = 4`.
3. Różnica jest stała (nie zależy od `n`), więc ciąg jest arytmetyczny o różnicy `r = 4`.

(Schemat CKE: 1 pkt za zapisanie różnicy, 2 pkt za pełne uzasadnienie.)
:::

:::przyklad{id=mat-06-02-p02 tytul="Z dwóch wyrazów do wzoru ogólnego"}
W ciągu arytmetycznym `a₃ = 7` i `a₈ = 22`. Wyznacz `a₁`, `r` i wzór ogólny.

1. `a₈ = a₃ + 5r`, więc `22 = 7 + 5r`, `r = 3`.
2. `a₃ = a₁ + 2r`, więc `7 = a₁ + 6`, `a₁ = 1`.
3. `aₙ = 1 + (n − 1) · 3 = 3n − 2`.
:::

:::przyklad{id=mat-06-02-p03 tytul="Suma wyrazów"}
Oblicz sumę dwudziestu początkowych wyrazów ciągu arytmetycznego, w którym `a₁ = −5` i `r = 2`.

```wzor
S₂₀ = (2 · (−5) + 19 · 2) / 2 · 20 = (−10 + 38) / 2 · 20 = 14 · 20 = 280
```
:::

:::przyklad{id=mat-06-02-p04 tytul="Suma kolejnych liczb nieparzystych"}
Oblicz `1 + 3 + 5 + … + 99`.

1. Ciąg arytmetyczny: `a₁ = 1`, `r = 2`, `aₙ = 99`.
2. Liczba wyrazów: `1 + (n − 1) · 2 = 99`, więc `n = 50`.
3. `S₅₀ = (1 + 99) / 2 · 50 = 2500`.

Ciekawostka: suma `n` pierwszych liczb nieparzystych to zawsze `n²`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-06-02-z01 typ=abcd pkt=1 trudnosc=1}
W ciągu arytmetycznym `a₁ = 6` i `r = −2`. Wyraz `a₁₀` jest równy

A. `−12`  B. `−14`  C. `24`  D. `−20`

:::rozwiazanie
`a₁₀ = 6 + 9 · (−2) = −12`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-06-02-z02 typ=abcd pkt=1 trudnosc=2}
Liczby `x + 1`, `2x`, `11` są w podanej kolejności trzema kolejnymi wyrazami ciągu arytmetycznego. Wtedy

A. `x = 3`  B. `x = 4`  C. `x = 5`  D. `x = 6`

:::rozwiazanie
`2 · 2x = (x + 1) + 11`, więc `4x = x + 12`, `x = 4`. Sprawdzenie: `5, 8, 11`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-06-02-z03 typ=abcd pkt=1 trudnosc=2}
Suma dziesięciu początkowych wyrazów ciągu arytmetycznego `aₙ = 2n + 1` jest równa

A. `110`  B. `120`  C. `210`  D. `100`

:::rozwiazanie
`a₁ = 3`, `a₁₀ = 21`, `S₁₀ = (3 + 21) / 2 · 10 = 120`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-06-02-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Ciąg `aₙ = n² + 1` jest arytmetyczny.
2. Ciąg `aₙ = 7 − 3n` jest arytmetyczny i malejący.

:::rozwiazanie
1. F – `aₙ₊₁ − aₙ = 2n + 1`, zależy od `n`.
2. P – `aₙ₊₁ − aₙ = −3`, stała i ujemna.
:::
:::odpowiedz{poprawna="F, P"}
:::
::::

::::zadanie{id=mat-06-02-z05 typ=otwarte pkt=3 trudnosc=3}
W ciągu arytmetycznym suma pierwszego i piątego wyrazu jest równa `14`, a czwarty wyraz jest równy `10`. Oblicz sumę dwunastu początkowych wyrazów tego ciągu.

:::wskazowka
Zapisz oba warunki przez `a₁` i `r`: `a₅ = a₁ + 4r`, `a₄ = a₁ + 3r`.
:::
:::rozwiazanie
`a₁ + a₁ + 4r = 14`, czyli `a₁ + 2r = 7`.
`a₁ + 3r = 10`.
Odejmujemy: `r = 3`, więc `a₁ = 1`.
`S₁₂ = (2 · 1 + 11 · 3) / 2 · 12 = 35 · 6 = 210`.
:::
:::schemat
1 pkt – zapisanie układu równań z `a₁` i `r`.
2 pkt – obliczenie `a₁ = 1`, `r = 3`.
3 pkt – obliczenie `S₁₂ = 210`.
:::
:::odpowiedz{poprawna="210"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Ciąg arytmetyczny | co krok dodajemy tę samą liczbę `r` |
| `n`-ty wyraz | `aₙ = a₁ + (n − 1)r` |
| `a₁₀` przez `a₄` | `a₁₀ = a₄ + 6r` |
| `a, b, c` arytmetyczny ⇔ | `2b = a + c` |
| Suma (znasz `aₙ`) | `Sₙ = (a₁ + aₙ) / 2 · n` |
| Suma (znasz `r`) | `Sₙ = (2a₁ + (n − 1)r) / 2 · n` |
| `1 + 2 + … + 100` | `5050` |
| Jak wykazać, że arytmetyczny? | `aₙ₊₁ − aₙ` = stała |
| `r > 0` / `r < 0` | rosnący / malejący |
| Liczba wyrazów od `a₅` do `a₁₂` | `8` |
