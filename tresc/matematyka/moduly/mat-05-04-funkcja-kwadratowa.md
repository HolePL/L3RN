---
id: mat-05-04
przedmiot: matematyka
poziom: podstawowy
dzial: mat-05
tytul: Funkcja kwadratowa
wymagania: [V.7, V.8, V.9, V.10, V.11, III.4]   # numeracja z informatora CKE od 2024/2025
powiazania: [mat-03-02, mat-03-03, mat-05-02, mat-13-01, mat-02-01]
czas_nauki_min: 90
status: wzorcowy
---

# Funkcja kwadratowa

**Po co ci to.** Funkcja kwadratowa pojawia się na każdej maturze podstawowej, zwykle w 3–5 zadaniach: wierzchołek, zbiór wartości, monotoniczność, wyznaczanie wzoru, największa i najmniejsza wartość w przedziale, zadanie z treścią. Po tym module rozumiesz, skąd biorą się wzory, więc nie musisz ich wkuwać na pamięć.

**Jak jest zbudowany moduł.** Najpierw teoria z wizualizacjami (krok po kroku, od intuicji do wzoru), potem przykłady rozwiązane razem z tobą, dopiero na końcu zadania do samodzielnego rozwiązania.

Wymagania CKE w tym module: V.7 (szkic wykresu), V.8 (współczynniki w trzech postaciach), V.9 (wyznaczanie wzoru), V.10 (wartość największa i najmniejsza w przedziale), V.11 (zastosowania), III.4 (równania kwadratowe, szerzej w [[mat-03-02]]).

---

## Część 1. Teoria

### 1.1. Skąd w ogóle parabola

:::wizualizacja{id=rzut-pilki typ=animacja}
**Co pokazuje:** animacja piłki rzuconej ukośnie do góry. Piłka zostawia ślad, a obok rośnie tabelka: czas, wysokość. Po zakończeniu lotu ślad zamienia się w wykres na siatce, a nad nim pojawia się wzór wysokości `h(t) = −5t² + 10t`.

**Dlaczego tu:** zanim padnie słowo „funkcja kwadratowa”, uczeń widzi, że parabola to kształt z życia (rzut, fontanna, łuk mostu). Widać też najważniejszy punkt: najwyższe położenie piłki to wierzchołek. Do tej animacji wracamy przy wierzchołku i przy zadaniach z treścią.
:::

:::teoria
Piłka rzucona do góry najpierw się wznosi, coraz wolniej, w jednym momencie jest najwyżej, a potem opada, coraz szybciej. Kształt jej toru to **parabola**. Opisuje go wzór, w którym zmienna stoi w kwadracie. Stąd nazwa: funkcja **kwadratowa**.
:::

### 1.2. Definicja i współczynniki

:::teoria
**Funkcja kwadratowa** to funkcja, którą można zapisać wzorem:

```wzor
f(x) = ax² + bx + c,   a ≠ 0
```

Liczby `a`, `b`, `c` to **współczynniki**. Każda z nich odpowiada za co innego, o czym za chwilę.

Dlaczego `a ≠ 0`? Gdyby `a = 0`, kwadrat by zniknął i zostałoby `f(x) = bx + c`, czyli zwykła funkcja liniowa, której wykresem jest prosta.

Dziedziną są wszystkie liczby rzeczywiste: za `x` można podstawić cokolwiek.

**Odczytywanie współczynników.** Dla `f(x) = 2x² − 3x + 1` mamy `a = 2`, `b = −3`, `c = 1`. Znak należy do współczynnika: skoro stoi „minus 3x”, to `b = −3`. Gdy jakiegoś składnika brakuje, jego współczynnik to zero: w `f(x) = x² − 9` jest `a = 1`, `b = 0`, `c = −9`.
:::

### 1.3. Jak wygląda wykres

:::teoria
Zacznijmy od najprostszej funkcji kwadratowej, `y = x²`, i policzmy kilka wartości:

| x | −3 | −2 | −1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|---|
| y = x² | 9 | 4 | 1 | 0 | 1 | 4 | 9 |

Z tej tabelki widać trzy rzeczy, które są prawdziwe dla **każdej** paraboli:

1. **Symetria.** Dla `x = −2` i `x = 2` wychodzi to samo, bo `(−2)² = 2²`. Wykres ma pionową **oś symetrii**: lewa połowa jest lustrzanym odbiciem prawej.
2. **Wierzchołek.** Jest dokładnie jeden punkt na samym dole, tu `(0, 0)`. Leży na osi symetrii. To odpowiednik najwyższego punktu lotu piłki, tylko odwrócony.
3. **Coraz szybszy wzrost.** Od `x = 0` do `x = 1` wartość rośnie o 1, od 1 do 2 już o 3, od 2 do 3 o 5. Dlatego ramiona paraboli są wygięte, a nie proste.
:::

:::wizualizacja{id=parabola-wspolczynniki typ=interaktywny}
**Co pokazuje:** parabola z trzema suwakami `a`, `b`, `c` (od −5 do 5, krok 0,5) i przełącznikiem na postać kanoniczną z suwakami `a`, `p`, `q`. Na wykresie na żywo: wierzchołek z podpisem współrzędnych, oś symetrii (linia przerywana), miejsca zerowe, wartość `Δ` z kolorem (zielony > 0, żółty = 0, czerwony < 0).

**Prowadzone kroki (uczeń klika „dalej”):**
1. Rusz tylko suwakiem `a`. Co się dzieje dla `a = 3`, `a = 0,5`, `a = −1`?
2. Rusz tylko suwakiem `c`. Gdzie wykres przecina oś pionową?
3. Przełącz na postać kanoniczną i rusz `p`, potem `q`. Jak przesuwa się wierzchołek?
4. Przesuwaj `q` w dół, aż wierzchołek przejdzie przez oś poziomą. Ile jest miejsc zerowych przed, w trakcie i po? Jak zmienia się kolor `Δ`?

**Dlaczego tu:** każdy z tych czterech faktów da się opisać zdaniem, ale dopiero ruch suwaka pokazuje, że to **jeden** wykres, który się zmienia. Ćwiczenie końcowe: „Ustaw parabolę z wierzchołkiem w (2, −3) i ramionami w dół” (sprawdzane automatycznie).
:::

:::teoria
**Co robi współczynnik `a`** (to zobaczysz w kroku 1 wizualizacji):
- `a > 0`: ramiona skierowane w górę. Wierzchołek jest najniżej, więc funkcja ma **najmniejszą wartość**.
- `a < 0`: ramiona w dół. Wierzchołek jest najwyżej, funkcja ma **największą wartość**. Tak jak lot piłki, gdzie `a = −5`.
- Im większa liczba `|a|`, tym parabola **węższa**, bo wartości szybciej rosną. Im `|a|` bliżej zera, tym szersza.

**Co robi współczynnik `c`** (krok 2): podstawmy `x = 0`. Wtedy `f(0) = a · 0² + b · 0 + c = c`. Zatem wykres zawsze przecina oś pionową w punkcie `(0, c)`.

**A `b`?** Samo `b` nie ma prostego obrazu na wykresie. Razem z `a` wyznacza położenie osi symetrii, co zobaczysz w punkcie 1.6.
:::

### 1.4. Trzy postacie wzoru

:::teoria
Tę samą funkcję można zapisać na trzy sposoby. Działa to jak trzy zdjęcia tego samego budynku z różnych stron: każde pokazuje co innego. W zadaniu wybierasz tę postać, która od razu daje szukaną informację.

| Postać | Wzór | Co widać od razu |
|---|---|---|
| ogólna | `f(x) = ax² + bx + c` | punkt przecięcia z osią pionową: `(0, c)` |
| kanoniczna | `f(x) = a(x − p)² + q` | wierzchołek `W = (p, q)` |
| iloczynowa | `f(x) = a(x − x₁)(x − x₂)` | miejsca zerowe `x₁` i `x₂` |

We wszystkich trzech `a` jest **tą samą liczbą**. Postać iloczynowa istnieje tylko wtedy, gdy funkcja ma miejsca zerowe.

**Jedna funkcja, trzy zapisy:**
- ogólna: `f(x) = x² − 2x − 3`
- kanoniczna: `f(x) = (x − 1)² − 4`, więc wierzchołek to `(1, −4)`
- iloczynowa: `f(x) = (x + 1)(x − 3)`, więc miejsca zerowe to `−1` i `3`

Sprawdzenie, że to naprawdę ta sama funkcja: `(x − 1)² − 4 = x² − 2x + 1 − 4 = x² − 2x − 3` oraz `(x + 1)(x − 3) = x² − 3x + x − 3 = x² − 2x − 3`.
:::

### 1.5. Dlaczego postać kanoniczna pokazuje wierzchołek

:::teoria
Weźmy `f(x) = 2(x − 3)² + 5` i pomyślmy, jaka może być najmniejsza wartość.

- Wyrażenie `(x − 3)²` to kwadrat, a kwadrat nigdy nie jest ujemny. Najmniej może wynosić 0, i to tylko wtedy, gdy `x = 3`.
- Dla `x = 3` mamy `f(3) = 2 · 0 + 5 = 5`.
- Dla każdego innego `x` do piątki dodajemy coś dodatniego, więc wynik jest większy niż 5.

Wniosek: najniższy punkt wykresu to `(3, 5)`. To jest wierzchołek. Ogólnie w postaci `f(x) = a(x − p)² + q` wierzchołek to `(p, q)`.

Uwaga na znak przy `p`: we wzorze jest **minus** `p`. Dlatego w `f(x) = (x + 4)² − 1` jest `p = −4`, bo `x + 4 = x − (−4)`.
:::

### 1.6. Miejsca zerowe i wyróżnik Δ

:::teoria
**Miejsce zerowe** to taki `x`, dla którego `f(x) = 0`. Na wykresie to punkt, w którym parabola przecina oś poziomą. Szukamy go, rozwiązując równanie `ax² + bx + c = 0`.

Parabola może przecinać oś poziomą dwa razy, dotykać jej jednym wierzchołkiem albo w ogóle jej nie dosięgać (wizualizacja, krok 4). Która sytuacja zachodzi, mówi jedna liczba: **wyróżnik**, oznaczany grecką literą delta.
:::

:::wzor{karta=tak}
```wzor
Δ = b² − 4ac
```

| Δ | Ile miejsc zerowych | Wzór |
|---|---|---|
| Δ > 0 | dwa | `x₁ = (−b − √Δ) / (2a)`,  `x₂ = (−b + √Δ) / (2a)` |
| Δ = 0 | jedno | `x₀ = −b / (2a)` |
| Δ < 0 | brak | – |
:::

:::teoria
**Skąd taki wzór?** Pełne wyprowadzenie to przekształcenie postaci ogólnej do kanonicznej (dopełnienie do kwadratu) i nie jest wymagane na maturze. Warto zapamiętać jego sens: pod pierwiastkiem stoi `Δ`, a pierwiastka z liczby ujemnej nie ma. Dlatego dla `Δ < 0` rozwiązań nie ma, a dla `Δ = 0` oba wzory dają tę samą liczbę.

**Krok po kroku na przykładzie** `f(x) = x² − 2x − 3`, czyli `a = 1`, `b = −2`, `c = −3`:
1. `Δ = (−2)² − 4 · 1 · (−3) = 4 + 12 = 16`
2. `√Δ = 4`
3. `x₁ = (2 − 4) / 2 = −1`, `x₂ = (2 + 4) / 2 = 3`

W kroku 3 licznik zaczyna się od 2, bo `−b = −(−2) = 2`.
:::

### 1.7. Wierzchołek

:::wzor{karta=tak}
```wzor
W = (p, q),   p = −b / (2a),   q = −Δ / (4a)
```
:::

:::teoria
**Skąd się bierze `p = −b / (2a)`?** Z symetrii. Wierzchołek leży na osi symetrii, czyli dokładnie w połowie między miejscami zerowymi. Policzmy średnią z dwóch wzorów z punktu 1.6:

```wzor
p = (x₁ + x₂) / 2 = (−b − √Δ − b + √Δ) / (4a) = (−2b) / (4a) = −b / (2a)
```

Pierwiastki się skracają i zostaje `−b / (2a)`. Ten wzór działa także wtedy, gdy miejsc zerowych nie ma: oś symetrii zależy tylko od `a` i `b`.

**Jak liczyć `q` w praktyce.** Wzór z deltą jest w karcie, ale zwykle prościej jest wstawić `p` do funkcji: `q = f(p)`. To ta sama liczba, bo `q` to po prostu wartość funkcji w wierzchołku. Mniej rachunków, mniej pomyłek ze znakami.

**Związek z rzutem piłki:** dla `h(t) = −5t² + 10t` mamy `p = −10 / (2 · (−5)) = 1` i `q = h(1) = −5 + 10 = 5`. Piłka jest najwyżej po 1 sekundzie, na wysokości 5 m. W animacji z punktu 1.1 to najwyższy punkt śladu.
:::

### 1.8. Wzory Viète’a

:::wzor{karta=tak}
```wzor
x₁ + x₂ = −b / a,   x₁ · x₂ = c / a     (gdy Δ ≥ 0)
```
:::

:::teoria
Wzory Viète’a dają sumę i iloczyn miejsc zerowych **bez ich wyliczania**. Nie ma ich wprost w wymaganiach CKE, ale są w karcie wzorów i skracają niektóre zadania.

Sprawdzenie na `x² − 2x − 3` (miejsca zerowe `−1` i `3`): suma `−1 + 3 = 2` i rzeczywiście `−b / a = 2 / 1 = 2`; iloczyn `−1 · 3 = −3` i `c / a = −3 / 1 = −3`.
:::

### 1.9. Gdzie funkcja rośnie, gdzie maleje i jakie przyjmuje wartości

:::wizualizacja{id=monotonicznosc-kulka typ=animacja}
**Co pokazuje:** po paraboli toczy się kulka od lewej do prawej. Gdy jedzie w dół, odcinek wykresu i fragment osi x pod nim świecą na czerwono („maleje”), gdy w górę – na zielono („rośnie”). Równocześnie na osi y zaznacza się pasek wysokości, które kulka odwiedziła: to zbiór wartości.

**Dlaczego tu:** uczniowie mylą przedziały monotoniczności (oś x) ze zbiorem wartości (oś y). Animacja pokazuje oba naraz, każdy na swojej osi.
:::

:::teoria
Wierzchołek dzieli parabolę na dwie części. Czytamy wykres zawsze od lewej do prawej.

| | `a > 0` (ramiona w górę) | `a < 0` (ramiona w dół) |
|---|---|---|
| maleje w | `(−∞, p]` | `[p, +∞)` |
| rośnie w | `[p, +∞)` | `(−∞, p]` |
| zbiór wartości | `[q, +∞)` | `(−∞, q]` |
| w wierzchołku jest | wartość najmniejsza | wartość największa |

Nie ucz się tej tabeli na pamięć. Narysuj w myślach parabolę: przy ramionach w górę najpierw schodzisz do wierzchołka (maleje), potem się wspinasz (rośnie). Wysokości zaczynają się od `q` i idą w górę bez końca.
:::

### 1.10. Największa i najmniejsza wartość w przedziale

:::teoria
Czasem pytanie dotyczy tylko kawałka wykresu, np. dla `x` od −1 do 3. Wtedy wartości skrajne mogą być **tylko** w trzech miejscach:
- na lewym końcu przedziału,
- na prawym końcu przedziału,
- w wierzchołku, ale tylko jeśli leży w tym przedziale.

Dlaczego? Parabola może „zawrócić” tylko w wierzchołku. Jeśli wierzchołka nie ma w przedziale, to na całym przedziale funkcja tylko rośnie albo tylko maleje, więc skrajne wartości są na końcach.

**Algorytm dla przedziału `[m, n]`:**
1. Oblicz `p`.
2. Sprawdź, czy `m ≤ p ≤ n`.
3. Oblicz `f(m)`, `f(n)` i, jeśli wierzchołek jest w przedziale, `f(p)`.
4. Największa z tych liczb to wartość największa, najmniejsza to wartość najmniejsza.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

Te przykłady rozwiązujemy razem. Przy każdym kroku jest komentarz, **dlaczego** robimy właśnie to. W aplikacji kroki odsłaniają się po kolei.

:::przyklad{id=mat-05-04-p01 tytul="Wierzchołek, zbiór wartości i monotoniczność z postaci ogólnej"}
**Polecenie:** dla `f(x) = −x² + 4x + 5` podaj wierzchołek, zbiór wartości i przedział, w którym funkcja rośnie.

1. **Odczytaj współczynniki.** `a = −1`, `b = 4`, `c = 5`. Od razu wiemy: `a < 0`, więc ramiona w dół, wierzchołek będzie najwyższym punktem.
2. **Oblicz `p`.** `p = −4 / (2 · (−1)) = −4 / (−2) = 2`.
3. **Oblicz `q` przez podstawienie.** `q = f(2) = −4 + 8 + 5 = 9`. Wierzchołek: `(2, 9)`.
4. **Zbiór wartości.** Ramiona w dół, najwyżej jest 9, niżej wszystko: `(−∞, 9]`.
5. **Monotoniczność.** Idąc od lewej, wykres wspina się do wierzchołka: rośnie w `(−∞, 2]`.

**Komentarz:** w punkcie 4 używamy `q` (wysokość), w punkcie 5 `p` (położenie w poziomie).
:::

:::przyklad{id=mat-05-04-p02 tytul="Postać kanoniczna przez dopełnienie do kwadratu"}
**Polecenie:** zapisz `f(x) = x² − 6x + 2` w postaci kanonicznej.

1. **Pomysł.** Chcemy, żeby pojawił się nawias w kwadracie. Pomaga wzór skróconego mnożenia `(x − 3)² = x² − 6x + 9` ([[mat-02-01]]).
2. **Dodaj i odejmij tę samą liczbę.** Brakuje nam 9, więc: `x² − 6x + 2 = (x² − 6x + 9) − 9 + 2`. Dodaliśmy 9 i od razu odjęliśmy, więc wartość się nie zmieniła.
3. **Zwiń nawias.** `= (x − 3)² − 7`.
4. **Odczytaj.** Wierzchołek `(3, −7)`.

**Skąd wiadomo, że 9?** To kwadrat połowy współczynnika przy `x`: połowa z −6 to −3, a `(−3)² = 9`. Ta metoda działa wprost, gdy `a = 1`.
:::

:::przyklad{id=mat-05-04-p03 tytul="Wzór funkcji z miejsc zerowych i punktu"}
**Polecenie:** funkcja kwadratowa ma miejsca zerowe 1 i 5, a jej wykres przechodzi przez punkt `(3, −8)`. Wyznacz wzór.

1. **Wybierz postać.** Znamy miejsca zerowe, więc postać iloczynowa: `f(x) = a(x − 1)(x − 5)`. Brakuje tylko `a`.
2. **Użyj punktu.** Punkt `(3, −8)` znaczy, że `f(3) = −8`. Podstawiamy: `a · (3 − 1) · (3 − 5) = a · 2 · (−2) = −4a`.
3. **Rozwiąż.** `−4a = −8`, więc `a = 2`.
4. **Wynik.** `f(x) = 2(x − 1)(x − 5)`. W postaci ogólnej: `2(x² − 6x + 5) = 2x² − 12x + 10`.
5. **Sprawdź.** `f(3) = 18 − 36 + 10 = −8`. Zgadza się.

**Komentarz:** punkt `(3, −8)` to akurat wierzchołek, bo 3 leży w połowie między 1 a 5. Gdyby punkt był inny, metoda byłaby taka sama.
:::

:::przyklad{id=mat-05-04-p04 tytul="Wartość największa i najmniejsza w przedziale, gdy wierzchołka w nim nie ma"}
**Polecenie:** wyznacz najmniejszą i największą wartość `f(x) = x² − 4x + 1` w przedziale `[3, 5]`.

1. **Wierzchołek.** `p = 4 / 2 = 2`.
2. **Czy jest w przedziale?** 2 nie należy do `[3, 5]`. Liczymy więc tylko końce.
3. **Końce.** `f(3) = 9 − 12 + 1 = −2`, `f(5) = 25 − 20 + 1 = 6`.
4. **Wynik.** Najmniejsza wartość: −2 (dla `x = 3`), największa: 6 (dla `x = 5`).

**Komentarz:** cały przedział leży na prawo od wierzchołka, a ramiona są w górę, więc funkcja tam tylko rośnie. Dlatego mniejsza wartość jest na lewym końcu. Porównaj z zadaniem 8 z części 3, gdzie wierzchołek leży w przedziale.
:::

:::przyklad{id=mat-05-04-p05 tytul="Zadanie z treścią: rzut piłki"}
**Polecenie:** wysokość piłki (w metrach) po `t` sekundach opisuje wzór `h(t) = −5t² + 10t + 1,25`. Jak wysoko wzniesie się piłka i po jakim czasie spadnie na ziemię?

1. **Co jest pytaniem?** Najwyższy punkt lotu to wierzchołek, a moment upadku to miejsce zerowe (wysokość 0).
2. **Wierzchołek.** `p = −10 / (2 · (−5)) = 1`, `q = h(1) = −5 + 10 + 1,25 = 6,25`. Maksymalna wysokość: 6,25 m po 1 sekundzie.
3. **Upadek.** `Δ = 100 − 4 · (−5) · 1,25 = 100 + 25 = 125`. `√125 ≈ 11,18`.
4. **Miejsca zerowe.** `t = (−10 ± 11,18) / (−10)`, czyli `t ≈ −0,12` albo `t ≈ 2,12`.
5. **Interpretacja.** Czas nie może być ujemny, więc piłka spada po ok. 2,12 s.

**Komentarz:** w zadaniach z treścią zawsze sprawdzaj, czy wynik ma sens w realnej sytuacji. Wynik ujemny odrzucamy, choć matematycznie jest poprawny.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Oś symetrii z miejsc zerowych.** Gdy funkcja jest w postaci iloczynowej, nie licz delty: `p = (x₁ + x₂) / 2`. Dla `f(x) = −2(x + 1)(x − 5)` od razu `p = (−1 + 5) / 2 = 2`.
:::

:::sztuczka
**Dwa punkty na tej samej wysokości.** Jeśli `f(1) = f(7)`, to oś symetrii to `x = (1 + 7) / 2 = 4`. Punkty paraboli o tej samej wartości zawsze leżą symetrycznie względem wierzchołka.
:::

:::sztuczka
**Suma kwadratów pierwiastków.** Ze wzoru `(x₁ + x₂)² = x₁² + 2x₁x₂ + x₂²` wynika `x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂`, a obie wielkości po prawej dają wzory Viète’a.
:::

:::pulapka
**Znak przy p.** W `f(x) = 3(x + 4)² − 1` wierzchołek to `(−4, −1)`, nie `(4, −1)`.
:::

:::pulapka
**Oś x czy oś y?** Przedziały monotoniczności zapisujemy na osi x (używamy `p`), zbiór wartości na osi y (używamy `q`). To najczęstszy błąd na maturze.
:::

:::pulapka
**Zapomniane a.** Funkcja z miejscami zerowymi 1 i 3 to `a(x − 1)(x − 3)`, a nie `(x − 1)(x − 3)`. Współczynnik `a` trzeba wyznaczyć z dodatkowej informacji.
:::

:::pulapka
**Kwadrat liczby ujemnej.** Dla `b = −5` jest `b² = (−5)² = 25`, a nie −25. Na kalkulatorze wpisuj liczbę ujemną w nawiasie.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-05-04-z01 typ=abcd pkt=1 trudnosc=1}
Wierzchołkiem paraboli będącej wykresem funkcji `f(x) = 2(x − 3)² − 5` jest punkt:

A. `(3, −5)`  B. `(−3, −5)`  C. `(3, 5)`  D. `(−3, 5)`

:::wskazowka
Wzór jest w postaci kanonicznej `a(x − p)² + q`. Odczytaj `p` i `q`, uważając na znaki.
:::
:::rozwiazanie
1. Porównujemy `2(x − 3)² − 5` ze wzorem `a(x − p)² + q`.
2. W nawiasie jest `x − 3`, więc `p = 3`. Na końcu jest −5, więc `q = −5`.
3. Wierzchołek `W = (3, −5)`.

Odpowiedź B to typowy błąd: zmiana znaku przy `p`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-04-z02 typ=abcd pkt=1 trudnosc=1}
Zbiorem wartości funkcji `f(x) = −x² + 4x + 5` jest przedział:

A. `(−∞, 9]`  B. `[9, +∞)`  C. `(−∞, 2]`  D. `[2, +∞)`

:::wskazowka
Zbiór wartości zależy od `q` i od kierunku ramion.
:::
:::wskazowka
Oblicz `p = −b / (2a)`, a potem `q = f(p)`.
:::
:::rozwiazanie
1. `a = −1 < 0`, więc ramiona w dół, a wierzchołek jest najwyższym punktem.
2. `p = −4 / (2 · (−1)) = 2`.
3. `q = f(2) = −4 + 8 + 5 = 9`.
4. Funkcja przyjmuje wszystkie wartości od 9 w dół: `(−∞, 9]`.

Odpowiedź C to pułapka: 2 to `p`, czyli współrzędna na osi x.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-04-z03 typ=abcd pkt=1 trudnosc=1}
Osią symetrii wykresu funkcji `f(x) = −3(x + 1)(x − 5)` jest prosta o równaniu:

A. `x = −1`  B. `x = 2`  C. `x = 5`  D. `x = −2`

:::wskazowka
Z postaci iloczynowej odczytaj miejsca zerowe. Gdzie między nimi leży wierzchołek?
:::
:::rozwiazanie
1. Miejsca zerowe: `−1` i `5`.
2. Oś symetrii przechodzi przez środek: `p = (−1 + 5) / 2 = 2`.
3. Oś symetrii: `x = 2`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-05-04-z04 typ=pf pkt=1 trudnosc=2}
Dana jest funkcja `f(x) = x² − 6x + 8`. Oceń prawdziwość zdań.

1. Funkcja `f` jest malejąca w przedziale `(−∞, 3]`.
2. Najmniejsza wartość funkcji `f` jest równa −1.
3. Wykres funkcji `f` przecina oś Oy w punkcie `(0, −8)`.

:::wskazowka
Policz wierzchołek. Punkt przecięcia z osią Oy to `(0, c)`.
:::
:::rozwiazanie
1. `p = 6 / 2 = 3`, `a = 1 > 0`. Na lewo od wierzchołka funkcja maleje. **Prawda.**
2. `q = f(3) = 9 − 18 + 8 = −1`, ramiona w górę, więc to minimum. **Prawda.**
3. `f(0) = 8`, więc punkt to `(0, 8)`. **Fałsz.**
:::
:::odpowiedz{poprawna="P,P,F"}
:::
::::

::::zadanie{id=mat-05-04-z05 typ=abcd pkt=1 trudnosc=2}
Wykres funkcji `y = x²` przesunięto o wektor `[−3, 2]`. Otrzymano wykres funkcji:

A. `y = x² + 6x + 11`  B. `y = x² − 6x + 11`  C. `y = x² + 6x + 7`  D. `y = x² − 6x + 7`

:::wskazowka
Przesunięcie o wektor `[p, q]` zamienia `y = x²` na `y = (x − p)² + q`.
:::
:::rozwiazanie
1. Wektor `[−3, 2]`: o 3 w lewo, o 2 w górę. `p = −3`, `q = 2`.
2. `y = (x + 3)² + 2`.
3. `(x + 3)² = x² + 6x + 9`, więc `y = x² + 6x + 11`.

Sprawdzenie: dla odpowiedzi A `p = −6 / 2 = −3` i `f(−3) = 9 − 18 + 11 = 2`. Wierzchołek `(−3, 2)`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-04-z06 typ=abcd pkt=1 trudnosc=2}
Na rysunku przedstawiono fragment wykresu funkcji kwadratowej `f`. Wierzchołek paraboli to `(−1, 4)`, a wykres przecina oś Ox w punktach `(−3, 0)` i `(1, 0)`.

Funkcja `f` jest rosnąca w przedziale:

A. `(−∞, −1]`  B. `[−1, +∞)`  C. `(−∞, 4]`  D. `[−3, 1]`

:::wizualizacja{id=wykres-statyczny typ=rysunek}
Rysunek do treści zadania: parabola `f(x) = −(x + 1)² + 4` na siatce od −5 do 3 (oś x) i od −2 do 5 (oś y), zaznaczone punkty `(−1, 4)`, `(−3, 0)`, `(1, 0)`. Statyczny, bo w arkuszu też jest rysunek.
:::
:::wskazowka
Wierzchołek jest najwyżej, więc ramiona są w dół. Gdzie wykres idzie w górę, gdy czytamy od lewej?
:::
:::rozwiazanie
1. Ramiona w dół, wierzchołek ma `p = −1`.
2. Od lewej wykres wspina się do wierzchołka, potem opada.
3. Rośnie w `(−∞, −1]`.

C to pułapka: 4 to `q` (wysokość).
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-05-04-z07 typ=krotka pkt=2 trudnosc=2}
Funkcja kwadratowa `f` ma miejsca zerowe −2 oraz 4, a do jej wykresu należy punkt `A = (0, −16)`. Wyznacz wzór funkcji `f` w postaci ogólnej.

:::wskazowka
Zacznij od postaci iloczynowej z nieznanym `a` (jak w przykładzie 3).
:::
:::rozwiazanie
1. `f(x) = a(x + 2)(x − 4)`.
2. `f(0) = a · 2 · (−4) = −8a = −16`, więc `a = 2`.
3. `f(x) = 2(x² − 2x − 8) = 2x² − 4x − 16`.

Sprawdzenie: `f(−2) = 8 + 8 − 16 = 0`, `f(4) = 32 − 16 − 16 = 0`.
:::
:::odpowiedz{poprawna="2x^2-4x-16"}
:::
:::schemat
- 1 pkt: postać iloczynowa z `a` i obliczenie `a = 2`.
- 2 pkt: poprawny wzór `f(x) = 2x² − 4x − 16`.
:::
::::

::::zadanie{id=mat-05-04-z08 typ=otwarte pkt=3 trudnosc=2}
Wyznacz najmniejszą i największą wartość funkcji `f(x) = x² − 4x + 1` w przedziale `[−1, 3]`.

:::wskazowka
Wartości skrajne mogą być tylko na końcach przedziału albo w wierzchołku. Porównaj z przykładem 4.
:::
:::rozwiazanie
1. `p = 2`, a `−1 ≤ 2 ≤ 3`, więc liczymy też `f(2)`.
2. `f(2) = 4 − 8 + 1 = −3`.
3. `f(−1) = 1 + 4 + 1 = 6`.
4. `f(3) = 9 − 12 + 1 = −2`.
5. Najmniejsza: −3 (dla `x = 2`), największa: 6 (dla `x = −1`).

Komentarz: ramiona w górę, więc wierzchołek daje minimum. Maksimum jest na końcu leżącym dalej od wierzchołka.
:::
:::odpowiedz{poprawna="min=-3; max=6"}
:::
:::schemat
- 1 pkt: `p = 2` i stwierdzenie, że należy do przedziału.
- 2 pkt: obliczenie `f(2)`, `f(−1)`, `f(3)`.
- 3 pkt: poprawne wskazanie obu wartości.
:::
::::

::::zadanie{id=mat-05-04-z09 typ=krotka pkt=2 trudnosc=3}
Liczby `x₁` i `x₂` są różnymi rozwiązaniami równania `x² − 7x + 3 = 0`. Oblicz `x₁² + x₂²`.

:::wskazowka
Nie licz pierwiastków. Skorzystaj ze sztuczki z sumą kwadratów.
:::
:::rozwiazanie
1. `Δ = 49 − 12 = 37 > 0`.
2. `x₁ + x₂ = 7`, `x₁ · x₂ = 3`.
3. `x₁² + x₂² = 7² − 2 · 3 = 43`.
:::
:::odpowiedz{poprawna=43}
:::
:::schemat
- 1 pkt: wzory Viète’a lub przekształcenie `(x₁ + x₂)² − 2x₁x₂`.
- 2 pkt: wynik 43.
:::
::::

::::zadanie{id=mat-05-04-z10 typ=otwarte pkt=3 trudnosc=3}
Rolnik ma 40 m siatki. Chce ogrodzić prostokątny wybieg przylegający jedną stroną do ściany stodoły (wzdłuż ściany siatki nie stawia). Jakie wymiary powinien mieć wybieg, aby jego pole było największe? Oblicz to pole.

:::wskazowka
Oznacz przez `x` bok prostopadły do ściany. Takie boki są dwa.
:::
:::wskazowka
Pole to funkcja kwadratowa z ramionami w dół. Największa wartość jest w wierzchołku.
:::
:::rozwiazanie
1. Boki prostopadłe: `x` i `x`. Bok przy ścianie: `40 − 2x`.
2. Warunki: `0 < x < 20`.
3. `P(x) = x(40 − 2x) = −2x² + 40x`.
4. `p = −40 / (2 · (−2)) = 10`, mieści się w `(0, 20)`.
5. Wymiary 10 m i 20 m, pole `P(10) = 200` m².

Sprawdzenie: `x = 9` daje 198, `x = 11` też 198.
:::
:::odpowiedz{poprawna="10 x 20; 200"}
:::
:::schemat
- 1 pkt: `P(x) = x(40 − 2x)`.
- 2 pkt: `p = 10` z uzasadnieniem, że to maksimum.
- 3 pkt: wymiary 10 m × 20 m i pole 200 m².
:::
Więcej takich zadań: [[mat-13-01]].
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Co mówi znak `a`? | `a > 0`: ramiona w górę (minimum); `a < 0`: w dół (maksimum) |
| Wierzchołek z postaci `a(x − p)² + q` | `(p, q)` |
| `p` z miejsc zerowych | `(x₁ + x₂) / 2` |
| Ile miejsc zerowych, gdy `Δ < 0`? | Żadnego |
| Zbiór wartości dla `a < 0` | `(−∞, q]` |
| Wartości skrajne w `[m, n]`: gdzie szukać? | `f(m)`, `f(n)` i `f(p)`, jeśli `p ∈ [m, n]` |
| `x₁² + x₂²` | `(x₁ + x₂)² − 2x₁x₂` |

## Dalej

- Równania kwadratowe: [[mat-03-02]]
- Nierówności kwadratowe: [[mat-03-03]]
- Przesunięcia wykresów: [[mat-05-02]]
- Zadania optymalizacyjne: [[mat-13-01]]
