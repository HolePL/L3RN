---
id: mat-05-07
przedmiot: matematyka
poziom: podstawowy
dzial: mat-05
tytul: Funkcje w zastosowaniach (modele z życia)
wymagania: [V.5, V.6, V.10, V.11, II.1, III.2]
powiazania: [mat-05-01, mat-05-03, mat-05-04, mat-05-05, mat-05-06, mat-13-01, mat-03-01]
czas_nauki_min: 60
status: gotowy
---

# Funkcje w zastosowaniach (modele z życia)

**Po co ci to.** Na maturze podstawowej co roku jest przynajmniej jedna **wiązka zadań z kontekstem**: rzut piłką do kosza opisany funkcją kwadratową (taki przykład jest w informatorze CKE), koszt przejazdu taksówką, porównanie dwóch ofert, odczytywanie danych z wykresu lub tabeli. Matematyka jest w nich prosta, a punkty traci się na **zrozumieniu treści**: co oznacza `x`, co oznacza `y`, w jakich jednostkach, dla jakich wartości model ma sens. Ten temat zbiera wszystkie funkcje z działu i uczy je „tłumaczyć” na język sytuacji.

**Wymagania.** V.5 (interpretacja współczynników funkcji liniowej), V.10–V.11 (największa wartość funkcji kwadratowej, zastosowania praktyczne), II.1 (odczytywanie informacji z tekstu, wykresu, tabeli), III.2 (dobieranie modeli).

---

## Część 1. Teoria

### 1.1. Pięć pytań do każdego modelu

:::teoria
Zanim zaczniesz liczyć, odpowiedz sobie na pięć pytań:

1. **Co oznacza `x`?** (czas w godzinach? liczba kilometrów? odległość w metrach?)
2. **Co oznacza `y`, czyli `f(x)`?** (koszt w złotych? wysokość w metrach?)
3. **Dla jakich `x` model ma sens?** (czas nie jest ujemny, liczba osób jest całkowita, piłka leci tylko do chwili upadku). To jest **dziedzina w kontekście**.
4. **O co pyta zadanie w języku funkcji?** „Ile kosztuje…” = oblicz `f(x)`; „po ilu kilometrach koszt wyniesie…” = rozwiąż `f(x) = …`; „kiedy bardziej się opłaca” = nierówność; „największa wysokość” = wierzchołek paraboli.
5. **Czy wynik ma sens?** Zaokrąglenie, jednostka, liczba całkowita, sprawdzenie z treścią.
:::

### 1.2. Model liniowy: stała opłata + stawka

:::wzor
```wzor
f(x) = ax + b
```
:::

:::teoria
W zadaniach z życia funkcja liniowa prawie zawsze ma postać **opłata stała + stawka za jednostkę**:

- **`b`** (wyraz wolny) to **wartość na starcie**, dla `x = 0`: opłata początkowa taksówki, abonament, temperatura początkowa, ilość wody w zbiorniku na początku;
- **`a`** (współczynnik kierunkowy) to **zmiana `y` na jedną jednostkę `x`**: cena za kilometr, przyrost temperatury na minutę, ubytek paliwa na 100 km ([[mat-05-03]]). Gdy `a < 0`, coś **ubywa**.

**Przykład.** Taksówka: `8 zł` za samo wejście i `3 zł` za każdy kilometr. Koszt przejazdu `x` km: `K(x) = 3x + 8`. Przejazd `5 km` kosztuje `K(5) = 23 zł`.
:::

:::sztuczka
**Porównanie dwóch ofert** to zawsze ten sam schemat: zapisz obie funkcje, **przyrównaj je** (punkt, w którym kosztują tyle samo), a potem sprawdź jedną wartość po każdej stronie tego punktu. Oferta z **mniejszą stawką `a`** wygrywa przy dużych `x`, oferta z **mniejszą opłatą stałą `b`** przy małych.
:::

### 1.3. Model kwadratowy: rzut, pole, zysk

:::teoria
Funkcja kwadratowa `f(x) = ax² + bx + c` z `a < 0` opisuje zjawiska, które **rosną do pewnego momentu, a potem maleją**: tor rzuconej piłki, zysk przy rosnącej cenie, pole prostokąta przy stałym obwodzie ([[mat-05-04]], [[mat-13-01]]).

- **Największa wartość** to `q`, druga współrzędna wierzchołka:

```wzor
p = −b / (2a),   q = f(p)
```

- **Kiedy osiąga wartość `k`?** Rozwiąż równanie `f(x) = k` ([[mat-03-01]]); zwykle są dwa rozwiązania (piłka mija wysokość raz w górę, raz w dół).
- **Gdzie upada?** Rozwiąż `f(x) = 0` i wybierz rozwiązanie, które ma sens (dodatnie).
- **Wyraz wolny `c`** = wartość dla `x = 0`: wysokość, z której wyrzucono piłkę.
:::

:::pulapka
**Nie podawaj `p`, gdy pytają o największą wysokość.** `p` mówi, **gdzie** (lub **kiedy**) piłka jest najwyżej, a `q` **jak wysoko**. W zadaniu z informatora pytanie „na jaką wysokość wzniesie się piłka” wymaga obliczenia `q`.
:::

### 1.4. Inne modele z działu

:::teoria
| Sytuacja | Model | Temat |
|---|---|---|
| ta sama praca dzielona na `x` osób, ta sama droga przy prędkości `x` | `y = a / x` | [[mat-05-05]] |
| lokata, wzrost bakterii, rozpad, spadek wartości o `p%` rocznie | `y = b · aˣ` | [[mat-05-06]] |
| cennik „progowy” (np. do 2 kg 10 zł, do 5 kg 15 zł) | funkcja **przedziałami stała**, czytamy z tabeli | [[mat-05-01]] |
:::

### 1.5. Odczytywanie wykresu i tabeli

:::teoria
Gdy dane są w tabeli lub na wykresie:
- **„rośnie / maleje”** odczytujesz z kierunku zmian, **„stoi”** to odcinek poziomy (np. postój w podróży);
- **szybkość zmian** to nachylenie: im bardziej stromo, tym szybciej (większa prędkość, szybszy przyrost);
- **średnia prędkość** to cała droga podzielona przez cały czas, **nie** średnia z prędkości na odcinkach;
- zawsze sprawdzaj **jednostki na osiach** (minuty czy godziny, metry czy kilometry).
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-05-07-p01 tytul="Która taksówka się opłaca?"}
Korporacja A: `8 zł` opłaty początkowej i `3 zł` za km. Korporacja B: `5 zł` opłaty początkowej i `3,5 zł` za km. Dla jakiej długości trasy tańsza jest korporacja A?

1. Modele: `A(x) = 3x + 8`, `B(x) = 3,5x + 5`, gdzie `x` to liczba km, `x ≥ 0`.
2. Kiedy tyle samo: `3x + 8 = 3,5x + 5`, stąd `3 = 0,5x`, czyli `x = 6`.
3. A jest tańsza, gdy `3x + 8 < 3,5x + 5`, czyli `x > 6`.
4. Sprawdzenie dla `10 km`: `A = 38 zł`, `B = 40 zł`. Zgadza się.

**Odpowiedź:** dla tras dłuższych niż `6 km`. Zgodnie ze sztuczką: A ma mniejszą stawkę, więc wygrywa przy długich trasach.
:::

:::przyklad{id=mat-05-07-p02 tytul="Rzut piłką (jak w informatorze)"}
Wysokość piłki (w metrach) w zależności od odległości `x` (w metrach) od miejsca wyrzutu opisuje funkcja `h(x) = −0,2x² + 1,6x + 2`. Oblicz największą wysokość piłki i odległość, w której upadnie na ziemię.

1. Z jakiej wysokości wyrzucono? `h(0) = 2` m.
2. Wierzchołek: `p = −1,6 / (2 · (−0,2)) = −1,6 / (−0,4) = 4`.
3. Największa wysokość: `q = h(4) = −0,2 · 16 + 1,6 · 4 + 2 = −3,2 + 6,4 + 2 = 5,2` m.
4. Upadek: `−0,2x² + 1,6x + 2 = 0`. Mnożymy przez `−5`: `x² − 8x − 10 = 0`.
5. `Δ = 64 + 40 = 104`, `√Δ = √104 = 2√26`, więc `x = 4 + √26 ≈ 9,10` (ujemne rozwiązanie odrzucamy, bo piłka leci do przodu).

**Odpowiedź:** największa wysokość `5,2 m`; piłka upadnie ok. `9,10 m` od miejsca wyrzutu.
:::

:::przyklad{id=mat-05-07-p03 tytul="Model z ubytkiem"}
W baku jest `45` litrów paliwa. Samochód spala `6` litrów na `100 km`. Zapisz ilość paliwa `P` w zależności od przejechanej drogi `s` (w km) i podaj dziedzinę.

1. Na `1 km` ubywa `6 / 100 = 0,06` l, więc `a = −0,06`, `b = 45`.
2. `P(s) = −0,06s + 45`.
3. Paliwo kończy się, gdy `P(s) = 0`: `s = 45 / 0,06 = 750`.
4. Dziedzina w kontekście: `s ∈ ⟨0, 750⟩`.
:::

:::przyklad{id=mat-05-07-p04 tytul="Średnia prędkość z tabeli"}
Rowerzysta jechał według tabeli:

| odcinek | czas | droga |
|---|---|---|
| 1 | `1 h` | `20 km` |
| 2 (postój) | `0,5 h` | `0 km` |
| 3 | `1,5 h` | `25 km` |

Średnia prędkość: `(20 + 0 + 25) / (1 + 0,5 + 1,5) = 45 / 3 = 15` km/h. Nie liczymy średniej z prędkości odcinków.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-05-07-z01 typ=abcd pkt=1 trudnosc=1}
Koszt wynajmu roweru (w zł) za `t` godzin opisuje wzór `K(t) = 4t + 10`. Liczba `10` oznacza

A. cenę za jedną godzinę  B. opłatę stałą niezależną od czasu  C. maksymalny czas wynajmu  D. koszt wynajmu na `10` godzin

:::rozwiazanie
`K(0) = 10`: tyle płacisz niezależnie od czasu (B).
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-07-z02 typ=abcd pkt=1 trudnosc=2}
Woda w czajniku ma temperaturę `20 °C` i ogrzewa się o `16 °C` na minutę. Po ilu minutach osiągnie `100 °C`?

A. `4`  B. `5`  C. `6,25`  D. `7,5`

:::rozwiazanie
`T(t) = 16t + 20 = 100`, więc `16t = 80` i `t = 5`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-07-z03 typ=pf pkt=1 trudnosc=2}
Wysokość kamienia rzuconego pionowo w górę (w metrach) po `t` sekundach opisuje funkcja `h(t) = −5t² + 20t + 1`. Oceń prawdziwość zdań.

1. Kamień rzucono z wysokości `1 m`.
2. Kamień jest najwyżej po `4` sekundach.

:::rozwiazanie
1. P – `h(0) = 1`.
2. F – `p = −20 / (2 · (−5)) = 2`, więc najwyżej po `2` s (na wysokości `h(2) = 21` m).
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-05-07-z04 typ=otwarte pkt=3 trudnosc=2}
Operator A oferuje abonament `30 zł` miesięcznie i `0,20 zł` za każdy GB ponad pakiet. Operator B: abonament `40 zł` i `0,10 zł` za każdy GB ponad pakiet. Oblicz, od jakiej liczby dodatkowych GB oferta B jest tańsza.

:::wskazowka
Zapisz dwie funkcje liniowe zmiennej `x` (liczba dodatkowych GB) i rozwiąż nierówność.
:::
:::rozwiazanie
`A(x) = 0,2x + 30`, `B(x) = 0,1x + 40`.
`0,1x + 40 < 0,2x + 30`, stąd `10 < 0,1x`, czyli `x > 100`.
Dla `100` GB oferty kosztują tyle samo (`50 zł`), więc B jest tańsza od `101` dodatkowych GB.
:::
:::schemat
1 pkt – zapisanie obu wzorów.
2 pkt – zapisanie i rozwiązanie nierówności (lub równania) `x > 100`.
3 pkt – poprawna odpowiedź w kontekście (od `101` GB, ewentualnie „powyżej `100` GB”).
:::
:::odpowiedz{poprawna="powyżej 100 GB (od 101 GB)"}
:::
::::

::::zadanie{id=mat-05-07-z05 typ=otwarte pkt=3 trudnosc=3}
Zysk sklepu (w zł dziennie) ze sprzedaży koszulek w cenie `x` zł opisuje funkcja `Z(x) = −2x² + 160x − 2000`, dla `x ∈ ⟨20, 60⟩`. Oblicz, przy jakiej cenie zysk jest największy, i podaj ten zysk.

:::rozwiazanie
`p = −160 / (2 · (−2)) = 40`; `40 ∈ ⟨20, 60⟩`.
`Z(40) = −2 · 1600 + 6400 − 2000 = −3200 + 6400 − 2000 = 1200`.
Największy zysk `1200 zł` dziennie przy cenie `40 zł`.
:::
:::schemat
1 pkt – obliczenie `p = 40`.
2 pkt – sprawdzenie, że `p` należy do przedziału, i obliczenie `Z(40)`.
3 pkt – pełna odpowiedź z jednostkami.
:::
:::odpowiedz{poprawna="cena 40 zł, zysk 1200 zł"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| `b` w modelu `ax + b` | wartość na starcie (opłata stała) |
| `a` w modelu `ax + b` | zmiana na jednostkę (stawka) |
| Porównanie ofert | przyrównaj, potem nierówność |
| Mniejsza stawka `a` wygrywa | przy dużych `x` |
| Największa wysokość w rzucie | `q` (wierzchołek) |
| Gdzie jest najwyżej | `p = −b / (2a)` |
| Gdzie upada | `f(x) = 0`, wybierz dodatnie |
| `c` w modelu rzutu | wysokość wyrzutu |
| Średnia prędkość | cała droga / cały czas |
| Dziedzina w kontekście | tylko `x`, które mają sens w sytuacji |
