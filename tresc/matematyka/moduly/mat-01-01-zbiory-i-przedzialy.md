---
id: mat-01-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-01
tytul: Zbiory liczbowe i przedziały
wymagania: [I.1, I.6]
powiazania: [mat-01-06, mat-03-01, mat-03-03, mat-05-01]
czas_nauki_min: 60
status: gotowy
---

# Zbiory liczbowe i przedziały

**Po co ci to.** Przedziały są językiem, w którym zapisuje się odpowiedzi do połowy zadań maturalnych: rozwiązania nierówności, dziedziny i zbiory wartości funkcji, przedziały monotoniczności. Jeśli zapiszesz poprawny wynik złym nawiasem, tracisz punkt. Ten moduł uczy, jak tego uniknąć.

**Jak jest zbudowany moduł.** Najpierw rodzaje liczb, potem przedziały i działania na nich, potem przykłady rozwiązane krok po kroku, na końcu zadania.

---

## Część 1. Teoria

### 1.1. Jakie są rodzaje liczb

:::teoria
Liczby układają się jak „matrioszki”: każdy kolejny zbiór zawiera poprzedni.

| Zbiór | Oznaczenie | Co zawiera | Przykłady |
|---|---|---|---|
| liczby naturalne | `ℕ` | liczby do liczenia przedmiotów | `0, 1, 2, 3, …` |
| liczby całkowite | `ℤ` | naturalne i przeciwne do nich | `…, −2, −1, 0, 1, 2, …` |
| liczby wymierne | `ℚ` | wszystkie, które da się zapisać jako ułamek liczb całkowitych `p / q`, `q ≠ 0` | `1 / 2`, `−3`, `0,75`, `0,(3)` |
| liczby niewymierne | `ℝ \ ℚ` | tych nie da się zapisać jako ułamka | `√2`, `√3`, `π` |
| liczby rzeczywiste | `ℝ` | wymierne i niewymierne razem: wszystkie punkty osi liczbowej | wszystko powyżej |

**Czy 0 jest liczbą naturalną?** W polskiej szkole i w informatorze CKE przyjmuje się, że tak.

**Jak rozpoznać liczbę wymierną.** Liczba jest wymierna, jeśli jej rozwinięcie dziesiętne jest skończone (`0,75`) albo okresowe, czyli od pewnego miejsca powtarza się ta sama grupa cyfr (`0,333… = 0,(3)`). Liczby niewymierne mają rozwinięcie nieskończone i nieokresowe: `√2 = 1,41421356…` i nigdy nie wpada w powtarzający się wzór.

**Pierwiastki.** Pierwiastek z liczby naturalnej, która nie jest kwadratem liczby naturalnej, jest niewymierny: `√2`, `√3`, `√5`, `√8` są niewymierne, a `√9 = 3`, `√16 = 4` są całkowite.
:::

:::pulapka
Suma lub iloczyn dwóch liczb niewymiernych **może** być wymierny: `√2 · √2 = 2`, `(1 + √2) + (1 − √2) = 2`. Natomiast suma liczby wymiernej i niewymiernej jest zawsze niewymierna: `3 + √2` jest niewymierna.
:::

### 1.2. Oś liczbowa

:::teoria
Liczby rzeczywiste odpowiadają punktom na prostej, na której zaznaczono zero, kierunek (strzałka w prawo) i jednostkę. Każdemu punktowi odpowiada dokładnie jedna liczba i każdej liczbie jeden punkt. Liczba leżąca bardziej na prawo jest większa.

Dlatego zbiory liczb, na przykład „wszystkie liczby większe od 2”, można narysować jako fragment osi. Taki fragment to **przedział**.
:::

### 1.3. Przedziały

:::teoria
Przedział to zbiór wszystkich liczb leżących między dwiema liczbami (końcami). Najważniejsze pytanie przy każdym przedziale brzmi: **czy koniec należy do przedziału?**

- Nawias **kwadratowy** `[` lub `]`: koniec należy do przedziału. Na osi rysujemy **zamalowane** kółko.
- Nawias **okrągły** `(` lub `)`: koniec nie należy. Na osi rysujemy **puste** kółko.

| Przedział | Nierówność | Na osi | Nazwa |
|---|---|---|---|
| `[2, 5]` | `2 ≤ x ≤ 5` | oba kółka pełne | domknięty |
| `(2, 5)` | `2 < x < 5` | oba kółka puste | otwarty |
| `[2, 5)` | `2 ≤ x < 5` | 2 pełne, 5 puste | lewostronnie domknięty |
| `(2, 5]` | `2 < x ≤ 5` | 2 puste, 5 pełne | prawostronnie domknięty |
| `[2, +∞)` | `x ≥ 2` | pełne kółko i strzałka w prawo | nieograniczony |
| `(−∞, 5)` | `x < 5` | strzałka w lewo i puste kółko | nieograniczony |
| `(−∞, +∞)` | każda liczba | cała oś | to cały zbiór `ℝ` |

**Nieskończoność zawsze ma nawias okrągły.** `+∞` i `−∞` to nie liczby, tylko znak, że przedział nie ma końca. Nie można „dojść” do nieskończoności, więc nie może ona należeć do przedziału. Zapis `[2, +∞]` jest błędny.

**Przedział zawsze piszemy od mniejszej liczby do większej:** `[−3, 1]`, nigdy `[1, −3]`.

**Pojedyncza liczba to nie przedział.** Zbiór złożony z jednej liczby zapisujemy w klamrach: `{3}`. Zbiór kilku liczb też: `{−1, 3}`.
:::

:::pulapka
`x > 4` to `(4, +∞)`, a nie `[4, +∞)`. Znak „większe” bez „równe” oznacza, że samej czwórki nie ma w zbiorze. Najczęściej mylone są `<` i `≤`.
:::

### 1.4. Działania na zbiorach

:::teoria
Na przedziałach (i dowolnych zbiorach) wykonujemy trzy działania. Najłatwiej robić je, rysując oba zbiory na jednej osi, jeden nad drugim.

| Działanie | Znak | Co oznacza | Jak czytać z osi |
|---|---|---|---|
| suma | `A ∪ B` | liczby należące do A **lub** do B (albo do obu) | wszystko, co jest zaznaczone choć raz |
| część wspólna (iloczyn) | `A ∩ B` | liczby należące do A **i** do B jednocześnie | tylko to, co jest zaznaczone dwa razy |
| różnica | `A \ B` | liczby z A, które **nie** należą do B | z A wycinamy to, co zaznaczone w B |

**Przykład.** `A = [−2, 3)`, `B = [1, 6]`.
- `A ∪ B = [−2, 6]`: od −2 (należy do A) do 6 (należy do B).
- `A ∩ B = [1, 3)`: wspólny kawałek zaczyna się w 1 (należy do obu) i kończy przed 3 (3 nie należy do A).
- `A \ B = [−2, 1)`: z A wycinamy wszystko od 1 w prawo; samo 1 też wycinamy, bo należy do B.
- `B \ A = [3, 6]`: z B wycinamy wszystko do 3; samo 3 zostaje, bo nie należy do A.

**Co z końcami?** To jedyne trudne miejsce. Przy każdym końcu zadaj pytanie: „czy ta konkretna liczba spełnia warunek działania?”. W przykładzie: czy 3 należy do `A ∩ B`? Musi należeć do obu, a do A nie należy, więc nie.

**Zbiór pusty.** Gdy zbiory nie mają wspólnych liczb, część wspólna jest pusta: `∅`. Na przykład `(−∞, 1) ∩ (4, +∞) = ∅`.
:::

### 1.5. Liczby całkowite w przedziale

:::teoria
Częste pytanie na maturze: ile liczb całkowitych należy do przedziału? Wypisz je, uważając na końce.

- W `[−2, 3]` są: `−2, −1, 0, 1, 2, 3`, czyli 6 liczb.
- W `(−2, 3)` są: `−1, 0, 1, 2`, czyli 4 liczby.
- W `(−2,5; 3]` są: `−2, −1, 0, 1, 2, 3`, czyli 6 liczb. Uwaga: `−2` jest większe od `−2,5`, więc należy.

Gdy końcami są liczby z przecinkiem, przedział zapisujemy ze średnikiem: `(−2,5; 3]`, żeby nie pomylić przecinka dziesiętnego z przecinkiem oddzielającym końce.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-01-01-p01 tytul="Od nierówności do przedziału"}
**Polecenie:** zapisz w postaci przedziału zbiór liczb spełniających `−1 < x ≤ 4`.

1. **Lewy koniec:** −1, znak `<`, więc −1 nie należy: nawias okrągły `(`.
2. **Prawy koniec:** 4, znak `≤`, więc 4 należy: nawias kwadratowy `]`.
3. **Wynik:** `(−1, 4]`.
:::

:::przyklad{id=mat-01-01-p02 tytul="Część wspólna i suma"}
**Polecenie:** `A = (−∞, 2]`, `B = (−1, 5)`. Wyznacz `A ∩ B` i `A ∪ B`.

1. **Rysujemy na jednej osi.** A: wszystko od lewej do 2 (pełne kółko). B: od −1 (puste kółko) do 5 (puste kółko).
2. **Część wspólna:** zaznaczone dwa razy jest między −1 a 2. Czy −1 należy? Do B nie, więc nie. Czy 2 należy? Do A tak, do B tak, więc tak. `A ∩ B = (−1, 2]`.
3. **Suma:** od samego lewego krańca (A sięga do −∞) do 5. Czy 5 należy? Do B nie, do A nie, więc nie. `A ∪ B = (−∞, 5)`.
:::

:::przyklad{id=mat-01-01-p03 tytul="Różnica zbiorów"}
**Polecenie:** wyznacz `[0, 6] \ (2, 4)`.

1. Z przedziału `[0, 6]` wycinamy liczby z `(2, 4)`, czyli te między 2 a 4, bez samych 2 i 4.
2. Liczby 2 i 4 nie zostały wycięte, więc zostają.
3. **Wynik:** `[0, 2] ∪ [4, 6]`. Różnica rozpadła się na dwa przedziały.
:::

:::przyklad{id=mat-01-01-p04 tytul="Wymierna czy niewymierna"}
**Polecenie:** które z liczb są wymierne: `√12`, `√49`, `0,(27)`, `π − 3`, `√2 · √8`?

1. `√12 = √(4 · 3) = 2√3`: niewymierna, bo `√3` jest niewymierne.
2. `√49 = 7`: wymierna (nawet całkowita).
3. `0,(27)`: rozwinięcie okresowe, więc wymierna (to `27 / 99 = 3 / 11`).
4. `π − 3`: liczba niewymierna minus wymierna, więc niewymierna.
5. `√2 · √8 = √16 = 4`: wymierna. Iloczyn niewymiernych może być wymierny.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Zawsze rysuj oś.** Przy sumie, części wspólnej i różnicy narysuj oba zbiory na jednej osi, jeden pod drugim. Pół minuty rysowania chroni przed większością błędów z końcami.
:::

:::sztuczka
**Pytanie o koniec.** Przy każdym końcu wyniku zadaj pytanie: „czy ta liczba spełnia warunek?”. Dla sumy wystarczy, że należy do jednego zbioru. Dla części wspólnej musi należeć do obu. Dla różnicy `A \ B` ma należeć do A i nie należeć do B.
:::

:::pulapka
**Nieskończoność z nawiasem kwadratowym** to zawsze błąd: `[3, +∞]` jest niepoprawne.
:::

:::pulapka
**Odwrócona kolejność końców.** `(5, −1)` nie jest przedziałem. Zawsze mniejsza liczba po lewej.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-01-01-z01 typ=abcd pkt=1 trudnosc=1}
Zbiór wszystkich liczb rzeczywistych spełniających nierówność `x ≥ −3` to przedział:

A. `(−3, +∞)`  B. `[−3, +∞)`  C. `[−3, +∞]`  D. `(−∞, −3]`

:::wskazowka
Czy −3 spełnia nierówność `x ≥ −3`? Jaki nawias stoi przy nieskończoności?
:::
:::rozwiazanie
1. −3 spełnia nierówność (jest równe), więc nawias kwadratowy przy −3.
2. Liczby są większe, więc przedział idzie w prawo, do `+∞`, zawsze z nawiasem okrągłym.
3. Wynik: `[−3, +∞)`.

C ma błędny nawias przy nieskończoności, D idzie w złą stronę.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-01-z02 typ=abcd pkt=1 trudnosc=1}
Dane są przedziały `A = (−4, 2]` i `B = [0, 7)`. Częścią wspólną `A ∩ B` jest przedział:

A. `(−4, 7)`  B. `[0, 2]`  C. `(0, 2)`  D. `[0, 2)`

:::wskazowka
Narysuj oba przedziały na osi. Sprawdź osobno, czy 0 i 2 należą do obu.
:::
:::rozwiazanie
1. Wspólny fragment: od 0 do 2.
2. 0 należy do A (bo `−4 < 0 ≤ 2`) i do B (nawias kwadratowy). Należy.
3. 2 należy do A (nawias kwadratowy) i do B (`0 ≤ 2 < 7`). Należy.
4. `A ∩ B = [0, 2]`.

A to suma, nie część wspólna.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-01-z03 typ=abcd pkt=1 trudnosc=1}
Liczbą niewymierną jest:

A. `√36`  B. `√(9 / 4)`  C. `√18`  D. `0,(6)`

:::wskazowka
Sprawdź, które liczby pod pierwiastkiem są kwadratami liczb wymiernych.
:::
:::rozwiazanie
1. `√36 = 6`, wymierna.
2. `√(9 / 4) = 3 / 2`, wymierna.
3. `√18 = √(9 · 2) = 3√2`, niewymierna.
4. `0,(6) = 2 / 3`, wymierna (rozwinięcie okresowe).
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-01-01-z04 typ=abcd pkt=1 trudnosc=2}
Do przedziału `(−3,5; 2]` należy dokładnie:

A. 4 liczby całkowite  B. 5 liczb całkowitych  C. 6 liczb całkowitych  D. 7 liczb całkowitych

:::wskazowka
Wypisz liczby całkowite od najmniejszej większej niż −3,5.
:::
:::rozwiazanie
1. Najmniejsza liczba całkowita większa od −3,5 to −3.
2. 2 należy (nawias kwadratowy).
3. Liczby: `−3, −2, −1, 0, 1, 2`, razem 6.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-01-01-z05 typ=pf pkt=1 trudnosc=2}
Dane są zbiory `A = [−1, 4)` i `B = (2, 6]`. Oceń prawdziwość zdań.

1. `A ∪ B = [−1, 6]`
2. Liczba 4 należy do zbioru `A ∩ B`.
3. `A \ B = [−1, 2]`

:::wskazowka
Rysunek na osi. Dla liczby 4 sprawdź przynależność do A i do B osobno.
:::
:::rozwiazanie
1. Suma: od −1 (należy do A) do 6 (należy do B), bez przerw. **Prawda.**
2. 4 nie należy do A (nawias okrągły), więc nie może należeć do części wspólnej. **Fałsz.**
3. Z A wycinamy liczby większe od 2. Samo 2 nie należy do B, więc zostaje: `[−1, 2]`. **Prawda.**
:::
:::odpowiedz{poprawna="P,F,P"}
:::
::::

::::zadanie{id=mat-01-01-z06 typ=krotka pkt=2 trudnosc=2}
Wyznacz zbiór `(−∞, 3] \ [−2, 1)` i podaj, ile liczb całkowitych z przedziału `[−5, 5]` do niego należy.

:::wskazowka
Z przedziału `(−∞, 3]` wycinasz kawałek od −2 do 1. Które końce zostają?
:::
:::rozwiazanie
1. Wycinamy `[−2, 1)`: liczbę −2 wycinamy (należy do drugiego zbioru), liczby 1 nie wycinamy.
2. Zostaje: `(−∞, −2) ∪ [1, 3]`.
3. Liczby całkowite z `[−5, 5]` w tym zbiorze: `−5, −4, −3` oraz `1, 2, 3`.
4. Razem 6.
:::
:::odpowiedz{poprawna="(−∞, −2) ∪ [1, 3]; 6"}
:::
:::schemat
- 1 pkt: poprawny zbiór `(−∞, −2) ∪ [1, 3]`.
- 2 pkt: poprawna liczba 6.
:::
::::

::::zadanie{id=mat-01-01-z07 typ=abcd pkt=1 trudnosc=2}
Liczba `(2 − √3)(2 + √3)` jest:

A. niewymierna i dodatnia  B. całkowita  C. niewymierna i ujemna  D. równa zero

:::wskazowka
To wzór skróconego mnożenia `(a − b)(a + b) = a² − b²`.
:::
:::rozwiazanie
1. `(2 − √3)(2 + √3) = 2² − (√3)² = 4 − 3 = 1`.
2. 1 jest liczbą całkowitą.

Pokazuje to, że iloczyn dwóch liczb niewymiernych może być całkowity.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-01-z08 typ=otwarte pkt=2 trudnosc=3}
Wykaż, że liczba `√2 + 1` nie jest liczbą wymierną.

:::wskazowka
Załóż, że jest wymierna, i zobacz, co z tego wynika dla `√2`.
:::
:::rozwiazanie
1. Załóżmy, że `√2 + 1 = w`, gdzie `w` jest liczbą wymierną.
2. Wtedy `√2 = w − 1`.
3. Różnica dwóch liczb wymiernych jest wymierna, więc `√2` byłoby wymierne.
4. Ale `√2` jest niewymierne (wiemy to z teorii; w informatorze CKE zadania pozwalają z tego korzystać).
5. Sprzeczność, więc `√2 + 1` nie jest wymierna.

To dowód **nie wprost**: zakładamy przeciwieństwo tezy i dochodzimy do sprzeczności.
:::
:::schemat
- 1 pkt: założenie, że liczba jest wymierna, i wyznaczenie `√2 = w − 1`.
- 2 pkt: wskazanie sprzeczności z niewymiernością `√2` i wniosek.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Kiedy nawias kwadratowy? | Gdy koniec należy do przedziału (`≤`, `≥`) |
| Jaki nawias przy `±∞`? | Zawsze okrągły |
| `x < 7` jako przedział | `(−∞, 7)` |
| Co to `A ∩ B`? | Liczby należące jednocześnie do A i B |
| Co to `A \ B`? | Liczby z A, które nie należą do B |
| Jak rozpoznać liczbę wymierną po rozwinięciu? | Skończone albo okresowe |
| Czy iloczyn liczb niewymiernych może być wymierny? | Tak, np. `√2 · √2 = 2` |

## Dalej

- Wartość bezwzględna i odległość na osi: [[mat-01-06]]
- Nierówności liniowe (odpowiedzi w przedziałach): [[mat-03-01]]
