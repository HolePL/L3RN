---
id: mat-01-06
przedmiot: matematyka
poziom: podstawowy
dzial: mat-01
tytul: Wartość bezwzględna i odległość na osi
wymagania: [I.7]
powiazania: [mat-01-01, mat-01-03, mat-09-01]
czas_nauki_min: 50
status: gotowy
---

# Wartość bezwzględna i odległość na osi

**Po co ci to.** W informatorze CKE jest zadanie: „Liczba `|√5 − 1| − 3|2 − √5|` jest równa…”. Takie zadanie zamknięte pojawia się regularnie i sprawdza dwie rzeczy: czy umiesz „zdjąć” wartość bezwzględną i czy rozumiesz ją jako odległość. Oba umiejętności są w tym module.

**Zakres (wymaganie I.7).** Interpretacja algebraiczna i geometryczna wartości bezwzględnej. **Nierówności z wartością bezwzględną nie ma na poziomie podstawowym** (sprawdzone z informatorem od 2024/2025), więc ich tu nie ćwiczymy.

---

## Część 1. Teoria

### 1.1. Wartość bezwzględna jako odległość od zera

:::teoria
**Wartość bezwzględna** liczby `a`, zapisywana `|a|`, to **odległość tej liczby od zera na osi liczbowej**.

- `|5| = 5`, bo 5 leży 5 jednostek od zera.
- `|−5| = 5`, bo −5 też leży 5 jednostek od zera, tylko po drugiej stronie.
- `|0| = 0`.

Odległość nie może być ujemna, więc **`|a| ≥ 0` zawsze**.

Potocznie: wartość bezwzględna „zabiera minus”. To działa dla liczb, ale nie dla wyrażeń z literami (zobacz 1.2).
:::

### 1.2. Definicja algebraiczna

:::wzor
```wzor
|a| = a,   gdy  a ≥ 0
```
```wzor
|a| = −a,   gdy  a < 0
```
:::

:::teoria
**Dlaczego `−a`.** Jeśli `a` jest ujemne, np. `a = −3`, to `−a = −(−3) = 3`. Minus przed ujemną liczbą daje liczbę dodatnią. Definicja mówi więc: liczbę nieujemną zostaw, a ujemną zamień na przeciwną.

**Najważniejsza umiejętność: zdejmowanie wartości bezwzględnej z wyrażenia.** Zanim opuścisz kreski, sprawdź **znak** tego, co jest w środku:

1. Jeśli wyrażenie jest **nieujemne**, opuszczasz kreski bez zmian.
2. Jeśli jest **ujemne**, opuszczasz kreski i zmieniasz znak całego wyrażenia (bierzesz je w nawias z minusem).

Przykłady:
- `|√5 − 1|`: `√5 ≈ 2,24`, więc `√5 − 1 > 0`. Wynik: `√5 − 1`.
- `|2 − √5|`: `2 − 2,24 < 0`, więc wynik: `−(2 − √5) = √5 − 2`.
- `|π − 4|`: `π ≈ 3,14 < 4`, więc wynik: `4 − π`.
:::

:::pulapka
`|2 − √5|` to nie `2 + √5`. Nie zmieniasz znaku jednego składnika, tylko **całego wyrażenia**: `−(2 − √5) = −2 + √5 = √5 − 2`.
:::

### 1.3. Wartość bezwzględna różnicy to odległość między liczbami

:::wzor
```wzor
|a − b| = odległość liczb a i b na osi
```
:::

:::teoria
Na osi liczby 2 i 7 dzieli odległość 5: `|7 − 2| = 5` i `|2 − 7| = |−5| = 5`. Kolejność odejmowania nie ma znaczenia, bo odległość jest ta sama w obie strony.

Tak samo z liczbami ujemnymi: odległość −3 od 4 to `|4 − (−3)| = |7| = 7`. Sprawdź na osi: od −3 do 0 są 3 kroki, od 0 do 4 są 4 kroki, razem 7.

**Zapis `|x − 3|` czytaj „odległość `x` od 3”.** A `|x + 2| = |x − (−2)|` czytaj „odległość `x` od −2”. Ta interpretacja jest geometryczną stroną wymagania I.7.
:::

### 1.4. Równania typu |x − a| = r (interpretacja geometryczna)

:::teoria
Równanie `|x − 3| = 2` pyta: **jakie liczby leżą w odległości 2 od liczby 3?** Na osi: idziesz od 3 o 2 w prawo i o 2 w lewo.

```wzor
x = 3 + 2 = 5   lub   x = 3 − 2 = 1
```

Ogólnie, dla `r > 0` równanie `|x − a| = r` ma dwa rozwiązania: `a − r` i `a + r`.
- Dla `r = 0` jedno rozwiązanie: `x = a`.
- Dla `r < 0` brak rozwiązań, bo odległość nie może być ujemna.

**Środek odcinka.** Liczba `a` leży dokładnie w połowie między rozwiązaniami: `3` to środek między 1 a 5.
:::

### 1.5. Własności, które się przydają

:::teoria
| Własność | Przykład |
|---|---|
| `\|a\| ≥ 0` | `\|−7\| = 7 ≥ 0` |
| `\|−a\| = \|a\|` | `\|−4\| = \|4\|` |
| `\|a · b\| = \|a\| · \|b\|` | `\|(−2) · 3\| = 6 = 2 · 3` |
| `√(a²) = \|a\|` | `√((−3)²) = 3` (zobacz [[mat-01-03]]) |

**Uwaga:** `|a + b|` zwykle **nie** jest równe `|a| + |b|`. Na przykład `|3 + (−5)| = 2`, a `|3| + |−5| = 8`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-01-06-p01 tytul="Zadanie z informatora CKE"}
**Oblicz** `|√5 − 1| − 3|2 − √5|`.

1. Znak pierwszego wyrażenia: `√5 ≈ 2,24`, więc `√5 − 1 > 0`. `|√5 − 1| = √5 − 1`.
2. Znak drugiego: `2 − √5 < 0`. `|2 − √5| = √5 − 2`.
3. Podstawiamy: `√5 − 1 − 3(√5 − 2) = √5 − 1 − 3√5 + 6`.
4. Porządkujemy: `5 − 2√5`.
:::

:::przyklad{id=mat-01-06-p02 tytul="Odległość na osi"}
**Oblicz odległość liczb −4,5 i 2,5.**

1. `|2,5 − (−4,5)| = |2,5 + 4,5| = |7| = 7`.
2. Kontrola na osi: od −4,5 do 0 jest 4,5, od 0 do 2,5 jest 2,5, razem 7.
:::

:::przyklad{id=mat-01-06-p03 tytul="Równanie jako odległość"}
**Rozwiąż** `|x + 1| = 4`.

1. `|x + 1| = |x − (−1)|`: odległość `x` od −1 wynosi 4.
2. `x = −1 + 4 = 3` lub `x = −1 − 4 = −5`.
3. Sprawdzenie: `|3 + 1| = 4`, `|−5 + 1| = |−4| = 4`.
:::

:::przyklad{id=mat-01-06-p04 tytul="Liczba z literą, gdy znamy jej przedział"}
**Wiadomo, że** `x > 3`. **Uprość** `|x − 3| + |1 − x|`.

1. `x − 3 > 0` (bo `x > 3`), więc `|x − 3| = x − 3`.
2. `1 − x < 0` (bo `x > 3 > 1`), więc `|1 − x| = −(1 − x) = x − 1`.
3. Suma: `x − 3 + x − 1 = 2x − 4`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Przybliżenia do sprawdzania znaku:** `√2 ≈ 1,41`, `√3 ≈ 1,73`, `√5 ≈ 2,24`, `√6 ≈ 2,45`, `√7 ≈ 2,65`, `π ≈ 3,14`. Przy porównaniu `√a` z liczbą całkowitą `n` porównuj kwadraty: `√10 > 3`, bo `10 > 9`.
:::

:::sztuczka
**„Większe minus mniejsze”.** Wartość bezwzględna różnicy zawsze równa się „większa liczba minus mniejsza”. `|2 − √5| = √5 − 2`, bo `√5` jest większe.
:::

:::pulapka
**Wynik ujemny po zdjęciu kresek.** Jeśli po opuszczeniu wartości bezwzględnej wyszło ci coś ujemnego, np. `2 − √5`, to na pewno jest błąd. `|…|` zawsze daje wynik `≥ 0`.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-01-06-z01 typ=abcd pkt=1 trudnosc=1}
Liczba `|−8| − |3|` jest równa

A. −11  B. −5  C. 5  D. 11

:::rozwiazanie
`|−8| = 8`, `|3| = 3`, `8 − 3 = 5`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-01-06-z02 typ=abcd pkt=1 trudnosc=2}
Liczba `|√3 − 2| + |√3 + 2|` jest równa

A. `2√3`  B. 4  C. 0  D. `4 + 2√3`

:::wskazowka
Sprawdź znak każdego wyrażenia: `√3 ≈ 1,73`.
:::
:::rozwiazanie
1. `√3 − 2 < 0`, więc `|√3 − 2| = 2 − √3`.
2. `√3 + 2 > 0`, więc `|√3 + 2| = √3 + 2`.
3. Suma: `2 − √3 + √3 + 2 = 4`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-06-z03 typ=abcd pkt=1 trudnosc=2}
Odległość między liczbami `−7` i `3` na osi liczbowej jest równa

A. 4  B. −4  C. 10  D. −10

:::rozwiazanie
`|3 − (−7)| = |10| = 10`. Odległość nie może być ujemna, więc B i D odpadają od razu.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-01-06-z04 typ=abcd pkt=1 trudnosc=2}
Rozwiązaniami równania `|x − 5| = 3` są liczby

A. 2 i 8  B. −2 i 8  C. −8 i 2  D. tylko 8

:::rozwiazanie
Liczby w odległości 3 od 5: `5 − 3 = 2` i `5 + 3 = 8`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-01-06-z05 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. `|π − 3| = π − 3`
2. Równanie `|x + 2| = −1` ma dwa rozwiązania.
3. `|1 − √2| = 1 − √2`

:::rozwiazanie
1. `π ≈ 3,14 > 3`, więc wyrażenie jest dodatnie. **Prawda.**
2. Wartość bezwzględna nie może być ujemna: brak rozwiązań. **Fałsz.**
3. `1 − √2 < 0`, więc `|1 − √2| = √2 − 1`. **Fałsz.**
:::
:::odpowiedz{poprawna="P,F,F"}
:::
::::

::::zadanie{id=mat-01-06-z06 typ=krotka pkt=2 trudnosc=3}
Oblicz wartość wyrażenia `2|3 − √10| − |√10 − 4|` i przedstaw je w postaci `a + b√10`, gdzie `a` i `b` są liczbami całkowitymi.

:::wskazowka
`√10` jest między 3 a 4, bo `9 < 10 < 16`.
:::
:::rozwiazanie
1. `3 − √10 < 0`, więc `|3 − √10| = √10 − 3`.
2. `√10 − 4 < 0`, więc `|√10 − 4| = 4 − √10`.
3. `2(√10 − 3) − (4 − √10) = 2√10 − 6 − 4 + √10 = −10 + 3√10`.
:::
:::odpowiedz{poprawna="−10 + 3√10"}
:::
:::schemat
- 1 pkt: poprawne zdjęcie obu wartości bezwzględnych.
- 2 pkt: wynik `−10 + 3√10`.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Co oznacza `\|a\|`? | odległość liczby `a` od zera |
| `\|a\|`, gdy `a < 0` | `−a` |
| `\|a − b\|` geometrycznie | odległość liczb `a` i `b` na osi |
| `\|2 − √5\|` | `√5 − 2` |
| Rozwiązania `\|x − a\| = r` dla `r > 0` | `a − r` i `a + r` |
| `\|x − a\| = r` dla `r < 0` | brak rozwiązań |
| `√(a²)` | `\|a\|` |
| Nierówności z `\|x\|` na PP? | nie ma ich w wymaganiach |
