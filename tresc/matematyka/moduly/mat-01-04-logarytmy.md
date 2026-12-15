---
id: mat-01-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-01
tytul: Logarytmy
wymagania: [I.1, I.9]
powiazania: [mat-01-03, mat-01-05, mat-07-01]
czas_nauki_min: 75
status: gotowy
---

# Logarytmy

**Po co ci to.** Na każdej maturze podstawowej jest jedno lub dwa zadania zamknięte z logarytmów, zwykle „oblicz wartość wyrażenia”. To pewne punkty, jeśli rozumiesz, czym jest logarytm i znasz trzy wzory. Logarytmy wracają też w zadaniach z funkcją wykładniczą ([[mat-07-01]]).

**Wymaganie (I.9).** Uczeń stosuje związek logarytmowania z potęgowaniem i posługuje się wzorami na logarytm iloczynu, ilorazu i potęgi.

---

## Część 1. Teoria

### 1.1. Pytanie, na które odpowiada logarytm

:::teoria
Potęgowanie odpowiada na pytanie: **ile to jest 2 do potęgi 5?** Odpowiedź: 32.

Logarytm odpowiada na pytanie odwrotne: **do jakiej potęgi trzeba podnieść 2, żeby dostać 32?** Odpowiedź: do potęgi 5. Zapisujemy to:

```wzor
log₂ 32 = 5,   bo   2⁵ = 32
```

Czytamy: „logarytm przy podstawie 2 z 32 jest równy 5”.

Każdy logarytm to ukryte pytanie „do jakiej potęgi?”. Zanim zaczniesz liczyć, przeczytaj go w ten sposób:
- `log₃ 9` = do jakiej potęgi podnieść 3, żeby dostać 9? Do drugiej, więc `log₃ 9 = 2`.
- `log₁₀ 1000` = do jakiej potęgi podnieść 10, żeby dostać 1000? Do trzeciej, więc 3.
- `log₂ (1 / 8)` = do jakiej potęgi podnieść 2, żeby dostać `1 / 8`? `2⁻³ = 1 / 8`, więc −3.
:::

### 1.2. Definicja

:::wzor{karta=tak}
```wzor
logₐ b = c   ⇔   aᶜ = b
```
:::

:::teoria
Założenia: **podstawa** `a > 0` i `a ≠ 1`, **liczba logarytmowana** `b > 0`.

**Skąd te założenia.**
- `b > 0`: dodatnia liczba podniesiona do dowolnej potęgi daje zawsze wynik dodatni. Nie da się więc dostać 0 ani liczby ujemnej, czyli `log₂ (−4)` i `log₂ 0` nie istnieją.
- `a ≠ 1`: jedynka do każdej potęgi daje 1. Pytanie „do jakiej potęgi podnieść 1, żeby dostać 5?” nie ma odpowiedzi.
- `a > 0`: z ujemną podstawą potęgi o wykładnikach ułamkowych nie byłyby określone.

**Logarytm dziesiętny.** Gdy podstawa nie jest napisana, wynosi 10: `log 100 = log₁₀ 100 = 2`.
:::

### 1.3. Logarytmy, które warto znać od razu

:::teoria
Z definicji wynika kilka faktów, które działają dla każdej poprawnej podstawy `a`:

| Wzór | Dlaczego |
|---|---|
| `logₐ 1 = 0` | bo `a⁰ = 1` |
| `logₐ a = 1` | bo `a¹ = a` |
| `logₐ aⁿ = n` | bo `aⁿ = aⁿ` (pytanie zawiera odpowiedź) |
| `a^(logₐ b) = b` | logarytm to wykładnik, który z `a` robi `b` |

Przykłady: `log₅ 1 = 0`, `log₇ 7 = 1`, `log₂ 2¹⁰ = 10`, `3^(log₃ 5) = 5`.
:::

### 1.4. Trzy wzory na działania

:::wzor{karta=tak}
```wzor
logₐ (b · c) = logₐ b + logₐ c
```
```wzor
logₐ (b / c) = logₐ b − logₐ c
```
```wzor
logₐ bⁿ = n · logₐ b
```
:::

:::teoria
**Skąd się biorą.** Logarytm to wykładnik, a wykładniki zachowują się zgodnie z prawami potęg z [[mat-01-03]]:

- Przy mnożeniu potęg wykładniki się **dodaje** (`2³ · 2⁴ = 2⁷`), więc logarytm iloczynu to **suma** logarytmów.
  Sprawdzenie: `log₂ (8 · 16) = log₂ 128 = 7`, a `log₂ 8 + log₂ 16 = 3 + 4 = 7`.
- Przy dzieleniu wykładniki się **odejmuje**, więc logarytm ilorazu to **różnica**.
- Przy potęgowaniu potęgi wykładniki się **mnoży**, więc wykładnik „wychodzi” przed logarytm.

**Wszystkie trzy wzory działają tylko przy tej samej podstawie.** `log₂ 8 + log₃ 9` liczy się osobno: `3 + 2 = 5`.

**Wzory działają w obie strony.** Na maturze częściej używa się ich „od prawej do lewej”, czyli do łączenia: `log₆ 4 + log₆ 9 = log₆ 36 = 2`.
:::

:::pulapka
Nie ma wzoru na logarytm sumy. `log₂ (4 + 4)` to nie `log₂ 4 + log₂ 4`. Liczy się `log₂ 8 = 3`, a nie `2 + 2 = 4`.
:::

### 1.5. Zamiana podstawy (na karcie wzorów)

:::wzor{karta=tak}
```wzor
logₐ b = (log_c b) / (log_c a)
```
:::

:::teoria
Na poziomie podstawowym przydaje się rzadko, ale jest na karcie wzorów. Używasz go, gdy dwa logarytmy mają różne podstawy, które są potęgami tej samej liczby, np. `log₄ 8`:

```wzor
log₄ 8 = (log₂ 8) / (log₂ 4) = 3 / 2
```

Ten sam wynik dostaniesz z definicji: `4^(3 / 2) = (√4)³ = 2³ = 8`.
:::

### 1.6. Jak obliczać logarytm „nieokrągły”

:::teoria
Plan na zadania typu „oblicz `log₃ (1 / 27) + log₉ 3`”:

1. Zapisz liczbę logarytmowaną jako potęgę podstawy: `1 / 27 = 3⁻³`.
2. Skorzystaj z `logₐ aⁿ = n`: `log₃ 3⁻³ = −3`.
3. Przy `log₉ 3` zapytaj: do jakiej potęgi podnieść 9, żeby dostać 3? `9^(1 / 2) = √9 = 3`, więc `log₉ 3 = 1 / 2`.
4. Dodaj: `−3 + 1 / 2 = −5 / 2`.

Pierwiastki zamieniaj na potęgi: `√2 = 2^(1 / 2)`, więc `log₂ √2 = 1 / 2`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-01-04-p01 tytul="Definicja w praktyce"}
**Oblicz** `log₅ 125 − log₂ (1 / 4)`.

1. `125 = 5³`, więc `log₅ 125 = 3`.
2. `1 / 4 = 2⁻²`, więc `log₂ (1 / 4) = −2`.
3. `3 − (−2) = 5`.
:::

:::przyklad{id=mat-01-04-p02 tytul="Łączenie logarytmów o tej samej podstawie"}
**Oblicz** `log₃ 18 − log₃ 2`.

1. Każdego osobno nie policzysz ładnie: 18 nie jest potęgą 3.
2. Różnica logarytmów to logarytm ilorazu: `log₃ (18 / 2) = log₃ 9`.
3. `log₃ 9 = 2`.
:::

:::przyklad{id=mat-01-04-p03 tytul="Wykładnik przed logarytm"}
**Oblicz** `2 log 5 + log 4`.

1. Liczba przed logarytmem może wejść do środka jako wykładnik: `2 log 5 = log 5² = log 25`.
2. Suma: `log 25 + log 4 = log (25 · 4) = log 100`.
3. `log 100 = 2` (podstawa 10).
:::

:::przyklad{id=mat-01-04-p04 tytul="Wyrażenie z literami"}
**Wiadomo, że** `log₂ x = 5`. **Oblicz** `log₂ (8x)` oraz `log₂ x³`.

1. `log₂ (8x) = log₂ 8 + log₂ x = 3 + 5 = 8`.
2. `log₂ x³ = 3 · log₂ x = 3 · 5 = 15`.

Nie trzeba wiedzieć, że `x = 32`. Wzory pozwalają liczyć bez tego.
:::

:::przyklad{id=mat-01-04-p05 tytul="Dziedzina: kiedy logarytm istnieje"}
**Dla jakich `x` istnieje** `log₃ (x − 2)`?

1. Liczba logarytmowana musi być dodatnia: `x − 2 > 0`.
2. `x > 2`, czyli `x ∈ (2, ∞)`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Tabela potęg = tabela logarytmów.** `2¹⁰ = 1024` to to samo co `log₂ 1024 = 10`. Potęgi z [[mat-01-03]] (2, 3, 5 i 10) wystarczą na prawie każde zadanie.
:::

:::sztuczka
**Gdy odpowiedzi to liczby, a liczenie nie wychodzi,** sprawdź odpowiedzi przez definicję: jeśli odpowiedź to 3/2, sprawdź, czy podstawa do potęgi 3/2 daje liczbę logarytmowaną.
:::

:::pulapka
**Znak minus przy odwrotności.** `log₂ (1 / 8) = −3`, a nie `1 / 3` ani `−1 / 3`.
:::

:::pulapka
**Mnożenie zamiast dodawania.** `log₂ 4 · log₂ 8` to `2 · 3 = 6`, a nie `log₂ 32`. Wzór dotyczy logarytmu iloczynu, nie iloczynu logarytmów.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-01-04-z01 typ=abcd pkt=1 trudnosc=1}
Liczba `log₃ 81` jest równa

A. 3  B. 4  C. 27  D. 9

:::rozwiazanie
`3⁴ = 81`, więc `log₃ 81 = 4`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-04-z02 typ=abcd pkt=1 trudnosc=1}
Liczba `log₄ 2 + log₄ 8` jest równa

A. 1  B. 2  C. 3  D. 4

:::wskazowka
Ta sama podstawa: suma logarytmów to logarytm iloczynu.
:::
:::rozwiazanie
`log₄ (2 · 8) = log₄ 16 = 2`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-04-z03 typ=abcd pkt=1 trudnosc=2}
Liczba `log₂ 48 − log₂ 3` jest równa

A. 4  B. 5  C. `log₂ 45`  D. 16

:::rozwiazanie
`log₂ (48 / 3) = log₂ 16 = 4`. C to błąd „odejmuję liczby pod logarytmem”, D to wartość ilorazu, a nie logarytm.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-01-04-z04 typ=abcd pkt=1 trudnosc=2}
Liczba `log₅ √5` jest równa

A. `1 / 2`  B. 2  C. `√5`  D. 5

:::rozwiazanie
`√5 = 5^(1 / 2)`, więc `log₅ √5 = 1 / 2`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-01-04-z05 typ=abcd pkt=1 trudnosc=2}
Wiadomo, że `log 2 ≈ 0,301`. Wtedy `log 8` jest w przybliżeniu równy

A. 0,602  B. 0,903  C. 2,408  D. 0,027

:::rozwiazanie
`log 8 = log 2³ = 3 · log 2 ≈ 3 · 0,301 = 0,903`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-04-z06 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. `log₇ 1 = 0`
2. `log₂ (−8) = −3`
3. `2 log₃ 6 − log₃ 4 = 2`

:::rozwiazanie
1. `7⁰ = 1`. **Prawda.**
2. Logarytm z liczby ujemnej nie istnieje. **Fałsz.**
3. `2 log₃ 6 = log₃ 36`, `log₃ 36 − log₃ 4 = log₃ 9 = 2`. **Prawda.**
:::
:::odpowiedz{poprawna="P,F,P"}
:::
::::

::::zadanie{id=mat-01-04-z07 typ=krotka pkt=2 trudnosc=2}
Wiadomo, że `logₐ 2 = 3`. Oblicz `logₐ 16` oraz `logₐ (a² / 2)`.

:::wskazowka
`16 = 2⁴`. Przy drugim: logarytm ilorazu i `logₐ a² = 2`.
:::
:::rozwiazanie
1. `logₐ 16 = logₐ 2⁴ = 4 · 3 = 12`.
2. `logₐ (a² / 2) = logₐ a² − logₐ 2 = 2 − 3 = −1`.
:::
:::odpowiedz{poprawna="12; −1"}
:::
:::schemat
- 1 pkt za każdą poprawnie obliczoną wartość.
:::
::::

::::zadanie{id=mat-01-04-z08 typ=krotka pkt=2 trudnosc=3}
Oblicz `log₃ 54 + log₃ (1 / 2) − log₂ 8 · log₈ 2`.

:::wskazowka
Dwa pierwsze połącz w jeden logarytm. W iloczynie policz każdy czynnik osobno z definicji.
:::
:::rozwiazanie
1. `log₃ 54 + log₃ (1 / 2) = log₃ 27 = 3`.
2. `log₂ 8 = 3`, `log₈ 2 = 1 / 3` (bo `8^(1 / 3) = 2`).
3. Iloczyn: `3 · 1 / 3 = 1`.
4. Wynik: `3 − 1 = 2`.
:::
:::odpowiedz{poprawna="2"}
:::
:::schemat
- 1 pkt: poprawne połączenie dwóch pierwszych logarytmów lub obliczenie iloczynu.
- 2 pkt: wynik 2.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| `logₐ b = c` oznacza | `aᶜ = b` |
| Założenia logarytmu | `a > 0`, `a ≠ 1`, `b > 0` |
| `logₐ 1` | 0 |
| `logₐ a` | 1 |
| `logₐ (b · c)` | `logₐ b + logₐ c` |
| `logₐ (b / c)` | `logₐ b − logₐ c` |
| `logₐ bⁿ` | `n · logₐ b` |
| `log 1000` (podstawa 10) | 3 |
| `log₂ (1 / 16)` | −4 |
| Czy istnieje wzór na `logₐ (b + c)`? | Nie |
