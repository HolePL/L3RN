---
id: mat-08-06
przedmiot: matematyka
poziom: podstawowy
dzial: mat-08
tytul: "Pola i obwody, wycinek koła i długość łuku"
wymagania: [VIII.6, VIII.12]
powiazania: [mat-08-02, mat-08-04, mat-08-05, mat-07-04]
czas_nauki_min: 55
status: gotowy
---

# Pola i obwody, wycinek koła i długość łuku

**Po co ci to.** Pola figur to narzędzie w prawie każdym zadaniu z geometrii: w planimetrii, w geometrii analitycznej (pole trójkąta o danych wierzchołkach) i w stereometrii (pola podstaw i ścian). W informatorze CKE jest zadanie o **czapeczce w kształcie stożka**, w którym trzeba użyć **pola wycinka koła i długości łuku**, żeby obliczyć kąt wycinka (3 pkt). Większość wzorów jest na karcie, ale trzeba wiedzieć, **który zastosować** i skąd się bierze.

**Wymagania.** VIII.6: stosuje wzory na pole wycinka koła i długość łuku okręgu; obliczanie pól i obwodów wielokątów; VIII.12: funkcje trygonometryczne do wyznaczania długości odcinków (wysokości).

---

## Część 1. Teoria

### 1.1. Pola trójkąta

:::wzor{karta=tak}
```wzor
P = (a · hₐ) / 2
```
:::

:::teoria
**Skąd:** trójkąt to połowa równoległoboku o tej samej podstawie i wysokości (dwa takie trójkąty tworzą równoległobok).

Inne wzory na pole trójkąta (wszystkie na karcie):
- z sinusem: `P = 1 / 2 · a · b · sin γ` ([[mat-07-04]]);
- **równoboczny** o boku `a`: `P = (a²√3) / 4`;
- prostokątny: połowa iloczynu przyprostokątnych;
- wzór Herona (z trzech boków, `p` = połowa obwodu): `P = √(p(p − a)(p − b)(p − c))`.
:::

### 1.2. Pola czworokątów

:::teoria
| Figura | Pole | Skąd |
|---|---|---|
| prostokąt | `a · b` | liczba kwadracików jednostkowych |
| kwadrat | `a²` albo `d² / 2` | przekątna `d = a√2` |
| równoległobok | `a · h` albo `a · b · sin α` | po przesunięciu trójkąta powstaje prostokąt `a × h` |
| romb | `a · h` albo `(e · f) / 2` | przekątne dzielą romb na 4 trójkąty prostokątne |
| trapez | `((a + b) · h) / 2` | dwa takie trapezy (jeden odwrócony) tworzą równoległobok o podstawie `a + b` |
| deltoid | `(e · f) / 2` | jak w rombie: przekątne prostopadłe |
:::

:::pulapka
W równoległoboku i trapezie `h` to **wysokość**, a nie bok ukośny. Jeśli znasz bok i kąt, wysokość liczysz z sinusa: `h = b · sin α`.
:::

### 1.3. Koło i okrąg

:::wzor{karta=tak}
```wzor
P = πr²,   L = 2πr
```
:::

:::teoria
**Skąd długość okręgu:** liczba `π ≈ 3,14` to z definicji stosunek obwodu okręgu do średnicy: `L / d = π`, więc `L = πd = 2πr`.

**Skąd pole koła:** pokrój koło na bardzo wąskie „kawałki tortu” i ułóż je naprzemiennie. Powstaje figura coraz bliższa prostokątowi o bokach `πr` (połowa obwodu) i `r`; jej pole to `πr · r = πr²`.
:::

### 1.4. Wycinek koła i łuk

:::wzor{karta=tak}
```wzor
P = α / (360°) · πr²,   l = α / (360°) · 2πr
```
:::

:::teoria
**Wycinek koła** to „kawałek tortu” wyznaczony przez kąt środkowy `α`. **Łuk** to kawałek okręgu między ramionami tego kąta.

**Skąd:** kąt pełny `360°` daje całe koło. Kąt `α` to ułamek `α / (360°)` kąta pełnego, więc wycinek to taki sam ułamek pola koła, a łuk taki sam ułamek obwodu. Przykład: kąt `120°` to `1 / 3` koła.
:::

:::sztuczka
**Stożek z wycinka.** Gdy zwijasz wycinek koła o promieniu `l` w stożek, **łuk wycinka staje się obwodem podstawy** stożka: `α / (360°) · 2πl = 2πr`. Stąd szybki wzór na kąt wycinka: `α = (360° · r) / l`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-08-06-p01 tytul="Pole trapezu z kątem"}
Trapez ma podstawy `10` i `4`, ramię `6` tworzące z dłuższą podstawą kąt `30°`. Oblicz pole.

1. Wysokość: `h = 6 · sin 30° = 3`.
2. `P = ((10 + 4) · 3) / 2 = 21`.
:::

:::przyklad{id=mat-08-06-p02 tytul="Wycinek i łuk"}
Oblicz pole wycinka koła i długość łuku dla `r = 6` i kąta `120°`.

1. `120° / (360°) = 1 / 3`.
2. Pole: `1 / 3 · 36π = 12π`.
3. Łuk: `1 / 3 · 12π = 4π`.
:::

:::przyklad{id=mat-08-06-p03 tytul="Czapeczka (informator, zad. 59)"}
Czapeczka ma kształt powierzchni bocznej stożka o średnicy podstawy `20` cm i wysokości `25` cm. Oblicz kąt wycinka koła, z którego ją wycięto (do `1°`).

1. Promień podstawy `r = 10`, tworząca: `l² = 25² + 10² = 725`, `l = 5√29 ≈ 26,93`.
2. Łuk wycinka = obwód podstawy: `α / (360°) · 2πl = 2π · 10`.
3. `α = (360° · 10) / l ≈ 3600° / 26,93 ≈ 133,7°`, czyli ok. `134°`.
:::

:::przyklad{id=mat-08-06-p04 tytul="Pole rombu"}
Romb ma bok `10` i przekątną `12`. Oblicz pole.

1. Połowy przekątnych i bok tworzą trójkąt prostokątny: `(f / 2)² = 100 − 36 = 64`, `f / 2 = 8`, `f = 16`.
2. `P = (12 · 16) / 2 = 96`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-08-06-z01 typ=abcd pkt=1 trudnosc=1}
Pole trójkąta równobocznego o boku `6` jest równe

A. `9√3`  B. `18√3`  C. `36√3`  D. `3√3`

:::rozwiazanie
`(36√3) / 4 = 9√3`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-08-06-z02 typ=abcd pkt=1 trudnosc=1}
Długość łuku okręgu o promieniu `9` wyznaczonego przez kąt środkowy `40°` jest równa

A. `π`  B. `2π`  C. `4π`  D. `9π`

:::rozwiazanie
`40° / (360°) · 18π = 1 / 9 · 18π = 2π`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-06-z03 typ=abcd pkt=1 trudnosc=2}
Pole koła jest równe `49π`. Obwód tego koła jest równy

A. `7π`  B. `14π`  C. `49π`  D. `98π`

:::rozwiazanie
`r² = 49`, `r = 7`, `L = 14π`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-06-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Jeśli promień koła zwiększymy dwa razy, to pole zwiększy się dwa razy.
2. Pole wycinka koła o kącie `90°` to jedna czwarta pola koła.

:::rozwiazanie
1. F – pole rośnie `4` razy (kwadrat skali, [[mat-08-03]]).
2. P – `90° / (360°) = 1 / 4`.
:::
:::odpowiedz{poprawna="F, P"}
:::
::::

::::zadanie{id=mat-08-06-z05 typ=otwarte pkt=3 trudnosc=3}
Powierzchnię boczną stożka o promieniu podstawy `6` i tworzącej `15` rozwinięto na płaszczyznę. Oblicz kąt i pole otrzymanego wycinka koła.

:::rozwiazanie
Łuk wycinka = obwód podstawy: `α / (360°) · 2π · 15 = 2π · 6`, więc `α = (360° · 6) / 15 = 144°`.
Pole wycinka: `144° / (360°) · π · 225 = 2 / 5 · 225π = 90π`.
(Sprawdzenie: pole boczne stożka `πrl = π · 6 · 15 = 90π`.)
:::
:::schemat
1 pkt – zauważenie, że łuk wycinka jest obwodem podstawy.
2 pkt – kąt `144°`.
3 pkt – pole `90π`.
:::
:::odpowiedz{poprawna="α = 144°, P = 90π"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Pole trójkąta | `(a · hₐ) / 2` |
| Pole trójkąta równobocznego | `(a²√3) / 4` |
| Pole trapezu | `((a + b) · h) / 2` |
| Pole rombu z przekątnych | `(e · f) / 2` |
| Pole równoległoboku z kątem | `a · b · sin α` |
| Pole koła / obwód | `πr²` / `2πr` |
| Pole wycinka | `α / (360°) · πr²` |
| Długość łuku | `α / (360°) · 2πr` |
| Łuk wycinka zwiniętego w stożek | obwód podstawy stożka |
| Kąt wycinka dla stożka | `α = (360° · r) / l` |
