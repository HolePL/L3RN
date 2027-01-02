---
id: mat-11-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-11
tytul: Reguła mnożenia i reguła dodawania
wymagania: [XI.1, XI.2]
powiazania: [mat-11-02, mat-12-01]
czas_nauki_min: 50
status: gotowy
---

# Reguła mnożenia i reguła dodawania

**Po co ci to.** Kombinatoryka na maturze podstawowej to **zliczanie**: ile jest liczb, kodów, zestawów, ustawień. Prawie wszystko rozwiązuje się dwiema regułami: **mnożenia** (gdy robisz kilka wyborów po kolei) i **dodawania** (gdy rozbijasz na rozłączne przypadki). W informatorze CKE są m.in.: znaki pisma Braille’a (2 pkt), zestawy ubrań (1 + 3 pkt) i liczby czterocyfrowe w zadaniu z prawdopodobieństwa (4 pkt). Bez kombinatoryki nie policzysz prawdopodobieństwa ([[mat-12-01]]).

**Wymagania.** XI.1: zlicza obiekty w prostych sytuacjach kombinatorycznych; XI.2: zlicza obiekty, stosując reguły mnożenia i dodawania (także łącznie).

---

## Część 1. Teoria

### 1.1. Reguła mnożenia

:::teoria
Jeśli wybór składa się z **kolejnych etapów** i w pierwszym etapie mamy `n₁` możliwości, w drugim `n₂` (niezależnie od tego, co wybraliśmy w pierwszym), w trzecim `n₃` itd., to wszystkich możliwości jest:

```wzor
n₁ · n₂ · n₃ · …
```

**Dlaczego:** każdą z `n₁` możliwości pierwszego etapu łączymy z każdą z `n₂` możliwości drugiego; to jak tabela `n₁ × n₂`.

Przykład: 4 koszule, 3 pary spodni, 5 par butów: `4 · 3 · 5 = 60` zestawów.
:::

### 1.2. Reguła dodawania

:::teoria
Jeśli obiekty dzielą się na **rozłączne grupy** (każdy obiekt należy do dokładnie jednej), to liczba wszystkich obiektów to **suma** liczebności grup.

Przykład: do szkoły można dojechać jednym z 3 autobusów albo jednym z 2 tramwajów: `3 + 2 = 5` sposobów.

**Kiedy mnożyć, a kiedy dodawać?** „**i**” (najpierw to, potem tamto) → mnożenie; „**albo**” (ten przypadek albo tamten) → dodawanie.
:::

### 1.3. Liczby o zadanych cyfrach

:::teoria
Układaj liczbę **od miejsca z największym ograniczeniem**:
- pierwsza cyfra liczby wielocyfrowej **nie może być `0`** (9 możliwości: od `1` do `9`);
- liczba parzysta: ostatnia cyfra z `{0, 2, 4, 6, 8}`;
- liczba podzielna przez `5`: ostatnia cyfra `0` lub `5`.

Przykład: liczb trzycyfrowych jest `9 · 10 · 10 = 900`; trzycyfrowych o **różnych** cyfrach `9 · 9 · 8 = 648` (druga cyfra: 10 cyfr bez pierwszej; trzecia: bez dwóch użytych).
:::

:::sztuczka
**Dopełnienie.** Czasem łatwiej policzyć to, czego **nie chcemy**, i odjąć od wszystkich. Przykład: liczb trzycyfrowych z co najmniej jedną cyfrą `7` jest `900 − 8 · 9 · 9 = 900 − 648 = 252` (odejmujemy liczby bez siódemki: pierwsza cyfra: od `1` do `9` bez `7`, pozostałe: od `0` do `9` bez `7`).
:::

:::pulapka
Gdy wybór w jednym etapie **zależy** od innego (np. „cyfry różne”, „parzysta i bez zera na początku”), czasem trzeba rozbić na przypadki (reguła dodawania), bo liczba możliwości nie jest stała. Przykład: parzyste trzycyfrowe o różnych cyfrach – osobno z `0` na końcu i osobno z `2, 4, 6, 8`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-11-01-p01 tytul="Pismo Braille’a (informator, zad. 62)"}
Znak Braille’a to układ 6 miejsc (dwie kolumny po trzy), z których każde jest wypukłe albo nie; znak musi mieć co najmniej jeden punkt wypukły. Ile jest znaków?

1. Każde z 6 miejsc: 2 możliwości. Reguła mnożenia: `2⁶ = 64`.
2. Odejmujemy układ bez żadnego punktu wypukłego: `64 − 1 = 63`.
:::

:::przyklad{id=mat-11-01-p02 tytul="Dokładnie jeden element niebieski (informator, zad. 63.2)"}
Koszule: czerwona, żółta, zielona, niebieska; spodnie: niebieskie, czarne, szare; buty: czarne, szare, zielone, czerwone, niebieskie. Na ile sposobów można wybrać zestaw, w którym **dokładnie jeden** element jest niebieski?

1. Niebieska koszula: spodnie bez niebieskich (2), buty bez niebieskich (4): `2 · 4 = 8`.
2. Niebieskie spodnie: `3 · 4 = 12`.
3. Niebieskie buty: `3 · 2 = 6`.
4. Przypadki są rozłączne, więc dodajemy: `8 + 12 + 6 = 26`.
:::

:::przyklad{id=mat-11-01-p03 tytul="Parzyste o różnych cyfrach"}
Ile jest liczb trzycyfrowych parzystych o różnych cyfrach?

1. Ostatnia cyfra `0`: pierwsza: od `1` do `9` (9 możliwości), środkowa: pozostałe 8 → `9 · 8 = 72`.
2. Ostatnia cyfra z `{2, 4, 6, 8}` (4): pierwsza bez `0` i bez ostatniej (8), środkowa: pozostałe 8 → `4 · 8 · 8 = 256`.
3. Razem `72 + 256 = 328`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-11-01-z01 typ=abcd pkt=1 trudnosc=1}
Kod składa się z dwóch liter (spośród 26) i trzech cyfr. Liczba wszystkich kodów jest równa

A. `26² · 10³`  B. `26 · 25 · 10 · 9 · 8`  C. `26 + 10`  D. `2 · 26 + 3 · 10`

:::rozwiazanie
Reguła mnożenia, litery i cyfry mogą się powtarzać: `26 · 26 · 10 · 10 · 10`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-11-01-z02 typ=abcd pkt=1 trudnosc=1}
Liczb czterocyfrowych, w których każda cyfra jest nieparzysta, jest

A. `5⁴`  B. `4⁵`  C. `9 · 5³`  D. `20`

:::rozwiazanie
Na każdym z 4 miejsc jedna z 5 cyfr nieparzystych (zero nie występuje, więc pierwsza cyfra też ma 5 możliwości): `5⁴ = 625`.
:::
:::odpowiedz{poprawna=A}
:::
::::

::::zadanie{id=mat-11-01-z03 typ=abcd pkt=1 trudnosc=2}
Liczb dwucyfrowych, w których zapisie występuje co najmniej jedna cyfra `5`, jest

A. `17`  B. `18`  C. `19`  D. `20`

:::rozwiazanie
Wszystkich dwucyfrowych `90`, bez piątki `8 · 9 = 72`; `90 − 72 = 18`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-11-01-z04 typ=otwarte pkt=2 trudnosc=2}
Ile jest liczb trzycyfrowych podzielnych przez `5`, w których cyfry się nie powtarzają?

:::rozwiazanie
Ostatnia `0`: `9 · 8 = 72`. Ostatnia `5`: pierwsza bez `0` i `5` (8), środkowa z pozostałych (8): `64`. Razem `136`.
:::
:::schemat
1 pkt – rozbicie na przypadki z `0` i z `5` na końcu i poprawne zliczenie jednego z nich.
2 pkt – wynik `136`.
:::
:::odpowiedz{poprawna="136"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Reguła mnożenia | kolejne etapy: mnożymy liczby możliwości |
| Reguła dodawania | rozłączne przypadki: dodajemy |
| „i” czy „albo”? | „i” → mnożenie, „albo” → dodawanie |
| Liczb trzycyfrowych | `900` |
| Pierwsza cyfra liczby wielocyfrowej | nie może być `0` |
| Co najmniej jedna … | wszystkie minus te bez … |
| Znaków Braille’a | `2⁶ − 1 = 63` |
