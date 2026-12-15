---
id: mat-03-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-03
tytul: Równania i nierówności liniowe, także sprzeczne i tożsamościowe
wymagania: [III.1, III.2, III.3]
powiazania: [mat-01-01, mat-02-04, mat-04-01, mat-03-02]
czas_nauki_min: 60
status: gotowy
---

# Równania i nierówności liniowe, także sprzeczne i tożsamościowe

**Po co ci to.** Równania i nierówności liniowe są w prawie każdym zadaniu: w zadaniach z funkcją liniową ([[mat-04-01]]), z procentami, z ciągami, z geometrią. Na maturze pojawiają się też w czystej postaci, zwykle w zadaniu zamkniętym: „zbiorem rozwiązań nierówności jest przedział…”. To łatwe punkty, ale łatwo je stracić przez jeden znak.

**Wymagania.** III.1: przekształca równania i nierówności w sposób równoważny. III.2: interpretuje równania i nierówności sprzeczne oraz tożsamościowe. III.3: rozwiązuje nierówności liniowe z jedną niewiadomą.

---

## Część 1. Teoria

### 1.1. Równanie i jego rozwiązanie

:::teoria
**Równanie** to dwa wyrażenia połączone znakiem `=`, w których jest niewiadoma. **Rozwiązanie** to liczba, która po podstawieniu daje równość prawdziwą. Rozwiązać równanie to znaleźć **wszystkie** jego rozwiązania.

**Równanie liniowe** z jedną niewiadomą da się sprowadzić do postaci:

```wzor
ax + b = 0
```

Nazwa „liniowe”: wykresem funkcji `y = ax + b` jest prosta (linia). Rozwiązanie równania to miejsce, gdzie ta prosta przecina oś `x`.
:::

### 1.2. Przekształcenia równoważne

:::teoria
Równanie zmieniamy tak, żeby zbiór rozwiązań się nie zmienił. Wolno:
1. **dodać lub odjąć** tę samą liczbę lub wyrażenie po obu stronach (popularnie: „przenieść na drugą stronę ze zmianą znaku”);
2. **pomnożyć lub podzielić** obie strony przez tę samą liczbę **różną od zera**.

Dlaczego „przeniesienie ze zmianą znaku” działa: `x + 5 = 12`. Odejmujemy `5` po obu stronach: `x + 5 − 5 = 12 − 5`, czyli `x = 7`. Po lewej `5` zniknęło, po prawej pojawiło się `− 5`. To nie magia, tylko odjęcie po obu stronach.

**Mnożenie przez zero jest zabronione**, bo z każdego równania zrobi `0 = 0` i zgubimy informację.
:::

### 1.3. Ile rozwiązań może mieć równanie liniowe

:::teoria
Po uporządkowaniu masz `ax = c`. Są trzy możliwości:

| Sytuacja | Przykład | Rozwiązania | Nazwa |
|---|---|---|---|
| `a ≠ 0` | `3x = 12` | dokładnie jedno: `x = c / a` | równanie oznaczone |
| `a = 0`, `c = 0` | `0 · x = 0` | każda liczba rzeczywista | **tożsamościowe** |
| `a = 0`, `c ≠ 0` | `0 · x = 5` | brak | **sprzeczne** |

**Dlaczego tak:** w `0 · x = 5` pytamy, jaka liczba razy zero daje `5`. Żadna, bo zero razy cokolwiek to zero. W `0 · x = 0` każda liczba pasuje.

**Jak to wygląda w praktyce:** niewiadome się „skracają” i zostaje zdanie bez `x`:
- `2(x + 3) = 2x + 6` → `2x + 6 = 2x + 6` → `0 = 0`: **prawda**, czyli równanie tożsamościowe, rozwiązaniem jest `ℝ`;
- `2(x + 3) = 2x + 1` → `6 = 1`: **fałsz**, czyli równanie sprzeczne, brak rozwiązań (`∅`).

Gdy niewiadoma znika, nie panikuj: oceń, czy zostało zdanie prawdziwe, czy fałszywe.
:::

### 1.4. Nierówności liniowe

:::teoria
Nierówność rozwiązujemy prawie tak samo jak równanie. **Jedna różnica:**

> Gdy mnożysz lub dzielisz obie strony nierówności przez liczbę **ujemną**, **zmieniasz zwrot** nierówności na przeciwny.

**Dlaczego:** `2 < 5` to prawda. Pomnóż przez `−1`: `−2` i `−5`. Ale `−2 > −5`, bo na osi `−2` leży bardziej na prawo. Mnożenie przez liczbę ujemną „odbija” oś liczbową, więc to, co było mniejsze, staje się większe.

Dodawanie i odejmowanie (także liczb ujemnych) nie zmienia zwrotu. Zmienia go tylko **mnożenie i dzielenie przez liczbę ujemną**.
:::

:::wzor{karta=tak}
```wzor
a < b oraz c < 0 ⇒ ac > bc
```
:::

### 1.5. Zapis zbioru rozwiązań

:::teoria
Rozwiązaniem nierówności jest zwykle **przedział** ([[mat-01-01]]):

| Wynik | Przedział | Na osi |
|---|---|---|
| `x > 3` | `(3, +∞)` | kółko puste w 3, w prawo |
| `x ≥ 3` | `⟨3, +∞)` | kółko pełne w 3, w prawo |
| `x < −2` | `(−∞, −2)` | kółko puste w −2, w lewo |
| `x ≤ −2` | `(−∞, −2⟩` | kółko pełne w −2, w lewo |

Nierówność też może być **tożsamościowa** (np. `0 · x < 5`, czyli `0 < 5`: rozwiązaniem jest `ℝ`) albo **sprzeczna** (np. `0 · x > 5`: brak rozwiązań).
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-03-01-p01 tytul="Równanie z nawiasami"}
**Polecenie.** Rozwiąż `3(x − 2) − 2(x + 1) = 5`.

1. Mnożymy nawiasy (uwaga na minus przed drugim): `3x − 6 − 2x − 2 = 5`.
2. Porządkujemy: `x − 8 = 5`.
3. Dodajemy `8`: `x = 13`.

**Sprawdzenie:** `3 · 11 − 2 · 14 = 33 − 28 = 5`. ✓
:::

:::przyklad{id=mat-03-01-p02 tytul="Równanie z ułamkami"}
**Polecenie.** Rozwiąż `(x − 1) / 2 − (x + 2) / 3 = 1`.

1. Mnożymy obie strony przez `6` (najmniejsza wspólna wielokrotność 2 i 3). Każdy składnik:

```wzor
3(x − 1) − 2(x + 2) = 6
```

2. `3x − 3 − 2x − 4 = 6`, czyli `x − 7 = 6`.
3. `x = 13`.

**Pułapka:** licznik `(x + 2)` mnożymy przez `−2` **cały**: `−2x − 4`, a nie `−2x + 4`. Dlatego w kroku 1 bierzemy licznik w nawias.
:::

:::przyklad{id=mat-03-01-p03 tytul="Nierówność ze zmianą zwrotu"}
**Polecenie.** Rozwiąż nierówność `5 − 3x ≥ 2x − 10` i zapisz zbiór rozwiązań.

1. Przenosimy: `−3x − 2x ≥ −10 − 5`, czyli `−5x ≥ −15`.
2. Dzielimy przez `−5` i **zmieniamy zwrot**: `x ≤ 3`.
3. Zbiór rozwiązań: `(−∞, 3⟩`.

**Sprawdzenie:** dla `x = 0`: `5 ≥ −10` ✓. Dla `x = 4`: `−7 ≥ 10` ✗. Zgadza się z wynikiem.
:::

:::przyklad{id=mat-03-01-p04 tytul="Sprzeczna czy tożsamościowa?"}
**Polecenie.** Rozstrzygnij, ile rozwiązań ma każde równanie.

a) `4x − 2(2x − 1) = 2`. Po wymnożeniu: `4x − 4x + 2 = 2`, czyli `2 = 2`. Prawda zawsze: **tożsamościowe**, rozwiązaniem jest każda liczba rzeczywista.

b) `x + 3 = x − 3`. Po odjęciu `x`: `3 = −3`. Fałsz: **sprzeczne**, brak rozwiązań.
:::

:::przyklad{id=mat-03-01-p05 tytul="Najmniejsza liczba całkowita"}
**Polecenie.** Wyznacz najmniejszą liczbę całkowitą spełniającą nierówność `(2x + 1) / 3 > x − 1`.

1. Mnożymy przez `3` (dodatnie, zwrot bez zmian): `2x + 1 > 3x − 3`.
2. `2x − 3x > −3 − 1`, czyli `−x > −4`.
3. Mnożymy przez `−1`, zmieniamy zwrot: `x < 4`.

Liczby całkowite mniejsze od `4`: …, `1`, `2`, `3`. **Najmniejszej nie ma**, bo zbiór rozciąga się do `−∞`. Największa to `3`. Czytaj uważnie, o co pyta polecenie.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Unikaj dzielenia przez ujemną.** Zamiast `−5x ≥ −15` przenieś wyrazy tak, żeby `x` miało dodatni współczynnik: `5 − 3x ≥ 2x − 10` → `15 ≥ 5x` → `3 ≥ x`. To samo, co `x ≤ 3`, a nie trzeba pamiętać o zmianie zwrotu.
:::

:::sztuczka
**Sprawdź jedną liczbę z przedziału i jedną spoza.** Dwa szybkie podstawienia wyłapią pomyłkę w zwrocie nierówności.
:::

:::pulapka
**Minus przed nawiasem i przed ułamkiem.** `−(x − 3) = −x + 3`. `−(x + 2) / 3` po pomnożeniu przez `3` to `−(x + 2) = −x − 2`.
:::

:::pulapka
**Przedział domknięty przy nieskończoności.** Przy `±∞` zawsze nawias okrągły: `⟨3, +∞)`, nigdy `⟨3, +∞⟩`.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-03-01-z01 typ=abcd pkt=1 trudnosc=1}
Rozwiązaniem równania `2(x − 3) = x + 4` jest liczba

A. `1`  B. `7`  C. `10`  D. `−2`

:::rozwiazanie
`2x − 6 = x + 4`, `x = 10`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-03-01-z02 typ=abcd pkt=1 trudnosc=1}
Zbiorem wszystkich rozwiązań nierówności `3 − 2x < 7` jest przedział

A. `(−∞, −2)`  B. `(−2, +∞)`  C. `(2, +∞)`  D. `(−∞, 2)`

:::rozwiazanie
`−2x < 4`. Dzielimy przez `−2` i zmieniamy zwrot: `x > −2`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-03-01-z03 typ=abcd pkt=1 trudnosc=2}
Równanie `3(x + 2) − x = 2(x + 3)`

A. ma dokładnie jedno rozwiązanie.  B. nie ma rozwiązań.  C. ma dokładnie dwa rozwiązania.  D. ma nieskończenie wiele rozwiązań.

:::rozwiazanie
`3x + 6 − x = 2x + 6`, czyli `2x + 6 = 2x + 6`, czyli `0 = 0`. Równanie tożsamościowe.
:::
:::odpowiedz{poprawna=D}
:::
::::

::::zadanie{id=mat-03-01-z04 typ=abcd pkt=1 trudnosc=2}
Równanie `ax + 2 = 3x − 1` z niewiadomą `x` jest sprzeczne dla

A. `a = 0`  B. `a = 3`  C. `a = −3`  D. `a = 2`

:::wskazowka
Sprowadź do postaci `(a − 3)x = …`. Kiedy współczynnik przy `x` jest zerem?
:::
:::rozwiazanie
`ax − 3x = −3`, czyli `(a − 3)x = −3`. Dla `a = 3`: `0 · x = −3`, sprzeczność. Dla innych `a` jest jedno rozwiązanie.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-03-01-z05 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Nierówność `2(x − 1) > 2x − 5` jest spełniona przez każdą liczbę rzeczywistą.
2. Nierówność `x + 1 < x` nie ma rozwiązań.

:::rozwiazanie
1. `2x − 2 > 2x − 5`, czyli `−2 > −5`. Prawda zawsze. **Prawda.**
2. `1 < 0`. Fałsz zawsze, więc brak rozwiązań. **Prawda.**
:::
:::odpowiedz{poprawna="P,P"}
:::
::::

::::zadanie{id=mat-03-01-z06 typ=krotka pkt=1 trudnosc=2}
Podaj największą liczbę całkowitą spełniającą nierówność `(x + 3) / 2 − x ≥ −1`.

:::rozwiazanie
Mnożymy przez `2`: `x + 3 − 2x ≥ −2`, `−x ≥ −5`, `x ≤ 5`. Największa liczba całkowita: `5`.
:::
:::odpowiedz{poprawna="5"}
:::
::::

::::zadanie{id=mat-03-01-z07 typ=otwarte pkt=2 trudnosc=3}
Rozwiąż nierówność `(3x − 1) / 4 − (x + 1) / 2 ≤ x / 6`. Zapisz zbiór rozwiązań w postaci przedziału.

:::wskazowka
Pomnóż obie strony przez `12`. Pamiętaj o nawiasach przy licznikach.
:::
:::rozwiazanie
1. Mnożymy przez `12`: `3(3x − 1) − 6(x + 1) ≤ 2x`.
2. `9x − 3 − 6x − 6 ≤ 2x`, czyli `3x − 9 ≤ 2x`.
3. `x ≤ 9`.
4. Zbiór rozwiązań: `(−∞, 9⟩`.
:::
:::odpowiedz{poprawna="(−∞, 9⟩"}
:::
:::schemat
- 1 pkt: poprawne pozbycie się mianowników i uporządkowanie do postaci liniowej (np. `3x − 9 ≤ 2x`).
- 2 pkt: poprawny zbiór rozwiązań `(−∞, 9⟩`.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Równanie tożsamościowe | po uproszczeniu zdanie prawdziwe (np. `0 = 0`); rozwiązaniem jest `ℝ` |
| Równanie sprzeczne | po uproszczeniu zdanie fałszywe (np. `6 = 1`); brak rozwiązań |
| `ax = c`, `a ≠ 0` | jedno rozwiązanie `x = c / a` |
| Kiedy zmieniamy zwrot nierówności? | przy mnożeniu lub dzieleniu przez liczbę ujemną |
| `−2x < 4` | `x > −2` |
| `x ≥ 3` jako przedział | `⟨3, +∞)` |
| Równanie z ułamkami | pomnóż przez wspólny mianownik, liczniki w nawiasach |
