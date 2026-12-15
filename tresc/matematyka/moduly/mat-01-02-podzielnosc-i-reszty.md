---
id: mat-01-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-01
tytul: Podzielność i reszty z dzielenia, proste dowody
wymagania: [I.2]
powiazania: [mat-01-01, mat-02-02, mat-02-01]
czas_nauki_min: 75
status: gotowy
---

# Podzielność i reszty z dzielenia, proste dowody

**Po co ci to.** Na każdej maturze podstawowej od 2023 roku jest zadanie „wykaż, że…” warte 2 punkty. Bardzo często dotyczy właśnie podzielności: trzeba pokazać, że jakieś wyrażenie dzieli się przez 3, 4, 6 albo 8, albo że daje konkretną resztę. Te zadania wyglądają groźnie, ale prawie zawsze rozwiązuje się je tym samym schematem. Ten moduł go uczy.

**Wymaganie z podstawy (I.2).** Uczeń przeprowadza proste dowody dotyczące podzielności liczb całkowitych i reszt z dzielenia. CKE podaje jako poziom trudności na przykład: dowód, że iloczyn czterech kolejnych liczb naturalnych dzieli się przez 24, oraz dowód, że jeśli liczba przy dzieleniu przez 5 daje resztę 3, to jej sześcian daje resztę 2.

---

## Część 1. Teoria

### 1.1. Co znaczy „dzieli się”

:::teoria
Mówimy, że liczba całkowita `a` **dzieli się** przez liczbę całkowitą `d ≠ 0`, jeśli istnieje liczba całkowita `k`, taka że

```wzor
a = d · k
```

Na przykład 42 dzieli się przez 6, bo `42 = 6 · 7`. Liczba 0 dzieli się przez każdą liczbę różną od zera, bo `0 = d · 0`.

**To jest najważniejsza myśl całego modułu.** W dowodzie nie wystarczy napisać „to się dzieli przez 6”. Trzeba **pokazać**, że wyrażenie da się zapisać jako `6 · (coś całkowitego)`. Jeśli doprowadzisz wyrażenie do postaci `6 · k`, gdzie `k` jest liczbą całkowitą, dowód jest skończony.

Zapis `d ∣ a` czyta się „`d` dzieli `a`”. Na maturze możesz go używać, ale zawsze bezpieczniej napisać zdanie słowami.
:::

### 1.2. Dzielenie z resztą

:::teoria
Nie każda liczba dzieli się przez `d`. Wtedy dzielimy z resztą, tak jak w podstawówce: 23 cukierki rozdane 5 osobom to po 4 cukierki i 3 zostają.

Każdą liczbę całkowitą `a` można zapisać jednoznacznie w postaci

```wzor
a = d · q + r,   gdzie   0 ≤ r < d
```

- `q` to **iloraz** (ile pełnych porcji),
- `r` to **reszta** (ile zostało), zawsze nieujemna i mniejsza od dzielnika.

Przykład: `23 = 5 · 4 + 3`, więc reszta z dzielenia 23 przez 5 wynosi 3.

**Ile jest możliwych reszt?** Przy dzieleniu przez `d` reszta może być tylko jedną z liczb `0, 1, 2, …, d − 1`. Przy dzieleniu przez 3 są trzy możliwości: 0, 1, 2. To jest podstawa metody „rozpatrz wszystkie przypadki” z punktu 1.6.

**Reszta z liczby ujemnej.** Reszta musi być nieujemna, więc `−7 = 3 · (−3) + 2`, czyli reszta z dzielenia −7 przez 3 to 2, a nie −1. Na maturze rzadko się to pojawia, ale warto wiedzieć, skąd się bierze.
:::

:::pulapka
`23 = 5 · 3 + 8` jest prawdziwą równością, ale 8 **nie jest** resztą, bo reszta musi być mniejsza od dzielnika 5. Reszta to zawsze to, co zostaje po zabraniu **możliwie najwięcej** pełnych porcji.
:::

### 1.3. Jak zapisać liczbę o danej reszcie

:::teoria
To jest narzędzie, które otwiera prawie każde zadanie z resztą. Jeśli liczba `n` przy dzieleniu przez 5 daje resztę 3, to zapisujemy:

```wzor
n = 5k + 3,   gdzie   k ∈ ℤ
```

Dlaczego? Bo z definicji dzielenia z resztą `n = 5 · q + 3`; literę `q` nazwaliśmy po prostu `k`.

Kilka typowych zapisów:

| Opis słowny | Zapis |
|---|---|
| liczba parzysta | `2k` |
| liczba nieparzysta | `2k + 1` |
| liczba podzielna przez 3 | `3k` |
| reszta 1 z dzielenia przez 3 | `3k + 1` |
| reszta 2 z dzielenia przez 3 | `3k + 2` |
| reszta 2 z dzielenia przez 7 | `7k + 2` |

**Kolejne liczby.** Trzy kolejne liczby całkowite zapisujemy jako `n, n + 1, n + 2` (albo symetrycznie `n − 1, n, n + 1`, co często upraszcza rachunki). Dwie kolejne liczby nieparzyste to `2k + 1` i `2k + 3`.

**Dwie różne liczby, dwie różne litery.** Jeśli zadanie mówi o dwóch liczbach, które nie są ze sobą związane, każda dostaje własną literę: `a = 3k + 1`, `b = 3m + 2`. Napisanie `a = 3k + 1` i `b = 3k + 2` oznaczałoby, że `b = a + 1`, a tego nikt nie powiedział.
:::

### 1.4. Cechy podzielności

:::teoria
Pozwalają sprawdzić podzielność bez dzielenia. Przydają się w zadaniach zamkniętych i do szybkiej kontroli wyniku.

| Przez | Liczba dzieli się, gdy… | Przykład |
|---|---|---|
| 2 | ostatnia cyfra jest parzysta | 3 718 |
| 3 | suma cyfr dzieli się przez 3 | 5 271: `5 + 2 + 7 + 1 = 15` |
| 4 | liczba z dwóch ostatnich cyfr dzieli się przez 4 | 7 316: 16 |
| 5 | ostatnia cyfra to 0 lub 5 | 2 345 |
| 6 | dzieli się przez 2 **i** przez 3 | 1 122 |
| 8 | liczba z trzech ostatnich cyfr dzieli się przez 8 | 5 112: 112 = `8 · 14` |
| 9 | suma cyfr dzieli się przez 9 | 4 518: `4 + 5 + 1 + 8 = 18` |
| 10 | ostatnia cyfra to 0 | 7 650 |

**Skąd się bierze cecha przez 3 i 9.** Liczba `10` daje resztę 1 przy dzieleniu przez 3 i przez 9, tak samo `100`, `1000` i każda kolejna potęga dziesiątki. Dlatego liczba `5271 = 5 · 1000 + 2 · 100 + 7 · 10 + 1` daje przy dzieleniu przez 3 taką samą resztę jak `5 + 2 + 7 + 1`. Nie musisz tego umieć udowodnić, ale dobrze rozumieć, że cecha nie jest magiczna.
:::

### 1.5. Dzielenie przez liczbę złożoną

:::teoria
Żeby pokazać, że liczba dzieli się przez 6, wystarczy pokazać, że dzieli się przez 2 i przez 3. Działa to, bo 2 i 3 nie mają wspólnego dzielnika większego od 1 (są **względnie pierwsze**).

| Przez | Wystarczy pokazać podzielność przez |
|---|---|
| 6 | 2 i 3 |
| 12 | 3 i 4 |
| 15 | 3 i 5 |
| 24 | 3 i 8 |

**Uwaga.** Podzielność przez 2 i 4 **nie** daje podzielności przez 8. Liczba 4 dzieli się przez 2 i przez 4, a nie dzieli się przez 8. Dzielniki muszą być względnie pierwsze.
:::

### 1.6. Trzy metody dowodu

:::teoria
**Metoda A: przekształć do postaci `d · (liczba całkowita)`.** Zapisz dane liczby literami (punkt 1.3), wykonaj działania, wyciągnij `d` przed nawias. Najczęstsza metoda.

**Metoda B: iloczyn kolejnych liczb.** Wśród dwóch kolejnych liczb całkowitych jedna jest parzysta, więc ich iloczyn dzieli się przez 2. Wśród trzech kolejnych jedna dzieli się przez 3, więc ich iloczyn dzieli się przez 3, a także przez 2, czyli przez 6. Ogólnie: wśród `d` kolejnych liczb całkowitych dokładnie jedna dzieli się przez `d`. Metoda polega na tym, żeby rozłożyć wyrażenie na czynniki, które okażą się kolejnymi liczbami, np. `n³ − n = (n − 1) · n · (n + 1)`.

**Metoda C: rozpatrz wszystkie reszty.** Jeśli nic się nie rozkłada, sprawdź każdą możliwą resztę osobno. Przy dzieleniu przez 3 są trzy przypadki: `n = 3k`, `n = 3k + 1`, `n = 3k + 2`. W każdym liczysz wyrażenie i pokazujesz tezę. Jest to dłuższe, ale działa zawsze.

**Jak zakończyć dowód.** Ostatnie zdanie ma powtórzyć tezę: „Liczba `6(k² + k)` jest podzielna przez 6, bo `k² + k` jest liczbą całkowitą. To kończy dowód.” Egzaminator szuka właśnie tego uzasadnienia.
:::

### 1.7. Reszta z sumy, iloczynu i potęgi

:::teoria
Reszty zachowują się przy działaniach „grzecznie”. Jeśli `a` daje resztę 2 przy dzieleniu przez 5, a `b` daje resztę 4, to:

- `a + b` daje taką resztę jak `2 + 4 = 6`, czyli 1,
- `a · b` daje taką resztę jak `2 · 4 = 8`, czyli 3,
- `a²` daje taką resztę jak `2² = 4`, czyli 4.

**Dlaczego to działa.** Zapisz `a = 5k + 2`, `b = 5m + 4`. Wtedy

```wzor
a + b = 5k + 5m + 6 = 5(k + m + 1) + 1
```

Wszystko, co zawiera czynnik 5, „znika” przy dzieleniu przez 5, a zostaje tylko to, co dają same reszty. W zadaniu otwartym musisz pokazać ten rachunek, a nie tylko powołać się na regułę. Reguła przydaje się do sprawdzenia wyniku i w zadaniach zamkniętych.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-01-02-p01 tytul="Suma trzech kolejnych liczb"}
**Polecenie.** Wykaż, że suma trzech kolejnych liczb całkowitych dzieli się przez 3.

1. Oznaczmy liczby: `n, n + 1, n + 2`, gdzie `n ∈ ℤ`.
2. Suma: `n + (n + 1) + (n + 2) = 3n + 3`.
3. Wyciągamy 3 przed nawias: `3n + 3 = 3(n + 1)`.
4. `n + 1` jest liczbą całkowitą, więc suma jest postaci `3 · (liczba całkowita)`, czyli dzieli się przez 3.

**Uwaga.** Gdybyś oznaczył liczby `n − 1, n, n + 1`, suma od razu wychodzi `3n`.
:::

:::przyklad{id=mat-01-02-p02 tytul="Reszta z sześcianu (przykład z podstawy programowej)"}
**Polecenie.** Liczba całkowita `n` przy dzieleniu przez 5 daje resztę 3. Wykaż, że `n³` przy dzieleniu przez 5 daje resztę 2.

1. Zapisujemy: `n = 5k + 3`, `k ∈ ℤ`.
2. Najpierw kwadrat: `n² = (5k + 3)² = 25k² + 30k + 9`.
3. Teraz sześcian: `n³ = n² · n = (25k² + 30k + 9)(5k + 3)`.
4. Mnożymy: `125k³ + 75k² + 150k² + 90k + 45k + 27 = 125k³ + 225k² + 135k + 27`.
5. Wydzielamy wielokrotność 5. `27 = 25 + 2`, więc
   `n³ = 125k³ + 225k² + 135k + 25 + 2 = 5(25k³ + 45k² + 27k + 5) + 2`.
6. W nawiasie jest liczba całkowita, a 2 jest mniejsze od 5, więc reszta wynosi 2.

**Kontrola regułą z punktu 1.7.** `3³ = 27`, a 27 przy dzieleniu przez 5 daje resztę 2. Zgadza się.
:::

:::przyklad{id=mat-01-02-p03 tytul="Iloczyn trzech kolejnych liczb przez 6"}
**Polecenie.** Wykaż, że dla każdej liczby całkowitej `n` liczba `n³ − n` dzieli się przez 6.

1. Wyciągamy `n` przed nawias: `n³ − n = n(n² − 1)`.
2. Ze wzoru na różnicę kwadratów: `n² − 1 = (n − 1)(n + 1)`.
3. Zatem `n³ − n = (n − 1) · n · (n + 1)`, czyli iloczyn trzech kolejnych liczb całkowitych.
4. Wśród dwóch kolejnych liczb jedna jest parzysta, więc iloczyn dzieli się przez 2.
5. Wśród trzech kolejnych liczb jedna dzieli się przez 3, więc iloczyn dzieli się przez 3.
6. 2 i 3 są względnie pierwsze, więc iloczyn dzieli się przez `2 · 3 = 6`.
:::

:::przyklad{id=mat-01-02-p04 tytul="Metoda przypadków"}
**Polecenie.** Wykaż, że kwadrat liczby całkowitej niepodzielnej przez 3 daje przy dzieleniu przez 3 resztę 1.

Liczba niepodzielna przez 3 daje resztę 1 albo 2. Rozpatrujemy oba przypadki.

1. Przypadek `n = 3k + 1`:
   `n² = 9k² + 6k + 1 = 3(3k² + 2k) + 1`. Reszta 1.
2. Przypadek `n = 3k + 2`:
   `n² = 9k² + 12k + 4 = 9k² + 12k + 3 + 1 = 3(3k² + 4k + 1) + 1`. Reszta 1.
3. W obu przypadkach reszta wynosi 1, co kończy dowód.

**Wniosek do zapamiętania.** Kwadrat liczby całkowitej daje przy dzieleniu przez 3 resztę 0 albo 1, nigdy 2.
:::

:::przyklad{id=mat-01-02-p05 tytul="Dwie liczby o danych resztach"}
**Polecenie.** Liczba `a` przy dzieleniu przez 7 daje resztę 3, a liczba `b` daje resztę 5. Wyznacz resztę z dzielenia liczby `a · b` przez 7.

1. `a = 7k + 3`, `b = 7m + 5`, gdzie `k, m ∈ ℤ` (dwie różne litery!).
2. `a · b = (7k + 3)(7m + 5) = 49km + 35k + 21m + 15`.
3. `15 = 14 + 1`, więc `a · b = 7(7km + 5k + 3m + 2) + 1`.
4. Reszta wynosi 1.

**Kontrola.** `3 · 5 = 15`, `15 = 2 · 7 + 1`. Zgadza się.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Liczby symetryczne wokół środka.** Przy trzech kolejnych liczbach pisz `n − 1, n, n + 1`, a przy dwóch kolejnych nieparzystych `2k − 1` i `2k + 1`. Wyrazy się skracają i rachunek robi się krótszy.
:::

:::sztuczka
**Szybkie sprawdzenie na konkretnych liczbach.** Zanim zaczniesz dowód, podstaw `n = 1, 2, 3`. Jeśli teza nie działa dla małych liczb, coś źle przeczytałeś. Uwaga: sprawdzenie kilku liczb **nie jest** dowodem i nie daje punktów.
:::

:::sztuczka
**Wydzielanie reszty.** Jeśli na końcu zostaje liczba większa od dzielnika, rozbij ją: przy dzieleniu przez 5 pisz `27 = 25 + 2`, przy dzieleniu przez 7 pisz `15 = 14 + 1`. Tę wielokrotność dzielnika dorzucasz do nawiasu.
:::

:::pulapka
**Brak zdania o całkowitości.** Zapis `3(n + 1)` sam w sobie nie kończy dowodu. Dopisz: „`n + 1` jest liczbą całkowitą”. Bez tego egzaminator może nie przyznać drugiego punktu.
:::

:::pulapka
**Ta sama litera dla dwóch niezależnych liczb.** `a = 3k + 1`, `b = 3k + 2` to błąd: zakładasz wtedy, że `b = a + 1`. Używaj `k` i `m`.
:::

:::pulapka
**Dowód na przykładach.** „Dla `n = 1`: 0, dla `n = 2`: 6, dla `n = 3`: 24, wszystkie dzielą się przez 6” to nie jest dowód. Twierdzenie ma działać dla **każdej** liczby, a przykładów jest nieskończenie wiele.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-01-02-z01 typ=abcd pkt=1 trudnosc=1}
Reszta z dzielenia liczby 2027 przez 9 jest równa

A. 0  B. 2  C. 4  D. 7

:::wskazowka
Liczba daje przy dzieleniu przez 9 taką samą resztę jak suma jej cyfr.
:::
:::rozwiazanie
1. Suma cyfr: `2 + 0 + 2 + 7 = 11`.
2. 11 przy dzieleniu przez 9 daje resztę 2.
3. Sprawdzenie: `9 · 225 = 2025`, `2027 − 2025 = 2`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-02-z02 typ=abcd pkt=1 trudnosc=1}
Liczba `n` przy dzieleniu przez 4 daje resztę 3. Która z liczb na pewno dzieli się przez 4?

A. `n + 3`  B. `n + 1`  C. `2n`  D. `n − 1`

:::wskazowka
Zapisz `n = 4k + 3` i sprawdź każdą odpowiedź.
:::
:::rozwiazanie
1. `n + 1 = 4k + 4 = 4(k + 1)`, więc dzieli się przez 4.
2. Dla porównania: `n + 3 = 4k + 6` daje resztę 2, `2n = 8k + 6` daje resztę 2, `n − 1 = 4k + 2` daje resztę 2.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-02-z03 typ=abcd pkt=1 trudnosc=2}
Liczba `a` daje przy dzieleniu przez 6 resztę 5, a liczba `b` daje resztę 4. Reszta z dzielenia liczby `a + b` przez 6 jest równa

A. 1  B. 3  C. 5  D. 9

:::wskazowka
Dodaj reszty i sprawdź, czy wynik jest mniejszy od 6.
:::
:::rozwiazanie
1. `a = 6k + 5`, `b = 6m + 4`.
2. `a + b = 6k + 6m + 9 = 6(k + m + 1) + 3`.
3. Reszta wynosi 3. Odpowiedź D (9) to pułapka: 9 nie może być resztą z dzielenia przez 6.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-01-02-z04 typ=pf pkt=1 trudnosc=2}
Oceń prawdziwość zdań. Litera `n` oznacza dowolną liczbę całkowitą.

1. Liczba `n(n + 1)` jest zawsze parzysta.
2. Liczba `n² + 1` nigdy nie dzieli się przez 3.
3. Liczba `n(n + 1)(n + 2)` zawsze dzieli się przez 9.

:::wskazowka
Zdanie 2: skorzystaj z przykładu p04 (kwadrat daje resztę 0 albo 1). Zdanie 3: poszukaj kontrprzykładu dla małego `n`.
:::
:::rozwiazanie
1. Iloczyn dwóch kolejnych liczb: jedna z nich jest parzysta. **Prawda.**
2. `n²` daje resztę 0 albo 1, więc `n² + 1` daje resztę 1 albo 2, nigdy 0. **Prawda.**
3. Dla `n = 1`: `1 · 2 · 3 = 6`, a 6 nie dzieli się przez 9. **Fałsz.** (Iloczyn dzieli się zawsze przez 6, ale nie przez 9.)
:::
:::odpowiedz{poprawna="P,P,F"}
:::
::::

::::zadanie{id=mat-01-02-z05 typ=otwarte pkt=2 trudnosc=2}
Wykaż, że suma kwadratów dwóch kolejnych liczb nieparzystych przy dzieleniu przez 8 daje resztę 2.

:::wskazowka
Kolejne liczby nieparzyste: `2k − 1` i `2k + 1`. Rozwiń oba kwadraty i dodaj. Wyrazy z `4k` się zredukują.
:::
:::rozwiazanie
1. Liczby: `2k − 1` i `2k + 1`, `k ∈ ℤ`.
2. `(2k − 1)² + (2k + 1)² = 4k² − 4k + 1 + 4k² + 4k + 1 = 8k² + 2`.
3. `8k² + 2 = 8 · k² + 2`, a `k²` jest liczbą całkowitą i `0 ≤ 2 < 8`.
4. Zatem reszta z dzielenia przez 8 wynosi 2.
:::
:::schemat
- 1 pkt: poprawny zapis liczb i obliczenie sumy kwadratów `8k² + 2`.
- 2 pkt: wniosek o reszcie 2 z uzasadnieniem.
:::
::::

::::zadanie{id=mat-01-02-z06 typ=otwarte pkt=2 trudnosc=2}
Liczba `n` przy dzieleniu przez 3 daje resztę 2. Wykaż, że liczba `n² + n` dzieli się przez 3.

:::wskazowka
Możesz podstawić `n = 3k + 2`, albo zauważyć, że `n² + n = n(n + 1)`. Co wiesz o liczbie `n + 1`?
:::
:::rozwiazanie
**Sposób 1 (podstawienie).**
1. `n = 3k + 2`, `k ∈ ℤ`.
2. `n² + n = 9k² + 12k + 4 + 3k + 2 = 9k² + 15k + 6`.
3. `9k² + 15k + 6 = 3(3k² + 5k + 2)`, a w nawiasie jest liczba całkowita.
4. Zatem `n² + n` dzieli się przez 3.

**Sposób 2 (krócej).** `n² + n = n(n + 1)`, a `n + 1 = 3k + 3 = 3(k + 1)` dzieli się przez 3, więc cały iloczyn też.

**Kontrola na liczbie.** `n = 2`: `4 + 2 = 6`, dzieli się przez 3.
:::
:::schemat
- 1 pkt: zapis `n = 3k + 2` i przekształcenie wyrażenia.
- 2 pkt: postać `3 · (liczba całkowita)` z uzasadnieniem.
:::
::::

::::zadanie{id=mat-01-02-z07 typ=otwarte pkt=2 trudnosc=3}
Wykaż, że iloczyn czterech kolejnych liczb naturalnych dzieli się przez 24.

:::wskazowka
`24 = 3 · 8`, a 3 i 8 są względnie pierwsze. Przez 3: wśród trzech kolejnych liczb jedna dzieli się przez 3. Przez 8: wśród czterech kolejnych liczb są dwie parzyste, i to kolejne parzyste.
:::
:::rozwiazanie
1. Oznaczmy liczby `n, n + 1, n + 2, n + 3`.
2. **Przez 3.** Wśród trzech kolejnych liczb `n, n + 1, n + 2` jedna dzieli się przez 3, więc iloczyn dzieli się przez 3.
3. **Przez 8.** Wśród czterech kolejnych liczb dokładnie dwie są parzyste i są to dwie kolejne liczby parzyste, np. `2m` i `2m + 2`. Ich iloczyn to `2m · 2(m + 1) = 4 · m(m + 1)`.
4. `m(m + 1)` to iloczyn dwóch kolejnych liczb, więc jest parzysty: `m(m + 1) = 2t`.
5. Zatem iloczyn dwóch parzystych to `4 · 2t = 8t`, czyli dzieli się przez 8.
6. Iloczyn dzieli się przez 3 i przez 8, a `NWD(3, 8) = 1`, więc dzieli się przez `3 · 8 = 24`.
:::
:::schemat
- 1 pkt: uzasadnienie podzielności przez 3 albo przez 8.
- 2 pkt: pełne uzasadnienie podzielności przez 24.
:::
::::

::::zadanie{id=mat-01-02-z08 typ=otwarte pkt=2 trudnosc=2}
Wykaż, że dla każdej liczby całkowitej `n` liczba `(n + 3)² − (n − 1)²` dzieli się przez 8.

:::wskazowka
Różnica kwadratów: `a² − b² = (a − b)(a + b)`.
:::
:::rozwiazanie
1. `a = n + 3`, `b = n − 1`.
2. `a − b = 4`, `a + b = 2n + 2 = 2(n + 1)`.
3. `(n + 3)² − (n − 1)² = 4 · 2(n + 1) = 8(n + 1)`.
4. `n + 1` jest liczbą całkowitą, więc liczba dzieli się przez 8.
:::
:::schemat
- 1 pkt: zastosowanie wzoru lub poprawne rozwinięcie kwadratów.
- 2 pkt: postać `8(n + 1)` i wniosek.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Co znaczy „`a` dzieli się przez `d`”? | `a = d · k` dla pewnego całkowitego `k` |
| Zapis liczby dającej resztę 2 z dzielenia przez 7 | `7k + 2`, `k ∈ ℤ` |
| Jakie reszty z dzielenia przez 4? | 0, 1, 2, 3 |
| Cecha podzielności przez 3 | suma cyfr dzieli się przez 3 |
| Cecha podzielności przez 4 | dwie ostatnie cyfry tworzą liczbę podzielną przez 4 |
| Jak pokazać podzielność przez 6? | podzielność przez 2 i przez 3 |
| `n³ − n` jako iloczyn | `(n − 1) · n · (n + 1)` |
| Jakie reszty daje kwadrat przy dzieleniu przez 3? | tylko 0 lub 1 |
| Czego brakuje w dowodzie „`= 3(n + 1)`”? | zdania: „`n + 1` jest liczbą całkowitą” |
