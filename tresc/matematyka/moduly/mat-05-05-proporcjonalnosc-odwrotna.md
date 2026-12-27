---
id: mat-05-05
przedmiot: matematyka
poziom: podstawowy
dzial: mat-05
tytul: "Proporcjonalność odwrotna, funkcja y = a/x"
wymagania: [V.13]
powiazania: [mat-05-01, mat-05-02, mat-05-03, mat-03-05]
czas_nauki_min: 50
status: gotowy
---

# Proporcjonalność odwrotna, funkcja `y = a / x`

**Po co ci to.** Wielkości **odwrotnie proporcjonalne** są w codziennym życiu wszędzie: im więcej osób maluje płot, tym krócej to trwa; im szybciej jedziesz, tym mniej czasu zajmuje droga. Na maturze podstawowej pojawia się zadanie zamknięte o wykresie funkcji `f(x) = a / x` (hiperbola) albo zadanie z treścią, w którym trzeba rozpoznać taką zależność.

**Wymaganie.** V.13: posługuje się funkcją `f(x) = a / x`, w tym jej wykresem, do opisu i interpretacji zagadnień związanych z wielkościami odwrotnie proporcjonalnymi, również w zastosowaniach praktycznych.

---

## Część 1. Teoria

### 1.1. Co to znaczy „odwrotnie proporcjonalne”

:::teoria
Dwie wielkości `x` oraz `y` są **odwrotnie proporcjonalne**, gdy ich **iloczyn jest stały**:

```wzor
x · y = a,   a ≠ 0
```

Liczbę `a` nazywamy **współczynnikiem proporcjonalności**. Z tego wzoru `y = a / x`.

**Jak to rozpoznać:** gdy jedna wielkość rośnie **dwa razy**, druga maleje **dwa razy**; gdy jedna rośnie trzy razy, druga maleje trzy razy.

**Przykład.** Do przejechania jest `120 km`. Prędkość `v` i czas `t` spełniają `v · t = 120`:

| `v` (km/h) | 30 | 40 | 60 | 120 |
|---|---|---|---|---|
| `t` (h) | 4 | 3 | 2 | 1 |

W każdej kolumnie iloczyn wynosi `120`.
:::

:::pulapka
**Proporcjonalność prosta** to coś innego: tam stały jest **iloraz** `y / x` (np. cena i liczba kupionych bułek), a wykresem jest prosta przez początek układu `y = ax` ([[mat-05-03]]). Odwrotna: stały jest **iloczyn**, wykres to hiperbola. Szybki test: czy „więcej jednego” daje „więcej drugiego” (prosta), czy „mniej drugiego” (odwrotna)?
:::

### 1.2. Funkcja `f(x) = a / x` i jej wykres

:::wzor{karta=tak}
```wzor
f(x) = a / x,   a ≠ 0,   x ≠ 0
```
:::

:::teoria
**Dziedzina:** wszystkie liczby rzeczywiste oprócz `0` (przez zero nie dzielimy). **Zbiór wartości:** też wszystkie liczby oprócz `0` (ułamek z niezerowym licznikiem nigdy nie jest zerem). Dlatego wykres nie przecina żadnej osi.

**Wykres to hiperbola**, złożona z dwóch gałęzi:
- dla `a > 0` gałęzie leżą w **I i III ćwiartce**, a funkcja jest **malejąca** w każdym z przedziałów `(−∞, 0)` oraz `(0, +∞)`;
- dla `a < 0` gałęzie leżą w **II i IV ćwiartce**, a funkcja jest **rosnąca** w każdym z tych przedziałów.

**Asymptoty:** gałęzie zbliżają się do osi `x` oraz osi `y`, ale nigdy ich nie dotykają. Gdy `x` jest bardzo duże, `a / x` jest bliskie zera; gdy `x` jest bliskie zera, `a / x` jest ogromne.

**Im większe `|a|`**, tym dalej od początku układu leżą gałęzie.
:::

:::pulapka
**Nie pisz, że funkcja `f(x) = 1 / x` jest malejąca w całej dziedzinie.** Jest malejąca w `(−∞, 0)` i w `(0, +∞)` osobno, ale nie „w całości”: `f(−1) = −1 < f(1) = 1`, choć `−1 < 1`. Monotoniczność podajesz dla każdego przedziału z osobna.
:::

### 1.3. Jak wyznaczyć `a`

:::teoria
Jeśli wiesz, że wykres przechodzi przez punkt `(x₀, y₀)`, to `y₀ = a / x₀`, więc:

```wzor
a = x₀ · y₀
```

Przykład: hiperbola `y = a / x` przechodzi przez `(2, −3)`, więc `a = 2 · (−3) = −6` i `f(x) = −6 / x`. Gałęzie w II i IV ćwiartce.
:::

:::sztuczka
Każdy punkt hiperboli `y = a / x` ma **ten sam iloczyn współrzędnych** `x · y = a`. Żeby sprawdzić, czy punkt należy do wykresu, pomnóż jego współrzędne. Np. dla `y = 12 / x`: punkt `(3, 4)` tak (`3 · 4 = 12`), punkt `(4, 4)` nie (`16 ≠ 12`).
:::

### 1.4. Przesunięcia (tylko do rozpoznania)

:::teoria
Wykres `y = a / (x − p) + q` to hiperbola `y = a / x` przesunięta o `p` w prawo i `q` w górę ([[mat-05-02]]). Asymptoty przesuwają się razem z nią: pionowa `x = p`, pozioma `y = q`. Na maturze podstawowej wystarczy umieć to odczytać, np. że `y = 2 / (x − 3)` nie jest określona dla `x = 3`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-05-05-p01 tytul="Robotnicy i czas pracy"}
Czterech malarzy pomaluje halę w `6` dni. Ile dni zajmie to trzem malarzom, jeśli każdy pracuje w tym samym tempie?

1. Liczba malarzy i czas są odwrotnie proporcjonalne: iloczyn jest stały.
2. `a = 4 · 6 = 24` (tzw. „malarzodni”).
3. Dla trzech malarzy: `t = 24 / 3 = 8`.

**Odpowiedź:** `8` dni.
:::

:::przyklad{id=mat-05-05-p02 tytul="Wzór z punktu i odczytanie własności"}
Wykres funkcji `f(x) = a / x` przechodzi przez punkt `A = (−4, 2)`. Wyznacz `a`, oblicz `f(8)` i określ ćwiartki, w których leży wykres.

1. `a = −4 · 2 = −8`, więc `f(x) = −8 / x`.
2. `f(8) = −8 / 8 = −1`.
3. `a < 0`, więc wykres leży w II i IV ćwiartce.
:::

:::przyklad{id=mat-05-05-p03 tytul="Czy to proporcjonalność odwrotna?"}
Tabela przedstawia zależność `y` od `x`:

| `x` | 1 | 2 | 5 | 10 |
|---|---|---|---|---|
| `y` | 20 | 10 | 4 | 2 |

Iloczyny: `20`, `20`, `20`, `20`. Są stałe, więc tak: `y = 20 / x`.
:::

:::przyklad{id=mat-05-05-p04 tytul="Prędkość i czas w zadaniu z treścią"}
Pociąg pokonuje trasę w `3` godziny, jadąc ze średnią prędkością `80 km/h`. Z jaką średnią prędkością musiałby jechać, żeby pokonać ją w `2,5` godziny?

1. Droga: `s = 80 · 3 = 240` (km), stała.
2. `v = 240 / 2,5 = 96`.

**Odpowiedź:** `96 km/h`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-05-05-z01 typ=abcd pkt=1 trudnosc=1}
Do wykresu funkcji `f(x) = a / x` należy punkt `(3, 5)`. Wtedy

A. `a = 15`  B. `a = 5 / 3`  C. `a = 3 / 5`  D. `a = 8`

:::rozwiazanie
`a = 3 · 5 = 15`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-05-z02 typ=abcd pkt=1 trudnosc=1}
Wykres funkcji `f(x) = −2 / x` leży w ćwiartkach

A. I i III  B. II i IV  C. I i II  D. III i IV

:::rozwiazanie
`a = −2 < 0`, więc II i IV.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-05-z03 typ=abcd pkt=1 trudnosc=2}
Wielkości `x` oraz `y` są odwrotnie proporcjonalne. Dla `x = 6` mamy `y = 4`. Dla `x = 8` wartość `y` jest równa

A. `3`  B. `6`  C. `16 / 3`  D. `2`

:::rozwiazanie
`a = 6 · 4 = 24`, `y = 24 / 8 = 3`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-05-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań dotyczących funkcji `f(x) = 6 / x`.

1. Funkcja jest malejąca w przedziale `(0, +∞)`.
2. Wykres funkcji przecina oś `y` w punkcie `(0, 6)`.

:::rozwiazanie
1. P – `a > 0`, w przedziale `(0, +∞)` funkcja maleje.
2. F – `x = 0` nie należy do dziedziny, więc wykres nie przecina osi `y`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-05-05-z05 typ=otwarte pkt=2 trudnosc=2}
Basen napełnia się przez `5` identycznych pomp w ciągu `12` godzin. Ile pomp trzeba włączyć, żeby napełnić go w `4` godziny?

:::rozwiazanie
Liczba pomp i czas są odwrotnie proporcjonalne: `5 · 12 = 60`. Dla `4` godzin: `60 / 4 = 15` pomp.
:::
:::schemat
1 pkt – zauważenie stałego iloczynu `60`.
2 pkt – wynik `15` pomp.
:::
:::odpowiedz{poprawna="15 pomp"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Odwrotna proporcjonalność | iloczyn `x · y` stały |
| Prosta proporcjonalność | iloraz `y / x` stały |
| Wykres `y = a / x` | hiperbola |
| `a > 0` | I i III ćwiartka, malejąca w każdym przedziale |
| `a < 0` | II i IV ćwiartka, rosnąca w każdym przedziale |
| Dziedzina `a / x` | `ℝ \ {0}` |
| `a` z punktu `(x₀, y₀)` | `a = x₀ · y₀` |
| Czy hiperbola przecina osie? | nie |
