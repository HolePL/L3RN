---
id: mat-05-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-05
tytul: "Przesunięcia wykresów: y = f(x − a), y = f(x) + b"
wymagania: [V.12]
powiazania: [mat-05-01, mat-05-03, mat-05-04]
czas_nauki_min: 45
status: gotowy
---

# Przesunięcia wykresów: y = f(x − a), y = f(x) + b

**Po co ci to.** Na maturze dostajesz wykres jakiejś funkcji `f` i pytanie: jak wygląda wykres `f(x − 3)` albo `f(x) + 2`? Albo odwrotnie: o jaki wektor przesunięto wykres, skoro wzór zmienił się w określony sposób. To ważne też przy funkcji kwadratowej ([[mat-05-04]]): postać kanoniczna `a(x − p)² + q` to po prostu wykres `ax²` przesunięty.

**Wymagania.** V.12: na podstawie wykresu funkcji `y = f(x)` szkicuje wykresy funkcji `y = f(x − a)` oraz `y = f(x) + b`.

---

## Część 1. Teoria

### 1.1. Przesunięcie w górę i w dół: f(x) + b

:::teoria
Wykres `y = f(x) + b` powstaje z wykresu `y = f(x)` przez **przesunięcie o `b` jednostek w pionie**:
- `b > 0`: **w górę**,
- `b < 0`: **w dół**.

**Dlaczego:** dla każdego argumentu `x` nowa wartość jest o `b` większa od starej. Każdy punkt `(x, y)` przechodzi w `(x, y + b)`. Cały wykres „podnosi się” o `b`.

Przykład: `f(x) = x²` ma wierzchołek w `(0, 0)`. Wykres `y = x² + 3` ma wierzchołek w `(0, 3)`.
:::

### 1.2. Przesunięcie w prawo i w lewo: f(x − a)

:::teoria
Wykres `y = f(x − a)` powstaje z wykresu `y = f(x)` przez **przesunięcie o `a` jednostek w poziomie**:
- `a > 0`: **w prawo**,
- `a < 0`: **w lewo**.

**Uwaga na znak.** `f(x − 3)` to przesunięcie **w prawo** o 3, a `f(x + 3)` to przesunięcie **w lewo** o 3, bo `x + 3 = x − (−3)`, czyli `a = −3`. To wydaje się odwrotne do intuicji, więc zapamiętaj dlaczego:

**Dlaczego „minus” to w prawo:** nowa funkcja `g(x) = f(x − 3)` przyjmuje w punkcie `x = 3` taką wartość, jaką `f` przyjmowała w `0`: `g(3) = f(0)`. Wszystko, co działo się w `0`, dzieje się teraz w `3`, czyli 3 jednostki dalej w prawo. Funkcja „spóźnia się” o 3.

Przykład: wierzchołek `y = x²` to `(0, 0)`; wierzchołek `y = (x − 3)²` to `(3, 0)`.
:::

### 1.3. Oba przesunięcia naraz: wektor

:::teoria
Wykres `y = f(x − a) + b` to wykres `f` przesunięty o **wektor** `[a, b]`: o `a` w poziomie i o `b` w pionie.

Każdy punkt `(x, y)` przechodzi w `(x + a, y + b)`.

```wzor
y = f(x − a) + b
```

| Wzór | Wektor | Opis |
|---|---|---|
| `f(x − 2) + 5` | `[2, 5]` | 2 w prawo, 5 w górę |
| `f(x + 4) − 1` | `[−4, −1]` | 4 w lewo, 1 w dół |
| `f(x) − 3` | `[0, −3]` | 3 w dół |
| `f(x + 1)` | `[−1, 0]` | 1 w lewo |
:::

:::wzor
```wzor
(x, y) → (x + a, y + b)
```
:::

### 1.4. Co się zmienia, a co nie

:::teoria
| Cecha | Przesunięcie w pionie `+ b` | Przesunięcie w poziomie o `a` |
|---|---|---|
| dziedzina | bez zmian | przesuwa się o `a` |
| zbiór wartości | przesuwa się o `b` | bez zmian |
| miejsca zerowe | zwykle się zmieniają (trzeba liczyć od nowa) | przesuwają się o `a` |
| kształt wykresu | bez zmian | bez zmian |
| przedziały monotoniczności | bez zmian | przesuwają się o `a` |

**Przykład:** `f` ma dziedzinę `⟨−2, 4⟩` i zbiór wartości `⟨−1, 3⟩`. Funkcja `g(x) = f(x − 3) + 2` ma dziedzinę `⟨1, 7⟩` (przesunięta o 3) i zbiór wartości `⟨1, 5⟩` (przesunięty o 2).
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-05-02-p01 tytul="Przesunięcie punktów wykresu"}
**Polecenie.** Wykres funkcji `f` to łamana o wierzchołkach `(−3, 0)`, `(−1, 2)`, `(2, −1)`. Podaj wierzchołki wykresu funkcji `g(x) = f(x + 2) − 1`.

1. `f(x + 2) − 1 = f(x − (−2)) + (−1)`, więc wektor `[−2, −1]`: 2 w lewo, 1 w dół.
2. Każdy punkt: `(x, y) → (x − 2, y − 1)`.
3. `(−3, 0) → (−5, −1)`, `(−1, 2) → (−3, 1)`, `(2, −1) → (0, −2)`.
:::

:::przyklad{id=mat-05-02-p02 tytul="Wzór po przesunięciu"}
**Polecenie.** Wykres funkcji `f(x) = x²` przesunięto o 4 jednostki w prawo i o 1 jednostkę w dół. Podaj wzór nowej funkcji.

Wektor `[4, −1]`, czyli `a = 4`, `b = −1`: `g(x) = (x − 4)² − 1`. Wierzchołek paraboli: `(4, −1)`.
:::

:::przyklad{id=mat-05-02-p03 tytul="O jaki wektor przesunięto?"}
**Polecenie.** Wykres funkcji `g(x) = (x + 5)² + 2` otrzymano z wykresu `f(x) = x²` przez przesunięcie o wektor…

`x + 5 = x − (−5)`, więc `a = −5`; `b = 2`. Wektor `[−5, 2]`: 5 w lewo, 2 w górę.
:::

:::przyklad{id=mat-05-02-p04 tytul="Dziedzina i zbiór wartości po przesunięciu"}
**Polecenie.** Funkcja `f` ma dziedzinę `⟨0, 6⟩` i zbiór wartości `⟨−4, 2⟩`. Wyznacz dziedzinę i zbiór wartości funkcji `h(x) = f(x − 1) + 3`.

- Dziedzina przesuwa się o `1` w prawo: `⟨1, 7⟩`.
- Zbiór wartości przesuwa się o `3` w górę: `⟨−1, 5⟩`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**„W nawiasie na odwrót, za nawiasem normalnie.”** To, co dodajesz **do `x` w nawiasie**, działa odwrotnie (plus to w lewo). To, co dodajesz **do całej funkcji**, działa normalnie (plus to w górę).
:::

:::sztuczka
**Śledź jeden charakterystyczny punkt.** Zamiast przesuwać cały wykres, przesuń wierzchołek, miejsce zerowe albo punkt przecięcia z osią. Na zadania zamknięte to zwykle wystarcza.
:::

:::pulapka
`f(x) − 3` to nie to samo co `f(x − 3)`. Pierwsze przesuwa **w dół**, drugie **w prawo**. Zawsze patrz, czy liczba jest w nawiasie z `x`, czy poza nim.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-05-02-z01 typ=abcd pkt=1 trudnosc=1}
Wykres funkcji `y = f(x − 2)` powstaje z wykresu `y = f(x)` przez przesunięcie o 2 jednostki

A. w górę.  B. w dół.  C. w prawo.  D. w lewo.

:::rozwiazanie
`f(x − a)` z `a = 2 > 0`: w prawo.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-05-02-z02 typ=abcd pkt=1 trudnosc=1}
Wykres funkcji `g(x) = x² − 5` otrzymano z wykresu `f(x) = x²` przez przesunięcie o wektor

A. `[5, 0]`  B. `[−5, 0]`  C. `[0, 5]`  D. `[0, −5]`

:::rozwiazanie
`−5` poza nawiasem: 5 w dół, wektor `[0, −5]`.
:::
:::odpowiedz{poprawna=D}
:::
::::

::::zadanie{id=mat-05-02-z03 typ=abcd pkt=1 trudnosc=2}
Wierzchołek paraboli `y = (x + 3)² − 4` ma współrzędne

A. `(3, −4)`  B. `(−3, −4)`  C. `(3, 4)`  D. `(−3, 4)`

:::rozwiazanie
Wektor `[−3, −4]` przenosi `(0, 0)` do `(−3, −4)`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-02-z04 typ=abcd pkt=1 trudnosc=2}
Funkcja `f` ma miejsca zerowe `−1` i `4`. Miejscami zerowymi funkcji `g(x) = f(x − 2)` są

A. `−3` i `2`  B. `1` i `6`  C. `−1` i `4`  D. `−2` i `2`

:::rozwiazanie
Przesunięcie o 2 w prawo: `−1 + 2 = 1`, `4 + 2 = 6`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-02-z05 typ=pf pkt=1 trudnosc=2}
Funkcja `f` ma dziedzinę `⟨−4, 2⟩` i zbiór wartości `⟨0, 6⟩`. Funkcja `g(x) = f(x) − 3`. Oceń prawdziwość zdań.

1. Dziedziną funkcji `g` jest `⟨−7, −1⟩`.
2. Zbiorem wartości funkcji `g` jest `⟨−3, 3⟩`.

:::rozwiazanie
1. Przesunięcie pionowe nie zmienia dziedziny: `⟨−4, 2⟩`. **Fałsz.**
2. Wartości maleją o 3: `⟨−3, 3⟩`. **Prawda.**
:::
:::odpowiedz{poprawna="F,P"}
:::
::::

::::zadanie{id=mat-05-02-z06 typ=otwarte pkt=2 trudnosc=3}
Wykres funkcji `f` to łamana o wierzchołkach `(−2, 1)`, `(0, −3)`, `(3, 3)`. Funkcja `g` jest określona wzorem `g(x) = f(x − 1) + 2`. Podaj wierzchołki wykresu `g`, jej dziedzinę i zbiór wartości.

:::rozwiazanie
1. Wektor `[1, 2]`: `(x, y) → (x + 1, y + 2)`.
2. Wierzchołki: `(−1, 3)`, `(1, −1)`, `(4, 5)`.
3. Dziedzina: `⟨−1, 4⟩`. Zbiór wartości: `⟨−1, 5⟩`.
:::
:::odpowiedz{poprawna="(−1, 3), (1, −1), (4, 5); D = ⟨−1, 4⟩; ZW = ⟨−1, 5⟩"}
:::
:::schemat
- 1 pkt: poprawny wektor i poprawne wierzchołki.
- 2 pkt: poprawna dziedzina i zbiór wartości.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| `f(x) + b` | przesunięcie o `b` w pionie (`b > 0` w górę) |
| `f(x − a)` | przesunięcie o `a` w poziomie (`a > 0` w prawo) |
| `f(x + 3)` | 3 w lewo |
| `f(x − a) + b` – wektor | `[a, b]` |
| Punkt `(x, y)` po przesunięciu o `[a, b]` | `(x + a, y + b)` |
| Co zmienia przesunięcie pionowe? | zbiór wartości (dziedzina bez zmian) |
| Co zmienia przesunięcie poziome? | dziedzinę i miejsca zerowe (zbiór wartości bez zmian) |
| Wierzchołek `y = (x − p)² + q` | `(p, q)` |
