---
id: mat-11-02
przedmiot: matematyka
poziom: podstawowy
dzial: mat-11
tytul: "Zliczanie: ustawienia i wybory bez powtórzeń"
wymagania: [XI.1, XI.2]
powiazania: [mat-11-01, mat-12-01]
czas_nauki_min: 45
status: gotowy
---

# Zliczanie: ustawienia i wybory bez powtórzeń

**Po co ci to.** Dwa typy sytuacji wracają na maturze co roku: **ustawianie** obiektów w kolejności (osoby w kolejce, litery w słowie, zawodnicy na podium) i **wybieranie** kilku obiektów (para, delegacja). Na poziomie podstawowym wszystko liczy się **regułą mnożenia** z [[mat-11-01]], a przy wyborach bez kolejności dzieli się wynik przez liczbę kolejności. Symbol Newtona jest na rozszerzeniu, ale **rozumowanie** z tego modułu w zupełności wystarczy.

**Wymagania.** XI.1 i XI.2: zlicza obiekty w prostych sytuacjach kombinatorycznych, stosując reguły mnożenia i dodawania.

---

## Część 1. Teoria

### 1.1. Ustawienia wszystkich elementów (silnia)

:::wzor
```wzor
n! = 1 · 2 · 3 · … · n
```
:::

:::teoria
`n` różnych obiektów można ustawić w kolejności na `n!` („en silnia”) sposobów. **Skąd:** na pierwsze miejsce `n` możliwości, na drugie `n − 1` (jeden już użyty), na trzecie `n − 2` itd. Reguła mnożenia daje `n · (n − 1) · … · 1`.

Wartości: `3! = 6`, `4! = 24`, `5! = 120`, `6! = 720`. Umownie `0! = 1`.
:::

### 1.2. Ustawienia części elementów (wybór z kolejnością)

:::teoria
Ile jest sposobów wybrania i ustawienia **`k`** spośród **`n`** różnych obiektów (np. podium: złoto, srebro, brąz)? Reguła mnożenia:

```wzor
n · (n − 1) · … · (n − k + 1)
```

(`k` czynników). Przykład: podium z 8 zawodników: `8 · 7 · 6 = 336`.
:::

### 1.3. Wybór bez kolejności

:::teoria
Gdy **kolejność nie ma znaczenia** (np. wybieramy 2 osoby do delegacji), każdą grupę policzyliśmy w wyborze z kolejnością **tyle razy, ile ma ustawień**. Dzielimy więc przez liczbę ustawień grupy.

**Pary (2 z `n`):**

```wzor
(n(n − 1)) / 2
```

Przykład: uścisków dłoni między 10 osobami jest `(10 · 9) / 2 = 45` (para Ania–Bartek to ta sama co Bartek–Ania).

**Trójki (3 z `n`):** `(n(n − 1)(n − 2)) / 6`, bo trójkę można ustawić na `3! = 6` sposobów.
:::

:::pulapka
Zawsze zadaj pytanie: **czy kolejność ma znaczenie?**
- przewodniczący i zastępca → **tak** (różne funkcje): `n(n − 1)`;
- dwuosobowa delegacja → **nie**: `(n(n − 1)) / 2`;
- mecze „każdy z każdym” raz → **nie**; mecze „mecz i rewanż” → **tak**.
:::

### 1.4. Ustawienia z warunkiem

:::sztuczka
**Obiekty „obok siebie”:** sklej je w jeden blok, ustaw bloki, a potem pomnóż przez liczbę ustawień wewnątrz bloku. Przykład: 5 osób w rzędzie, Ania i Bartek obok siebie: blok + 3 osoby = 4 elementy → `4! = 24`, razy `2` (AB albo BA) = `48`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-11-02-p01 tytul="Słowa z liter"}
Ile różnych ciągów można ułożyć ze wszystkich liter słowa LIPA? Ile z nich zaczyna się na L?

1. 4 różne litery: `4! = 24`.
2. Pierwsza litera ustalona (L), pozostałe 3 ustawiamy dowolnie: `3! = 6`.
:::

:::przyklad{id=mat-11-02-p02 tytul="Przewodniczący i zastępca"}
W klasie jest 25 osób. Na ile sposobów można wybrać przewodniczącego i zastępcę?

Kolejność (funkcja) ma znaczenie: `25 · 24 = 600`.
:::

:::przyklad{id=mat-11-02-p03 tytul="Turniej"}
W turnieju 6 drużyn gra systemem „każdy z każdym” jeden mecz. Ile meczów zostanie rozegranych?

Para drużyn bez kolejności: `(6 · 5) / 2 = 15`.
:::

:::przyklad{id=mat-11-02-p04 tytul="Przekątne wielokąta"}
Ile odcinków łączy wierzchołki ośmiokąta? Ile z nich to przekątne?

1. Pary wierzchołków: `(8 · 7) / 2 = 28`.
2. Odejmujemy 8 boków: `20` przekątnych (zgodnie ze wzorem `(n(n − 3)) / 2` z [[mat-08-04]]).
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-11-02-z01 typ=abcd pkt=1 trudnosc=1}
Na ile sposobów można ustawić w kolejce 5 osób?

A. `5`  B. `25`  C. `120`  D. `3125`

:::rozwiazanie
`5! = 120`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-11-02-z02 typ=abcd pkt=1 trudnosc=1}
Z 7 zawodników trener wybiera kapitana i wicekapitana. Liczba możliwych wyborów jest równa

A. `14`  B. `21`  C. `42`  D. `49`

:::rozwiazanie
`7 · 6 = 42` (funkcje są różne).
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-11-02-z03 typ=abcd pkt=1 trudnosc=2}
Każdy z 12 uczestników spotkania przywitał się uściskiem dłoni z każdym innym dokładnie raz. Liczba uścisków dłoni jest równa

A. `24`  B. `66`  C. `132`  D. `144`

:::rozwiazanie
`(12 · 11) / 2 = 66`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-11-02-z04 typ=otwarte pkt=2 trudnosc=3}
Na półce ustawiamy 6 różnych książek, w tym 2 tomy jednej powieści. Na ile sposobów można to zrobić tak, żeby oba tomy stały obok siebie?

:::rozwiazanie
Blok z dwóch tomów + 4 książki = 5 elementów: `5! = 120`; tomy w bloku na `2` sposoby: `240`.
:::
:::schemat
1 pkt – pomysł sklejenia tomów w blok i `5!`.
2 pkt – wynik `240`.
:::
:::odpowiedz{poprawna="240"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Ustawienia `n` obiektów | `n!` |
| `5!` | `120` |
| Wybór `k` z `n` z kolejnością | `n · (n − 1) · …` (`k` czynników) |
| Pary bez kolejności z `n` | `(n(n − 1)) / 2` |
| Kiedy dzielić przez liczbę ustawień? | gdy kolejność nie ma znaczenia |
| „Obok siebie” | sklej w blok, pomnóż przez ustawienia w bloku |
| Symbol Newtona na PP | niewymagany (PR) |
