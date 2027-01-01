---
id: mat-06-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-06
tytul: "Ciągi: wzór ogólny, wzór rekurencyjny, monotoniczność"
wymagania: [VI.1, VI.2, VI.3]
powiazania: [mat-05-01, mat-06-02, mat-06-03, mat-03-01]
czas_nauki_min: 50
status: gotowy
---

# Ciągi: wzór ogólny, wzór rekurencyjny, monotoniczność

**Po co ci to.** Ciągi to stały punkt matury podstawowej: zwykle 3–5 punktów, z czego większość to ciąg arytmetyczny i geometryczny ([[mat-06-02]], [[mat-06-03]]). Ten temat jest fundamentem: uczy, **co to jest wyraz ciągu**, jak go obliczyć ze **wzoru ogólnego** i **rekurencyjnego** oraz jak sprawdzić, czy ciąg **rośnie, czy maleje**. W informatorze CKE są dokładnie takie zadania: suma czterech wyrazów ciągu rekurencyjnego (2 pkt) i zbadanie monotoniczności ciągu `aₙ = n² − n` (1 pkt).

**Wymagania.** VI.1: oblicza wyrazy ciągu określonego wzorem ogólnym; VI.2: oblicza początkowe wyrazy ciągów określonych rekurencyjnie; VI.3: w prostych przypadkach bada, czy ciąg jest rosnący, czy malejący.

---

## Część 1. Teoria

### 1.1. Co to jest ciąg

:::teoria
**Ciąg liczbowy** to funkcja, której argumentami są **kolejne liczby naturalne** `1, 2, 3, …` ([[mat-05-01]]). Wartości tej funkcji nazywamy **wyrazami ciągu** i zapisujemy z indeksem:

```wzor
a₁, a₂, a₃, …, aₙ, …
```

`a₁` to pierwszy wyraz, `a₅` piąty, a `aₙ` to wyraz „ogólny”, `n`-ty. Indeks mówi, **który to wyraz z kolei**, a nie ile wynosi.

Bo ciąg to funkcja, jego „wykres” to **osobne punkty** `(1, a₁)`, `(2, a₂)`, …, a nie linia ciągła.
:::

:::pulapka
**Nie myl `aₙ₊₁` z `aₙ + 1`.** `aₙ₊₁` to **następny wyraz** (o numerze `n + 1`), a `aₙ + 1` to **obecny wyraz powiększony o jeden**. Dla `aₙ = n²`: `aₙ₊₁ = (n + 1)²`, a `aₙ + 1 = n² + 1`.
:::

### 1.2. Wzór ogólny

:::teoria
**Wzór ogólny** podaje `aₙ` bezpośrednio jako wyrażenie z `n`. Żeby obliczyć dowolny wyraz, **podstawiasz numer** za `n`.

Przykład: `aₙ = 3n − 2`.
- `a₁ = 3 · 1 − 2 = 1`
- `a₂ = 3 · 2 − 2 = 4`
- `a₁₀ = 3 · 10 − 2 = 28`

**Odwrotne pytanie:** „Który wyraz ciągu jest równy `40`?” To równanie: `3n − 2 = 40`, `n = 14`. Odpowiedź ma sens tylko wtedy, gdy `n` wyjdzie **liczbą naturalną** ≥ 1. Gdyby wyszło `n = 13,5`, to liczba `40` **nie jest** wyrazem ciągu.
:::

:::sztuczka
**Ile wyrazów ciągu jest ujemnych?** Rozwiąż nierówność `aₙ < 0` i policz liczby naturalne, które ją spełniają. Np. `aₙ = n² − 6n`: `n(n − 6) < 0` dla `0 < n < 6`, czyli `n ∈ {1, 2, 3, 4, 5}`: **pięć** wyrazów ujemnych ([[mat-03-01]]).
:::

### 1.3. Wzór rekurencyjny

:::teoria
**Wzór rekurencyjny** podaje **pierwszy wyraz** i **regułę**, jak z poprzedniego wyrazu otrzymać następny:

```wzor
a₁ = 2,   aₙ₊₁ = 2aₙ − 1
```

Wyrazy liczysz **po kolei**, krok po kroku:
- `a₁ = 2`
- `a₂ = 2a₁ − 1 = 2 · 2 − 1 = 3` (wstawiamy `n = 1`)
- `a₃ = 2a₂ − 1 = 2 · 3 − 1 = 5` (`n = 2`)
- `a₄ = 2a₃ − 1 = 2 · 5 − 1 = 9` (`n = 3`)

Nie da się od razu obliczyć `a₁₀`, trzeba przejść przez wszystkie wcześniejsze. Dlatego na maturze rekurencja pojawia się tylko dla kilku początkowych wyrazów.
:::

:::pulapka
Gdy reguła zawiera **`n`** (np. `aₙ₊₁ = n · aₙ + 4`, jak w informatorze), uważaj, **jakie `n` wstawiasz**: licząc `a₂` wstawiasz `n = 1`, licząc `a₃` wstawiasz `n = 2`. Najczęstszy błąd to wstawienie numeru wyrazu, który się liczy, zamiast numeru poprzedniego.
:::

### 1.4. Monotoniczność

:::teoria
Ciąg jest:
- **rosnący**, gdy każdy następny wyraz jest większy od poprzedniego: `aₙ₊₁ > aₙ`, czyli `aₙ₊₁ − aₙ > 0` dla każdego `n`;
- **malejący**, gdy `aₙ₊₁ − aₙ < 0` dla każdego `n`;
- **stały**, gdy `aₙ₊₁ − aₙ = 0` dla każdego `n`.

**Metoda (zawsze ta sama):**
1. Wyznacz `aₙ₊₁`: w miejsce każdego `n` wstaw `(n + 1)`, **w nawiasie**.
2. Oblicz różnicę `aₙ₊₁ − aₙ` i uprość.
3. Zbadaj jej znak dla `n ≥ 1`.

**Dlaczego różnica, a nie kilka wyrazów?** Kilka początkowych wyrazów to tylko **przykład**; ciąg mógłby potem zmienić kierunek. Różnica działa dla **każdego** `n`, więc jest dowodem. Informator wprost wymaga odróżniania dowodu od przykładu.
:::

:::sztuczka
**Szybkie rozpoznanie (do zadań zamkniętych):**
- `aₙ = an + b` (liniowy): rosnący dla `a > 0`, malejący dla `a < 0`, stały dla `a = 0`;
- wyraz zawiera `(−1)ⁿ`: znaki się przeplatają, ciąg **nie jest monotoniczny**;
- `aₙ = c / n` z `c > 0`: malejący.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-06-01-p01 tytul="Suma czterech wyrazów ciągu rekurencyjnego (informator)"}
Ciąg określony jest wzorem `a₁ = −2`, `aₙ₊₁ = n · aₙ + 4` dla `n ≥ 1`. Oblicz sumę czterech początkowych wyrazów.

1. `a₂ = 1 · a₁ + 4 = 1 · (−2) + 4 = 2` (wstawiamy `n = 1`)
2. `a₃ = 2 · a₂ + 4 = 2 · 2 + 4 = 8` (`n = 2`)
3. `a₄ = 3 · a₃ + 4 = 3 · 8 + 4 = 28` (`n = 3`)
4. `S₄ = −2 + 2 + 8 + 28 = 36`

**Odpowiedź:** `36`. (W schemacie CKE 1 pkt za trzy wyrazy, 2 pkt za sumę.)
:::

:::przyklad{id=mat-06-01-p02 tytul="Monotoniczność ciągu n² − n (informator)"}
Zbadaj monotoniczność ciągu `aₙ = n² − n`.

1. `aₙ₊₁ = (n + 1)² − (n + 1)`.
2. `aₙ₊₁ − aₙ = n² + 2n + 1 − n − 1 − n² + n = 2n`.
3. Dla `n ≥ 1` mamy `2n > 0`.

**Wniosek:** ciąg jest **rosnący**, bo różnica kolejnych wyrazów jest dodatnia dla każdego `n ≥ 1`.
:::

:::przyklad{id=mat-06-01-p03 tytul="Ciąg z ułamkiem"}
Zbadaj monotoniczność ciągu `aₙ = (n + 1) / n`.

1. `aₙ₊₁ = (n + 2) / (n + 1)`.
2. Różnica (wspólny mianownik `n(n + 1)`):

```wzor
aₙ₊₁ − aₙ = (n(n + 2) − (n + 1)²) / (n(n + 1)) = (n² + 2n − n² − 2n − 1) / (n(n + 1)) = −1 / (n(n + 1))
```

3. Mianownik dodatni, licznik ujemny, więc różnica `< 0`.

**Wniosek:** ciąg jest **malejący** (`2`, `3 / 2`, `4 / 3`, … zbliża się do `1`).
:::

:::przyklad{id=mat-06-01-p04 tytul="Czy liczba jest wyrazem ciągu?"}
Czy liczba `50` jest wyrazem ciągu `aₙ = n² + 1`? A liczba `60`?

1. `n² + 1 = 50`, `n² = 49`, `n = 7` (bierzemy tylko dodatnie). Tak, `a₇ = 50`.
2. `n² + 1 = 60`, `n² = 59`, `n = √59`, to nie jest liczba naturalna. **Nie.**
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-06-01-z01 typ=abcd pkt=1 trudnosc=1}
Ciąg określony jest wzorem `aₙ = (−1)ⁿ · (2n + 1)`. Wyraz `a₃` jest równy

A. `7`  B. `−7`  C. `5`  D. `−5`

:::rozwiazanie
`a₃ = (−1)³ · 7 = −7`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-06-01-z02 typ=abcd pkt=1 trudnosc=1}
Ciąg określony jest wzorami `a₁ = 3`, `aₙ₊₁ = aₙ − 4`. Wyraz `a₄` jest równy

A. `−9`  B. `−13`  C. `−5`  D. `15`

:::rozwiazanie
`a₂ = −1`, `a₃ = −5`, `a₄ = −9`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-06-01-z03 typ=abcd pkt=1 trudnosc=2}
Ile wyrazów ciągu `aₙ = n² − 8n` jest ujemnych?

A. `6`  B. `7`  C. `8`  D. nieskończenie wiele

:::rozwiazanie
`n(n − 8) < 0` dla `0 < n < 8`, czyli `n = 1, 2, …, 7`: siedem wyrazów.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-06-01-z04 typ=pf pkt=1 trudnosc=2}
Dany jest ciąg `aₙ = 5 − 2n`. Oceń prawdziwość zdań.

1. Ciąg jest malejący.
2. Liczba `−20` jest wyrazem tego ciągu.

:::rozwiazanie
1. P – `aₙ₊₁ − aₙ = 5 − 2(n + 1) − (5 − 2n) = −2 < 0`.
2. F – `5 − 2n = −20` daje `n = 12,5`, nie jest to liczba naturalna.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-06-01-z05 typ=otwarte pkt=2 trudnosc=2}
Wykaż, że ciąg `aₙ = n² + 3n` jest rosnący.

:::wskazowka
Oblicz `aₙ₊₁ − aₙ` i pokaż, że jest dodatnia dla każdego `n ≥ 1`.
:::
:::rozwiazanie
`aₙ₊₁ = (n + 1)² + 3(n + 1) = n² + 5n + 4`.
`aₙ₊₁ − aₙ = n² + 5n + 4 − n² − 3n = 2n + 4`.
Dla `n ≥ 1`: `2n + 4 ≥ 6 > 0`, więc ciąg jest rosnący.
:::
:::schemat
1 pkt – poprawne zapisanie różnicy `aₙ₊₁ − aₙ`.
2 pkt – uproszczenie do `2n + 4` i uzasadnienie, że jest dodatnia dla każdego `n ≥ 1`.
:::
:::odpowiedz{poprawna="aₙ₊₁ − aₙ = 2n + 4 > 0"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Ciąg to funkcja określona na | liczbach naturalnych `1, 2, 3, …` |
| `aₙ₊₁` | następny wyraz (numer `n + 1`) |
| Wzór ogólny | `aₙ` wprost z `n`, wstawiasz numer |
| Wzór rekurencyjny | pierwszy wyraz + reguła „z poprzedniego” |
| Czy `k` jest wyrazem ciągu? | rozwiąż `aₙ = k`, `n` musi być naturalne |
| Ciąg rosnący | `aₙ₊₁ − aₙ > 0` dla każdego `n` |
| Ciąg malejący | `aₙ₊₁ − aₙ < 0` dla każdego `n` |
| `(−1)ⁿ` we wzorze | znaki naprzemienne, brak monotoniczności |
| Kilka wyrazów rośnie, to ciąg rosnący? | nie, to tylko przykład; potrzebna różnica |
