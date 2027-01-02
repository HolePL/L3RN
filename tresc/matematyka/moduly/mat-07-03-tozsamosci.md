---
id: mat-07-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-07
tytul: Tożsamości trygonometryczne
wymagania: [VII.2]
powiazania: [mat-07-01, mat-07-02, mat-07-04, mat-02-01]
czas_nauki_min: 50
status: gotowy
---

# Tożsamości trygonometryczne

**Po co ci to.** Dwa wzory, `sin²α + cos²α = 1` i `tg α = (sin α) / (cos α)`, pozwalają z **jednej** znanej wartości obliczyć **pozostałe dwie**. Na maturze podstawowej to typowe zadanie zamknięte lub krótkie otwarte; w informatorze CKE jest np. zadanie: `sin α = 4 / 5`, `90° < α < 180°`, oceń, czy `cos α = −3 / 5` i czy `|tg α| = 3 / 4`. Te same wzory służą też do prostych dowodów tożsamości.

**Wymaganie.** VII.2: korzysta z wzorów `sin²α + cos²α = 1` oraz `tg α = (sin α) / (cos α)`.

---

## Część 1. Teoria

### 1.1. Jedynka trygonometryczna

:::wzor{karta=tak}
```wzor
sin²α + cos²α = 1
```
:::

:::teoria
**Skąd.** Dla punktu `P = (x, y)` na ramieniu kąta, w odległości `r` od początku układu ([[mat-07-02]]): `sin α = y / r`, `cos α = x / r`. Wtedy

```wzor
sin²α + cos²α = (y² + x²) / r² = r² / r² = 1
```

bo z twierdzenia Pitagorasa `x² + y² = r²`. **Jedynka trygonometryczna to po prostu twierdzenie Pitagorasa** zapisane dla sinusa i cosinusa.

**Zapis:** `sin²α` oznacza `(sin α)²`, a nie `sin(α²)`.
:::

### 1.2. Tangens jako iloraz

:::wzor{karta=tak}
```wzor
tg α = (sin α) / (cos α)   (cos α ≠ 0)
```
:::

:::teoria
**Skąd.** `(y / r) / (x / r) = y / x = tg α`. Wzór działa dla każdego kąta od `0°` do `180°` poza `90°`.

**Wniosek o znaku:** `tg α` ma znak cosinusa (bo sinus w tym zakresie jest nieujemny): dla kąta ostrego dodatni, dla rozwartego ujemny.
:::

### 1.3. Obliczanie pozostałych wartości

:::teoria
**Dane `sin α`, szukane `cos α`:** z jedynki `cos²α = 1 − sin²α`, więc `cos α = √(1 − sin²α)` albo `cos α = −√(1 − sin²α)`. **Znak wybierasz z informacji o kącie:** ostry – plus, rozwarty – minus.

**Dane `cos α`, szukane `sin α`:** `sin α = √(1 − cos²α)`; dla kątów od `0°` do `180°` sinus jest **zawsze nieujemny**, więc tylko plus.

**Dane `tg α`:** zapisz `sin α = tg α · cos α`, wstaw do jedynki i rozwiąż równanie z jedną niewiadomą (przykład 2).
:::

:::sztuczka
**Metoda trójkąta (dla kąta ostrego).** Jeśli `sin α = 3 / 5`, narysuj trójkąt prostokątny o przyprostokątnej naprzeciw `α` równej `3` i przeciwprostokątnej `5`. Z Pitagorasa druga przyprostokątna to `4`, więc `cos α = 4 / 5`, `tg α = 3 / 4`. Dla kąta rozwartego zrób to samo i dopisz minus przy `cos` i `tg`.
:::

:::pulapka
- Po `cos²α = 9 / 25` **nie zapominaj o znaku**: `cos α = 3 / 5` albo `−3 / 5`; decyduje rodzaj kąta.
- `sin α + cos α` **nie jest** równe `1`. Równa `1` jest suma **kwadratów**.
:::

### 1.4. Dowodzenie tożsamości

:::teoria
Żeby wykazać tożsamość, **przekształcaj jedną stronę**, aż otrzymasz drugą (albo obie do tej samej postaci). Najczęstsze ruchy:
- zamiana `sin²α` na `1 − cos²α` (lub odwrotnie),
- zamiana `tg α` na `(sin α) / (cos α)`,
- wzory skróconego mnożenia ([[mat-02-01]]): `(sin α + cos α)² = sin²α + 2sin α cos α + cos²α = 1 + 2sin α cos α`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-07-03-p01 tytul="Kąt rozwarty z sinusa (informator)"}
Dany jest kąt `α` taki, że `sin α = 4 / 5` i `90° < α < 180°`. Oceń zdania: 1) `cos α = −3 / 5`; 2) `|tg α| = 3 / 4`.

1. `cos²α = 1 − 16 / 25 = 9 / 25`; kąt rozwarty, więc `cos α = −3 / 5`. **Zdanie 1 prawdziwe.**
2. `tg α = (4 / 5) / (−3 / 5) = −4 / 3`, więc `|tg α| = 4 / 3`. **Zdanie 2 fałszywe.**

Odpowiedź: P, F.
:::

:::przyklad{id=mat-07-03-p02 tytul="Dane tg α"}
Kąt `α` jest ostry i `tg α = 2`. Oblicz `sin α` i `cos α`.

1. `sin α = 2cos α`.
2. `(2cos α)² + cos²α = 1`, czyli `5cos²α = 1`, `cos²α = 1 / 5`.
3. Kąt ostry: `cos α = 1 / √5 = √5 / 5`.
4. `sin α = 2 · √5 / 5 = 2√5 / 5`.

Sprawdzenie: `4 / 5 + 1 / 5 = 1`.
:::

:::przyklad{id=mat-07-03-p03 tytul="Wartość wyrażenia"}
Kąt `α` jest ostry i `cos α = 0,6`. Oblicz `sin α · tg α`.

1. `sin α = √(1 − 0,36) = √0,64 = 0,8`.
2. `tg α = 0,8 / 0,6 = 4 / 3`.
3. `sin α · tg α = 0,8 · 4 / 3 = 3,2 / 3 = 16 / 15`.
:::

:::przyklad{id=mat-07-03-p04 tytul="Dowód tożsamości"}
Wykaż, że dla każdego kąta ostrego `α` zachodzi `(1 − cos²α) / (sin α) = sin α`.

Z jedynki `1 − cos²α = sin²α`, więc lewa strona to `(sin²α) / (sin α) = sin α` (dla kąta ostrego `sin α ≠ 0`). Lewa strona równa się prawej.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-07-03-z01 typ=abcd pkt=1 trudnosc=1}
Kąt `α` jest ostry i `sin α = 5 / 13`. Wtedy `cos α` jest równy

A. `8 / 13`  B. `12 / 13`  C. `−12 / 13`  D. `12 / 5`

:::rozwiazanie
`cos²α = 1 − 25 / 169 = 144 / 169`, kąt ostry, więc `cos α = 12 / 13`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-07-03-z02 typ=abcd pkt=1 trudnosc=2}
Kąt `α` jest rozwarty i `cos α = −0,8`. Wtedy `tg α` jest równy

A. `0,75`  B. `−0,6`  C. `−0,75`  D. `−4 / 3`

:::rozwiazanie
`sin α = √(1 − 0,64) = 0,6`, `tg α = 0,6 / (−0,8) = −0,75`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-07-03-z03 typ=abcd pkt=1 trudnosc=2}
Wyrażenie `(sin α + cos α)² − 2sin α cos α` jest równe

A. `0`  B. `1`  C. `2sin α cos α`  D. `sin²α`

:::rozwiazanie
`sin²α + 2sin α cos α + cos²α − 2sin α cos α = sin²α + cos²α = 1`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-07-03-z04 typ=pf pkt=1 trudnosc=2}
Kąt `α` jest ostry i `tg α = 1`. Oceń prawdziwość zdań.

1. `sin α = cos α`.
2. `sin α + cos α = 1`.

:::rozwiazanie
1. P – `tg α = 1` oznacza `sin α = cos α` (`α = 45°`).
2. F – `√2 / 2 + √2 / 2 = √2 ≠ 1`.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-07-03-z05 typ=otwarte pkt=2 trudnosc=3}
Kąt `α` jest ostry i `tg α = 3 / 4`. Oblicz wartość wyrażenia `sin α + cos α`.

:::wskazowka
Metoda trójkąta: przyprostokątne `3` i `4`.
:::
:::rozwiazanie
Przyprostokątne `3` (naprzeciw) i `4` (przy), przeciwprostokątna `5`. `sin α = 3 / 5`, `cos α = 4 / 5`, suma `7 / 5`.
:::
:::schemat
1 pkt – wyznaczenie `sin α` lub `cos α`.
2 pkt – wynik `7 / 5`.
:::
:::odpowiedz{poprawna="7 / 5"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Jedynka trygonometryczna | `sin²α + cos²α = 1` |
| Skąd jedynka? | z twierdzenia Pitagorasa |
| `tg α` przez `sin` i `cos` | `(sin α) / (cos α)` |
| `cos α` z `sin α` | `±√(1 − sin²α)`, znak z rodzaju kąta |
| Znak `sin α` dla kątów od `0°` do `180°` | nieujemny |
| `tg α` a znak `cos α` | ten sam znak |
| Metoda trójkąta | boki z ułamka + Pitagoras |
| `(sin α + cos α)²` | `1 + 2sin α cos α` |
