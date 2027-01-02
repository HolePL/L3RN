---
id: mat-07-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-07
tytul: Funkcje trygonometryczne kąta ostrego
wymagania: [VII.1, VII.4, VIII.12]
powiazania: [mat-07-02, mat-07-03, mat-07-04, mat-08-02]
czas_nauki_min: 60
status: gotowy
---

# Funkcje trygonometryczne kąta ostrego

**Po co ci to.** Trygonometria na maturze podstawowej to zwykle 2–4 punkty, a do tego wraca w planimetrii i stereometrii (wysokość, kąt nachylenia, kąt rozwarcia stożka). Wszystko zaczyna się od **trójkąta prostokątnego**: sinus, cosinus i tangens to po prostu **stosunki boków**. Kto to rozumie, rozwiąże każdy trójkąt prostokątny: obliczy brakujący bok z kąta albo kąt z boków (z tablic na karcie wzorów).

**Wymagania.** VII.1: definicje sinusa, cosinusa i tangensa; VII.4: oblicza kąty i boki trójkąta prostokątnego (rozwiązuje trójkąty prostokątne); VIII.12: stosuje funkcje trygonometryczne do wyznaczania długości odcinków i pól.

---

## Część 1. Teoria

### 1.1. Definicje w trójkącie prostokątnym

:::teoria
Weź trójkąt prostokątny z kątem ostrym `α`. Względem kąta `α` boki nazywamy tak:
- **przeciwprostokątna** `c` – naprzeciw kąta prostego, najdłuższa;
- **przyprostokątna przeciwległa** `a` – leży **naprzeciw** kąta `α`;
- **przyprostokątna przyległa** `b` – **tworzy** kąt `α` razem z przeciwprostokątną.
:::

:::wzor{karta=tak}
```wzor
sin α = a / c
```

```wzor
cos α = b / c
```

```wzor
tg α = a / b
```
:::

:::teoria
**Po co te stosunki.** Wszystkie trójkąty prostokątne z tym samym kątem `α` są **podobne** ([[mat-08-03]]), więc stosunki ich boków są takie same, niezależnie od wielkości trójkąta. Dlatego `sin 30°` to zawsze `1 / 2`: w każdym trójkącie prostokątnym z kątem `30°` przyprostokątna naprzeciw tego kąta to połowa przeciwprostokątnej. Funkcja trygonometryczna „koduje” kąt w postaci liczby.

**Wnioski:**
- `sin α` i `cos α` kąta ostrego są **między `0` a `1`**, bo przyprostokątna jest krótsza od przeciwprostokątnej;
- `tg α` może być dowolną liczbą dodatnią; `tg 45° = 1` (trójkąt równoramienny).
:::

:::sztuczka
**Zapamiętaj przez „naprzeciw” i „przy”:** ***sin*** = naprzeciw / przeciwprostokątna, ***cos*** = przy / przeciwprostokątna, ***tg*** = naprzeciw / przy. Tangens jako jedyny nie używa przeciwprostokątnej.
:::

### 1.2. Kąty dopełniające

:::teoria
W trójkącie prostokątnym drugi kąt ostry to `β = 90° − α`. Przyprostokątna, która dla `α` jest przeciwległa, dla `β` jest przyległa. Stąd:

```wzor
sin α = cos(90° − α),   cos α = sin(90° − α)
```

Przykład: `sin 30° = cos 60° = 1 / 2`. Dlatego tablice na karcie wzorów są symetryczne.
:::

### 1.3. Wartości dla 30°, 45°, 60°

:::wzor{karta=tak}
| `α` | `30°` | `45°` | `60°` |
|---|---|---|---|
| `sin α` | `1 / 2` | `√2 / 2` | `√3 / 2` |
| `cos α` | `√3 / 2` | `√2 / 2` | `1 / 2` |
| `tg α` | `√3 / 3` | `1` | `√3` |
:::

:::teoria
**Skąd te liczby.**
- **`45°`**: połowa kwadratu o boku `1`; przekątna `√2`. `sin 45° = 1 / √2 = √2 / 2`.
- **`30°` i `60°`**: połowa trójkąta równobocznego o boku `2`; wysokość `√3`, połowa podstawy `1`. Naprzeciw `30°` leży `1`, więc `sin 30° = 1 / 2`; naprzeciw `60°` leży `√3`, więc `sin 60° = √3 / 2`.

Dla innych kątów korzystasz z **tablic wartości funkcji trygonometrycznych** na karcie wzorów (z dokładnością do 4 miejsc po przecinku).
:::

### 1.4. Rozwiązywanie trójkąta prostokątnego

:::teoria
**Brakujący bok z kąta i boku:** wybierz funkcję, która łączy **bok znany** i **bok szukany**.
- Znasz przeciwprostokątną `c`, szukasz przyprostokątnej naprzeciw `α`: `a = c · sin α`.
- Znasz przyprostokątną przyległą `b`, szukasz przeciwległej: `a = b · tg α`.

**Kąt z boków:** oblicz stosunek (np. `sin α = 0,6`) i odczytaj kąt z tablic (najbliższa wartość).
:::

:::pulapka
- W tablicach sprawdź, **którą kolumnę** czytasz (sinus czy cosinus) i czy wartość rośnie, czy maleje (cosinus maleje, gdy kąt rośnie).
- Kąt `α` musi być **kątem ostrym trójkąta prostokątnego**, a boki liczysz **względem niego**. Gdy w zadaniu jest kąt przy innym wierzchołku, zaznacz na rysunku, który bok jest przeciwległy.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-07-01-p01 tytul="Wartości funkcji z boków"}
Przyprostokątne trójkąta prostokątnego mają długości `6` i `8`. Oblicz sinus, cosinus i tangens kąta `α` leżącego naprzeciw krótszej przyprostokątnej.

1. Przeciwprostokątna: `c = √(36 + 64) = 10`.
2. Naprzeciw `α` leży `6`, przy `α` leży `8`.
3. `sin α = 6 / 10 = 3 / 5`, `cos α = 8 / 10 = 4 / 5`, `tg α = 6 / 8 = 3 / 4`.
:::

:::przyklad{id=mat-07-01-p02 tytul="Wysokość drzewa"}
Z odległości `10 m` od drzewa widać jego czubek pod kątem `35°` (liczonym od poziomu oczu, na wysokości `1,6 m`). Oblicz wysokość drzewa.

1. Przyprostokątna przyległa do kąta `35°` to odległość `10` m, szukamy przeciwległej `h`.
2. `tg 35° = h / 10`, z tablic `tg 35° ≈ 0,7002`.
3. `h ≈ 10 · 0,7002 ≈ 7,0` m.
4. Drzewo: `7,0 + 1,6 = 8,6` m.
:::

:::przyklad{id=mat-07-01-p03 tytul="Prostokąt i tangens (informator)"}
W prostokącie `ABCD` mamy `|AD| = 2`, a kąt `BDA` ma miarę `α`, przy czym `tg α = 2`. Oblicz `|DC|`.

1. Trójkąt `ABD` jest prostokątny (kąt prosty przy `A`).
2. Względem kąta `α` przy wierzchołku `D`: przyległa `|AD| = 2`, przeciwległa `|AB|`.
3. `tg α = |AB| / |AD|`, więc `2 = |AB| / 2` i `|AB| = 4`.
4. W prostokącie `|DC| = |AB| = 4`.
:::

:::przyklad{id=mat-07-01-p04 tytul="Kąt z tablic"}
Drabina o długości `5 m` opiera się o ścianę; jej dolny koniec jest `1,5 m` od ściany. Jaki kąt tworzy drabina z podłożem?

1. Przy kącie `α` leży `1,5`, przeciwprostokątna `5`: `cos α = 1,5 / 5 = 0,3`.
2. Z tablic: `cos 73° ≈ 0,2924`, `cos 72° ≈ 0,3090`. Bliżej jest `73°`.

**Odpowiedź:** ok. `73°`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-07-01-z01 typ=abcd pkt=1 trudnosc=1}
W trójkącie prostokątnym przyprostokątne mają długości `5` i `12`. Sinus kąta leżącego naprzeciw przyprostokątnej `5` jest równy

A. `5 / 12`  B. `12 / 13`  C. `5 / 13`  D. `13 / 5`

:::rozwiazanie
`c = √(25 + 144) = 13`, `sin α = 5 / 13`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-07-01-z02 typ=abcd pkt=1 trudnosc=1}
Wartość wyrażenia `sin 60° · cos 30°` jest równa

A. `3 / 4`  B. `√3 / 2`  C. `1 / 2`  D. `√3 / 4`

:::rozwiazanie
`(√3 / 2) · (√3 / 2) = 3 / 4`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-07-01-z03 typ=abcd pkt=1 trudnosc=2}
Przeciwprostokątna trójkąta prostokątnego ma długość `8`, a jeden z kątów ostrych ma miarę `30°`. Krótsza przyprostokątna ma długość

A. `4√3`  B. `4`  C. `8√3`  D. `2`

:::rozwiazanie
Krótsza leży naprzeciw `30°`: `8 · sin 30° = 4`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-07-01-z04 typ=pf pkt=1 trudnosc=2}
Kąt `α` jest ostry. Oceń prawdziwość zdań.

1. Jeśli `sin α = 0,8`, to `cos(90° − α) = 0,8`.
2. Może się zdarzyć, że `cos α = 1,2`.

:::rozwiazanie
1. P – `cos(90° − α) = sin α`.
2. F – cosinus kąta ostrego jest mniejszy od `1`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-07-01-z05 typ=otwarte pkt=2 trudnosc=2}
Rampa dla wózków ma długość `6 m` i wznosi się pod kątem `5°` do poziomu. Oblicz, na jaką wysokość prowadzi rampa. Wynik podaj z dokładnością do `1 cm`. Skorzystaj z tablic.

:::rozwiazanie
Rampa to przeciwprostokątna, wysokość leży naprzeciw kąta: `h = 6 · sin 5°`. Z tablic `sin 5° ≈ 0,0872`, więc `h ≈ 0,5232` m, czyli ok. `52 cm`.
:::
:::schemat
1 pkt – zapisanie `h = 6 · sin 5°`.
2 pkt – wynik ok. `0,52 m` (`52 cm`).
:::
:::odpowiedz{poprawna="ok. 52 cm"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| `sin α` | przeciwległa / przeciwprostokątna |
| `cos α` | przyległa / przeciwprostokątna |
| `tg α` | przeciwległa / przyległa |
| `sin 30°` | `1 / 2` |
| `sin 45°` | `√2 / 2` |
| `sin 60°` | `√3 / 2` |
| `tg 30°`, `tg 45°`, `tg 60°` | `√3 / 3`, `1`, `√3` |
| `sin α` a `cos(90° − α)` | równe |
| Zakres `sin` i `cos` kąta ostrego | od `0` do `1` |
| Bok naprzeciw `α` z przeciwprostokątnej | `c · sin α` |
