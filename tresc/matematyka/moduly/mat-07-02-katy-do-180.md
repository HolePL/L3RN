---
id: mat-07-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-07
tytul: "Kąty od 0° do 180°, wartości szczególne"
wymagania: [VII.1]
powiazania: [mat-07-01, mat-07-03, mat-07-04, mat-09-01]
czas_nauki_min: 50
status: gotowy
---

# Kąty od 0° do 180°, wartości szczególne

**Po co ci to.** Na maturze podstawowej funkcje trygonometryczne są potrzebne **także dla kątów rozwartych**: w twierdzeniu cosinusów, we wzorze na pole trójkąta z sinusem ([[mat-07-04]]) i w zadaniach typu „`sin α = 4 / 5` i `90° < α < 180°`, oceń `cos α`” (jest takie w informatorze CKE). W trójkącie prostokątnym kąta rozwartego nie ma, dlatego definicję trzeba **rozszerzyć** na układ współrzędnych.

**Wymaganie.** VII.1: wykorzystuje definicje funkcji sinus, cosinus i tangens dla kątów od `0°` do `180°`.

---

## Część 1. Teoria

### 1.1. Definicja w układzie współrzędnych

:::teoria
Umieść kąt `α` tak, by jego wierzchołek był w początku układu, a jedno ramię leżało na dodatniej półosi `x`. Na drugim ramieniu wybierz dowolny punkt `P = (x, y)` różny od `(0, 0)` i oblicz jego odległość od początku układu `r = √(x² + y²)`. Wtedy:

```wzor
sin α = y / r,   cos α = x / r,   tg α = y / x   (x ≠ 0)
```

**Dlaczego to ta sama definicja.** Dla kąta ostrego punkt `P` leży w I ćwiartce; rzut na oś `x` tworzy trójkąt prostokątny o przyprostokątnych `x` (przyległa) i `y` (przeciwległa) oraz przeciwprostokątnej `r`. Wzory są dokładnie takie jak w [[mat-07-01]]. Nowość polega na tym, że dla kąta **rozwartego** punkt przechodzi do **II ćwiartki**, gdzie `x < 0`.
:::

:::sztuczka
Najwygodniej wybrać `P` w odległości `r = 1` (na **półokręgu jednostkowym**). Wtedy po prostu `cos α = x` i `sin α = y`: cosinus to „pozioma”, a sinus „pionowa” współrzędna punktu.
:::

### 1.2. Znaki

:::teoria
| Kąt | `sin α` | `cos α` | `tg α` |
|---|---|---|---|
| ostry (`0° < α < 90°`) | `+` | `+` | `+` |
| rozwarty (`90° < α < 180°`) | `+` | `−` | `−` |

Dla kąta rozwartego **sinus jest dodatni** (punkt nad osią `x`), a **cosinus i tangens ujemne** (punkt na lewo od osi `y`).
:::

### 1.3. Kąty 0°, 90°, 180°

:::wzor
| `α` | `0°` | `90°` | `180°` |
|---|---|---|---|
| `sin α` | `0` | `1` | `0` |
| `cos α` | `1` | `0` | `−1` |
| `tg α` | `0` | nie istnieje | `0` |
:::

:::teoria
Na półokręgu jednostkowym: `0°` to punkt `(1, 0)`, `90°` to `(0, 1)`, `180°` to `(−1, 0)`. **Tangens `90°` nie istnieje**, bo `x = 0`, a przez zero nie dzielimy.
:::

### 1.4. Wzory redukcyjne dla 180° − α

:::wzor
```wzor
sin(180° − α) = sin α
```

```wzor
cos(180° − α) = −cos α
```

```wzor
tg(180° − α) = −tg α
```
:::

:::teoria
**Skąd.** Kąty `α` i `180° − α` to lustrzane odbicia względem osi `y`: punkt `(x, y)` przechodzi w `(−x, y)`. Wysokość (sinus) się nie zmienia, pozioma współrzędna (cosinus) zmienia znak.

Dzięki temu każdy kąt rozwarty sprowadzasz do ostrego:
- `sin 120° = sin 60° = √3 / 2`
- `cos 135° = −cos 45° = −√2 / 2`
- `tg 150° = −tg 30° = −√3 / 3`

Tablice na karcie wzorów obejmują kąty od `0°` do `180°`, ale rachunek przez `180° − α` jest szybszy i pozwala sprawdzić wynik.
:::

:::wzor
| `α` | `120°` | `135°` | `150°` |
|---|---|---|---|
| `sin α` | `√3 / 2` | `√2 / 2` | `1 / 2` |
| `cos α` | `−1 / 2` | `−√2 / 2` | `−√3 / 2` |
| `tg α` | `−√3` | `−1` | `−√3 / 3` |
:::

:::pulapka
**Sinus nie wyznacza jednoznacznie kąta.** Równanie `sin α = 1 / 2` ma w przedziale `⟨0°, 180°⟩` **dwa** rozwiązania: `30°` i `150°`. Cosinus natomiast wyznacza kąt jednoznacznie (dodatni – ostry, ujemny – rozwarty). W zadaniach z trójkątem sprawdź, który kąt pasuje.
:::

### 1.5. Tangens a nachylenie prostej

:::teoria
Jeśli prosta `y = ax + b` tworzy z dodatnią półosią `x` kąt `α`, to **`a = tg α`** ([[mat-05-03]], [[mat-09-01]]). Prosta „pod górę” (kąt ostry) ma `a > 0`, „w dół” (kąt rozwarty) ma `a < 0`. Np. prosta nachylona pod kątem `135°` ma współczynnik kierunkowy `tg 135° = −1`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-07-02-p01 tytul="Wartości z punktu na ramieniu"}
Punkt `P = (−3, 4)` leży na ramieniu kąta `α`. Oblicz `sin α`, `cos α`, `tg α`.

1. `r = √(9 + 16) = 5`.
2. `sin α = 4 / 5`, `cos α = −3 / 5`, `tg α = 4 / (−3) = −4 / 3`.
3. Punkt w II ćwiartce, więc `α` jest rozwarty; znaki się zgadzają.
:::

:::przyklad{id=mat-07-02-p02 tytul="Sprowadzanie do kąta ostrego"}
Oblicz `sin 150° + cos 120° + tg 135°`.

1. `sin 150° = sin 30° = 1 / 2`.
2. `cos 120° = −cos 60° = −1 / 2`.
3. `tg 135° = −tg 45° = −1`.
4. Suma: `1 / 2 − 1 / 2 − 1 = −1`.
:::

:::przyklad{id=mat-07-02-p03 tytul="Kąt z cosinusa"}
Dla jakiego kąta `α` z przedziału `⟨0°, 180°⟩` zachodzi `cos α = −√2 / 2`?

`cos 45° = √2 / 2`, a cosinus jest ujemny dla kąta rozwartego: `α = 180° − 45° = 135°`.
:::

:::przyklad{id=mat-07-02-p04 tytul="Nachylenie prostej"}
Prosta przechodzi przez początek układu i tworzy z dodatnią półosią `x` kąt `120°`. Podaj jej równanie.

`a = tg 120° = −tg 60° = −√3`, więc `y = −√3 x`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-07-02-z01 typ=abcd pkt=1 trudnosc=1}
Wartość `cos 150°` jest równa

A. `√3 / 2`  B. `−√3 / 2`  C. `1 / 2`  D. `−1 / 2`

:::rozwiazanie
`cos 150° = −cos 30° = −√3 / 2`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-07-02-z02 typ=abcd pkt=1 trudnosc=1}
Kąt `α` jest rozwarty. Wtedy

A. `sin α < 0`  B. `cos α > 0`  C. `tg α < 0`  D. `tg α > 0`

:::rozwiazanie
Dla kąta rozwartego `sin > 0`, `cos < 0`, `tg < 0` (C).
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-07-02-z03 typ=abcd pkt=1 trudnosc=2}
Punkt `P = (−5, 12)` leży na ramieniu kąta `α`. Wtedy `cos α` jest równy

A. `5 / 13`  B. `−5 / 12`  C. `−5 / 13`  D. `12 / 13`

:::rozwiazanie
`r = √(25 + 144) = 13`, `cos α = −5 / 13`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-07-02-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. `sin 110° = sin 70°`.
2. Równanie `sin α = √3 / 2` ma w przedziale `⟨0°, 180°⟩` dokładnie jedno rozwiązanie.

:::rozwiazanie
1. P – `sin(180° − 70°) = sin 70°`.
2. F – dwa rozwiązania: `60°` i `120°`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-07-02-z05 typ=otwarte pkt=2 trudnosc=2}
Oblicz wartość wyrażenia `2sin 135° · cos 135° + tg 180°`.

:::rozwiazanie
`sin 135° = √2 / 2`, `cos 135° = −√2 / 2`, `tg 180° = 0`.
`2 · (√2 / 2) · (−√2 / 2) + 0 = 2 · (−2 / 4) = −1`.
:::
:::schemat
1 pkt – poprawne wartości `sin 135°`, `cos 135°`, `tg 180°`.
2 pkt – wynik `−1`.
:::
:::odpowiedz{poprawna="−1"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Definicja przez punkt `(x, y)` | `sin = y / r`, `cos = x / r`, `tg = y / x` |
| Znaki dla kąta rozwartego | `sin +`, `cos −`, `tg −` |
| `sin 90°`, `cos 90°` | `1`, `0` |
| `cos 180°` | `−1` |
| `tg 90°` | nie istnieje |
| `sin(180° − α)` | `sin α` |
| `cos(180° − α)` | `−cos α` |
| `tg(180° − α)` | `−tg α` |
| `cos 120°` | `−1 / 2` |
| `sin α = 1 / 2` w `⟨0°, 180°⟩` | `30°` lub `150°` |
| Współczynnik kierunkowy prostej | `a = tg α` |
