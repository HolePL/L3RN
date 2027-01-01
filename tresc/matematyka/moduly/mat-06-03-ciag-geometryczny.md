---
id: mat-06-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-06
tytul: Ciąg geometryczny
wymagania: [VI.4, VI.6, VI.7]
powiazania: [mat-06-01, mat-06-02, mat-06-04, mat-05-06, mat-01-05, mat-05-05]
czas_nauki_min: 60
status: gotowy
---

# Ciąg geometryczny

**Po co ci to.** Ciąg geometryczny to „brat” arytmetycznego: zamiast dodawać, **mnożymy**. Na maturze podstawowej pojawia się w zadaniach zamkniętych (iloraz, wyraz, suma) i w zadaniach otwartych, gdzie trzeba ułożyć równanie z własności trzech kolejnych wyrazów. W informatorze CKE jest takie zadanie: liczby `f(m)`, `f(1)`, `f(2)` dla `f(x) = 1 / x` mają tworzyć ciąg geometryczny; oblicz `m`. Ciąg geometryczny to też matematyka **procentu składanego** ([[mat-01-05]]) i **wzrostu wykładniczego** ([[mat-05-06]]).

**Wymagania.** VI.4: sprawdza, czy ciąg jest geometryczny; VI.6: stosuje wzór na `n`-ty wyraz i sumę `n` początkowych wyrazów ciągu geometrycznego; VI.7: zastosowania praktyczne.

---

## Część 1. Teoria

### 1.1. Definicja

:::teoria
Ciąg jest **geometryczny**, gdy każdy następny wyraz powstaje z poprzedniego przez **pomnożenie przez tę samą liczbę** `q`, zwaną **ilorazem ciągu**:

```wzor
aₙ₊₁ = aₙ · q
```

Jeśli wyrazy są różne od zera, `q = aₙ₊₁ / aₙ` (iloraz kolejnych wyrazów jest stały).

Przykłady: `2, 6, 18, 54, …` (`q = 3`); `80, 40, 20, 10, …` (`q = 1 / 2`); `3, −6, 12, −24, …` (`q = −2`, znaki naprzemienne).
:::

:::teoria
**Monotoniczność** zależy i od `q`, i od znaku `a₁` (inaczej niż w arytmetycznym):
- `q > 1` i `a₁ > 0`: rosnący (`2, 6, 18`); `q > 1` i `a₁ < 0`: malejący (`−2, −6, −18`);
- `0 < q < 1` i `a₁ > 0`: malejący (`80, 40, 20`);
- `q < 0`: znaki się przeplatają, ciąg **nie jest monotoniczny**;
- `q = 1`: stały.
:::

### 1.2. Wzór na n-ty wyraz

:::wzor{karta=tak}
```wzor
aₙ = a₁ · qⁿ⁻¹
```
:::

:::teoria
**Skąd `n − 1`.** Tak jak w arytmetycznym: z `a₁` do `aₙ` jest `n − 1` kroków, ale każdy krok to **mnożenie** przez `q`, więc `q` pojawia się w potędze `n − 1`.

Przykład: `a₁ = 5`, `q = 2`. Wtedy `a₆ = 5 · 2⁵ = 160`.

**Między dowolnymi wyrazami:** `aₙ = aₖ · qⁿ⁻ᵏ`. Jeśli `a₂ = 6` i `a₅ = 162`, to `q³ = 162 / 6 = 27`, więc `q = 3`.
:::

:::pulapka
Gdy z równania wychodzi `q²` (np. `q² = 4`), są **dwa** ilorazy: `q = 2` albo `q = −2`, i często dwa różne ciągi. Nie gub rozwiązania ujemnego, chyba że treść mówi, że wyrazy są dodatnie albo ciąg rosnący.
:::

### 1.3. Własność trzech kolejnych wyrazów

:::wzor{karta=tak}
```wzor
aₙ² = aₙ₋₁ · aₙ₊₁
```
:::

:::teoria
Liczby `a, b, c` (w tej kolejności, różne od zera) tworzą ciąg geometryczny wtedy i tylko wtedy, gdy

```wzor
b² = a · c
```

**Dlaczego:** `b / a = q` i `c / b = q`, więc `b / a = c / b`, czyli `b² = ac`. Dla liczb dodatnich oznacza to, że środkowy wyraz jest **średnią geometryczną** sąsiadów.
:::

:::sztuczka
**Arytmetyczny: `2b = a + c`. Geometryczny: `b² = a · c`.** Dodawanie zamieniasz na mnożenie, mnożenie przez 2 na potęgę 2. Tak łatwo zapamiętać oba wzory naraz.
:::

### 1.4. Suma n początkowych wyrazów

:::wzor{karta=tak}
```wzor
Sₙ = a₁ · (1 − qⁿ) / (1 − q)   dla q ≠ 1
```

```wzor
Sₙ = n · a₁   dla q = 1
```
:::

:::teoria
**Skąd wzór.** Zapisz `Sₙ = a₁ + a₁q + a₁q² + … + a₁qⁿ⁻¹` i pomnóż obie strony przez `q`: `qSₙ = a₁q + a₁q² + … + a₁qⁿ`. Odejmij: prawie wszystko się skraca, zostaje `Sₙ − qSₙ = a₁ − a₁qⁿ`, czyli `Sₙ(1 − q) = a₁(1 − qⁿ)`. Dzieląc przez `1 − q` (dlatego `q ≠ 1`), dostajesz wzór.

Przykład: `2 + 6 + 18 + 54 + 162`: `a₁ = 2`, `q = 3`, `n = 5`, `S₅ = 2 · (1 − 243) / (1 − 3) = 2 · (−242) / (−2) = 242`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-06-03-p01 tytul="Ciąg z funkcji (informator)"}
Funkcja `f(x) = 1 / x`. Oblicz `m`, dla którego `f(m)`, `f(1)`, `f(2)` są kolejnymi wyrazami ciągu geometrycznego.

1. Wyrazy: `f(m) = 1 / m`, `f(1) = 1`, `f(2) = 1 / 2`.
2. Własność: `1² = (1 / m) · (1 / 2)`, czyli `1 = 1 / (2m)`.
3. `2m = 1`, więc `m = 1 / 2`.

Sprawdzenie: `2, 1, 1 / 2` – ciąg geometryczny o ilorazie `1 / 2`.
:::

:::przyklad{id=mat-06-03-p02 tytul="Iloraz z dwóch wyrazów"}
W ciągu geometrycznym o wyrazach dodatnich `a₂ = 12` i `a₄ = 48`. Oblicz `a₁` i `a₇`.

1. `a₄ = a₂ · q²`, więc `q² = 4`; wyrazy dodatnie, więc `q = 2`.
2. `a₁ = a₂ / q = 6`.
3. `a₇ = 6 · 2⁶ = 384`.
:::

:::przyklad{id=mat-06-03-p03 tytul="Dla jakiego x ciąg jest geometryczny?"}
Liczby `x`, `x + 2`, `x + 8` tworzą w tej kolejności ciąg geometryczny. Oblicz `x`.

1. `(x + 2)² = x(x + 8)`.
2. `x² + 4x + 4 = x² + 8x`, więc `4 = 4x`, `x = 1`.
3. Sprawdzenie: `1, 3, 9` – `q = 3`.
:::

:::przyklad{id=mat-06-03-p04 tytul="Suma z ilorazem ułamkowym"}
Oblicz sumę sześciu początkowych wyrazów ciągu `64, 32, 16, …`

```wzor
S₆ = 64 · (1 − (1 / 2)⁶) / (1 − 1 / 2) = 64 · (63 / 64) / (1 / 2) = 63 · 2 = 126
```

Sprawdzenie dodawaniem: `64 + 32 + 16 + 8 + 4 + 2 = 126`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-06-03-z01 typ=abcd pkt=1 trudnosc=1}
W ciągu geometrycznym `a₁ = 3` i `q = −2`. Wyraz `a₄` jest równy

A. `24`  B. `−24`  C. `−48`  D. `48`

:::rozwiazanie
`a₄ = 3 · (−2)³ = −24`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-06-03-z02 typ=abcd pkt=1 trudnosc=1}
Iloraz ciągu geometrycznego `18, 6, 2, …` jest równy

A. `3`  B. `−12`  C. `1 / 3`  D. `−1 / 3`

:::rozwiazanie
`6 / 18 = 1 / 3`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-06-03-z03 typ=abcd pkt=1 trudnosc=2}
Liczby `4`, `x`, `9` są w podanej kolejności wyrazami ciągu geometrycznego o wyrazach dodatnich. Wtedy

A. `x = 6`  B. `x = 6,5`  C. `x = 36`  D. `x = 5`

:::rozwiazanie
`x² = 4 · 9 = 36`, wyrazy dodatnie, więc `x = 6`. (`6,5` to średnia arytmetyczna: pułapka.)
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-06-03-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Ciąg `aₙ = 5 · 3ⁿ` jest geometryczny o ilorazie `3`.
2. Ciąg geometryczny o ilorazie `q = −1` jest stały.

:::rozwiazanie
1. P – `aₙ₊₁ / aₙ = (5 · 3ⁿ⁺¹) / (5 · 3ⁿ) = 3`.
2. F – wyrazy zmieniają znak: `a, −a, a, −a, …`
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-06-03-z05 typ=otwarte pkt=3 trudnosc=3}
Trzy liczby tworzą ciąg geometryczny. Ich suma jest równa `21`, a pierwsza liczba jest równa `3`. Wyznacz te liczby.

:::wskazowka
Zapisz liczby jako `3`, `3q`, `3q²`.
:::
:::rozwiazanie
`3 + 3q + 3q² = 21`, więc `q² + q − 6 = 0`.
`Δ = 1 + 24 = 25`, `q = (−1 + 5) / 2 = 2` albo `q = (−1 − 5) / 2 = −3`.
Dla `q = 2`: `3, 6, 12`. Dla `q = −3`: `3, −9, 27`. Oba spełniają warunki (suma `21`).
:::
:::schemat
1 pkt – zapisanie równania `3 + 3q + 3q² = 21`.
2 pkt – rozwiązanie: `q = 2` lub `q = −3`.
3 pkt – podanie obu trójek liczb.
:::
:::odpowiedz{poprawna="3, 6, 12 albo 3, −9, 27"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Ciąg geometryczny | co krok mnożymy przez tę samą liczbę `q` |
| `n`-ty wyraz | `aₙ = a₁ · qⁿ⁻¹` |
| Iloraz z kolejnych wyrazów | `q = aₙ₊₁ / aₙ` |
| `a, b, c` geometryczny ⇔ | `b² = a · c` |
| Suma (`q ≠ 1`) | `Sₙ = a₁ · (1 − qⁿ) / (1 − q)` |
| Suma (`q = 1`) | `Sₙ = n · a₁` |
| `q < 0` | znaki naprzemienne, brak monotoniczności |
| Z `q² = 9` | `q = 3` lub `q = −3` |
| Arytmetyczny vs geometryczny | `2b = a + c` vs `b² = ac` |
