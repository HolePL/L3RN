---
id: mat-08-01
przedmiot: matematyka
poziom: podstawowy
dzial: mat-08
tytul: Kąty, proste równoległe i prostopadłe
wymagania: [VIII.2, VIII.11]
powiazania: [mat-08-02, mat-08-04, mat-08-05, mat-09-01]
czas_nauki_min: 45
status: gotowy
---

# Kąty, proste równoległe i prostopadłe

**Po co ci to.** Planimetria na maturze podstawowej to kilka zadań zamkniętych i zwykle jeden **dowód geometryczny** lub zadanie otwarte. Prawie każde z nich zaczyna się od tych samych kroków: **znaleźć równe kąty** (wierzchołkowe, odpowiadające, naprzemianległe) i **policzyć brakujący kąt** z sumy kątów w trójkącie. Kto robi to sprawnie, ma „wejście” w każde zadanie z geometrii, a w dowodach (VIII.11) to podstawowe argumenty.

**Wymagania.** Podstawa programowa zakłada tę wiedzę ze szkoły podstawowej i stosuje ją w VIII.2 (rodzaje trójkątów), VIII.5 (kąty w okręgu), VIII.11 (dowody). W informatorze CKE jest np. dowód, w którym trzeba zauważyć równe kąty naprzemianległe w prostokącie.

---

## Część 1. Teoria

### 1.1. Rodzaje kątów

:::teoria
| Kąt | Miara |
|---|---|
| ostry | `0° < α < 90°` |
| prosty | `α = 90°` |
| rozwarty | `90° < α < 180°` |
| półpełny | `180°` |
| pełny | `360°` |
:::

### 1.2. Kąty przy przecinających się prostych

:::teoria
Gdy dwie proste się przecinają, powstają cztery kąty:
- **kąty wierzchołkowe** (naprzeciw siebie) są **równe**;
- **kąty przyległe** (obok siebie, ze wspólnym ramieniem) dają razem **`180°`**.

**Dlaczego wierzchołkowe są równe:** każdy z nich dopełnia ten sam kąt przyległy do `180°`: `α + β = 180°` i `γ + β = 180°`, więc `α = γ`.
:::

### 1.3. Proste równoległe przecięte trzecią prostą

:::teoria
Gdy dwie **równoległe** proste przetnie trzecia prosta (sieczna), powstaje osiem kątów, z których są tylko **dwie różne miary** (sumujące się do `180°`):
- **kąty odpowiadające** (w tym samym położeniu przy obu prostych) są **równe**;
- **kąty naprzemianległe** (po przeciwnych stronach siecznej, między prostymi) są **równe**;
- **kąty jednostronne** (po tej samej stronie siecznej, między prostymi) dają razem **`180°`**.

Działa to także odwrotnie: jeśli kąty odpowiadające (lub naprzemianległe) są równe, to proste są równoległe. To ważny argument w dowodach.
:::

:::sztuczka
Przy prostych równoległych **każde dwa kąty są albo równe, albo dają `180°`**. Jeśli na rysunku jeden kąt jest ostry, a drugi rozwarty, to sumują się do `180°`; jeśli oba ostre (lub oba rozwarte), są równe.
:::

### 1.4. Suma kątów w trójkącie i kąt zewnętrzny

:::wzor
```wzor
α + β + γ = 180°
```
:::

:::teoria
**Skąd.** Przez wierzchołek trójkąta poprowadź prostą równoległą do przeciwległego boku. Przy tym wierzchołku powstają trzy kąty, które razem tworzą kąt półpełny (`180°`), a dwa skrajne są **naprzemianległe** z kątami trójkąta przy podstawie. Stąd suma kątów trójkąta to `180°`.

**Kąt zewnętrzny** trójkąta (przyległy do kąta wewnętrznego) jest równy **sumie dwóch pozostałych kątów wewnętrznych**: `δ = α + β`, bo `δ = 180° − γ = α + β`.

**Inne wielokąty:** suma kątów `n`-kąta to `(n − 2) · 180°` (dzielimy go na `n − 2` trójkątów), np. czworokąt `360°`, pięciokąt `540°` ([[mat-08-04]]).
:::

### 1.5. Proste prostopadłe, odległość, symetralna, dwusieczna

:::teoria
- **Proste prostopadłe** przecinają się pod kątem `90°`.
- **Odległość punktu od prostej** to długość odcinka **prostopadłego** z punktu do prostej (najkrótszego).
- **Symetralna odcinka**: prosta prostopadła do odcinka przechodząca przez jego środek; każdy jej punkt jest **równo oddalony od końców odcinka**.
- **Dwusieczna kąta**: półprosta dzieląca kąt na dwie równe części; każdy jej punkt jest **równo oddalony od ramion kąta**.

Symetralne i dwusieczne wyznaczają środki okręgów opisanego i wpisanego w trójkąt ([[mat-08-08]]).
:::

:::pulapka
W trójkącie **równoramiennym** kąty przy podstawie są równe. Gdy znasz kąt przy wierzchołku `γ`, kąty przy podstawie to `(180° − γ) / 2`, a nie `180° − γ`.
:::

---

## Część 2. Przykłady rozwiązane krok po kroku

:::przyklad{id=mat-08-01-p01 tytul="Kąty przy równoległych"}
Proste `k` i `l` są równoległe, a sieczna tworzy z prostą `k` kąt `65°`. Jakie miary mają pozostałe kąty?

Przy obu prostych są tylko dwie miary: `65°` (kąty wierzchołkowe, odpowiadające, naprzemianległe) i `180° − 65° = 115°` (przyległe i jednostronne).
:::

:::przyklad{id=mat-08-01-p02 tytul="Trójkąt równoramienny"}
W trójkącie równoramiennym kąt przy wierzchołku ma `40°`. Oblicz kąty przy podstawie i kąt zewnętrzny przy podstawie.

1. Kąty przy podstawie: `(180° − 40°) / 2 = 70°`.
2. Kąt zewnętrzny przy podstawie: `180° − 70° = 110°` (sprawdzenie: `40° + 70° = 110°`).
:::

:::przyklad{id=mat-08-01-p03 tytul="Kąty w równaniu"}
Kąty trójkąta mają miary `x`, `2x` i `3x`. Oblicz je.

`x + 2x + 3x = 180°`, więc `x = 30°`. Kąty: `30°`, `60°`, `90°` (trójkąt prostokątny).
:::

:::przyklad{id=mat-08-01-p04 tytul="Równe kąty w prostokącie (jak w informatorze)"}
W prostokącie `ABCD` przekątna `BD` tworzy z bokiem `AD` kąt `α`. Wykaż, że kąt `CBD` też ma miarę `α`.

Boki `AD` i `BC` są równoległe, a `BD` jest sieczną. Kąty `ADB` i `CBD` są **naprzemianległe**, więc równe: `|∡CBD| = α`.
:::

---

## Część 3. Zadania w stylu CKE

::::zadanie{id=mat-08-01-z01 typ=abcd pkt=1 trudnosc=1}
Kąty trójkąta mają miary `50°` i `75°`. Trzeci kąt ma miarę

A. `45°`  B. `55°`  C. `65°`  D. `125°`

:::rozwiazanie
`180° − 50° − 75° = 55°`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-01-z02 typ=abcd pkt=1 trudnosc=1}
Kąt zewnętrzny trójkąta przy wierzchołku `C` ma `130°`, a kąt wewnętrzny przy `A` ma `50°`. Kąt wewnętrzny przy `B` ma miarę

A. `50°`  B. `80°`  C. `130°`  D. `100°`

:::rozwiazanie
Kąt zewnętrzny = suma dwóch pozostałych wewnętrznych: `130° = 50° + β`, `β = 80°`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-01-z03 typ=abcd pkt=1 trudnosc=2}
Suma kątów wewnętrznych sześciokąta jest równa

A. `540°`  B. `720°`  C. `900°`  D. `1080°`

:::rozwiazanie
`(6 − 2) · 180° = 720°`.
:::
:::odpowiedz{poprawna=B}
:::
::::

::::zadanie{id=mat-08-01-z04 typ=pf pkt=1 trudnosc=2}
Proste `k` i `l` są równoległe i przecina je prosta `m`. Oceń prawdziwość zdań.

1. Kąty naprzemianległe są równe.
2. Kąty jednostronne są równe.

:::rozwiazanie
1. P. 2. F – kąty jednostronne dają razem `180°` (są równe tylko, gdy oba mają `90°`).
:::
:::odpowiedz{poprawna="P, F"}
:::
::::

::::zadanie{id=mat-08-01-z05 typ=otwarte pkt=2 trudnosc=3}
W trójkącie `ABC` dwusieczne kątów przy wierzchołkach `A` i `B` przecinają się w punkcie `S`. Wykaż, że jeśli `|∡ACB| = 60°`, to `|∡ASB| = 120°`.

:::rozwiazanie
`α + β = 180° − 60° = 120°`. W trójkącie `ABS` kąty przy `A` i `B` mają `α / 2` i `β / 2`, razem `60°`. Zatem `|∡ASB| = 180° − 60° = 120°`.
:::
:::schemat
1 pkt – zapisanie `α + β = 120°` i kątów `α / 2`, `β / 2` w trójkącie `ABS`.
2 pkt – pełne uzasadnienie `|∡ASB| = 120°`.
:::
:::odpowiedz{poprawna="∡ASB = 180° − (α + β) / 2 = 120°"}
:::
::::

---

## Część 4. Powtórka (fiszki)

| Przód | Tył |
|---|---|
| Kąty wierzchołkowe | równe |
| Kąty przyległe | suma `180°` |
| Kąty odpowiadające (przy równoległych) | równe |
| Kąty naprzemianległe (przy równoległych) | równe |
| Kąty jednostronne (przy równoległych) | suma `180°` |
| Suma kątów trójkąta | `180°` |
| Kąt zewnętrzny trójkąta | suma dwóch niesąsiednich kątów wewnętrznych |
| Suma kątów `n`-kąta | `(n − 2) · 180°` |
| Punkt symetralnej odcinka | równo oddalony od końców odcinka |
| Punkt dwusiecznej kąta | równo oddalony od ramion |
