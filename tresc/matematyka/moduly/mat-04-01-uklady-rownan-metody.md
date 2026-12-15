---
id: mat-04-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-04
tytul: "Układy równań liniowych: metody rozwiązywania"
wymagania: [IV.1]
powiazania: [mat-03-01, mat-04-02, mat-04-03, mat-05-02]
czas_nauki_min: 60
status: gotowy
---

# Układy równań liniowych: metody rozwiązywania

**Po co ci to.** Gdy w zadaniu są dwie niewiadome (dwie liczby, dwa rodzaje biletów, współrzędne punktu przecięcia dwóch prostych), potrzebujesz dwóch równań i musisz rozwiązać je **razem**. Układ równań pojawia się na maturze jako zadanie zamknięte („rozwiązaniem układu jest para…”), w zadaniach tekstowych ([[mat-04-03]]) i przy szukaniu punktu wspólnego wykresów ([[mat-04-02]]).

**Wymagania.** IV.1: rozwiązuje układy równań liniowych z dwiema niewiadomymi, podaje interpretację geometryczną układów oznaczonych, nieoznaczonych i sprzecznych.

---

## Część 1. Teoria

### 1.1. Co to jest układ równań i jego rozwiązanie

:::teoria
**Układ dwóch równań liniowych z dwiema niewiadomymi** to dwa równania, które mają być spełnione **jednocześnie**. Zapisujemy je jedno pod drugim, połączone klamrą:

```wzor
x + y = 10
x − y = 4
```

**Rozwiązanie układu** to **para liczb** `(x, y)`, która spełnia **oba** równania naraz. Tutaj: `x = 7`, `y = 3`, bo `7 + 3 = 10` i `7 − 3 = 4`.

Dlaczego potrzebne są dwa równania: samo `x + y = 10` ma nieskończenie wiele rozwiązań (1 i 9, 2 i 8, 2,5 i 7,5 …). Drugie równanie wybiera z nich tę jedną parę, która pasuje też do niego.

**Sprawdzenie zawsze w obu równaniach.** Para, która spełnia tylko jedno, nie jest rozwiązaniem układu.
:::

### 1.2. Metoda podstawiania

:::teoria
**Idea:** z jednego równania wyznacz jedną niewiadomą i wstaw ją do drugiego. Drugie równanie ma wtedy tylko jedną niewiadomą, a takie umiesz rozwiązać ([[mat-03-01]]).

**Kroki:**
1. Z prostszego równania wyznacz `x` albo `y` (najlepiej tę, która ma współczynnik `1` lub `−1`).
2. Wstaw wynik do **drugiego** równania.
3. Rozwiąż otrzymane równanie z jedną niewiadomą.
4. Wróć do wzoru z kroku 1 i oblicz drugą niewiadomą.
5. Sprawdź parę w obu równaniach.

**Przykład:**

```wzor
y = 2x − 1
3x + y = 9
```

Pierwsze równanie już podaje `y`. Wstawiamy do drugiego: `3x + (2x − 1) = 9`, czyli `5x = 10`, `x = 2`. Potem `y = 2 · 2 − 1 = 3`. Rozwiązanie: `x = 2`, `y = 3`.
:::

### 1.3. Metoda przeciwnych współczynników

:::teoria
**Idea:** dodaj równania stronami tak, żeby jedna niewiadoma **zniknęła**. Dzieje się tak, gdy przy tej niewiadomej stoją liczby przeciwne (np. `3y` i `−3y`).

**Dlaczego wolno dodawać równania:** jeśli `A = B` i `C = D`, to `A + C = B + D`. Dodajesz równe rzeczy do równych.

**Kroki:**
1. Wybierz niewiadomą do usunięcia.
2. Pomnóż jedno lub oba równania przez takie liczby, żeby współczynniki przy niej były przeciwne.
3. Dodaj równania stronami.
4. Rozwiąż równanie z jedną niewiadomą.
5. Wstaw wynik do któregokolwiek równania wyjściowego i oblicz drugą niewiadomą.

**Przykład:**

```wzor
2x + 3y = 12
4x − y = 10
```

Usuwamy `y`: drugie równanie mnożymy przez `3`, dostajemy `12x − 3y = 30`. Dodajemy do pierwszego: `14x = 42`, `x = 3`. Z drugiego równania: `4 · 3 − y = 10`, więc `y = 2`.
:::

:::sztuczka
**Którą metodę wybrać?**
- Jest `x` lub `y` ze współczynnikiem `1` albo `−1`, albo równanie typu `y = …`: **podstawianie**.
- Współczynniki są „brzydkie” (`3x`, `5y`, `−4y`): **przeciwne współczynniki**.
- W zadaniu zamkniętym często najszybciej jest **sprawdzić odpowiedzi**: wstaw każdą parę do obu równań.
:::

### 1.4. Trzy rodzaje układów

:::teoria
Podczas rozwiązywania może się zdarzyć, że **obie** niewiadome znikną. Wtedy patrzysz, co zostało (tak jak przy równaniach sprzecznych i tożsamościowych, [[mat-03-01]]):

| Co zostało | Rodzaj układu | Ile rozwiązań | Na wykresie ([[mat-04-02]]) |
|---|---|---|---|
| konkretne `x` i `y` | **oznaczony** | dokładnie jedno | dwie proste przecinają się w jednym punkcie |
| zdanie fałszywe, np. `0 = 5` | **sprzeczny** | brak | proste równoległe, rozłączne |
| zdanie prawdziwe, np. `0 = 0` | **nieoznaczony** | nieskończenie wiele | proste się pokrywają |

**Szybki test bez liczenia:** jeśli jedno równanie jest **wielokrotnością** drugiego (wszystkie liczby pomnożone przez to samo), układ jest nieoznaczony. Jeśli wielokrotnością są tylko lewe strony, a prawe nie, układ jest sprzeczny.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-04-01-p01 tytul="Podstawianie z ułamkiem po drodze"}
**Polecenie.** Rozwiąż układ:

```wzor
x + 2y = 7
3x − 4y = 1
```

1. Z pierwszego: `x = 7 − 2y`.
2. Do drugiego: `3(7 − 2y) − 4y = 1`.
3. `21 − 6y − 4y = 1`, czyli `−10y = −20`, `y = 2`.
4. `x = 7 − 2 · 2 = 3`.
5. Sprawdzenie: `3 + 4 = 7` ✓, `9 − 8 = 1` ✓.

**Odpowiedź:** `x = 3`, `y = 2`.
:::

:::przyklad{id=mat-04-01-p02 tytul="Przeciwne współczynniki, mnożymy oba równania"}
**Polecenie.** Rozwiąż układ:

```wzor
3x + 2y = 4
5x − 3y = 13
```

1. Usuwamy `y`. NWW liczb 2 i 3 to 6. Pierwsze mnożymy przez `3`, drugie przez `2`:

```wzor
9x + 6y = 12
10x − 6y = 26
```

2. Dodajemy: `19x = 38`, `x = 2`.
3. Z pierwszego wyjściowego: `6 + 2y = 4`, `y = −1`.
4. Sprawdzenie: `6 − 2 = 4` ✓, `10 + 3 = 13` ✓.

**Odpowiedź:** `x = 2`, `y = −1`.
:::

:::przyklad{id=mat-04-01-p03 tytul="Zadanie z informatora: ile rozwiązań?"}
**Polecenie** (zadanie z informatora CKE). Układ równań `x + 2y = 1` i `−4x − 8y = −4`:
A. nie ma rozwiązań. B. ma dokładnie jedno rozwiązanie. C. ma dokładnie dwa rozwiązania. D. ma nieskończenie wiele rozwiązań.

**Rozwiązanie.** Pomnóż pierwsze równanie przez `−4`: `−4x − 8y = −4`. To dokładnie drugie równanie. Oba równania opisują tę samą prostą, więc układ jest nieoznaczony. Odpowiedź **D**.

Odpowiedź C to pułapka: układ liniowy **nigdy** nie ma dokładnie dwóch rozwiązań. Dwie proste mają zero, jeden albo nieskończenie wiele punktów wspólnych.
:::

:::przyklad{id=mat-04-01-p04 tytul="Układ sprzeczny"}
**Polecenie.** Rozwiąż układ `2x − y = 3` i `4x − 2y = 5`.

Mnożymy pierwsze przez `−2`: `−4x + 2y = −6`. Dodajemy do drugiego: `0 = −1`. Zdanie fałszywe, więc układ jest **sprzeczny**, nie ma rozwiązań.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Najpierw uporządkuj.** Jeśli równania mają nawiasy lub ułamki, doprowadź każde do postaci `ax + by = c`, zanim zaczniesz. Ułamków pozbywasz się, mnożąc przez wspólny mianownik.
:::

:::pulapka
**Minus przy podstawianiu.** Wstawiając `x = 7 − 2y` do `3x`, piszesz `3(7 − 2y)`, z nawiasem. Bez nawiasu wychodzi `21 − 2y` i cały wynik jest zły.
:::

:::pulapka
**Odpowiedź to para, nie jedna liczba.** Jeśli policzysz tylko `x`, zadanie otwarte jest rozwiązane w połowie. W zadaniu zamkniętym sprawdź, czy w odpowiedzi kolejność to `(x, y)`.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-04-01-z01 typ=abcd pkt=1 trudnosc=1}
Rozwiązaniem układu równań `x + y = 5` i `x − y = 1` jest para

A. `x = 2, y = 3`  B. `x = 3, y = 2`  C. `x = 4, y = 1`  D. `x = 1, y = 4`

:::rozwiazanie
Dodajemy stronami: `2x = 6`, `x = 3`; `y = 2`. Szybciej: sprawdzamy odpowiedzi, B spełnia oba równania.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-04-01-z02 typ=abcd pkt=1 trudnosc=1}
Układ równań `y = 3x − 2` i `y = 3x + 1`

A. ma dokładnie jedno rozwiązanie.  B. nie ma rozwiązań.  C. ma nieskończenie wiele rozwiązań.  D. ma dokładnie dwa rozwiązania.

:::rozwiazanie
`3x − 2 = 3x + 1` daje `−2 = 1`, fałsz. Układ sprzeczny (proste równoległe: ten sam współczynnik kierunkowy `3`, różne wyrazy wolne).
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-04-01-z03 typ=abcd pkt=1 trudnosc=2}
Rozwiązaniem układu `2x + 3y = 1` i `x − 2y = 4` jest para `(x, y)`, dla której

A. `x + y = 1`  B. `x + y = 3`  C. `x + y = −1`  D. `x + y = 2`

:::rozwiazanie
Z drugiego: `x = 4 + 2y`. Do pierwszego: `8 + 4y + 3y = 1`, `7y = −7`, `y = −1`, `x = 2`. Suma `x + y = 1`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-04-01-z04 typ=abcd pkt=1 trudnosc=2}
Układ równań `x + ay = 2` i `2x + 4y = 4` ma nieskończenie wiele rozwiązań dla

A. `a = 1`  B. `a = 2`  C. `a = 4`  D. `a = −2`

:::wskazowka
Kiedy drugie równanie jest wielokrotnością pierwszego?
:::
:::rozwiazanie
Drugie równanie podzielone przez `2`: `x + 2y = 2`. Pierwsze jest takie samo, gdy `a = 2`. Wtedy układ jest nieoznaczony.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-04-01-z05 typ=pf pkt=1 trudnosc=2}
Dany jest układ `3x − y = 7` i `6x − 2y = 14`. Oceń prawdziwość zdań.

1. Para `x = 2`, `y = −1` jest rozwiązaniem tego układu.
2. Układ ma dokładnie jedno rozwiązanie.

:::rozwiazanie
1. `6 + 1 = 7` ✓, `12 + 2 = 14` ✓. **Prawda.**
2. Drugie równanie to pierwsze pomnożone przez `2`: układ nieoznaczony, rozwiązań jest nieskończenie wiele. **Fałsz.**
:::
:::odpowiedz{poprawna="P,F"}
:::
::::

::::zadanie{id=mat-04-01-z06 typ=otwarte pkt=2 trudnosc=2}
Rozwiąż układ równań `(x + 1) / 2 + y = 3` i `x − (y − 1) / 3 = 2`.

:::wskazowka
Pozbądź się ułamków: pierwsze równanie pomnóż przez `2`, drugie przez `3`.
:::
:::rozwiazanie
1. Pierwsze · 2: `x + 1 + 2y = 6`, czyli `x + 2y = 5`.
2. Drugie · 3: `3x − (y − 1) = 6`, czyli `3x − y = 5`.
3. Z drugiego: `y = 3x − 5`. Do pierwszego: `x + 6x − 10 = 5`, `7x = 15`, `x = 15 / 7`.
4. `y = 45 / 7 − 35 / 7 = 10 / 7`.
5. Sprawdzenie w pierwszym uporządkowanym: `15 / 7 + 20 / 7 = 35 / 7 = 5` ✓.

**Odpowiedź:** `x = 15 / 7`, `y = 10 / 7`.
:::
:::odpowiedz{poprawna="x = 15/7, y = 10/7"}
:::
:::schemat
- 1 pkt: doprowadzenie obu równań do postaci bez ułamków i poprawne wyznaczenie jednej niewiadomej.
- 2 pkt: poprawne obie niewiadome.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Rozwiązanie układu | para `(x, y)` spełniająca oba równania |
| Metoda podstawiania | wyznacz jedną niewiadomą i wstaw do drugiego równania |
| Metoda przeciwnych współczynników | doprowadź do przeciwnych współczynników i dodaj równania |
| Układ oznaczony | jedno rozwiązanie; proste się przecinają |
| Układ sprzeczny | brak rozwiązań; proste równoległe; po drodze np. `0 = 5` |
| Układ nieoznaczony | nieskończenie wiele rozwiązań; proste się pokrywają; po drodze `0 = 0` |
| Czy układ liniowy może mieć dwa rozwiązania? | nie: zero, jedno albo nieskończenie wiele |
