---
id: mat-04-03
przedmiot: matematyka
poziom: podstawowy
dzial: mat-04
tytul: Zadania tekstowe prowadzące do układów równań
wymagania: [IV.1, I.8]
powiazania: [mat-04-01, mat-01-05, mat-03-01]
czas_nauki_min: 60
status: gotowy
---

# Zadania tekstowe prowadzące do układów równań

**Po co ci to.** Zadania z treścią („w kinie sprzedano 120 biletów normalnych i ulgowych…”) to stały punkt matury, często za 2–4 pkt w części otwartej. Rachunek jest prosty ([[mat-04-01]]); trudność polega na tym, żeby **przetłumaczyć tekst na równania**. Tego można się nauczyć, bo zadania należą do kilku powtarzających się typów.

**Wymagania.** IV.1: rozwiązuje układy równań liniowych. Zadania z procentami łączą się z I.8 ([[mat-01-05]]).

---

## Część 1. Teoria

### 1.1. Pięć kroków

:::teoria
1. **Oznacz niewiadome.** Napisz słowami, co oznacza każda litera, razem z jednostką: „`x` – liczba biletów normalnych”, „`y` – cena kilograma jabłek w zł”. Bez tego łatwo pomylić się w połowie.
2. **Znajdź dwie informacje** w treści i z każdej zrób jedno równanie. Zwykle jedna mówi o **liczbie** (ile sztuk razem), druga o **wartości** (ile kosztowały, ile ważyły).
3. **Rozwiąż układ** (podstawianie albo przeciwne współczynniki).
4. **Sprawdź z treścią**, nie tylko z równaniami. Czy liczba biletów wyszła całkowita i dodatnia? Czy suma się zgadza?
5. **Odpowiedz słowami** na pytanie z polecenia. Często pytają o coś innego niż `x` (np. o różnicę albo sumę).
:::

### 1.2. Słowniczek: z języka na matematykę

:::teoria
| W treści | W równaniu |
|---|---|
| razem, łącznie, w sumie | `x + y = …` |
| o 5 więcej niż | `x = y + 5` |
| o 5 mniej niż | `x = y − 5` |
| dwa razy więcej niż | `x = 2y` |
| trzy razy mniej niż | `x = y / 3` (albo `y = 3x`) |
| różnica wynosi 4 | `x − y = 4` (większa minus mniejsza) |
| `p%` liczby `x` | `(p / 100) · x`, np. 20% to `0,2x` |
| liczba dwucyfrowa o cyfrze dziesiątek `a` i jedności `b` | `10a + b` |
| za `n` lat | wiek `x + n` |
:::

:::pulapka
**„Dwa razy więcej” to częsta pułapka.** „Ania ma dwa razy więcej książek niż Bartek” to `A = 2B`, a nie `2A = B`. Sprawdź na liczbach: jeśli Bartek ma 5, Ania ma 10, więc `10 = 2 · 5` ✓.
:::

### 1.3. Typowe zadania

:::teoria
| Typ | Pierwsze równanie | Drugie równanie |
|---|---|---|
| **bilety, monety, produkty** | liczba sztuk: `x + y = n` | wartość: `c₁x + c₂y = S` |
| **dwie liczby** | suma lub różnica | inna zależność (iloraz, procent) |
| **wiek** | dziś | za lub przed kilkoma latami |
| **figury** | obwód | zależność między bokami |
| **mieszaniny, stężenia** | masa razem | masa substancji: `p₁%` z `x` + `p₂%` z `y` |
| **procenty, podwyżki** | stara wartość razem | nowa wartość po zmianach |
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-04-03-p01 tytul="Bilety"}
**Polecenie.** Do kina sprzedano 150 biletów: normalne po 28 zł i ulgowe po 20 zł. Za wszystkie bilety zapłacono 3720 zł. Ile sprzedano biletów ulgowych?

1. `x` – liczba biletów normalnych, `y` – liczba biletów ulgowych.
2. Liczba: `x + y = 150`. Wartość: `28x + 20y = 3720`.
3. Z pierwszego `x = 150 − y`. Do drugiego: `28(150 − y) + 20y = 3720`, `4200 − 28y + 20y = 3720`, `−8y = −480`, `y = 60`. Wtedy `x = 90`.
4. Sprawdzenie: `90 + 60 = 150` ✓; `90 · 28 + 60 · 20 = 2520 + 1200 = 3720` ✓.
5. **Odpowiedź:** sprzedano 60 biletów ulgowych.
:::

:::przyklad{id=mat-04-03-p02 tytul="Wiek"}
**Polecenie.** Mama jest 4 razy starsza od córki. Za 5 lat będzie od niej 3 razy starsza. Ile lat ma teraz córka?

1. `m` – wiek mamy dziś, `c` – wiek córki dziś (w latach).
2. Dziś: `m = 4c`. Za 5 lat: `m + 5 = 3(c + 5)`.
3. Podstawiamy: `4c + 5 = 3c + 15`, `c = 10`; `m = 40`.
4. Sprawdzenie: za 5 lat 45 i 15, a `45 = 3 · 15` ✓.
5. **Odpowiedź:** córka ma 10 lat.

**Uwaga:** za 5 lat starsze są **obie** osoby. Częsty błąd to dodanie 5 tylko do jednej.
:::

:::przyklad{id=mat-04-03-p03 tytul="Prostokąt"}
**Polecenie.** Obwód prostokąta jest równy 46 cm. Jeden bok jest o 7 cm dłuższy od drugiego. Oblicz pole prostokąta.

1. `a` – dłuższy bok, `b` – krótszy bok (w cm).
2. `2a + 2b = 46`, czyli `a + b = 23`. Oraz `a = b + 7`.
3. `b + 7 + b = 23`, `b = 8`, `a = 15`.
4. Pole: `15 · 8 = 120`.
5. **Odpowiedź:** pole jest równe 120 cm². Pytanie było o pole, nie o boki: to częsta pułapka w odpowiedzi.
:::

:::przyklad{id=mat-04-03-p04 tytul="Procenty: zmiany dwóch cen"}
**Polecenie.** Kurtka i buty kosztowały razem 600 zł. Kurtka zdrożała o 10%, a buty potaniały o 20%. Teraz za oba produkty trzeba zapłacić 540 zł. Ile kosztowała kurtka przed zmianą ceny?

1. `k` – stara cena kurtki, `b` – stara cena butów (w zł).
2. `k + b = 600`. Nowe ceny to `1,1k` (100% + 10%) i `0,8b` (100% − 20%), więc `1,1k + 0,8b = 540`.
3. Z pierwszego `b = 600 − k`. `1,1k + 0,8(600 − k) = 540`, `1,1k + 480 − 0,8k = 540`, `0,3k = 60`, `k = 200`. Wtedy `b = 400`.
4. Sprawdzenie: nowe ceny `220` zł i `320` zł, razem `540` zł ✓.
5. **Odpowiedź:** kurtka kosztowała 200 zł.

**Skąd `1,1k`:** cena po podwyżce o 10% to 110% starej ceny, czyli `1,1 · k` ([[mat-01-05]]).
:::

---

## Część 3. Sztuczki i pułapki

:::sztuczka
**Pozbądź się przecinków.** Równanie `1,1k + 0,8b = 540` pomnóż przez `10`: `11k + 8b = 5400`. Rachunki na liczbach całkowitych są pewniejsze.
:::

:::sztuczka
**Zadanie zamknięte = sprawdź odpowiedzi.** Jeśli odpowiedzi to konkretne liczby, wstaw każdą do treści. Często szybsze niż układanie równań.
:::

:::pulapka
**Odpowiedz na pytanie.** Jeśli pytają „o ile więcej…”, podajesz różnicę. Jeśli „ile razem…”, sumę. Wynik z układu to dopiero materiał do odpowiedzi.
:::

:::pulapka
**Sens wyniku.** Liczba osób, biletów, monet musi być naturalna. Jeśli wyszło `12,5` biletu, gdzieś jest błąd.
:::

---

## Część 4. Zadania w stylu CKE

::::zadanie{id=mat-04-03-z01 typ=abcd pkt=1 trudnosc=1}
Suma dwóch liczb jest równa 40, a ich różnica 12. Większa z tych liczb to

A. 14  B. 26  C. 28  D. 52

:::rozwiazanie
`x + y = 40`, `x − y = 12`. Dodajemy: `2x = 52`, `x = 26`; `y = 14`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-04-03-z02 typ=abcd pkt=1 trudnosc=1}
W skarbonce jest 30 monet: dwuzłotowe i pięciozłotowe, razem 96 zł. Monet pięciozłotowych jest

A. 10  B. 12  C. 18  D. 20

:::rozwiazanie
`d + p = 30`, `2d + 5p = 96`. `2(30 − p) + 5p = 96`, `3p = 36`, `p = 12`. Sprawdzenie: `18 · 2 + 12 · 5 = 36 + 60 = 96` ✓.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-04-03-z03 typ=abcd pkt=1 trudnosc=2}
Ojciec jest o 30 lat starszy od syna. Za 5 lat będzie od niego 3 razy starszy. Syn ma teraz

A. 5 lat  B. 10 lat  C. 15 lat  D. 20 lat

:::rozwiazanie
`o = s + 30`, `o + 5 = 3(s + 5)`. `s + 35 = 3s + 15`, `2s = 20`, `s = 10`. Sprawdzenie: za 5 lat 45 i 15 ✓.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-04-03-z04 typ=abcd pkt=1 trudnosc=2}
Za 3 kg jabłek i 2 kg gruszek zapłacono 24 zł, a za 2 kg jabłek i 3 kg gruszek 26 zł. Kilogram gruszek kosztuje

A. 4 zł  B. 5 zł  C. 6 zł  D. 7 zł

:::wskazowka
Dodaj równania stronami: dostaniesz cenę 5 kg jabłek i 5 kg gruszek.
:::
:::rozwiazanie
`3j + 2g = 24`, `2j + 3g = 26`. Dodajemy: `5j + 5g = 50`, czyli `j + g = 10`. Odejmujemy (drugie minus pierwsze): `g − j = 2`. Stąd `g = 6`, `j = 4`. Sprawdzenie: `12 + 12 = 24` ✓, `8 + 18 = 26` ✓.
:::
:::odpowiedz{poprawna=C}
:::
::::

::::zadanie{id=mat-04-03-z05 typ=krotka pkt=1 trudnosc=2}
Obwód prostokąta jest równy 34 cm. Dłuższy bok jest o 3 cm dłuższy od krótszego. Podaj pole tego prostokąta w cm².

:::rozwiazanie
`a + b = 17`, `a = b + 3`. `2b + 3 = 17`, `b = 7`, `a = 10`. Pole `70` cm².
:::
:::odpowiedz{poprawna="70"}
:::
::::

::::zadanie{id=mat-04-03-z06 typ=otwarte pkt=3 trudnosc=3}
Do szkolnego sklepiku przywieziono 200 drożdżówek i rogali, razem za 520 zł. Drożdżówka kosztowała w hurtowni 3 zł, a rogal 2 zł. Sklepik sprzedał wszystkie drożdżówki z zyskiem 20% i wszystkie rogale z zyskiem 25%. Oblicz, ile drożdżówek przywieziono i jaki był łączny zysk sklepiku.

:::wskazowka
Najpierw układ: liczba sztuk i koszt zakupu. Zysk to 20% kosztu drożdżówek plus 25% kosztu rogali.
:::
:::rozwiazanie
1. `d` – liczba drożdżówek, `r` – liczba rogali.
2. `d + r = 200`, `3d + 2r = 520`.
3. `3d + 2(200 − d) = 520`, `d + 400 = 520`, `d = 120`; `r = 80`.
4. Koszt drożdżówek: `120 · 3 = 360` zł, zysk `0,2 · 360 = 72` zł. Koszt rogali: `80 · 2 = 160` zł, zysk `0,25 · 160 = 40` zł.
5. Łączny zysk: `72 + 40 = 112` zł.

**Odpowiedź:** przywieziono 120 drożdżówek, zysk wyniósł 112 zł.
:::
:::odpowiedz{poprawna="120 drożdżówek; 112 zł"}
:::
:::schemat
- 1 pkt: poprawny układ równań.
- 2 pkt: poprawne liczby drożdżówek i rogali.
- 3 pkt: poprawny łączny zysk.
:::
::::

---

## Część 5. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Pięć kroków | oznacz, ułóż dwa równania, rozwiąż, sprawdź z treścią, odpowiedz słowami |
| „o 5 więcej niż `y`” | `y + 5` |
| „dwa razy więcej niż `y`” | `2y` |
| 15% liczby `x` | `0,15x` |
| Bilety: dwa równania | liczba sztuk i łączna wartość |
| Wiek za `n` lat | dodaj `n` do wieku **obu** osób |
| Liczba dwucyfrowa o cyfrach `a`, `b` | `10a + b` |
