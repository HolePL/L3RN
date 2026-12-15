---
id: mat-02-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-02
tytul: Mnożenie i dzielenie wyrażeń wymiernych
wymagania: [II.4, II.1]
powiazania: [mat-02-01, mat-02-02, mat-03-01, mat-03-05]
czas_nauki_min: 60
status: gotowy
---

# Mnożenie i dzielenie wyrażeń wymiernych

**Po co ci to.** Wyrażenie wymierne to „ułamek z literami”. Na maturze pojawia się w zadaniach zamkniętych (uprość, wskaż dziedzinę, oceń prawdziwość) i jako pierwszy krok w równaniach z niewiadomą w mianowniku ([[mat-03-05]]). Cała sztuka sprowadza się do dwóch rzeczy, które już znasz: działań na zwykłych ułamkach i rozkładu na czynniki ([[mat-02-01]], [[mat-02-02]]).

**Wymagania.** II.4: mnoży i dzieli wyrażenia wymierne. W zadaniach łączy się to z II.1 (wzory skróconego mnożenia), bo żeby skrócić, trzeba najpierw rozłożyć licznik i mianownik na czynniki.

---

## Część 1. Teoria

### 1.1. Co to jest wyrażenie wymierne

:::teoria
**Wyrażenie wymierne** to iloraz dwóch wielomianów, w którym mianownik nie jest wielomianem zerowym:

```wzor
W(x) = (P(x)) / (Q(x))
```

Przykłady: `3 / x`, `(x + 1) / (x − 2)`, `(2x²) / (x² − 4)`.

Nazwa pochodzi od liczb wymiernych: tak jak liczba wymierna to iloraz dwóch liczb całkowitych (`3 / 4`), tak wyrażenie wymierne to iloraz dwóch wielomianów. **Wszystkie zasady działań na ułamkach przenoszą się bez zmian.** Jeśli zawahasz się przy jakimś kroku, sprawdź go na zwykłych liczbach.
:::

### 1.2. Dziedzina: kiedy wyrażenie ma sens

:::teoria
Przez zero nie wolno dzielić. Dlatego wyrażenie wymierne ma sens (jest **określone**) tylko dla tych `x`, dla których mianownik nie jest zerem. Zbiór tych liczb to **dziedzina** wyrażenia.

**Jak wyznaczyć dziedzinę:**
1. Zapisz warunek: mianownik `≠ 0`.
2. Rozwiąż równanie „mianownik `= 0`” (najlepiej rozkładając go na czynniki).
3. Dziedzina to wszystkie liczby rzeczywiste **oprócz** znalezionych rozwiązań.

Przykład: `(x + 1) / (x² − 9)`. Mianownik: `x² − 9 = (x − 3)(x + 3)`. Zeruje się dla `x = 3` i `x = −3`. Dziedzina: `x ∈ ℝ \ {−3, 3}`.

**Dlaczego to takie ważne:** po skróceniu wyrażenie może wyglądać tak, jakby było określone wszędzie, ale dziedzina **się nie zmienia**. Liczby wykluczone na początku zostają wykluczone do końca.
:::

:::wzor{karta=tak}
```wzor
(P(x)) / (Q(x)) jest określone ⇔ Q(x) ≠ 0
```
:::

### 1.3. Skracanie

:::teoria
Skracamy tak jak ułamki: dzielimy licznik i mianownik przez **ten sam czynnik**, różny od zera.

```wzor
(a · c) / (b · c) = a / b , gdy c ≠ 0
```

Na liczbach: `6 / 15 = (2 · 3) / (5 · 3) = 2 / 5`. Najpierw rozkładasz na czynniki, potem skreślasz wspólny czynnik.

Z wyrażeniami jest tak samo:

```wzor
(x² − 4) / (x² + 2x) = ((x − 2)(x + 2)) / (x(x + 2)) = (x − 2) / x
```

dla `x ≠ 0` i `x ≠ −2` (dziedzina z wyrażenia **przed** skróceniem).

**Skąd bierzesz czynniki:** wyłączanie przed nawias ([[mat-02-02]]) i wzory skróconego mnożenia ([[mat-02-01]]): `a² − b² = (a − b)(a + b)`, `a² ± 2ab + b² = (a ± b)²`.
:::

:::pulapka
**Skracać wolno tylko czynniki, nigdy składniki.** W `(x + 3) / (x + 5)` nie skrócisz `x`, bo `x` nie jest czynnikiem całego licznika ani mianownika. Sprawdź na liczbach: dla `x = 1` mamy `4 / 6`, a „po skróceniu” wyszłoby `3 / 5`. To nie to samo.

Zasada: jeśli w liczniku lub mianowniku stoi plus albo minus **poza nawiasem**, to najpierw rozkładasz na czynniki, a dopiero potem skracasz.
:::

### 1.4. Mnożenie

:::teoria
Licznik razy licznik, mianownik razy mianownik:

```wzor
a / b · c / d = (a · c) / (b · d)
```

Dlaczego: połowa z jednej trzeciej to `1 / 2 · 1 / 3 = 1 / 6`. Dzielisz całość najpierw na 3, potem każdą część na 2, czyli razem na 6 części.

**Praktyczna kolejność** (oszczędza liczenia):
1. Rozłóż na czynniki wszystkie liczniki i mianowniki.
2. Wypisz dziedzinę: żaden mianownik nie może być zerem.
3. Skróć „na krzyż” i w pionie wszystko, co się da.
4. Dopiero to, co zostało, wymnóż.

Nie wymnażaj na początku. Gdy wymnożysz, trudniej będzie znaleźć czynniki do skrócenia.
:::

### 1.5. Dzielenie

:::teoria
Dzielenie przez ułamek to mnożenie przez jego **odwrotność**:

```wzor
a / b : c / d = a / b · d / c
```

Dlaczego: podzielić przez `1 / 2` to sprawdzić, ile połówek mieści się w liczbie; w `3` mieszczą się `6` połówek, czyli `3 : 1 / 2 = 3 · 2`.

**Uwaga na dziedzinę przy dzieleniu.** Przy `a / b : c / d` muszą być spełnione trzy warunki: `b ≠ 0`, `d ≠ 0` i **`c ≠ 0`**, bo po odwróceniu `c` trafia do mianownika. Ten trzeci warunek uczniowie najczęściej gubią.
:::

:::wzor{karta=tak}
```wzor
a / b · c / d = (ac) / (bd)
```
```wzor
a / b : c / d = (ad) / (bc)
```
:::

### 1.6. Dodawanie i odejmowanie (dla porządku)

:::teoria
Wymaganie II.4 dotyczy mnożenia i dzielenia, ale proste dodawanie przyda ci się przy równaniach. Zasada jak w ułamkach: **wspólny mianownik**.

```wzor
1 / x + 1 / (x + 1) = (x + 1) / (x(x + 1)) + x / (x(x + 1)) = (2x + 1) / (x(x + 1))
```

Dziedzina: `x ≠ 0` i `x ≠ −1`. [Z: w wymaganiach na poziom podstawowy od 2024 r. dodawanie i odejmowanie wyrażeń wymiernych nie jest wymienione osobno; kurs pokazuje je tylko w prostych przypadkach.]
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-02-03-p01 tytul="Dziedzina i skracanie"}
**Polecenie.** Wyznacz dziedzinę i skróć wyrażenie `(x² − 6x + 9) / (x² − 9)`.

1. Licznik to kwadrat różnicy: `x² − 6x + 9 = (x − 3)²`.
2. Mianownik to różnica kwadratów: `x² − 9 = (x − 3)(x + 3)`.
3. Dziedzina: `(x − 3)(x + 3) ≠ 0`, czyli `x ≠ 3` i `x ≠ −3`.
4. Skracamy jeden czynnik `(x − 3)`:

```wzor
((x − 3)²) / ((x − 3)(x + 3)) = (x − 3) / (x + 3)
```

**Odpowiedź:** dla `x ∈ ℝ \ {−3, 3}` wyrażenie jest równe `(x − 3) / (x + 3)`.
:::

:::przyklad{id=mat-02-03-p02 tytul="Mnożenie z informatora (P/F)"}
**Polecenie** (wzór zadania z informatora CKE). Dane jest wyrażenie `W(x) = (2x²) / (x² − 4) · (x − 2) / x`. Oceń zdania:
1. Wartość `W(x)` jest określona dla każdej liczby rzeczywistej `x`.
2. Jeżeli wartość `W(x)` jest określona, to `W(x) = (2x) / (x + 2)`.

**Rozwiązanie.**
1. Mianowniki: `x² − 4 = (x − 2)(x + 2)` oraz `x`. Wyrażenie nie jest określone dla `x = 2`, `x = −2`, `x = 0`. Zdanie 1: **fałsz**.
2. Rozkładamy i skracamy:

```wzor
(2x²) / ((x − 2)(x + 2)) · (x − 2) / x = (2x² · (x − 2)) / ((x − 2)(x + 2) · x) = (2x) / (x + 2)
```

Skróciliśmy `(x − 2)` i jedno `x`. Zdanie 2: **prawda**.
:::

:::przyklad{id=mat-02-03-p03 tytul="Dzielenie i trzeci warunek dziedziny"}
**Polecenie.** Uprość `(x + 1) / (x − 1) : (x² + x) / (x² − 1)` i podaj, dla jakich `x` wynik jest prawdziwy.

1. Zamieniamy dzielenie na mnożenie przez odwrotność:

```wzor
(x + 1) / (x − 1) · (x² − 1) / (x² + x)
```

2. Rozkładamy: `x² − 1 = (x − 1)(x + 1)`, `x² + x = x(x + 1)`.
3. Warunki: `x − 1 ≠ 0`, `x² − 1 ≠ 0` (mianowniki na starcie) oraz `x² + x ≠ 0` (licznik dzielnika, bo trafia do mianownika). Razem: `x ≠ 1`, `x ≠ −1`, `x ≠ 0`.
4. Skracamy:

```wzor
((x + 1) · (x − 1)(x + 1)) / ((x − 1) · x(x + 1)) = (x + 1) / x
```

**Odpowiedź:** `(x + 1) / x` dla `x ∈ ℝ \ {−1, 0, 1}`.
:::

:::przyklad{id=mat-02-03-p04 tytul="Wartość wyrażenia po uproszczeniu"}
**Polecenie.** Oblicz wartość wyrażenia `(x² − 25) / (x² + 5x)` dla `x = 10`.

Najpierw upraszczamy, bo liczenie będzie łatwiejsze: `((x − 5)(x + 5)) / (x(x + 5)) = (x − 5) / x`. Dla `x = 10`: `(10 − 5) / 10 = 1 / 2`.

Sprawdzenie bez upraszczania: `(100 − 25) / (100 + 50) = 75 / 150 = 1 / 2`. Zgadza się.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Zmiana znaku w nawiasie.** `(2 − x) = −(x − 2)`. Dzięki temu skrócisz `(x − 2) / (2 − x) = −1`. Bez tej obserwacji wydaje się, że nie ma czego skracać.
:::

:::sztuczka
**Sprawdzenie liczbą.** Po uproszczeniu podstaw do wyjściowego i do końcowego wyrażenia jakąś liczbę z dziedziny (np. `x = 3` albo `x = 10`). Jeśli wyniki są różne, gdzieś jest błąd. Zajmuje to 30 sekund i wyłapuje większość pomyłek.
:::

:::pulapka
**Dziedzina liczona po skróceniu.** `(x² − 4) / (x − 2) = x + 2`, ale tylko dla `x ≠ 2`. Jeśli w zadaniu P/F zdanie brzmi „wyrażenie jest określone dla każdej liczby rzeczywistej”, odpowiedź to fałsz, choć po skróceniu mianownik zniknął.
:::

:::pulapka
**Zapomniany warunek przy dzieleniu.** Przy `A : B` sprawdź, czy licznik `B` nie jest zerem. To on trafia do mianownika.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-02-03-z01 typ=abcd pkt=1 trudnosc=1}
Wyrażenie `(x² − 16) / (x + 4)` dla `x ≠ −4` jest równe

A. `x − 4`  B. `x + 4`  C. `x − 16`  D. `x² − 4`

:::rozwiazanie
`x² − 16 = (x − 4)(x + 4)`. Po skróceniu `(x + 4)` zostaje `x − 4`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-02-03-z02 typ=abcd pkt=1 trudnosc=1}
Wyrażenie `(x + 3) / (x² − 2x)` jest określone dla każdej liczby rzeczywistej `x` różnej od

A. `−3`  B. `0` i `2`  C. `2`  D. `−3`, `0` i `2`

:::wskazowka
Liczy się tylko mianownik. Licznik może być zerem.
:::
:::rozwiazanie
`x² − 2x = x(x − 2) = 0` dla `x = 0` lub `x = 2`. Licznik nie wpływa na dziedzinę (dla `x = −3` wyrażenie ma wartość `0`, czyli jest określone).
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-02-03-z03 typ=abcd pkt=1 trudnosc=2}
Dla `x ∉ {−1, 0, 1}` wyrażenie `(x² − 1) / x · (3x) / (x + 1)` jest równe

A. `3(x + 1)`  B. `3(x − 1)`  C. `3x`  D. `(x − 1) / 3`

:::rozwiazanie
`((x − 1)(x + 1) · 3x) / (x · (x + 1)) = 3(x − 1)`. Skracamy `x` i `(x + 1)`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-02-03-z04 typ=abcd pkt=1 trudnosc=2}
Dla `x ∉ {0, 3}` wyrażenie `(x − 3) / x : (3 − x) / (2x)` jest równe

A. `2`  B. `−2`  C. `1 / 2`  D. `−1 / 2`

:::wskazowka
`3 − x = −(x − 3)`.
:::
:::rozwiazanie
`(x − 3) / x · (2x) / (3 − x) = (x − 3) / x · (2x) / (−(x − 3)) = −2`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-02-03-z05 typ=pf pkt=1 trudnosc=2}
Dane jest wyrażenie `W(x) = (x² + 4x + 4) / (x² − 4)`. Oceń prawdziwość zdań.

1. Wyrażenie `W(x)` jest określone dla `x = 0`.
2. Dla `x` z dziedziny `W(x) = (x + 2) / (x − 2)`.

:::rozwiazanie
1. Mianownik dla `x = 0`: `−4 ≠ 0`. **Prawda.**
2. `((x + 2)²) / ((x − 2)(x + 2)) = (x + 2) / (x − 2)`. **Prawda.**
:::
:::odpowiedz{poprawna="P,P"}
:::
::::

::::zadanie{id=mat-02-03-z06 typ=krotka pkt=1 trudnosc=2}
Oblicz wartość wyrażenia `(x² − 9) / (x² − 3x)` dla `x = 6`.

:::rozwiazanie
Upraszczamy: `((x − 3)(x + 3)) / (x(x − 3)) = (x + 3) / x`. Dla `x = 6`: `9 / 6 = 3 / 2`.
:::
:::odpowiedz{poprawna="3/2"}
:::
::::

::::zadanie{id=mat-02-03-z07 typ=otwarte pkt=2 trudnosc=3}
Wykaż, że dla każdej liczby `x ∉ {−2, 0, 2}` wartość wyrażenia `(x² − 4) / (x² + 2x) : (x − 2) / (x²)` jest równa `x`.

:::wskazowka
Zamień dzielenie na mnożenie przez odwrotność, rozłóż na czynniki i skróć.
:::
:::rozwiazanie
1. `(x² − 4) / (x² + 2x) · (x²) / (x − 2)`.
2. Rozkład: `x² − 4 = (x − 2)(x + 2)`, `x² + 2x = x(x + 2)`.
3. Skracamy `(x − 2)`, `(x + 2)` i jedno `x`: `((x − 2)(x + 2) · x²) / (x(x + 2) · (x − 2)) = x² / x = x`.
4. Założenia `x ≠ −2`, `x ≠ 0`, `x ≠ 2` gwarantują, że wszystkie skracane czynniki są różne od zera, więc przekształcenia są poprawne. Co należało wykazać.
:::
:::odpowiedz{poprawna="wykazano"}
:::
:::schemat
- 1 pkt: zamiana na mnożenie i poprawny rozkład obu wyrażeń na czynniki.
- 2 pkt: poprawne skrócenie i otrzymanie `x`.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Wyrażenie wymierne | iloraz dwóch wielomianów, mianownik niezerowy |
| Jak wyznaczyć dziedzinę? | mianownik `≠ 0`; wyrzucić miejsca zerowe mianownika |
| Czy dziedzina zmienia się po skróceniu? | nie |
| Co wolno skracać? | tylko czynniki (po rozłożeniu), nigdy składniki |
| `a / b · c / d` | `(ac) / (bd)` |
| `a / b : c / d` | `a / b · d / c` |
| Trzeci warunek przy dzieleniu | licznik dzielnika `≠ 0` |
| `(x − 2) / (2 − x)` | `−1` |
| `(x² − 9) / (x + 3)` | `x − 3` dla `x ≠ −3` |
