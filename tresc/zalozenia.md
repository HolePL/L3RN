---
id: zalozenia
data: 2026-12-14
wersja: 0.3
---

# Założenia, weryfikacja i otwarte sprawy

## Decyzje Kamila (14.12.2026)

- Informator CKE na obecne lata jest taki sam jak na 2024 r. (Kamil, 14.12). Kurs opiera się na informatorach od 2024/2025 i na liście pytań jawnych z komunikatu CKE (2025); nie czekamy na nowe pliki CKE. Zgodność z 2024 r. pochodzi od Kamila, nie z mojej weryfikacji.

- Format Markdown + YAML zostaje.
- Polski: układ epokami + dział „Warsztat maturalny” + lektury dodatkowe przy każdej epoce.
- Angielski: wybór układu zostawiony mnie. Wybrałem moduły łączące obszar słownictwa z jednym zagadnieniem gramatycznym oraz osobną ścieżkę typów zadań egzaminacyjnych. Powód: na maturze gramatyka i słownictwo występują razem w tych samych zadaniach, a jeden moduł na sesję jest prostszy do zaplanowania.
- Kolejność w module: teoria z wizualizacjami → przykłady → zadania (Kamil, 14.12).
- Wzory w aplikacji mają wyglądać jak w karcie wzorów, z kreską ułamkową; w plikach zostają czytelne dla człowieka, a zamianę robi narzedzia/wzory.mjs.
- Wyjaśnienia mają być dokładniejsze: każdy wzór z „dlaczego” i przykładem liczbowym, każde rozwiązanie z pełnymi rachunkami i sprawdzeniem.

## Co sprawdziłem w informatorach CKE i co z tego wynikło

Źródła: informator CKE z matematyki (poziom podstawowy) od roku szkolnego 2024/2025 oraz informator CKE z języka polskiego od 2024/2025, oba oparte na podstawie programowej po zmianie z 2024 r. (Dz.U. 2024 poz. 1019). Strona cke.gov.pl jest zablokowana w moim środowisku, więc korzystałem z kopii tych samych plików (bip.cke.gov.pl i kopia informatora z matematyki).

**Matematyka (zmiany w spisie treści):**
- Usunięte (nie ma ich w wymaganiach od 2025): odchylenie standardowe, równania i nierówności z wartością bezwzględną jako osobny dział, symetrie wykresów y = −f(x) i y = f(−x), błąd przybliżenia.
- Twierdzenie sinusów: jest w karcie wzorów, ale w wymaganiach podstawowych jest tylko twierdzenie cosinusów.
- Dodane: wycinek koła i długość łuku, punkty szczególne trójkąta, wielokąty foremne, proste w przestrzeni i bryły podobne, ciągi rekurencyjne, funkcja logarytmiczna w zastosowaniach.
- Moduły mają teraz numery wymagań CKE (np. V.8).
- Funkcja kwadratowa: wzór na wierzchołek i Δ są w karcie wzorów (informator tak odsyła). Wzory Viète’a są w karcie, choć nie ma ich wprost w wymaganiach.

**Polski:**
- Lista 28 lektur obowiązkowych potwierdzona. Biblia: Księga Rodzaju, Hioba, Koheleta, Psalmów, Apokalipsa (bez Pieśni nad Pieśniami, poprawione).
- Ważna poprawka: Kochanowski **jest** na egzaminie, ale jako wiersze z podstawy w teście historycznoliterackim (Pieśń IX ks. I, Pieśń V ks. II, Treny IX, X, XI), razem z Bogurodzicą, Hymnem do miłości ojczyzny, Odą do młodości i Testamentem moim Słowackiego. Fragment zawsze jest podany w arkuszu.
- Lektury ze szkoły podstawowej w teście: bajki Krasickiego, Dziady cz. II, Pan Tadeusz (księgi I, II, IV, X, XI, XII), Zemsta, Balladyna. Dodane jako moduł pol-00-12.
- 16 lektur z podstawy 2018 (m.in. Odprawa posłów greckich, Konrad Wallenrod, Gloria victis, Madame) wolno użyć w wypracowaniu do 2028. Dodane przy epokach.
- Egzamin ustny: do 15 min przygotowania, do 10 min wypowiedzi, ok. 5 min rozmowy, 30 pkt, próg 9 pkt.
- Pytania jawne: plik od Kamila to oficjalny komunikat CKE, ale na **2025 r.** (67 zadań), a matura 2027 korzysta z listy na 2026–2028 (76 zadań). Dla antyku zadania 1–7 i 9 brzmią tak samo; zadanie 8 („Antygona”) na 2025 r. to „Konflikt racji moralnych”, a według serwisów na 2026–2028 „Prawa boskie a prawa ludzkie”. Komunikat potwierdza pełny wzór polecenia: „[zagadnienie]. Omów zagadnienie na podstawie [lektury]. W swojej odpowiedzi uwzględnij również wybrany kontekst.”

**Angielski (z opracowań wydawnictw i serwisów, nie z samego informatora):**
- Poziom podstawowy B1/B1+, 120 min, 60 pkt, e-mail lub wpis 100–150 wyrazów (12 pkt). Rozszerzony B2/B2+, 150 min, 60 pkt, 200–250 wyrazów.
- Okresy warunkowe 0–III i *wish* to poziom podstawowy; okresy mieszane i inwersja tylko rozszerzony. Poprawione w module.

## Nadal do potwierdzenia

- ~~Komunikat na 2026–2028 i informator z angielskiego~~: zamknięte decyzją Kamila (informator bez zmian od 2024). Angielski: struktura egzaminu i kryteria wypowiedzi pisemnej z przykładowych zadań i zasad oceniania CKE (formuła 2023).
- Mediana w wymaganiach z matematyki (w informatorze wymaganie XII.2 jest skrócone).
- Tematy wypracowań z maja 2026 (z relacji prasowych w dniu egzaminu).
- Mity w części I *Mitologii* (Arachne, Alkestis, Filemon i Baucis) i cytaty z lektur – z wydaniem szkolnym.
- Jakie tłumaczenia lektur są w szkole (np. Antygona: Morawski czy Chmielewski).
