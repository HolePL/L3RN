---
id: mat-14-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-14
tytul: "Dowody algebraiczne: podzielność, reszty, proste nierówności"
wymagania: [I.2, II.1, II.2]
powiazania: [mat-01-02, mat-02-01, mat-08-07]
czas_nauki_min: 55
status: gotowy
---

# Dowody algebraiczne: podzielność, reszty, proste nierówności

**Po co ci to.** Dowód (za **2 pkt**) jest w każdym arkuszu podstawowym: albo geometryczny ([[mat-08-07]]), albo algebraiczny. Ten moduł to **powtórka przed maturą**: zbiera wszystkie typowe schematy dowodów algebraicznych (podzielność, reszty z dzielenia, nierówności) w jednym miejscu. Podstawy są w [[mat-01-02]] (podzielność i reszty) i [[mat-02-01]] (wzory skróconego mnożenia). W informatorze CKE są m.in.: podzielność `n(n² + 3n + 2)` przez `6` oraz podzielność `a² + 11ab + b²` przez `9` przy danych resztach.

**Wymagania.** I.2: przeprowadza proste dowody dotyczące podzielności liczb całkowitych i reszt z dzielenia; II: przekształcenia wyrażeń algebraicznych (wzory skróconego mnożenia), dowodzenie prostych nierówności.

---

## Część 1. Teoria

### 1.1. Zapis liczb w dowodach

:::teoria
| Opis | Zapis (`k` całkowite) |
|---|---|
| liczba parzysta | `2k` |
| liczba nieparzysta | `2k + 1` |
| liczba podzielna przez `n` | `nk` |
| reszta `r` z dzielenia przez `n` | `nk + r` |
| kolejne liczby całkowite | `n`, `n + 1`, `n + 2` |
| kolejne liczby nieparzyste | `2k + 1`, `2k + 3` |

**Dwie różne liczby** oznaczaj **różnymi literami** (`a = 3k + 1`, `b = 3m + 2`), chyba że treść mówi, że są kolejne.
:::

### 1.2. Schemat dowodu podzielności

:::teoria
1. Zapisz dane liczby w postaci z tabeli.
2. Przekształć wyrażenie (wzory skróconego mnożenia, wyłączanie wspólnego czynnika).
3. Doprowadź do postaci **`n · (liczba całkowita)`**.
4. Zakończ zdaniem: „liczba jest podzielna przez `n`, co należało wykazać”.

**Iloczyn kolejnych liczb:** wśród 2 kolejnych liczb całkowitych jedna jest parzysta; wśród 3 kolejnych jedna jest podzielna przez `3` i co najmniej jedna przez `2`, więc iloczyn 3 kolejnych liczb dzieli się przez `6`.
:::

### 1.3. Schemat dowodu nierówności

:::teoria
1. Przenieś wszystko na jedną stronę: `L − P ≥ 0`.
2. Przekształć do postaci, której znak jest oczywisty: **kwadrat** (`(a − b)² ≥ 0`), **suma kwadratów**, iloczyn liczb dodatnich.
3. Wróć do tezy.

**Najważniejsza nierówność:** dla dowolnych `a`, `b`: `a² + b² ≥ 2ab`, bo `a² + b² − 2ab = (a − b)² ≥ 0`. Równość zachodzi tylko dla `a = b`.

**Dla `a > 0`:** `a + 1 / a ≥ 2`, bo po pomnożeniu przez `a > 0`: `a² + 1 ≥ 2a`, czyli `(a − 1)² ≥ 0`.
:::

:::pulapka
- **Przykład nie jest dowodem**: sprawdzenie dla `n = 1, 2, 3` nie wystarcza.
- Mnożąc nierówność przez wyrażenie, upewnij się, że jest **dodatnie** (inaczej zmienia się znak nierówności).
- Nie zaczynaj od tezy i nie kończ na „`0 = 0`” bez wyjaśnienia; każdy krok musi wynikać z poprzedniego.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-14-01-p01 tytul="Podzielność przez 6 (informator, zad. 5)"}
Wykaż, że dla każdej liczby naturalnej `n ≥ 1` liczba `n(n² + 3n + 2)` jest podzielna przez `6`.

1. `n² + 3n + 2 = (n + 1)(n + 2)` (pierwiastki trójmianu to `−1` i `−2`).
2. `n(n² + 3n + 2) = n(n + 1)(n + 2)` to iloczyn trzech kolejnych liczb naturalnych.
3. Wśród nich co najmniej jedna jest parzysta i dokładnie jedna podzielna przez `3`, więc iloczyn dzieli się przez `2 · 3 = 6`. ∎
:::

:::przyklad{id=mat-14-01-p02 tytul="Reszty z dzielenia przez 3 (informator)"}
Liczba `a` przy dzieleniu przez `3` daje resztę `1`, a liczba `b` resztę `2`. Wykaż, że `a² + 11ab + b²` jest podzielna przez `9`.

1. `a + b = (3k + 1) + (3m + 2) = 3(k + m + 1)`, więc `a + b` dzieli się przez `3`, a `(a + b)²` przez `9`.
2. `a² + 11ab + b² = (a + b)² + 9ab`.
3. Oba składniki dzielą się przez `9`, więc suma też. ∎
:::

:::przyklad{id=mat-14-01-p03 tytul="Suma kwadratów"}
Wykaż, że dla dowolnych liczb rzeczywistych `x`, `y` zachodzi `x² + y² + 2 ≥ 2x + 2y`.

1. `x² + y² + 2 − 2x − 2y = (x² − 2x + 1) + (y² − 2y + 1) = (x − 1)² + (y − 1)²`.
2. Suma kwadratów jest nieujemna, więc `x² + y² + 2 − 2x − 2y ≥ 0`. ∎
:::

:::przyklad{id=mat-14-01-p04 tytul="Kwadrat liczby nieparzystej"}
Wykaż, że kwadrat liczby nieparzystej daje przy dzieleniu przez `8` resztę `1`.

1. `(2k + 1)² = 4k² + 4k + 1 = 4k(k + 1) + 1`.
2. `k(k + 1)` to iloczyn dwóch kolejnych liczb, więc jest parzysty: `k(k + 1) = 2m`.
3. `(2k + 1)² = 8m + 1`. ∎
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-14-01-z01 typ=otwarte pkt=2 trudnosc=2}
Wykaż, że suma kwadratów dwóch kolejnych liczb całkowitych jest liczbą nieparzystą.

:::rozwiazanie
`n² + (n + 1)² = 2n² + 2n + 1 = 2(n² + n) + 1`, czyli liczba postaci `2k + 1`. ∎
:::
:::schemat
1 pkt – zapis `n² + (n + 1)²` i przekształcenie do `2n² + 2n + 1`.
2 pkt – zapis w postaci `2k + 1` z wnioskiem.
:::
:::odpowiedz{poprawna="2(n² + n) + 1"}
:::
::::

::::zadanie{id=mat-14-01-z02 typ=otwarte pkt=2 trudnosc=2}
Wykaż, że dla każdej liczby rzeczywistej `a` zachodzi `a² + 9 ≥ 6a`.

:::rozwiazanie
`a² − 6a + 9 = (a − 3)² ≥ 0`. ∎
:::
:::schemat
1 pkt – przeniesienie na jedną stronę.
2 pkt – zapis jako `(a − 3)² ≥ 0` z wnioskiem.
:::
:::odpowiedz{poprawna="(a − 3)² ≥ 0"}
:::
::::

::::zadanie{id=mat-14-01-z03 typ=otwarte pkt=2 trudnosc=3}
Liczba `n` przy dzieleniu przez `5` daje resztę `2`. Wykaż, że `n² + 1` jest podzielna przez `5`.

:::rozwiazanie
`n = 5k + 2`, `n² + 1 = 25k² + 20k + 4 + 1 = 5(5k² + 4k + 1)`. ∎
:::
:::schemat
1 pkt – zapis `n = 5k + 2` i rozwinięcie kwadratu.
2 pkt – postać `5 · (liczba całkowita)` z wnioskiem.
:::
:::odpowiedz{poprawna="5(5k² + 4k + 1)"}
:::
::::

::::zadanie{id=mat-14-01-z04 typ=pf pkt=1 trudnosc=1}
Oceń prawdziwość zdań.

1. Sprawdzenie nierówności dla `a = 1, 2, 3` jest jej dowodem.
2. Iloczyn trzech kolejnych liczb całkowitych jest podzielny przez `6`.

:::rozwiazanie
1. F – przykład nie jest dowodem. 2. P.
:::
:::odpowiedz{poprawna="F, P"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Liczba nieparzysta | `2k + 1` |
| Reszta `r` z dzielenia przez `n` | `nk + r` |
| Iloczyn 2 kolejnych liczb | parzysty |
| Iloczyn 3 kolejnych liczb | podzielny przez `6` |
| `a² + b² ≥ 2ab`, bo | `(a − b)² ≥ 0` |
| `a + 1 / a ≥ 2` dla `a > 0`, bo | `(a − 1)² ≥ 0` |
| Kwadrat liczby nieparzystej mod `8` | reszta `1` |
| Zakończenie dowodu | „co należało wykazać” / ∎ |
