---
id: mat-13-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-13
tytul: Zadania optymalizacyjne z funkcją kwadratową
wymagania: [XIII]
powiazania: [mat-05-04, mat-03-02, mat-03-03, mat-02-04]
czas_nauki_min: 75
status: gotowy
---

# Zadania optymalizacyjne z funkcją kwadratową

**Po co ci to.** Na maturze podstawowej prawie zawsze jest jedno dłuższe zadanie otwarte (zwykle **za 3–4 punkty**) typu: „Oblicz wymiary działki, aby jej pole było największe” albo „Przy jakiej cenie przychód będzie największy?”. To zadanie budzi strach, bo jest długie, ale ma **stały schemat**, a punkty przyznaje się za kolejne kroki. Nawet jeśli nie dojdziesz do końca, zbierasz 1–2 punkty za samo ułożenie wzoru.

**Wymaganie.** XIII: rozwiązuje zadania optymalizacyjne w sytuacjach dających się opisać funkcją kwadratową. Opiera się na wierzchołku paraboli ([[mat-05-04]]).

---

## Część 1. Teoria

### 1.1. Co to znaczy „optymalizacja”

:::teoria
**Optymalizacja** to szukanie **najlepszej** wartości: największego pola, najmniejszego kosztu, największego zysku. Jeśli tę wielkość da się zapisać jako funkcję kwadratową jednej zmiennej, to odpowiedź daje **wierzchołek paraboli**:
- gdy `a < 0` (ramiona w dół), w wierzchołku jest **wartość największa**,
- gdy `a > 0` (ramiona w górę), w wierzchołku jest **wartość najmniejsza**.

```wzor
p = −b / (2a),   q = f(p)
```

`p` mówi, **dla jakiego argumentu** jest najlepiej (np. jaka szerokość), a `q` mówi, **jaka jest ta najlepsza wartość** (np. jakie pole). Czytaj uważnie, o co pyta zadanie: czasem o `p`, czasem o `q`, czasem o oba.
:::

### 1.2. Schemat w sześciu krokach

:::teoria
1. **Oznacz niewiadome** (najlepiej na rysunku): np. `x` – szerokość, `y` – długość.
2. **Zapisz warunek z treści**, który łączy niewiadome (np. długość płotu, suma liczb, obwód).
3. **Zapisz wielkość, którą optymalizujesz** (np. pole `P = x · y`).
4. **Wyznacz jedną niewiadomą z warunku** i wstaw do wzoru z kroku 3. Dostajesz funkcję **jednej** zmiennej, np. `P(x) = x(40 − 2x)`.
5. **Dziedzina:** z czego wynika, jakie `x` mają sens (długości dodatnie, liczba sztuk nieujemna itd.).
6. **Wierzchołek:** policz `p`, sprawdź, że leży w dziedzinie, policz drugą niewiadomą i (jeśli trzeba) `q`. Zapisz odpowiedź słowami, z jednostkami.
:::

:::sztuczka
**Wierzchołek bez wymnażania.** Jeśli funkcja wyszła w postaci iloczynowej, np. `P(x) = x(40 − 2x)`, to jej miejsca zerowe widać od razu: `0` oraz `20`. Wierzchołek leży **w połowie** między nimi: `p = (0 + 20) / 2 = 10`. Nie trzeba liczyć ani `a`, ani `b`, ani `Δ`. To wynika z symetrii paraboli ([[mat-05-04]]).
:::

:::pulapka
- **Dziedzina nie jest ozdobnikiem.** W schemacie oceniania CKE poprawna dziedzina bywa częścią punktu za funkcję. Długość musi być dodatnia; jeśli brama ma 10 m, bok z bramą musi być dłuższy niż 10 m.
- **Sprawdź, czy `p` leży w dziedzinie.** Jeśli nie leży, największej (najmniejszej) wartości szukasz na końcu przedziału ([[mat-05-04]], punkt 1.10).
- **Odpowiedz na pytanie.** Gdy zadanie pyta o wymiary, podaj **oba** wymiary, a nie tylko `x`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-13-01-p01 tytul="Ogród przy murze"}
Ogród w kształcie prostokąta przylega jednym bokiem do muru. Pozostałe trzy boki ogradzamy siatką o długości `40 m`. Jakie wymiary powinien mieć ogród, żeby jego pole było największe?

1. `x` – długość każdego z dwóch boków prostopadłych do muru, `y` – długość boku równoległego do muru.
2. Siatka: `2x + y = 40`, więc `y = 40 − 2x`.
3. Pole: `P = x · y`.
4. `P(x) = x(40 − 2x) = −2x² + 40x`.
5. Dziedzina: `x > 0` oraz `y > 0`, czyli `40 − 2x > 0`, `x < 20`. Zatem `x ∈ (0, 20)`.
6. `a = −2 < 0`, w wierzchołku maksimum. Miejsca zerowe `0` oraz `20`, więc `p = 10`. Leży w dziedzinie. `y = 40 − 20 = 20`. `P(10) = 10 · 20 = 200`.

**Odpowiedź:** ogród powinien mieć wymiary `10 m` na `20 m` (bok `20 m` przy murze), pole wynosi wtedy `200 m²`.
:::

:::przyklad{id=mat-13-01-p02 tytul="Dwie liczby o stałej sumie"}
Suma dwóch liczb jest równa `12`. Wyznacz te liczby, dla których suma kwadratów tych liczb jest najmniejsza.

1. Liczby: `x` oraz `12 − x`.
2. `S(x) = x² + (12 − x)² = x² + 144 − 24x + x² = 2x² − 24x + 144`.
3. Dziedzina: wszystkie liczby rzeczywiste (treść nie stawia ograniczeń).
4. `a = 2 > 0`, w wierzchołku minimum. `p = 24 / 4 = 6`.
5. Druga liczba `12 − 6 = 6`. `S(6) = 36 + 36 = 72`.

**Odpowiedź:** obie liczby są równe `6`, najmniejsza suma kwadratów to `72`.
:::

:::przyklad{id=mat-13-01-p03 tytul="Cena i przychód"}
Kino sprzedaje bilety po `20 zł` i ma `300` widzów dziennie. Badania pokazują, że każda obniżka ceny o `1 zł` przyciąga `30` dodatkowych widzów. Przy jakiej cenie dzienny przychód będzie największy?

1. `x` – liczba złotych obniżki. Cena: `20 − x`, liczba widzów: `300 + 30x`.
2. Przychód: `R(x) = (20 − x)(300 + 30x)`.
3. Dziedzina: cena dodatnia, `x < 20`; obniżka nieujemna, `x ≥ 0`. Zatem `x ∈ [0, 20)`.
4. Miejsca zerowe: `20 − x = 0` daje `x = 20`; `300 + 30x = 0` daje `x = −10`. Wierzchołek w połowie: `p = (20 + (−10)) / 2 = 5`. Leży w dziedzinie.
5. Cena: `20 − 5 = 15 zł`, widzów: `300 + 150 = 450`, przychód: `15 · 450 = 6750 zł`.

**Odpowiedź:** bilet powinien kosztować `15 zł`; przychód wyniesie wtedy `6750 zł` dziennie (zamiast `6000 zł`).
:::

:::przyklad{id=mat-13-01-p04 tytul="Wierzchołek poza dziedziną"}
Zmień przykład 3: kino nie chce obniżać ceny o więcej niż `3 zł`. Jaki jest wtedy największy przychód?

Dziedzina: `x ∈ [0, 3]`. Wierzchołek `p = 5` **nie leży** w dziedzinie. Na przedziale `[0, 3]` funkcja jest rosnąca (leży na lewo od wierzchołka paraboli z ramionami w dół), więc największą wartość przyjmuje na prawym końcu: `R(3) = 17 · 390 = 6630 zł`.

**Wniosek:** zawsze porównaj `p` z dziedziną.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-13-01-z01 typ=abcd pkt=1 trudnosc=1}
Największa wartość funkcji `f(x) = −x² + 6x − 1` jest równa

A. `3`  B. `8`  C. `−1`  D. `17`

:::rozwiazanie
`p = −6 / (−2) = 3`, `f(3) = −9 + 18 − 1 = 8`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-13-01-z02 typ=abcd pkt=1 trudnosc=2}
Prostokąt ma obwód `36 cm`. Największe możliwe pole takiego prostokąta jest równe

A. `36 cm²`  B. `72 cm²`  C. `81 cm²`  D. `324 cm²`

:::wskazowka
Boki `x` oraz `18 − x`. Wierzchołek w połowie między miejscami zerowymi.
:::
:::rozwiazanie
`P(x) = x(18 − x)`, miejsca zerowe `0` oraz `18`, `p = 9`. Prostokąt jest kwadratem `9 × 9`, pole `81 cm²`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-13-01-z03 typ=krotka pkt=2 trudnosc=2}
Iloczyn dwóch liczb, których różnica jest równa `8`, ma być najmniejszy. Wyznacz te liczby.

:::rozwiazanie
Liczby `x` oraz `x + 8`. `I(x) = x(x + 8)`, miejsca zerowe `0` oraz `−8`, `p = −4`, `a > 0`, więc minimum. Liczby: `−4` oraz `4`, iloczyn `−16`.
:::
:::odpowiedz{poprawna="−4 oraz 4"}
:::
::::

::::zadanie{id=mat-13-01-z04 typ=otwarte pkt=4 trudnosc=3}
Działkę w kształcie prostokąta podzielono płotem równoległym do jednego z boków na dwie prostokątne części. Na płot zewnętrzny i dzielący zużyto łącznie `240 m` siatki. Oblicz wymiary działki, dla których jej pole jest największe, oraz to pole.

:::wskazowka
Jeśli płot dzielący jest równoległy do boku `x`, to boków długości `x` jest trzy, a boków długości `y` dwa.
:::
:::rozwiazanie
`3x + 2y = 240`, więc `y = 120 − 3x / 2`.
`P(x) = x · y = x(120 − 3x / 2)`, dziedzina: `x > 0` oraz `y > 0`, czyli `x ∈ (0, 80)`.
Miejsca zerowe: `0` oraz `80`, wierzchołek `p = 40` (w dziedzinie, `a < 0`, więc maksimum).
`y = 120 − 60 = 60`, `P = 40 · 60 = 2400`.
Działka ma wymiary `40 m` na `60 m` (płot dzielący ma `40 m`), pole `2400 m²`.
:::
:::schemat
1 pkt – zależność między wymiarami: `3x + 2y = 240`.
2 pkt – pole jako funkcja jednej zmiennej z dziedziną.
3 pkt – wyznaczenie `x = 40` (pierwsza współrzędna wierzchołka).
4 pkt – oba wymiary i pole.
:::
:::odpowiedz{poprawna="40 m × 60 m, pole 2400 m²"}
:::
::::

::::zadanie{id=mat-13-01-z05 typ=otwarte pkt=3 trudnosc=3}
Piłkę wyrzucono pionowo do góry. Jej wysokość (w metrach) po `t` sekundach opisuje wzór `h(t) = −5t² + 20t + 1,5`. Po ilu sekundach piłka osiągnie największą wysokość i ile ona wynosi? Po jakim czasie piłka znajdzie się z powrotem na wysokości, z której ją wyrzucono?

:::rozwiazanie
`p = −20 / (−10) = 2`, `h(2) = −20 + 40 + 1,5 = 21,5`. Największa wysokość `21,5 m` po `2 s`.
Wysokość początkowa to `h(0) = 1,5`. `−5t² + 20t + 1,5 = 1,5` daje `−5t(t − 4) = 0`, czyli `t = 0` lub `t = 4`. Piłka wróci na tę wysokość po `4 s` (symetria: 2 s w górę, 2 s w dół).
:::
:::schemat
1 pkt – `p = 2`.
2 pkt – największa wysokość `21,5 m`.
3 pkt – czas powrotu `4 s`.
:::
:::odpowiedz{poprawna="2 s, 21,5 m; po 4 s"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Gdzie funkcja kwadratowa ma największą wartość? | w wierzchołku, gdy `a < 0` |
| Gdzie ma najmniejszą? | w wierzchołku, gdy `a > 0` |
| Sześć kroków | oznacz, warunek, wzór, jedna zmienna, dziedzina, wierzchołek |
| Wierzchołek z postaci iloczynowej | średnia miejsc zerowych |
| Prostokąt o stałym obwodzie z największym polem | kwadrat |
| Co, gdy `p` nie leży w dziedzinie? | sprawdź wartości na końcach przedziału |
| Za co CKE daje pierwszy punkt? | za zależność między niewiadomymi |
