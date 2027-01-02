---
id: mat-07-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-07
tytul: Twierdzenie cosinusów i pole trójkąta z sinusem
wymagania: [VII.3, VIII.12]
powiazania: [mat-07-01, mat-07-02, mat-07-03, mat-08-02, mat-08-06]
czas_nauki_min: 60
status: gotowy
---

# Twierdzenie cosinusów i pole trójkąta z sinusem

**Po co ci to.** Twierdzenie Pitagorasa działa tylko w trójkącie prostokątnym. **Twierdzenie cosinusów** to jego uogólnienie na **każdy** trójkąt: z dwóch boków i kąta między nimi oblicza trzeci bok (albo z trzech boków kąt). Drugi wzór, **pole `P = (1 / 2)ab sin γ`**, pozwala policzyć pole bez wysokości. Oba są na karcie wzorów i oba są w informatorze CKE (np. długość środkowej trójkąta z twierdzenia cosinusów, 2 pkt).

**Wymagania.** VII.3: stosuje twierdzenie cosinusów oraz wzór na pole trójkąta `P = (1 / 2) · a · b · sin γ`; VIII.12: stosuje funkcje trygonometryczne do obliczania długości odcinków i pól.

**Uwaga o zakresie.** Twierdzenie **sinusów** jest na karcie wzorów, ale na poziomie podstawowym od 2025 r. nie jest wymagane (tylko rozszerzenie). Tu go nie ćwiczymy.

---

## Część 1. Teoria

### 1.1. Twierdzenie cosinusów

:::wzor{karta=tak}
```wzor
c² = a² + b² − 2ab · cos γ
```
:::

:::teoria
`a`, `b`, `c` to boki trójkąta, a `γ` to kąt **między bokami `a` i `b`**, czyli leżący **naprzeciw boku `c`**.

**Dlaczego to uogólnienie Pitagorasa.** Gdy `γ = 90°`, `cos γ = 0` i wzór zamienia się w `c² = a² + b²`. Człon `−2ab · cos γ` to „poprawka” na to, że kąt nie jest prosty:
- kąt **ostry** (`cos γ > 0`): poprawka ujemna, bok `c` jest **krótszy** niż w trójkącie prostokątnym;
- kąt **rozwarty** (`cos γ < 0`): poprawka dodatnia, bok `c` jest **dłuższy**.

To ma sens: im szerzej „rozchylone” boki `a` i `b`, tym dłuższy bok między ich końcami.
:::

:::teoria
**Dwa zastosowania:**
1. **Bok z dwóch boków i kąta między nimi:** podstaw i oblicz `c`.
2. **Kąt z trzech boków:** przekształć wzór: `cos γ = (a² + b² − c²) / (2ab)`, a potem odczytaj kąt (z wartości szczególnych lub z tablic).

**Czy trójkąt jest rozwartokątny?** Wystarczy znak licznika `a² + b² − c²` dla najdłuższego boku `c`: ujemny – kąt rozwarty, zero – prosty, dodatni – ostry.
:::

:::pulapka
- Kąt we wzorze musi leżeć **między** dwoma bokami, które mnożysz. Gdy znasz kąt przy innym wierzchołku, najpierw zastanów się, który bok leży naprzeciw niego.
- Dla kąta rozwartego `cos γ` jest **ujemny** ([[mat-07-02]]): `cos 120° = −1 / 2`, więc `−2ab · cos 120° = +ab`. Pomyłka w znaku to najczęstszy błąd.
:::

### 1.2. Pole trójkąta z sinusem

:::wzor{karta=tak}
```wzor
P = 1 / 2 · a · b · sin γ
```
:::

:::teoria
**Skąd.** Pole trójkąta to `(1 / 2) · a · h`, gdzie `h` to wysokość opuszczona na bok `a`. Wysokość tworzy z bokiem `b` trójkąt prostokątny, w którym `h` leży naprzeciw kąta `γ`, więc `h = b · sin γ` ([[mat-07-01]]). Podstawiając: `P = (1 / 2) · a · b · sin γ`.

Dla kąta rozwartego wzór też działa, bo `sin(180° − γ) = sin γ` (wysokość wypada poza trójkątem, ale ma tę samą długość).

**Przykład.** Trójkąt o bokach `6` i `10` z kątem `30°` między nimi: `P = (1 / 2) · 6 · 10 · 1 / 2 = 15`.
:::

:::sztuczka
**Pole równoległoboku** o bokach `a`, `b` i kącie `α` to `P = a · b · sin α` (dwa takie trójkąty). **Pole trójkąta równobocznego** o boku `a` z tego wzoru: `(1 / 2) · a · a · sin 60° = a²√3 / 4`, czyli znany wzór z karty.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-07-04-p01 tytul="Długość środkowej (informator)"}
W trójkącie `ABC` mamy `|AB| = 12`, `|BC| = 8` i `|∡ABC| = 60°`. Oblicz długość środkowej poprowadzonej z wierzchołka `A`.

1. Niech `D` będzie środkiem `BC`. Wtedy `|BD| = 4`.
2. W trójkącie `ABD` znamy dwa boki (`12` i `4`) i kąt `60°` między nimi.
3. Twierdzenie cosinusów: `|AD|² = 12² + 4² − 2 · 12 · 4 · cos 60° = 144 + 16 − 48 = 112`.
4. `|AD| = √112 = 4√7`.

(Schemat CKE: 1 pkt za równanie z twierdzenia cosinusów, 2 pkt za wynik `4√7`.)
:::

:::przyklad{id=mat-07-04-p02 tytul="Kąt z trzech boków"}
Trójkąt ma boki `5`, `7`, `8`. Oblicz miarę kąta leżącego naprzeciw boku `7`.

1. `7² = 5² + 8² − 2 · 5 · 8 · cos γ`, czyli `49 = 89 − 80cos γ`.
2. `80cos γ = 40`, `cos γ = 1 / 2`.
3. `γ = 60°`.
:::

:::przyklad{id=mat-07-04-p03 tytul="Kąt rozwarty"}
Oblicz długość boku `c` trójkąta, w którym `a = 3`, `b = 5`, a kąt między nimi ma `120°`.

1. `c² = 9 + 25 − 2 · 3 · 5 · cos 120° = 34 − 30 · (−1 / 2) = 34 + 15 = 49`.
2. `c = 7`.
:::

:::przyklad{id=mat-07-04-p04 tytul="Pole działki"}
Działka ma kształt trójkąta o bokach `40 m` i `30 m`, między którymi jest kąt `135°`. Oblicz pole działki.

1. `sin 135° = sin 45° = √2 / 2`.
2. `P = 1 / 2 · 40 · 30 · √2 / 2 = 300√2 ≈ 424` m².
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-07-04-z01 typ=abcd pkt=1 trudnosc=1}
Pole trójkąta o bokach `4` i `9` oraz kącie `30°` między nimi jest równe

A. `18`  B. `9`  C. `9√3`  D. `36`

:::rozwiazanie
`P = 1 / 2 · 4 · 9 · 1 / 2 = 9`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-07-04-z02 typ=abcd pkt=1 trudnosc=2}
W trójkącie dwa boki mają długości `2` i `3`, a kąt między nimi ma miarę `60°`. Trzeci bok ma długość

A. `√7`  B. `√19`  C. `√13`  D. `5`

:::rozwiazanie
`c² = 4 + 9 − 2 · 2 · 3 · 1 / 2 = 7`, `c = √7`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-07-04-z03 typ=abcd pkt=1 trudnosc=2}
Trójkąt ma boki `4`, `5`, `7`. Kąt leżący naprzeciw boku `7` jest

A. ostry  B. prosty  C. rozwarty  D. nie da się określić

:::rozwiazanie
`4² + 5² − 7² = 16 + 25 − 49 = −8 < 0`, więc `cos γ < 0`: kąt rozwarty.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-07-04-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Pole równoległoboku o bokach `6` i `8` i kącie ostrym `30°` jest równe `24`.
2. W trójkącie prostokątnym twierdzenie cosinusów nie działa.

:::rozwiazanie
1. P – `P = 6 · 8 · sin 30° = 24`.
2. F – działa; dla kąta `90°` zamienia się w twierdzenie Pitagorasa.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-07-04-z05 typ=otwarte pkt=3 trudnosc=3}
W trójkącie `ABC` mamy `|AC| = 6`, `|BC| = 10` i `|∡ACB| = 120°`. Oblicz długość boku `AB` i pole trójkąta.

:::rozwiazanie
`|AB|² = 36 + 100 − 2 · 6 · 10 · cos 120° = 136 + 60 = 196`, `|AB| = 14`.
`P = 1 / 2 · 6 · 10 · sin 120° = 30 · √3 / 2 = 15√3`.
:::
:::schemat
1 pkt – zapisanie twierdzenia cosinusów z poprawnym `cos 120° = −1 / 2`.
2 pkt – `|AB| = 14`.
3 pkt – pole `15√3`.
:::
:::odpowiedz{poprawna="|AB| = 14, P = 15√3"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Twierdzenie cosinusów | `c² = a² + b² − 2ab · cos γ` |
| `γ` we wzorze to kąt | między bokami `a` i `b`, naprzeciw `c` |
| Dla `γ = 90°` | twierdzenie Pitagorasa |
| `cos γ` z trzech boków | `(a² + b² − c²) / (2ab)` |
| Kąt rozwarty, gdy | `a² + b² < c²` |
| Pole z sinusem | `P = 1 / 2 · a · b · sin γ` |
| Pole równoległoboku | `a · b · sin α` |
| `cos 120°` | `−1 / 2` |
| Twierdzenie sinusów na PP | niewymagane (tylko PR) |
