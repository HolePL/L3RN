---
id: mat-02-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-02
tytul: Przekształcanie wzorów
wymagania: [III.1, II.4]
powiazania: [mat-02-03, mat-03-01, mat-01-05]
czas_nauki_min: 45
status: gotowy
---

# Przekształcanie wzorów

**Po co ci to.** Na maturze często dostajesz wzór i masz z niego wyznaczyć inną wielkość: wysokość z pola trapezu, różnicę ciągu z wyrazu ogólnego, promień z objętości. To też podstawowa umiejętność w fizyce i chemii. Przekształcanie wzoru to nic innego jak rozwiązywanie równania, w którym zamiast liczb są litery ([[mat-03-01]]).

**Wymagania.** III.1: przekształca równania w sposób równoważny. Przy wzorach z ułamkami przydaje się II.4 ([[mat-02-03]]).

---

## Część 1. Teoria

### 1.1. Zasada: rób to samo po obu stronach

:::teoria
Wzór to równanie. Możesz z nim zrobić wszystko, co z równaniem, byle **po obu stronach jednakowo**:
- dodać lub odjąć to samo wyrażenie,
- pomnożyć lub podzielić obie strony przez to samo wyrażenie **różne od zera**,
- podnieść obie strony do kwadratu lub spierwiastkować, gdy obie strony są nieujemne.

Takie przekształcenia nazywamy **równoważnymi**: nowy wzór jest prawdziwy dokładnie wtedy, gdy stary.

**Cel:** zostawić szukaną literę **samą po jednej stronie**.
:::

### 1.2. Metoda „odwijania”: działania odwrotne w odwrotnej kolejności

:::teoria
Popatrz, co dzieje się z szukaną literą, jakby to był przepis kucharski. Potem cofaj kroki od końca, używając działań odwrotnych:

| Działanie | Odwrotne |
|---|---|
| dodawanie `+ a` | odejmowanie `− a` |
| mnożenie `· a` | dzielenie `: a` (gdy `a ≠ 0`) |
| podnoszenie do kwadratu | pierwiastkowanie (gdy wielkość jest nieujemna) |

**Przykład.** Pole trapezu: `P = ((a + b) · h) / 2`. Szukamy `h`. Co się dzieje z `h`?
1. `h` jest mnożone przez `(a + b)`,
2. wynik jest dzielony przez `2`.

Cofamy od końca:
1. Mnożymy obie strony przez `2`: `2P = (a + b) · h`.
2. Dzielimy obie strony przez `(a + b)`: `h = (2P) / (a + b)`.
:::

:::wzor{karta=tak}
```wzor
P = ((a + b) · h) / 2 ⇒ h = (2P) / (a + b)
```
:::

### 1.3. Gdy szukana litera stoi w mianowniku

:::teoria
Najpierw **pomnóż obie strony przez mianownik**, żeby litera „wyszła na górę”.

Prędkość: `v = s / t`. Szukamy `t`.
1. Mnożymy przez `t`: `v · t = s`.
2. Dzielimy przez `v`: `t = s / v`.

Sprawdzenie na liczbach: `100` km w `2` h to `v = 50` km/h. Z nowego wzoru `t = 100 / 50 = 2`. Zgadza się.
:::

### 1.4. Gdy szukana litera jest w kilku miejscach

:::teoria
Zbierz wszystkie wyrazy z tą literą po jednej stronie, a resztę po drugiej. Potem **wyłącz literę przed nawias** ([[mat-02-02]]) i podziel.

Przykład: `a = (b + x) / x`. Szukamy `x`.
1. Mnożymy przez `x`: `ax = b + x`.
2. Przenosimy: `ax − x = b`.
3. Wyłączamy: `x(a − 1) = b`.
4. Dzielimy (dla `a ≠ 1`): `x = b / (a − 1)`.
:::

### 1.5. Gdy szukana litera jest w kwadracie

:::teoria
Najpierw zostaw samo `x²`, potem spierwiastkuj. Jeśli wielkość jest długością, czasem lub masą, bierzemy tylko wynik dodatni.

Pole koła: `P = πr²`. Szukamy `r`:
1. Dzielimy przez `π`: `r² = P / π`.
2. Pierwiastkujemy (`r > 0`): `r = √(P / π)`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-02-04-p01 tytul="Ciąg arytmetyczny: wyznacz różnicę"}
**Polecenie.** Ze wzoru `aₙ = a₁ + (n − 1)r` wyznacz `r` (dla `n > 1`).

1. Odejmujemy `a₁`: `aₙ − a₁ = (n − 1)r`.
2. Dzielimy przez `(n − 1)`, które jest różne od zera, bo `n > 1`:

```wzor
r = (aₙ − a₁) / (n − 1)
```

**Zastosowanie:** gdy `a₁ = 3`, `a₁₀ = 30`, to `r = (30 − 3) / 9 = 3`.
:::

:::przyklad{id=mat-02-04-p02 tytul="Objętość stożka: wyznacz wysokość"}
**Polecenie.** Ze wzoru `V = (1 / 3)πr²h` wyznacz `h`.

1. Mnożymy przez `3`: `3V = πr²h`.
2. Dzielimy przez `πr²`:

```wzor
h = (3V) / (πr²)
```
:::

:::przyklad{id=mat-02-04-p03 tytul="Opór zastępczy: litera w kilku mianownikach"}
**Polecenie.** Ze wzoru `1 / R = 1 / a + 1 / b` wyznacz `R` (`a, b > 0`).

1. Prawa strona do wspólnego mianownika: `1 / a + 1 / b = (b + a) / (ab)`.
2. Mamy `1 / R = (a + b) / (ab)`. Odwracamy obie strony (obie są dodatnie):

```wzor
R = (ab) / (a + b)
```

**Pułapka:** nie wolno odwrócić każdego składnika osobno. `R ≠ a + b`. Sprawdź liczbami: `a = b = 2` daje `1 / R = 1`, czyli `R = 1`, a nie `4`.
:::

:::przyklad{id=mat-02-04-p04 tytul="Energia kinetyczna: litera w kwadracie"}
**Polecenie.** Ze wzoru `E = (mv²) / 2` wyznacz `v` (`v > 0`, `m > 0`).

1. Mnożymy przez `2`: `2E = mv²`.
2. Dzielimy przez `m`: `v² = (2E) / m`.
3. Pierwiastkujemy: `v = √((2E) / m)`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Sprawdzenie na liczbach.** Wymyśl proste liczby, które spełniają wzór wyjściowy (np. trapez `a = 3`, `b = 5`, `h = 2`, więc `P = 8`), i podstaw je do wzoru po przekształceniu. Jeśli wychodzi `h = 2`, wzór jest dobry.
:::

:::sztuczka
**W zadaniach zamkniętych** często szybciej jest sprawdzić odpowiedzi A–D liczbami, niż przekształcać samemu.
:::

:::pulapka
**Dzielenie przez wyrażenie, które może być zerem.** Gdy dzielisz przez `(a − 1)` lub `(n − 1)`, dopisz założenie `a ≠ 1`, `n ≠ 1`. W zadaniach otwartych brak założenia może kosztować punkt.
:::

:::pulapka
**Zgubiony nawias.** Z `2P = (a + b)h` wychodzi `h = (2P) / (a + b)`, a nie `h = 2P / a + b`. Kreska ułamkowa obejmuje cały mianownik.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-02-04-z01 typ=abcd pkt=1 trudnosc=1}
Ze wzoru `P = (a · h) / 2` wynika, że

A. `h = 2P · a`  B. `h = (2P) / a`  C. `h = P / (2a)`  D. `h = (2a) / P`

:::rozwiazanie
Mnożymy przez `2`: `2P = ah`; dzielimy przez `a`: `h = (2P) / a`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-02-04-z02 typ=abcd pkt=1 trudnosc=1}
Ze wzoru `y = 3x − 6` wynika, że

A. `x = (y + 6) / 3`  B. `x = y / 3 − 6`  C. `x = (y − 6) / 3`  D. `x = 3y + 6`

:::rozwiazanie
`y + 6 = 3x`, więc `x = (y + 6) / 3`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-02-04-z03 typ=abcd pkt=1 trudnosc=2}
Ze wzoru `S = (2a₁ + (n − 1)r) / 2 · n` wyznaczono `a₁`. Otrzymano

A. `a₁ = S / n − (n − 1)r`  B. `a₁ = (2S − (n − 1)r) / n`  C. `a₁ = (2S / n − (n − 1)r) / 2`  D. `a₁ = 2S − n(n − 1)r`

:::wskazowka
Pomnóż przez `2`, podziel przez `n`, odejmij `(n − 1)r`, podziel przez `2`.
:::
:::rozwiazanie
1. `2S = (2a₁ + (n − 1)r) · n`.
2. `(2S) / n = 2a₁ + (n − 1)r`.
3. `(2S) / n − (n − 1)r = 2a₁`.
4. `a₁ = ((2S) / n − (n − 1)r) / 2`. To odpowiedź C.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-02-04-z04 typ=abcd pkt=1 trudnosc=2}
Ze wzoru `a = (b + 2x) / x` (`x ≠ 0`, `a ≠ 2`) wynika, że

A. `x = b / (a − 2)`  B. `x = b / (a + 2)`  C. `x = (a − 2) / b`  D. `x = b(a − 2)`

:::rozwiazanie
`ax = b + 2x`, `ax − 2x = b`, `x(a − 2) = b`, `x = b / (a − 2)`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-02-04-z05 typ=krotka pkt=1 trudnosc=2}
Pole koła jest równe `36π`. Korzystając ze wzoru `P = πr²`, oblicz promień tego koła.

:::rozwiazanie
`r² = (36π) / π = 36`, `r = 6` (promień jest dodatni).
:::
:::odpowiedz{poprawna="6"}
:::
::::

::::zadanie{id=mat-02-04-z06 typ=otwarte pkt=2 trudnosc=3}
Ze wzoru `1 / f = 1 / x + 1 / y` (gdzie `f, x, y > 0` i `y ≠ f`) wyznacz `x`.

:::wskazowka
Zostaw `1 / x` po jednej stronie, sprowadź drugą stronę do wspólnego mianownika i odwróć.
:::
:::rozwiazanie
1. `1 / x = 1 / f − 1 / y`.
2. Wspólny mianownik: `1 / f − 1 / y = (y − f) / (fy)`.
3. Odwracamy (obie strony dodatnie, bo `1 / x > 0`): `x = (fy) / (y − f)`.
:::
:::odpowiedz{poprawna="x = fy / (y − f)"}
:::
:::schemat
- 1 pkt: poprawne zapisanie `1 / x` jako jednego ułamka `(y − f) / (fy)`.
- 2 pkt: poprawny wynik `x = (fy) / (y − f)`.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Zasada przekształcania wzoru | to samo działanie po obu stronach |
| Kolejność „odwijania” | działania odwrotne w odwrotnej kolejności |
| Litera w mianowniku | najpierw pomnóż obie strony przez mianownik |
| Litera w kilku miejscach | zbierz po jednej stronie i wyłącz przed nawias |
| `v = s / t` ⇒ `t` | `t = s / v` |
| `P = πr²` ⇒ `r` | `r = √(P / π)` |
| `aₙ = a₁ + (n − 1)r` ⇒ `r` | `r = (aₙ − a₁) / (n − 1)` |
| Jak sprawdzić wynik? | podstawić proste liczby do obu wzorów |
