---
id: mat-01-05
przedmiot: matematyka
poziom: podstawowy
dzial: mat-01
tytul: Procenty, procent składany, lokaty i kredyty
wymagania: [I.8]
powiazania: [mat-01-03, mat-01-04, mat-06-03, mat-12-01]
czas_nauki_min: 75
status: gotowy
---

# Procenty, procent składany, lokaty i kredyty

**Po co ci to.** Procenty są w każdym arkuszu: w zadaniach zamkniętych („cenę obniżono o 20%, a potem podniesiono o 20%…”), w zadaniach z tekstem o lokacie i kredycie, w statystyce. To też matematyka, której użyjesz w życiu, np. porównując oferty banków.

**Wymaganie (I.8).** Uczeń stosuje procenty, w tym do obliczania procentów składanych, zysków z lokat i kosztów kredytów.

---

## Część 1. Teoria

### 1.1. Procent to setna część

:::teoria
**1% to jedna setna:** `1% = 1 / 100 = 0,01`. Dlatego:

- `p%` liczby `x` to `(p / 100) · x`,
- 20% z 350 to `0,2 · 350 = 70`,
- 5% z 80 to `0,05 · 80 = 4`.

**Najważniejszy nawyk:** zamieniaj procenty na ułamki dziesiętne: `15% = 0,15`, `3% = 0,03`, `120% = 1,2`, `0,5% = 0,005`.
:::

### 1.2. Trzy podstawowe pytania

:::teoria
| Pytanie | Jak liczyć | Przykład |
|---|---|---|
| Ile to jest `p%` z liczby? | `(p / 100) · x` | 30% z 60: `0,3 · 60 = 18` |
| Jakim procentem `a` jest `b`? | `(b / a) · 100%` | 12 z 48: `(12 / 48) · 100% = 25%` |
| Z jakiej liczby `p%` to `b`? | `x = b / (p / 100)` | 15% liczby to 6: `x = 6 / 0,15 = 40` |

**Pytanie „jakim procentem”** zawsze zaczyna się od pytania: **czego** procentem? Liczba, do której porównujesz, idzie do mianownika.
:::

### 1.3. Podwyżki i obniżki: mnożnik

:::teoria
To najważniejsza myśl modułu. Zamiast liczyć „ile to jest 20%” i potem dodawać, mnożysz od razu przez **mnożnik**:

- podwyżka o `p%`: mnożnik `1 + p / 100`. Podwyżka o 20%: `× 1,2`.
- obniżka o `p%`: mnożnik `1 − p / 100`. Obniżka o 20%: `× 0,8`.

**Dlaczego.** Po podwyżce o 20% masz całą starą cenę (100%) i jeszcze 20%: razem 120%, czyli `1,2` starej ceny.

**Kolejne zmiany mnożysz.** Cena 200 zł, podwyżka o 20%, potem obniżka o 20%:

```wzor
200 · 1,2 · 0,8 = 200 · 0,96 = 192
```

Cena spadła o 4%, a nie wróciła do 200 zł. Obniżka liczona jest od wyższej kwoty, więc „zabiera” więcej, niż dodała podwyżka.

**Cofanie zmiany.** Jeśli po podwyżce o 25% cena wynosi 150 zł, to cena przed podwyżką: `150 / 1,25 = 120` zł. Nie odejmuj 25% od 150!
:::

### 1.4. Punkty procentowe

:::teoria
Gdy zmienia się coś, co **samo jest procentem** (oprocentowanie, poparcie, bezrobocie), są dwa różne sposoby opisu:

- Oprocentowanie wzrosło z 4% do 5%: wzrost o **1 punkt procentowy**.
- Ale względnie: 5 to `1,25` raza 4, czyli wzrost o **25%**.

Oba zdania są prawdziwe. Na maturze czytaj uważnie, o które pytają.
:::

### 1.5. Procent składany

:::teoria
Na lokacie odsetki są **dopisywane do kapitału**, a w następnym okresie liczy się odsetki już od większej kwoty. To jest **procent składany** („odsetki od odsetek”).

Przykład: 1000 zł na 3 lata, 5% rocznie, odsetki dopisywane co rok.

- po roku: `1000 · 1,05 = 1050`,
- po 2 latach: `1050 · 1,05 = 1102,50`,
- po 3 latach: `1102,50 · 1,05 = 1157,63` (zaokrąglone do grosza).

Każdy rok to mnożenie przez ten sam mnożnik `1,05`, więc po `n` latach: `1000 · 1,05ⁿ`. Stąd wzór:
:::

:::wzor{karta=tak}
```wzor
Kₙ = K · (1 + p / 100)ⁿ
```
:::

:::teoria
- `K`: kapitał początkowy,
- `p`: oprocentowanie w jednym okresie (w procentach),
- `n`: liczba okresów kapitalizacji (ile razy dopisano odsetki),
- `Kₙ`: kapitał po `n` okresach.

**Kapitalizacja częstsza niż raz w roku.** Jeśli oprocentowanie roczne to 6%, a odsetki dopisywane są **co kwartał**, to w jednym kwartale oprocentowanie wynosi `6% / 4 = 1,5%`, a w ciągu 2 lat jest `n = 8` kwartałów:

```wzor
K₈ = K · 1,015⁸
```

Zawsze dopasuj `p` i `n` do **tego samego okresu**.

**Procent składany to ciąg geometryczny** z ilorazem `q = 1 + p / 100`. Więcej w [[mat-06-03]].
:::

### 1.6. Podatek od odsetek

:::teoria
W Polsce od odsetek z lokaty pobiera się podatek (tzw. podatek Belki), 19% [DO SPRAWDZENIA: stawka w 2027]. Jeśli zadanie o nim mówi:

- odsetki brutto: 50 zł,
- podatek: `0,19 · 50 = 9,50` zł,
- odsetki netto (na rękę): `0,81 · 50 = 40,50` zł.

Gdy podatek pobierany jest przy każdej kapitalizacji, mnożnik na jeden okres to `1 + 0,81 · p / 100`. Na maturze zadanie zawsze mówi, czy uwzględniać podatek. Jeśli nie mówi, nie uwzględniasz.
:::

### 1.7. Koszt kredytu

:::teoria
Kredyt działa odwrotnie niż lokata: to ty płacisz odsetki bankowi. Na poziomie podstawowym zadania dotyczą zwykle:

- **całkowitego kosztu kredytu**: suma wszystkich rat minus pożyczona kwota,
- **odsetek liczonych od pozostałego długu** (zadanie opisuje zasadę krok po kroku).

Przykład: pożyczasz 2000 zł, oddajesz 12 rat po 180 zł. Spłacasz `12 · 180 = 2160` zł, więc koszt kredytu to `2160 − 2000 = 160` zł, czyli 8% pożyczonej kwoty.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-01-05-p01 tytul="Jakim procentem"}
**W klasie jest 28 uczniów, 7 z nich ma rozszerzoną matematykę. Jaki procent klasy to stanowi?**

1. Porównujemy do całej klasy: `(7 / 28) · 100%`.
2. `7 / 28 = 1 / 4 = 0,25`.
3. Odpowiedź: 25%.
:::

:::przyklad{id=mat-01-05-p02 tytul="Dwie zmiany ceny"}
**Cenę kurtki obniżono o 30%, a potem nową cenę obniżono jeszcze o 10%. O ile procent łącznie spadła cena?**

1. Mnożniki: `0,7` i `0,9`.
2. Łącznie: `0,7 · 0,9 = 0,63`.
3. Cena to 63% początkowej, więc spadła o `100% − 63% = 37%`, a nie o 40%.
:::

:::przyklad{id=mat-01-05-p03 tytul="Cofnięcie obniżki"}
**Po obniżce o 15% telefon kosztuje 1020 zł. Ile kosztował przed obniżką?**

1. Nowa cena = stara · `0,85`.
2. Stara = `1020 / 0,85 = 1200` zł.
3. Sprawdzenie: `1200 · 0,85 = 1020`. Zgadza się.
:::

:::przyklad{id=mat-01-05-p04 tytul="Lokata z kapitalizacją półroczną"}
**Wpłacono 5000 zł na lokatę 4% w skali roku z kapitalizacją co pół roku. Ile będzie na lokacie po 2 latach (bez podatku)?**

1. Oprocentowanie na pół roku: `4% / 2 = 2%`, mnożnik `1,02`.
2. Liczba półroczy w 2 latach: `n = 4`.
3. `K₄ = 5000 · 1,02⁴`.
4. `1,02² = 1,0404`, `1,02⁴ = 1,0404² ≈ 1,08243`.
5. `K₄ ≈ 5000 · 1,08243 ≈ 5412,16` zł.
:::

:::przyklad{id=mat-01-05-p05 tytul="Punkty procentowe"}
**Poparcie partii wzrosło z 20% do 25%. Podaj zmianę w punktach procentowych i w procentach.**

1. W punktach procentowych: `25 − 20 = 5` p.p.
2. Względnie: `(5 / 20) · 100% = 25%`.
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Procenty da się zamieniać miejscami.** 8% z 25 to to samo co 25% z 8: `0,08 · 25 = 0,25 · 8 = 2`. Wybierz łatwiejszą wersję.
:::

:::sztuczka
**Szybkie ułamki:** 50% = połowa, 25% = ćwierć, 20% = jedna piąta, 10% = jedna dziesiąta, 12,5% = jedna ósma, `33 1/3%` = jedna trzecia.
:::

:::pulapka
**Dodawanie procentów kolejnych zmian.** „+10%, potem +10%” to nie +20%, tylko `1,1 · 1,1 = 1,21`, czyli +21%.
:::

:::pulapka
**Procent od złej liczby.** „Cena wzrosła o 25% i wynosi 150 zł” to nie „150 − 25% ze 150”. Dziel przez mnożnik: `150 / 1,25`.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-01-05-z01 typ=abcd pkt=1 trudnosc=1}
Liczba 36 to 45% liczby

A. 16,2  B. 72  C. 80  D. 81

:::rozwiazanie
`x = 36 / 0,45 = 80`. Sprawdzenie: `0,45 · 80 = 36`.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-01-05-z02 typ=abcd pkt=1 trudnosc=1}
Cenę roweru równą 2400 zł obniżono o 15%. Nowa cena roweru jest równa

A. 2040 zł  B. 2160 zł  C. 2385 zł  D. 360 zł

:::rozwiazanie
`2400 · 0,85 = 2040`. D to wartość obniżki, nie nowa cena.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-01-05-z03 typ=abcd pkt=1 trudnosc=2}
Cenę towaru podniesiono o 20%, a następnie nową cenę obniżono o 25%. W wyniku obu zmian cena towaru

A. wzrosła o 5%  B. spadła o 5%  C. spadła o 10%  D. nie zmieniła się

:::rozwiazanie
`1,2 · 0,75 = 0,9`. Cena to 90% początkowej, czyli spadła o 10%.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-01-05-z04 typ=abcd pkt=1 trudnosc=2}
Oprocentowanie kredytu wzrosło z 8% do 10%. Oznacza to, że oprocentowanie wzrosło o

A. 2%  B. 20%  C. 25%  D. 2 punkty procentowe i o 20%

:::wskazowka
Policz zmianę w punktach procentowych i zmianę względną.
:::
:::rozwiazanie
W punktach procentowych: `10 − 8 = 2`. Względnie: `(2 / 8) · 100% = 25%`. Spośród odpowiedzi poprawna jest tylko C. Odpowiedź A pomyliła punkty procentowe z procentami, a D zawiera błędne 20%.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-01-05-z05 typ=abcd pkt=1 trudnosc=2}
Kwotę 10 000 zł wpłacono na lokatę z oprocentowaniem 3% w skali roku i roczną kapitalizacją odsetek. Po 5 latach (bez podatku) na lokacie będzie

A. `10 000 · 1,03⁵` zł  B. `10 000 · 1,15` zł  C. `10 000 · 1,3⁵` zł  D. `10 000 · 0,03⁵` zł

:::rozwiazanie
Wzór na procent składany: `K₅ = 10 000 · (1 + 3 / 100)⁵ = 10 000 · 1,03⁵`. B to procent prosty (bez „odsetek od odsetek”).
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-01-05-z06 typ=krotka pkt=2 trudnosc=2}
Pan Adam wpłacił 8000 zł na lokatę dwuletnią z oprocentowaniem 6% w skali roku i kapitalizacją kwartalną. Oblicz, ile odsetek (przed podatkiem) zarobi po dwóch latach. Wynik zaokrąglij do 1 zł.

:::wskazowka
Oprocentowanie na kwartał to `6% / 4`. Ile kwartałów jest w dwóch latach?
:::
:::rozwiazanie
1. Na kwartał: 1,5%, mnożnik `1,015`, `n = 8`.
2. `1,015⁸ ≈ 1,12649`.
3. `K₈ ≈ 8000 · 1,12649 ≈ 9011,94` zł.
4. Odsetki: `9011,94 − 8000 ≈ 1012` zł.
:::
:::odpowiedz{poprawna="ok. 1012 zł"}
:::
:::schemat
- 1 pkt: poprawny zapis `8000 · 1,015⁸`.
- 2 pkt: odsetki ok. 1012 zł.
:::
::::

::::zadanie{id=mat-01-05-z07 typ=krotka pkt=2 trudnosc=3}
Pani Ewa pożyczyła 3000 zł. Spłaciła pożyczkę w 10 równych ratach po 324 zł. Oblicz całkowity koszt pożyczki i podaj, jakim procentem pożyczonej kwoty jest ten koszt.

:::rozwiazanie
1. Suma rat: `10 · 324 = 3240` zł.
2. Koszt: `3240 − 3000 = 240` zł.
3. Jako procent pożyczki: `(240 / 3000) · 100% = 8%`.
:::
:::odpowiedz{poprawna="240 zł; 8%"}
:::
:::schemat
- 1 pkt: koszt 240 zł.
- 2 pkt: 8%.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Mnożnik podwyżki o 15% | 1,15 |
| Mnożnik obniżki o 15% | 0,85 |
| +20%, potem −20% | `1,2 · 0,8 = 0,96`, czyli −4% |
| Cena po podwyżce o 25% to 150 zł; cena przed? | `150 / 1,25 = 120` zł |
| Procent składany: wzór | `Kₙ = K · (1 + p / 100)ⁿ` |
| 6% rocznie, kapitalizacja kwartalna: mnożnik na kwartał | 1,015 |
| Wzrost z 4% do 5% | 1 punkt procentowy, czyli 25% |
| Koszt kredytu | suma wpłat minus pożyczona kwota |
