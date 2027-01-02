---
id: mat-08-07
przedmiot: matematyka
poziom: podstawowy
dzial: mat-08
tytul: Dowody geometryczne
wymagania: [VIII.11]
powiazania: [mat-08-01, mat-08-03, mat-08-05, mat-08-08, mat-14-01]
czas_nauki_min: 60
status: gotowy
---

# Dowody geometryczne

**Po co ci to.** Na maturze podstawowej jest zwykle **jeden dowód** (geometryczny albo algebraiczny, [[mat-14-01]]) za **2 punkty**. Wiele osób go pomija, a to błąd: dowody z geometrii są krótkie i opierają się na kilku stałych argumentach (kąty przy równoległych, suma kątów, trójkąty równoramienne, kąty w okręgu, podobieństwo). Tu nauczysz się **schematu pisania dowodu** i zestawu „klocków”, z których się go buduje. W informatorze CKE są m.in. dowody podobieństwa trójkątów (z okręgiem i stycznymi) i zależności między polami.

**Wymagania.** VIII.11: przeprowadza dowody geometryczne. Wymagania ogólne IV: rozumowanie i argumentacja.

---

## Część 1. Teoria

### 1.1. Jak zbudować dowód

:::teoria
1. **Rysunek i oznaczenia.** Narysuj figurę i oznacz niewiadome kąty literami (np. `α`, `β`). Jedna litera zamiast kilku liczb bardzo ułatwia rachunek.
2. **Założenie i teza.** Wypisz, co wiesz (założenie) i co masz wykazać (teza).
3. **Łańcuch równości.** Każdy krok zapisz jako równość z **uzasadnieniem** w nawiasie, np. „`|∡ABD| = |∡BDC|` (kąty naprzemianległe, `AB ∥ CD`)”.
4. **Zakończenie.** Napisz jasno, że teza jest spełniona (np. „co kończy dowód” albo „∎”).

**Za co CKE daje punkty:** 1 pkt za istotny krok (np. zauważenie trójkątów równoramiennych i równości ramion), 2 pkt za **pełny łańcuch** z uzasadnieniami. Brak uzasadnienia kluczowego kroku to zwykle utrata punktu.
:::

:::pulapka
- **Przykład to nie dowód.** Sprawdzenie na konkretnej figurze (np. boki `3, 4, 5`) nie dowodzi twierdzenia dla wszystkich figur.
- **Nie zakładaj tezy.** Nie wolno użyć tego, co masz wykazać, jako argumentu.
- **Rysunek nie jest argumentem.** „Widać, że kąty są równe” – to nie uzasadnienie.
:::

### 1.2. Klocki: najczęstsze argumenty

:::teoria
| Argument | Kiedy użyć |
|---|---|
| kąty **wierzchołkowe** są równe; **przyległe** dają `180°` | dwie przecinające się proste |
| kąty **odpowiadające** i **naprzemianległe** są równe | proste równoległe (boki równoległoboku, podstawy trapezu) |
| **suma kątów** trójkąta `180°`, czworokąta `360°` | brakujący kąt |
| **kąt zewnętrzny** trójkąta = suma dwóch niesąsiednich wewnętrznych | kąt „na zewnątrz” |
| trójkąt **równoramienny** ma równe kąty przy podstawie | dwa promienie, dwa odcinki stycznych, równe boki |
| kąt **wpisany** = połowa środkowego; oparty na średnicy = `90°` | okrąg ([[mat-08-05]]) |
| **styczna ⊥ promień**; odcinki stycznych z jednego punktu są równe | styczne ([[mat-08-05]]) |
| cechy **przystawania** (bbb, bkb, kbk) | równość odcinków lub kątów |
| cechy **podobieństwa** (kkk, bbb, bkb) | proporcje, stosunek pól ([[mat-08-03]]) |
| **twierdzenie Pitagorasa** i odwrotne | kąt prosty, długości |
:::

:::sztuczka
**Strategia „nazwij kąt literą”.** Oznacz jeden nieznany kąt jako `α` i wyrażaj kolejne kąty przez `α` (np. `180° − α`, `90° − α`). Na końcu zwykle wychodzi, że dwa kąty to to samo wyrażenie, a więc są równe. Tak działa dowód z informatora poniżej.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-08-07-p01 tytul="Dwusieczne w równoległoboku"}
Wykaż, że dwusieczne dwóch sąsiednich kątów równoległoboku przecinają się pod kątem prostym.

1. Niech sąsiednie kąty mają miary `2α` i `2β`. W równoległoboku sąsiednie kąty dają `180°` (kąty jednostronne przy równoległych bokach): `2α + 2β = 180°`, więc `α + β = 90°`.
2. Dwusieczne tworzą z bokiem łączącym te wierzchołki trójkąt o kątach `α` i `β` przy tym boku.
3. Trzeci kąt tego trójkąta (kąt między dwusiecznymi): `180° − (α + β) = 180° − 90° = 90°`. ∎
:::

:::przyklad{id=mat-08-07-p02 tytul="Trójkąty podobne przy okręgu (informator, zad. 48)"}
Punkty `A`, `B`, `D` leżą na okręgu o środku `S`, a `BD` jest średnicą. Styczne do okręgu w punktach `A` i `B` przecinają się w punkcie `C`. Wykaż, że trójkąty `ACB` i `ASD` są podobne.

1. `|AC| = |CB|` (odcinki stycznych z punktu `C`), więc trójkąt `ACB` jest **równoramienny**.
2. `|SA| = |SD|` (promienie), więc trójkąt `ASD` jest **równoramienny**.
3. `|∡SAC| = |∡SBC| = 90°` (styczna prostopadła do promienia). Oznacz `|∡ACB| = α`.
4. W czworokącie `ACBS`: `|∡ASB| = 360° − 90° − 90° − α = 180° − α`.
5. Kąt `DSA` jest przyległy do `ASB` (bo `D`, `S`, `B` leżą na średnicy): `|∡DSA| = 180° − (180° − α) = α`.
6. Trójkąty `ACB` i `ASD` są równoramienne i mają **równe kąty między ramionami** (`α`), więc ich kąty przy podstawach też są równe: `(180° − α) / 2`. Z cechy **kkk** są podobne. ∎

(Schemat CKE: 1 pkt za zauważenie, że oba trójkąty są równoramienne, i wskazanie równych ramion; 2 pkt za pełny dowód.)
:::

:::przyklad{id=mat-08-07-p03 tytul="Odcinek łączący środki boków trójkąta"}
Wykaż, że odcinek łączący środki dwóch boków trójkąta jest równoległy do trzeciego boku i dwa razy od niego krótszy.

1. Niech `M` i `N` to środki boków `AC` i `BC` trójkąta `ABC`.
2. Trójkąty `MNC` i `ABC` mają wspólny kąt `C` i `(|CM|) / (|CA|) = (|CN|) / (|CB|) = 1 / 2`, więc są podobne w skali `1 / 2` (cecha **bkb**).
3. Stąd `|MN| = (|AB|) / 2`, a kąty `CMN` i `CAB` są równe; to kąty odpowiadające, więc `MN ∥ AB`. ∎
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-08-07-z01 typ=pf pkt=1 trudnosc=1}
Oceń, które zdania są poprawnymi argumentami w dowodzie.

1. „Kąty `ABD` i `BDC` są równe, bo są naprzemianległe przy prostych równoległych `AB` i `CD`.”
2. „Kąty są równe, bo na rysunku wyglądają na równe.”

:::rozwiazanie
1. P – podane jest twierdzenie i warunek (równoległość).
2. F – rysunek nie jest argumentem.
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-08-07-z02 typ=otwarte pkt=2 trudnosc=2}
W trójkącie `ABC` kąt przy wierzchołku `C` jest prosty, a `CD` jest wysokością. Wykaż, że `|∡ACD| = |∡ABC|`.

:::rozwiazanie
Oznacz `|∡ABC| = β`. W trójkącie `ABC`: `|∡BAC| = 90° − β`. W trójkącie prostokątnym `ADC` (kąt prosty przy `D`): `|∡ACD| = 90° − |∡DAC| = 90° − (90° − β) = β`. ∎
:::
:::schemat
1 pkt – wyrażenie kąta `BAC` przez `β`.
2 pkt – pełne uzasadnienie.
:::
:::odpowiedz{poprawna="∡ACD = 90° − (90° − β) = β"}
:::
::::

::::zadanie{id=mat-08-07-z03 typ=otwarte pkt=2 trudnosc=3}
Na okręgu leżą punkty `A`, `B`, `C`, `D` w tej kolejności, a cięciwy `AC` i `BD` przecinają się w punkcie `P`. Wykaż, że trójkąty `APB` i `DPC` są podobne.

:::wskazowka
Szukaj kątów wpisanych opartych na tym samym łuku i kątów wierzchołkowych.
:::
:::rozwiazanie
`|∡BAC| = |∡BDC|` (kąty wpisane oparte na łuku `BC`). `|∡APB| = |∡DPC|` (kąty wierzchołkowe). Dwie pary równych kątów, więc z cechy kkk `△APB ∼ △DPC`. ∎
:::
:::schemat
1 pkt – jedna para równych kątów z uzasadnieniem.
2 pkt – dwie pary i powołanie się na cechę kkk.
:::
:::odpowiedz{poprawna="kąty wpisane na łuku BC + kąty wierzchołkowe ⇒ kkk"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Struktura dowodu | rysunek i oznaczenia → założenie i teza → równości z uzasadnieniem → wniosek |
| Czy przykład jest dowodem? | nie |
| Strategia w dowodach z kątami | nazwij kąt literą i wyrażaj przez nią inne |
| Dwa promienie okręgu tworzą | trójkąt równoramienny |
| Odcinki stycznych z jednego punktu | są równe |
| Kąt wpisany na średnicy | `90°` |
| Odcinek łączący środki dwóch boków trójkąta | równoległy do trzeciego, połowa jego długości |
| Punkty za dowód na PP | zwykle 2 |
