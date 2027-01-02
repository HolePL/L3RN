---
id: mat-08-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-08
tytul: Przystawanie i podobieństwo figur
wymagania: [VIII.8, VIII.9, VIII.11]
powiazania: [mat-08-01, mat-08-02, mat-08-04, mat-08-05]
czas_nauki_min: 60
status: gotowy
---

# Przystawanie i podobieństwo figur

**Po co ci to.** Podobieństwo to jedno z najczęstszych narzędzi w zadaniach otwartych z planimetrii i w **dowodach**. W informatorze CKE są m.in. dowód podobieństwa dwóch trójkątów (2 pkt) i dowód zależności między polami trójkątów podobnych zbudowanych na bokach trójkąta prostokątnego (3 pkt). Do tego zadania zamknięte: skala, stosunek obwodów, stosunek pól. Kluczowa zasada, którą trzeba mieć w głowie: **pola zmieniają się z kwadratem skali**.

**Wymagania.** VIII.8: korzysta z cech podobieństwa trójkątów; VIII.9: wykorzystuje zależności między obwodami oraz między polami figur podobnych; VIII.11: przeprowadza dowody geometryczne.

---

## Część 1. Teoria

### 1.1. Przystawanie trójkątów

:::teoria
Figury **przystające** mają ten sam kształt i **ten sam rozmiar**: jedną można nałożyć na drugą (przesunięciem, obrotem lub odbiciem). Trójkąty przystające mają równe odpowiednie boki i kąty.

**Cechy przystawania trójkątów** (wystarczy sprawdzić jedną):
- **bbb** (bok – bok – bok): trzy pary równych boków;
- **bkb** (bok – kąt – bok): dwie pary równych boków i **równy kąt między nimi**;
- **kbk** (kąt – bok – kąt): równy bok i **dwa równe kąty przy nim**.

Zapis: `△ABC ≡ △DEF`. W dowodach przystawanie pozwala stwierdzić, że dwa odcinki lub kąty są równe.
:::

### 1.2. Podobieństwo i skala

:::teoria
Figury **podobne** mają **ten sam kształt**, ale mogą mieć inny rozmiar: jedna jest powiększeniem (lub pomniejszeniem) drugiej. Liczba `k > 0`, przez którą mnożymy wszystkie długości, to **skala podobieństwa**.

W trójkątach podobnych `△ABC ∼ △A₁B₁C₁`:
- odpowiednie **kąty są równe**;
- odpowiednie **boki są proporcjonalne**:

```wzor
(|A₁B₁|) / (|AB|) = (|B₁C₁|) / (|BC|) = (|A₁C₁|) / (|AC|) = k
```

Gdy `k > 1`, figura jest powiększona; gdy `k < 1`, pomniejszona; `k = 1` oznacza przystawanie.
:::

### 1.3. Cechy podobieństwa trójkątów

:::teoria
- **kkk** (kąt – kąt – kąt): dwa kąty jednego trójkąta są równe dwóm kątom drugiego. Wystarczą **dwa**, bo trzeci wynika z sumy `180°`. To najczęściej używana cecha.
- **bbb** (bok – bok – bok): trzy pary boków w tym samym stosunku.
- **bkb** (bok – kąt – bok): dwie pary boków w tym samym stosunku i **równe kąty między nimi**.

**Skąd podobne trójkąty w zadaniach?** Najczęściej:
- z **prostej równoległej** do boku (kąty odpowiadające są równe, [[mat-08-01]]) – to twierdzenie Talesa ([[mat-08-02]]);
- z **wysokości** w trójkącie prostokątnym;
- ze **wspólnego kąta** i kąta prostego.
:::

:::pulapka
Kolejność liter ma znaczenie. Zapis `△ABC ∼ △DEF` oznacza, że `A` odpowiada `D`, `B` odpowiada `E`, `C` odpowiada `F`. Zanim ułożysz proporcję, ustal, które kąty są równe, i **dopasuj boki leżące naprzeciw równych kątów**.
:::

### 1.4. Obwody i pola figur podobnych

:::wzor
```wzor
(Obw₁) / (Obw) = k,   (P₁) / (P) = k²
```
:::

:::teoria
**Dlaczego obwód rośnie `k` razy:** każdy bok mnożymy przez `k`, więc suma boków też rośnie `k` razy.

**Dlaczego pole rośnie `k²` razy:** pole to iloczyn **dwóch** długości (np. podstawa razy wysokość). Każda z nich rośnie `k` razy, więc pole rośnie `k · k = k²` razy. Kwadrat o boku `1` ma pole `1`, a kwadrat o boku `3` ma pole `9`, a nie `3`.

**Odwrotnie:** gdy znasz stosunek pól, skala to **pierwiastek**: jeśli `(P₁) / (P) = 16 / 9`, to `k = 4 / 3`.

(Dla brył objętość rośnie `k³` razy, bo to iloczyn trzech długości; przyda się w stereometrii.)
:::

### 1.5. Wysokość w trójkącie prostokątnym

:::teoria
Wysokość `h` opuszczona na przeciwprostokątną dzieli trójkąt prostokątny na **dwa trójkąty podobne do niego i do siebie** (każdy ma kąt prosty i jeden wspólny kąt ostry z dużym trójkątem, cecha kkk). Jeśli wysokość dzieli przeciwprostokątną na odcinki `p` i `q`, to z podobieństwa:

```wzor
h² = p · q
```

Przykład: `p = 4`, `q = 9`, więc `h² = 36`, `h = 6`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-08-03-p01 tytul="Skala i brakujący bok"}
Trójkąty `ABC` i `DEF` są podobne, przy czym `|AB| = 6`, `|BC| = 8`, `|AC| = 10` oraz `|DE| = 9`. Oblicz pozostałe boki trójkąta `DEF` i stosunek pól.

1. Skala: `k = (|DE|) / (|AB|) = 9 / 6 = 3 / 2`.
2. `|EF| = 8 · 3 / 2 = 12`, `|DF| = 10 · 3 / 2 = 15`.
3. Stosunek pól: `k² = 9 / 4`.
:::

:::przyklad{id=mat-08-03-p02 tytul="Prosta równoległa odcina trójkąt podobny"}
W trójkącie `ABC` punkt `D` leży na boku `AC`, a punkt `E` na boku `BC`, przy czym `DE ∥ AB`. Wiadomo, że `|CD| = 3`, `|DA| = 6`, `|AB| = 12`. Oblicz `|DE|` oraz stosunek pola trójkąta `CDE` do pola trójkąta `ABC`.

1. Kąt `C` jest wspólny, a kąty `CDE` i `CAB` są odpowiadające (proste równoległe), więc `△CDE ∼ △CAB` (kkk).
2. Skala: `k = (|CD|) / (|CA|) = 3 / 9 = 1 / 3`.
3. `|DE| = 12 · 1 / 3 = 4`.
4. Stosunek pól: `k² = 1 / 9`.

**Uwaga:** trapez `ABED` ma więc pole równe `8 / 9` pola trójkąta `ABC`.
:::

:::przyklad{id=mat-08-03-p03 tytul="Dowód podobieństwa (jak w informatorze)"}
W trójkącie prostokątnym `ABC` (kąt prosty przy `C`) poprowadzono wysokość `CD`. Wykaż, że `△ACD ∼ △ABC`.

1. Oba trójkąty mają **kąt prosty**: `|∡ADC| = |∡ACB| = 90°`.
2. Oba mają **wspólny kąt** przy wierzchołku `A`.
3. Dwa kąty są równe, więc trójkąty są podobne (cecha kkk). ∎

**Na maturze** w dowodzie wypisz każdą równość kątów z uzasadnieniem i nazwij cechę podobieństwa.
:::

:::przyklad{id=mat-08-03-p04 tytul="Stosunek pól daje skalę"}
Pola dwóch trójkątów podobnych mają `50 cm²` i `8 cm²`. Obwód mniejszego wynosi `12 cm`. Oblicz obwód większego.

1. `k² = 50 / 8 = 25 / 4`, więc `k = 5 / 2`.
2. Obwód większego: `12 · 5 / 2 = 30` cm.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-08-03-z01 typ=abcd pkt=1 trudnosc=1}
Trójkąt o bokach `3`, `4`, `5` jest podobny do trójkąta, którego najkrótszy bok ma długość `12`. Najdłuższy bok drugiego trójkąta ma długość

A. `15`  B. `16`  C. `20`  D. `60`

:::rozwiazanie
`k = 12 / 3 = 4`, najdłuższy bok `5 · 4 = 20`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-08-03-z02 typ=abcd pkt=1 trudnosc=2}
Dwa trójkąty są podobne w skali `3`. Pole mniejszego jest równe `5`. Pole większego jest równe

A. `15`  B. `30`  C. `45`  D. `125`

:::rozwiazanie
Pole rośnie `k² = 9` razy: `5 · 9 = 45`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-08-03-z03 typ=abcd pkt=1 trudnosc=2}
Wysokość trójkąta prostokątnego opuszczona na przeciwprostokątną dzieli ją na odcinki długości `2` i `8`. Ta wysokość ma długość

A. `4`  B. `5`  C. `10`  D. `16`

:::rozwiazanie
`h² = 2 · 8 = 16`, `h = 4`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-08-03-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań.

1. Każde dwa trójkąty równoboczne są podobne.
2. Jeśli dwa trójkąty mają równe pola, to są podobne.

:::rozwiazanie
1. P – wszystkie kąty mają `60°` (cecha kkk).
2. F – np. trójkąt prostokątny `3, 4, 5` (pole `6`) i trójkąt o podstawie `6` i wysokości `2` mają równe pola, ale inne kształty.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-08-03-z05 typ=otwarte pkt=2 trudnosc=3}
W trapezie `ABCD` podstawy mają długości `|AB| = 12` i `|CD| = 4`. Przekątne przecinają się w punkcie `S`. Wykaż, że `△ABS ∼ △CDS`, i oblicz stosunek pola trójkąta `ABS` do pola trójkąta `CDS`.

:::wskazowka
Podstawy trapezu są równoległe, a przekątne to sieczne: szukaj kątów naprzemianległych.
:::
:::rozwiazanie
Kąty `ABS` i `CDS` są naprzemianległe (`AB ∥ CD`, sieczna `BD`), więc równe. Kąty `ASB` i `CSD` są wierzchołkowe, więc równe. Z cechy kkk `△ABS ∼ △CDS` w skali `k = 12 / 4 = 3`. Stosunek pól: `k² = 9`.
:::
:::schemat
1 pkt – uzasadnienie podobieństwa (dwie pary równych kątów z podaniem powodu).
2 pkt – stosunek pól `9`.
:::
:::odpowiedz{poprawna="podobne (kkk), stosunek pól 9"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Cechy przystawania trójkątów | bbb, bkb, kbk |
| Cechy podobieństwa trójkątów | kkk, bbb, bkb |
| Ile kątów wystarczy sprawdzić w cesze kkk? | dwa |
| Stosunek obwodów figur podobnych | `k` |
| Stosunek pól figur podobnych | `k²` |
| Stosunek objętości brył podobnych | `k³` |
| Skala z pól `P₁ / P = 25 / 4` | `k = 5 / 2` |
| Wysokość na przeciwprostokątną | `h² = p · q` |
| Prosta równoległa do boku trójkąta | odcina trójkąt podobny |
| Przekątne trapezu | tworzą przy podstawach trójkąty podobne |
