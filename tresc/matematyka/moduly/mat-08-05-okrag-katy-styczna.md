---
id: mat-08-05
przedmiot: matematyka
poziom: podstawowy
dzial: mat-08
tytul: "Okrąg i koło: kąty środkowe i wpisane, styczna"
wymagania: [VIII.1, VIII.5]
powiazania: [mat-08-01, mat-08-02, mat-08-06, mat-08-08]
czas_nauki_min: 60
status: gotowy
---

# Okrąg i koło: kąty środkowe i wpisane, styczna

**Po co ci to.** Kąty w okręgu to jeden z najpewniejszych punktów na maturze: prawie co roku jest zadanie zamknięte „oblicz kąt wpisany / środkowy”, a w zadaniach otwartych i dowodach korzysta się z **kąta wpisanego opartego na średnicy** (zawsze `90°`) i z **prostopadłości promienia do stycznej**. W informatorze CKE jest dowód, w którym trzeba użyć obu tych faktów oraz równości odcinków stycznych.

**Wymagania.** VIII.1: wyznacza promienie i średnice okręgów, długości cięciw oraz odcinków stycznych, w tym z twierdzeniem Pitagorasa; VIII.5: stosuje własności kątów wpisanych i środkowych.

---

## Część 1. Teoria

### 1.1. Pojęcia

:::teoria
- **Okrąg** o środku `S` i promieniu `r`: wszystkie punkty odległe od `S` o `r`. **Koło**: okrąg razem z wnętrzem.
- **Cięciwa**: odcinek łączący dwa punkty okręgu. Najdłuższa cięciwa to **średnica** `d = 2r`.
- **Łuk**: część okręgu między dwoma punktami.
- **Kąt środkowy**: kąt z wierzchołkiem w środku okręgu.
- **Kąt wpisany**: kąt z wierzchołkiem **na okręgu**, którego ramiona przecinają okrąg.
- **Styczna**: prosta mająca z okręgiem **dokładnie jeden** punkt wspólny (punkt styczności).
:::

### 1.2. Kąt wpisany i środkowy

:::wzor
```wzor
β = α / 2
```
:::

:::teoria
Kąt wpisany `β` jest **dwa razy mniejszy** od kąta środkowego `α` opartego **na tym samym łuku**.

**Dlaczego (przypadek, gdy ramię kąta wpisanego przechodzi przez środek).** Kąt wpisany `ABC` z ramieniem `BC` przechodzącym przez środek `S`. Trójkąt `ABS` jest równoramienny (`|SA| = |SB| = r`), więc kąty przy `A` i `B` mają po `β`. Kąt `ASC` jest kątem **zewnętrznym** tego trójkąta, więc równa się sumie dwóch kątów wewnętrznych: `α = β + β = 2β` ([[mat-08-01]]). Pozostałe przypadki sprowadza się do tego, dzieląc kąt średnicą.

**Wnioski:**
1. **Kąty wpisane oparte na tym samym łuku są równe** (wszystkie są połową tego samego kąta środkowego).
2. **Kąt wpisany oparty na średnicy (półokręgu) jest prosty**: kąt środkowy to `180°`, więc wpisany `90°`. Odwrotnie: jeśli trójkąt prostokątny jest wpisany w okrąg, to jego **przeciwprostokątna jest średnicą**.
:::

:::pulapka
Sprawdź, **na którym łuku** oparty jest kąt. Dwa punkty dzielą okrąg na dwa łuki: kąt wpisany oparty na łuku dłuższym i kąt oparty na łuku krótszym sumują się do `180°`. Kąt środkowy oparty na dłuższym łuku jest **wklęsły** (większy niż `180°`).
:::

### 1.3. Styczna do okręgu

:::teoria
**Styczna jest prostopadła do promienia** poprowadzonego do punktu styczności. **Dlaczego:** punkt styczności to punkt prostej najbliższy środkowi (pozostałe punkty prostej leżą poza okręgiem, dalej niż `r`), a najkrótszy odcinek z punktu do prostej jest prostopadły.

**Odcinki stycznych.** Z punktu `C` leżącego poza okręgiem można poprowadzić **dwie** styczne; ich odcinki od `C` do punktów styczności `A` i `B` są **równe**: `|CA| = |CB|`. (Trójkąty `SAC` i `SBC` są prostokątne, mają wspólną przeciwprostokątną `SC` i równe przyprostokątne `r`, więc są przystające.)

**Długość odcinka stycznej** z Pitagorasa: `|CA|² = |SC|² − r²`.
:::

### 1.4. Cięciwa i odległość od środka

:::teoria
Prostopadła ze środka okręgu do cięciwy **dzieli ją na połowy**. Jeśli cięciwa ma długość `c`, a jej odległość od środka to `d`, to z Pitagorasa:

```wzor
(c / 2)² + d² = r²
```
:::

:::sztuczka
**Okrąg opisany na trójkącie prostokątnym:** promień to **połowa przeciwprostokątnej**. Trójkąt `6, 8, 10` ma więc okrąg opisany o promieniu `5`. Przyda się też w [[mat-08-08]].
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-08-05-p01 tytul="Kąt wpisany z kąta środkowego"}
Kąt środkowy ma `110°`. Oblicz kąt wpisany oparty na tym samym łuku oraz kąt wpisany oparty na drugim łuku.

1. Na tym samym łuku: `110° / 2 = 55°`.
2. Drugi łuk: kąt środkowy `360° − 110° = 250°`, kąt wpisany `125°` (sprawdzenie: `55° + 125° = 180°`).
:::

:::przyklad{id=mat-08-05-p02 tytul="Trójkąt wpisany w okrąg na średnicy"}
Odcinek `AB` jest średnicą okręgu o promieniu `6,5`, a punkt `C` leży na okręgu i `|AC| = 5`. Oblicz `|BC|`.

1. Kąt `ACB` jest oparty na średnicy, więc ma `90°`.
2. `|AB| = 13`, `|BC|² = 169 − 25 = 144`, `|BC| = 12`.
:::

:::przyklad{id=mat-08-05-p03 tytul="Odcinek stycznej"}
Punkt `C` leży w odległości `13` od środka okręgu o promieniu `5`. Oblicz długość odcinka stycznej poprowadzonej z `C`.

`|CA|² = 169 − 25 = 144`, więc `|CA| = 12` (kąt przy punkcie styczności jest prosty).
:::

:::przyklad{id=mat-08-05-p04 tytul="Kąty przy dwóch stycznych (jak w informatorze)"}
Z punktu `C` poprowadzono dwie styczne do okręgu o środku `S`, w punktach `A` i `B`. Kąt `ACB` ma `50°`. Oblicz kąt `ASB` i kąt `SAB`.

1. Kąty `SAC` i `SBC` są proste (promień prostopadły do stycznej).
2. W czworokącie `ASBC` suma kątów to `360°`: `|∡ASB| = 360° − 90° − 90° − 50° = 130°`.
3. Trójkąt `ASB` jest równoramienny (`|SA| = |SB| = r`): `|∡SAB| = (180° − 130°) / 2 = 25°`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-08-05-z01 typ=abcd pkt=1 trudnosc=1}
Kąt wpisany ma miarę `35°`. Kąt środkowy oparty na tym samym łuku ma miarę

A. `17,5°`  B. `35°`  C. `70°`  D. `145°`

:::rozwiazanie
Kąt środkowy jest dwa razy większy: `70°`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-08-05-z02 typ=abcd pkt=1 trudnosc=1}
Trójkąt prostokątny o przyprostokątnych `9` i `12` jest wpisany w okrąg. Promień tego okręgu jest równy

A. `7,5`  B. `10,5`  C. `15`  D. `6`

:::rozwiazanie
Przeciwprostokątna `15` jest średnicą, więc `r = 7,5`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-08-05-z03 typ=abcd pkt=1 trudnosc=2}
Cięciwa okręgu o promieniu `10` jest oddalona od środka o `6`. Długość cięciwy jest równa

A. `8`  B. `12`  C. `16`  D. `20`

:::rozwiazanie
`(c / 2)² = 100 − 36 = 64`, `c / 2 = 8`, `c = 16`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-08-05-z04 typ=pf pkt=1 trudnosc=2}
Punkty `A`, `B`, `C`, `D` leżą na okręgu. Oceń prawdziwość zdań.

1. Kąty `ACB` i `ADB`, jeśli `C` i `D` leżą na tym samym łuku, są równe.
2. Każdy kąt wpisany ma miarę mniejszą niż `90°`.

:::rozwiazanie
1. P – oparte na tym samym łuku `AB`.
2. F – kąt oparty na średnicy ma `90°`, a oparty na dłuższym łuku może być rozwarty.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-08-05-z05 typ=otwarte pkt=2 trudnosc=3}
Odcinek `AB` jest średnicą okręgu o środku `S`, a `C` punktem okręgu różnym od `A` i `B`. Wykaż, że `|∡ACB| = 90°`, korzystając tylko z własności trójkątów równoramiennych.

:::wskazowka
Połącz `C` ze środkiem `S`. Trójkąty `ASC` i `BSC` są równoramienne.
:::
:::rozwiazanie
`|SA| = |SC| = |SB| = r`. Oznacz `|∡SAC| = |∡SCA| = x` i `|∡SBC| = |∡SCB| = y`. W trójkącie `ABC` suma kątów: `x + y + (x + y) = 180°`, więc `x + y = 90°`, a `|∡ACB| = x + y = 90°`. ∎
:::
:::schemat
1 pkt – zauważenie dwóch trójkątów równoramiennych i zapisanie równości kątów.
2 pkt – pełne uzasadnienie.
:::
:::odpowiedz{poprawna="2x + 2y = 180°, więc ∡ACB = 90°"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Kąt wpisany a środkowy (ten sam łuk) | wpisany = połowa środkowego |
| Kąty wpisane na tym samym łuku | są równe |
| Kąt wpisany oparty na średnicy | `90°` |
| Przeciwprostokątna trójkąta wpisanego w okrąg | jest średnicą |
| Styczna a promień | prostopadłe w punkcie styczności |
| Odcinki dwóch stycznych z jednego punktu | równe |
| Długość odcinka stycznej z punktu odległego o `d` od środka | `√(d² − r²)` |
| Prostopadła ze środka do cięciwy | dzieli ją na połowy |
| Cięciwa i odległość od środka | `(c / 2)² + d² = r²` |
