import json, sys

W = "wzorcowy"
S = "planowany"

def m(id, tytul, wiz=None, status=S, uwagi=None, **kw):
    d = {"id": id, "tytul": tytul, "status": status}
    if wiz: d["wizualizacja"] = wiz
    if uwagi: d["uwagi"] = uwagi
    d.update(kw)
    return d

mat = {
 "id": "mat", "przedmiot": "Matematyka", "poziom": "podstawowy",
 "egzamin": "5 maja 2027, 180 min, 50 pkt (25 zamknięte + 25 otwarte), 27–39 zadań, próg 30%, karta wzorów CKE i prosty kalkulator",
 "dzialy": [
  {"id": "mat-01", "tytul": "Liczby rzeczywiste", "moduly": [
    m("mat-01-01", "Zbiory liczbowe i przedziały", wiz="Oś liczbowa: przeciągane końce przedziału, suma i część wspólna dwóch przedziałów zmieniają się na żywo"),
    m("mat-01-02", "Podzielność i reszty z dzielenia, proste dowody (I.2)"),
    m("mat-01-03", "Potęgi i pierwiastki, także stopnia nieparzystego z liczb ujemnych (I.3–I.5)", wiz="Wykres y = aˣ dla kilku podstaw: monotoniczność potęgowania dla a > 1 i 0 < a < 1"),
    m("mat-01-04", "Logarytmy: związek z potęgą, logarytm iloczynu, ilorazu i potęgi (I.9)"),
    m("mat-01-05", "Procenty, procent składany, lokaty i kredyty (I.8)"),
    m("mat-01-06", "Wartość bezwzględna i odległość na osi", wiz="Odległość |x − a| jako odcinek na osi; zbiór rozwiązań |x − a| < r podświetla się przy zmianie a i r"),
  ]},
  {"id": "mat-02", "tytul": "Wyrażenia algebraiczne", "moduly": [
    m("mat-02-01", "Wzory skróconego mnożenia: (a + b)², (a − b)², a² − b² (II.1)", wiz="Kwadrat (a + b)² rozcięty na cztery prostokąty: pokazuje, skąd bierze się 2ab"),
    m("mat-02-02", "Działania na wielomianach, wyłączanie przed nawias (II.2–II.3)"),
    m("mat-02-03", "Mnożenie i dzielenie wyrażeń wymiernych (II.4)"),
    m("mat-02-04", "Przekształcanie wzorów"),
  ]},
  {"id": "mat-03", "tytul": "Równania i nierówności", "moduly": [
    m("mat-03-01", "Równania i nierówności liniowe, także sprzeczne i tożsamościowe (III.1–III.3)"),
    m("mat-03-02", "Równania kwadratowe"),
    m("mat-03-03", "Nierówności kwadratowe", wiz="Parabola z zaznaczonymi miejscami zerowymi: część wykresu nad i pod osią podświetla zbiór rozwiązań"),
    m("mat-03-04", "Równania wielomianowe w postaci iloczynowej"),
    m("mat-03-05", "Proste równania wymierne: przekształcanie do równania liniowego lub kwadratowego (III.1)"),
  ]},
  {"id": "mat-04", "tytul": "Układy równań", "moduly": [
    m("mat-04-01", "Układy równań liniowych: metody rozwiązywania"),
    m("mat-04-02", "Interpretacja graficzna układu", wiz="Dwie proste z suwakami współczynników: jeden punkt wspólny, brak (równoległe) lub nieskończenie wiele (pokrywają się)"),
    m("mat-04-03", "Zadania tekstowe prowadzące do układów"),
  ]},
  {"id": "mat-05", "tytul": "Funkcje", "moduly": [
    m("mat-05-01", "Pojęcie funkcji, dziedzina, zbiór wartości, odczytywanie z wykresu"),
    m("mat-05-02", "Przesunięcia wykresów: y = f(x − a), y = f(x) + b (V.12)", wiz="Wykres dowolnej funkcji z suwakami wektora przesunięcia; pod spodem zmienia się wzór"),
    m("mat-05-03", "Funkcja liniowa: współczynniki, wyznaczanie wzoru (V.5–V.6)", wiz="Prosta y = ax + b z suwakami a i b: a obraca prostą, b przesuwa ją w pionie"),
    m("mat-05-04", "Funkcja kwadratowa", status=W, plik="matematyka/moduly/mat-05-04-funkcja-kwadratowa.md", wiz="Parabola z suwakami a, b, c oraz a, p, q (postać kanoniczna); znak Δ i liczba miejsc zerowych na żywo"),
    m("mat-05-05", "Proporcjonalność odwrotna, funkcja y = a/x (V.13)", wiz="Hiperbola z suwakiem a: zmiana ćwiartek dla a < 0"),
    m("mat-05-06", "Funkcja wykładnicza i logarytmiczna w zastosowaniach (V.14)", wiz="y = aˣ z suwakiem podstawy: wzrost dla a > 1, spadek dla 0 < a < 1, wspólny punkt (0, 1)"),
    m("mat-05-07", "Funkcje w zastosowaniach (modele z życia)"),
  ]},
  {"id": "mat-06", "tytul": "Ciągi", "moduly": [
    m("mat-06-01", "Ciągi: wzór ogólny, wzór rekurencyjny, monotoniczność (VI.1–VI.3)"),
    m("mat-06-02", "Ciąg arytmetyczny"),
    m("mat-06-03", "Ciąg geometryczny"),
    m("mat-06-04", "Ciągi w zadaniach praktycznych (VI.7)", wiz="Słupki kolejnych wyrazów: przyrost stały (arytmetyczny) obok przyrostu procentowego (geometryczny)"),
  ]},
  {"id": "mat-07", "tytul": "Trygonometria", "moduly": [
    m("mat-07-01", "Funkcje trygonometryczne kąta ostrego"),
    m("mat-07-02", "Kąty od 0° do 180°, wartości szczególne", wiz="Półokrąg jednostkowy: obracany promień, rzuty na osie pokazują sin i cos, znak cos dla kąta rozwartego"),
    m("mat-07-03", "Tożsamości trygonometryczne"),
    m("mat-07-04", "Twierdzenie cosinusów i pole trójkąta ½·a·b·sin γ (VII.3)", uwagi="Twierdzenie sinusów jest w karcie wzorów, ale wymaga go tylko poziom rozszerzony"),
  ]},
  {"id": "mat-08", "tytul": "Planimetria", "moduly": [
    m("mat-08-01", "Kąty, proste równoległe i prostopadłe"),
    m("mat-08-02", "Trójkąty: Pitagoras, nierówność trójkąta, Tales"),
    m("mat-08-03", "Przystawanie i podobieństwo figur", wiz="Skalowanie trójkąta suwakiem k: boki rosną k razy, pole k² razy"),
    m("mat-08-04", "Wielokąty foremne i czworokąty: kąty i przekątne (VIII.3–VIII.4)"),
    m("mat-08-05", "Okrąg i koło: kąty środkowe i wpisane, styczna", wiz="Przesuwanie wierzchołka kąta wpisanego po okręgu: miara kąta się nie zmienia"),
    m("mat-08-06", "Pola i obwody, wycinek koła i długość łuku (VIII.6)"),
    m("mat-08-08", "Punkty szczególne trójkąta: środki okręgów wpisanego i opisanego, ortocentrum, środek ciężkości (VIII.10)"),
    m("mat-08-07", "Dowody geometryczne"),
  ]},
  {"id": "mat-09", "tytul": "Geometria analityczna", "moduly": [
    m("mat-09-01", "Równanie prostej, proste równoległe i prostopadłe"),
    m("mat-09-02", "Długość i środek odcinka"),
    m("mat-09-03", "Równanie okręgu", wiz="Okrąg z przeciąganym środkiem (a, b) i promieniem r; równanie aktualizuje się na żywo"),
    m("mat-09-04", "Symetrie względem osi i początku układu"),
  ]},
  {"id": "mat-10", "tytul": "Stereometria", "moduly": [
    m("mat-10-01", "Graniastosłupy", wiz="Obracany model 3D z zaznaczaniem przekątnej i kąta między przekątną a podstawą"),
    m("mat-10-02", "Ostrosłupy", wiz="Obracany model 3D: wysokość, wysokość ściany bocznej i kąty, które uczniowie najczęściej mylą"),
    m("mat-10-03", "Bryły obrotowe: walec, stożek, kula", wiz="Obrót prostokąta, trójkąta i półkola wokół osi tworzy bryłę"),
    m("mat-10-04", "Proste w przestrzeni, kąty w bryłach, bryły podobne (X.1–X.4, X.6)"),
  ]},
  {"id": "mat-11", "tytul": "Kombinatoryka", "moduly": [
    m("mat-11-01", "Reguła mnożenia i reguła dodawania", wiz="Drzewko wyborów rozwijane krok po kroku"),
    m("mat-11-02", "Zliczanie: ustawienia i wybory bez powtórzeń"),
  ]},
  {"id": "mat-12", "tytul": "Rachunek prawdopodobieństwa i statystyka", "moduly": [
    m("mat-12-01", "Prawdopodobieństwo klasyczne"),
    m("mat-12-02", "Średnia arytmetyczna i średnia ważona (XII.2)", uwagi="Odchylenia standardowego nie ma w wymaganiach od 2025; mediana do potwierdzenia [Z]"),
  ]},
  {"id": "mat-13", "tytul": "Optymalizacja", "moduly": [
    m("mat-13-01", "Zadania optymalizacyjne z funkcją kwadratową", wiz="Prostokąt o stałym obwodzie z suwakiem boku obok wykresu pola: maksimum w wierzchołku paraboli"),
  ]},
  {"id": "mat-14", "tytul": "Rozumowanie i dowody algebraiczne", "moduly": [
    m("mat-14-01", "Dowody algebraiczne: podzielność, reszty, proste nierówności"),
  ]},
 ]}

lekt = lambda id, tytul, autor=None, **kw: dict(id=id, tytul=tytul, **({"autor": autor} if autor else {}), **kw)

pol = {
 "id": "pol", "przedmiot": "Język polski", "poziom": "podstawowy",
 "egzamin": "Pisemny 4 maja 2027, 240 min, 60 pkt (język w użyciu 10, test historycznoliteracki 15, wypracowanie 35), próg 30%. Ustny: maj 2027, zadanie jawne + niejawne, 30 pkt, lista 76 pytań jawnych na lata 2026–2028",
 "dzialy": [
  {"id": "pol-00", "tytul": "Warsztat maturalny (przed epokami)", "moduly": [
    m("pol-00-01", "Jak wygląda matura z polskiego 2027 i jak ją punktują"),
    m("pol-00-02", "Rodzaje i gatunki literackie"),
    m("pol-00-03", "Środki stylistyczne z przykładami"),
    m("pol-00-04", "Wypracowanie: teza, argument, przykład, kontekst, kompozycja"),
    m("pol-00-05", "Konteksty: jakie są i jak je wpleść"),
    m("pol-00-06", "Język polski w użyciu: czytanie tekstów nieliterackich"),
    m("pol-00-07", "Notatka syntetyzująca (60–90 wyrazów)"),
    m("pol-00-08", "Funkcje języka, perswazja i manipulacja, norma i błędy"),
    m("pol-00-09", "Ortografia 2026: stare i nowe zasady", uwagi="Egzaminatorzy uznają obie wersje w latach 2026–2030"),
    m("pol-00-10", "Matura ustna: jak zbudować 10-minutową wypowiedź"),
    m("pol-00-11", "Oś czasu epok", wiz="Oś czasu epok z lekturami, wydarzeniami historycznymi i nakładaniem się epok; kliknięcie otwiera epokę"),
    m("pol-00-12", "Lektury ze szkoły podstawowej w teście: bajki Krasickiego, Dziady cz. II, Pan Tadeusz (księgi I, II, IV, X, XI, XII), Zemsta, Balladyna"),
  ]},
  {"id": "pol-01", "tytul": "Biblia", "lektury": [
    lekt("lek-biblia", "Biblia", fragmenty="Księga Rodzaju, Księga Hioba, Księga Koheleta, Księga Psalmów, Apokalipsa św. Jana")]},
  {"id": "pol-02", "tytul": "Antyk", "status": W, "plik": "polski/epoki/pol-02-antyk.md", "lektury": [
    lekt("lek-mitologia", "Mitologia, cz. I Grecja", "Jan Parandowski", status=W, plik="polski/lektury/lek-mitologia.md"),
    lekt("lek-iliada", "Iliada (fragmenty)", "Homer", status=W, plik="polski/lektury/lek-iliada.md"),
    lekt("lek-antygona", "Antygona", "Sofokles", status=W, plik="polski/lektury/lek-antygona.md")]},
  {"id": "pol-03", "tytul": "Średniowiecze", "lektury": [
    lekt("lek-lament", "Lament świętokrzyski (fragmenty)"),
    lekt("lek-polikarp", "Rozmowa Mistrza Polikarpa ze Śmiercią (fragmenty)"),
    lekt("lek-roland", "Pieśń o Rolandzie (fragmenty)")],
   "do_odwolan": ["Legenda o św. Aleksym", "Kwiatki św. Franciszka", "Kronika polska Galla Anonima (fragmenty)"]},
  {"id": "pol-04", "tytul": "Renesans", "lektury": [
    lekt("lek-makbet", "Makbet", "William Szekspir")],
   "do_odwolan": ["Romeo i Julia (Szekspir)", "Jan Kochanowski: pieśni, treny, fraszki [Z: brak na liście lektur obowiązkowych 2027, do potwierdzenia]"]},
  {"id": "pol-05", "tytul": "Barok", "lektury": [
    lekt("lek-skapiec", "Skąpiec", "Molier")],
   "uwagi": "Skąpiec (1668) to klasycyzm francuski w czasach baroku; w szkole omawiany przy baroku lub oświeceniu [Z]"},
  {"id": "pol-06", "tytul": "Oświecenie", "lektury": [
    lekt("lek-satyra", "Wybrana satyra", "Ignacy Krasicki")]},
  {"id": "pol-07", "tytul": "Romantyzm", "lektury": [
    lekt("lek-ballady", "Ballady i romanse, w tym Romantyczność", "Adam Mickiewicz"),
    lekt("lek-dziady3", "Dziady cz. III", "Adam Mickiewicz")],
   "do_odwolan": ["Dziady cz. II, Pan Tadeusz, Balladyna (lista ze szkoły podstawowej)", "Konrad Wallenrod (podstawa 2018)"]},
  {"id": "pol-08", "tytul": "Pozytywizm", "lektury": [
    lekt("lek-lalka", "Lalka", "Bolesław Prus"),
    lekt("lek-potop", "Potop (fragmenty)", "Henryk Sienkiewicz"),
    lekt("lek-zbrodnia", "Zbrodnia i kara", "Fiodor Dostojewski")],
   "do_odwolan": ["Gloria victis (Orzeszkowa)"]},
  {"id": "pol-09", "tytul": "Młoda Polska", "lektury": [
    lekt("lek-wesele", "Wesele", "Stanisław Wyspiański"),
    lekt("lek-chlopi", "Chłopi (fragmenty)", "Władysław Stanisław Reymont")],
   "do_odwolan": ["Ludzie bezdomni (Żeromski)"]},
  {"id": "pol-10", "tytul": "Dwudziestolecie międzywojenne", "lektury": [
    lekt("lek-przedwiosnie", "Przedwiośnie", "Stefan Żeromski"),
    lekt("lek-ferdydurke", "Ferdydurke (fragmenty)", "Witold Gombrowicz")]},
  {"id": "pol-11", "tytul": "Literatura wojny i okupacji", "lektury": [
    lekt("lek-borowski", "Proszę państwa do gazu", "Tadeusz Borowski"),
    lekt("lek-inny-swiat", "Inny świat (fragmenty)", "Gustaw Herling-Grudziński"),
    lekt("lek-krall", "Zdążyć przed Panem Bogiem", "Hanna Krall")]},
  {"id": "pol-12", "tytul": "Literatura powojenna (po 1945)", "lektury": [
    lekt("lek-dzuma", "Dżuma", "Albert Camus"),
    lekt("lek-1984", "Rok 1984", "George Orwell"),
    lekt("lek-tango", "Tango", "Sławomir Mrożek"),
    lekt("lek-edek", "Górą „Edek”", "Marek Nowakowski"),
    lekt("lek-tokarczuk", "Profesor Andrews w Warszawie", "Olga Tokarczuk"),
    lekt("lek-kapuscinski", "Podróże z Herodotem (fragmenty)", "Ryszard Kapuściński")]},
  {"id": "pol-13", "tytul": "Literatura po 1989", "lektury": [
    lekt("lek-miejsce", "Miejsce", "Andrzej Stasiuk")]},
 ],
 "w_kazdej_epoce": ["Charakter epoki: ramy czasowe, filozofia, światopogląd, sztuka", "Najważniejsi twórcy i pojęcia", "Lektury: streszczenie, opracowanie, postacie, motywy, konteksty, cytaty", "Pytania jawne z matury ustnej z planem wypowiedzi", "Tematy wypracowań z poprzednich lat pasujące do epoki", "Teksty spoza listy, które mogą pojawić się w teście (poezja, fragmenty)"],
 "w_kazdej_lekturze": ["Metryczka", "Streszczenie szczegółowe", "Plan wydarzeń", "Opracowanie (problematyka, interpretacja)", "Postacie", "Motywy z odnośnikami", "Konteksty", "Cytaty", "Pytania jawne", "Fiszki"],
}

EXTRA = {
 "pol-02": {"warto_znac": ["Sofokles, Król Edyp", "Horacy, wybrane pieśni (carpe diem, Exegi monumentum)", "Platon, mit jaskini (z Państwa)"]},
 "pol-03": {"wiersze_w_tescie": ["Bogurodzica"],
            "z_podstawy_2018": ["Legenda o św. Aleksym (fragmenty)", "Kwiatki świętego Franciszka z Asyżu (fragmenty)", "Gall Anonim, Kronika polska (fragmenty)"],
            "warto_znac": ["Dante, Boska komedia (fragmenty Piekła)"]},
 "pol-04": {"wiersze_w_tescie": ["Jan Kochanowski, Pieśń IX ks. I", "Jan Kochanowski, Pieśń V ks. II", "Jan Kochanowski, Treny IX, X, XI"],
            "z_podstawy_2018": ["Jan Kochanowski, Odprawa posłów greckich", "William Szekspir, Romeo i Julia", "Piotr Skarga, Kazania sejmowe (fragmenty)"],
            "warto_znac": ["Jan Kochanowski, Treny (cały cykl) i wybrane fraszki"]},
 "pol-05": {"z_podstawy_2018": ["Jan Chryzostom Pasek, Pamiętniki (fragmenty)"],
            "warto_znac": ["Mikołaj Sęp Szarzyński, wybrane sonety", "Jan Andrzej Morsztyn, wybrane wiersze"]},
 "pol-06": {"wiersze_w_tescie": ["Ignacy Krasicki, Hymn do miłości ojczyzny"],
            "warto_znac": ["Julian Ursyn Niemcewicz, Powrót posła"]},
 "pol-07": {"wiersze_w_tescie": ["Adam Mickiewicz, Oda do młodości", "Juliusz Słowacki, Testament mój"],
            "z_podstawy_2018": ["Adam Mickiewicz, Konrad Wallenrod", "Adam Mickiewicz, Pan Tadeusz (lista ze szkoły podstawowej)"],
            "warto_znac": ["Juliusz Słowacki, Kordian", "Adam Mickiewicz, Sonety krymskie"]},
 "pol-08": {"z_podstawy_2018": ["Bolesław Prus, Z legend dawnego Egiptu", "Eliza Orzeszkowa, Gloria victis"],
            "warto_znac": ["Eliza Orzeszkowa, Nad Niemnem", "Bolesław Prus, Kamizelka"]},
 "pol-09": {"z_podstawy_2018": ["Stefan Żeromski, Rozdzióbią nas kruki, wrony…"],
            "warto_znac": ["Stefan Żeromski, Ludzie bezdomni", "Kazimierz Przerwa-Tetmajer i Jan Kasprowicz, wybrane wiersze"]},
 "pol-10": {"warto_znac": ["Michaił Bułhakow, Mistrz i Małgorzata", "Franz Kafka, Proces", "Bruno Schulz, Sklepy cynamonowe"]},
 "pol-11": {"z_podstawy_2018": ["Tadeusz Borowski, Ludzie, którzy szli", "Józef Mackiewicz, Droga donikąd (fragmenty)"],
            "warto_znac": ["Zofia Nałkowska, Medaliony", "Krzysztof Kamil Baczyński, wybrane wiersze", "Czesław Miłosz, Campo di Fiori"]},
 "pol-12": {"z_podstawy_2018": ["Marek Nowakowski, Raport o stanie wojennym (wybrane opowiadanie)"],
            "warto_znac": ["Zbigniew Herbert, Przesłanie Pana Cogito, Potęga smaku", "Wisława Szymborska, wybrane wiersze", "Tadeusz Różewicz, Ocalony", "Aldous Huxley, Nowy wspaniały świat"]},
 "pol-13": {"z_podstawy_2018": ["Antoni Libera, Madame", "Jacek Dukaj, Katedra"],
            "warto_znac": ["Olga Tokarczuk, Prawiek i inne czasy", "Wiesław Myśliwski, Traktat o łuskaniu fasoli"]},
}
for d in pol["dzialy"]:
    d.pop("do_odwolan", None)
    d.update(EXTRA.get(d["id"], {}))
pol["objasnienie_dodatkowych"] = {
 "wiersze_w_tescie": "Wiersze wymienione w podstawie: test może sprawdzać ich znajomość, fragment zawsze jest w arkuszu (informator CKE, rozdz. 3.1)",
 "z_podstawy_2018": "Lektury obowiązkowe z podstawy 2018, które wolno wykorzystać jako lekturę obowiązkową w wypracowaniu do 2028 r. (informator CKE, rozdz. 2.1)",
 "warto_znac": "Dodatkowe, spoza wymagań: dobre jako drugi utwór lub kontekst w wypracowaniu (wybór redakcji, krótka karta)"}

ang = {
 "id": "ang", "przedmiot": "Język angielski", "poziom": "podstawowy i rozszerzony",
 "egzamin": "PP: 6 maja 2027, 120 min, 60 pkt (słuchanie 15, czytanie 20, środki językowe 13, e-mail/wpis 100–150 słów 12). PR: 7 maja 2027, 150 min, 60 pkt (słuchanie 15, czytanie 18, środki językowe 14, list formalny/rozprawka/artykuł 200–250 słów 13)",
 "uklad": "Każdy moduł łączy jeden obszar słownictwa z podstawy z jednym zagadnieniem gramatycznym, a osobna ścieżka uczy typów zadań egzaminacyjnych. Treści tylko na rozszerzenie są oznaczone PR. Poziom podstawowy: B1/B1+, rozszerzony: B2/B2+",
 "dzialy": [
  {"id": "ang-A", "tytul": "Moduły tematyczne (słownictwo + gramatyka)", "moduly": [
    m("ang-01", "Człowiek + czasy teraźniejsze (Present Simple, Continuous, stative verbs)"),
    m("ang-02", "Miejsce zamieszkania + czasy przeszłe (Past Simple, Continuous, used to, would)"),
    m("ang-03", "Edukacja + Present Perfect Simple i Continuous"),
    m("ang-04", "Praca + okresy warunkowe 0–III i wishes (PR: okresy mieszane, inwersja)", status=W, plik="angielski/moduly/ang-04-praca-conditionals.md", slownictwo="angielski/moduly/ang-04-slownictwo.json"),
    m("ang-05", "Życie prywatne + Past Perfect i narracja"),
    m("ang-06", "Żywienie + przedimki i rzeczowniki policzalne/niepoliczalne"),
    m("ang-07", "Zakupy i usługi + stopniowanie przymiotników, porównania"),
    m("ang-08", "Podróżowanie i turystyka + formy przyszłe (will, going to, Present Continuous, Future Continuous/Perfect)"),
    m("ang-09", "Kultura + strona bierna (passive, have something done)"),
    m("ang-10", "Sport + czasowniki modalne (teraźniejszość i przeszłość)"),
    m("ang-11", "Zdrowie + bezokolicznik i gerund (verb patterns)"),
    m("ang-12", "Nauka i technika + mowa zależna (reported speech)"),
    m("ang-13", "Świat przyrody + zdania względne (relative clauses)"),
    m("ang-14", "Państwo i społeczeństwo + inwersja, konstrukcje emfatyczne (PR), question tags"),
  ]},
  {"id": "ang-B", "tytul": "Umiejętności egzaminacyjne", "moduly": [
    m("ang-B1", "Rozumienie ze słuchu: typy zadań i strategie"),
    m("ang-B2", "Rozumienie tekstów pisanych: typy zadań i strategie"),
    m("ang-B3", "Środki językowe: luki, słowotwórstwo, transformacje, tłumaczenie fragmentów"),
    m("ang-B4", "Słowotwórstwo: przedrostki i przyrostki (PR)"),
    m("ang-B5", "E-mail / wpis na blogu lub forum (PP, 100–150 słów)"),
    m("ang-B6", "List formalny, rozprawka, artykuł publicystyczny (PR, 200–250 słów)"),
    m("ang-B7", "Matura ustna: rozmowa z odgrywaniem roli, opis ilustracji, wypowiedź na podstawie materiału"),
    m("ang-B8", "Phrasal verbs i kolokacje najczęstsze na maturze"),
  ]},
 ]}

def ids_of(p):
    r=[]
    for d in p["dzialy"]:
        r += [x["id"] for x in d.get("moduly",[])]
        if p is pol and d["id"]!="pol-00":
            if d.get("plik") or d["id"] not in ("pol-01",): r.append(d["id"])
            r += [x["id"] for x in d.get("lektury",[])]
    return r
M = ids_of(mat)
mat_order = [i for i in M if i.startswith(("mat-01","mat-02"))] + ["mat-03-01"] + [i for i in M if i.startswith("mat-04")] \
  + ["mat-05-01","mat-05-02","mat-05-03","mat-03-02","mat-05-04","mat-03-03","mat-13-01","mat-03-04","mat-03-05","mat-05-05","mat-05-06","mat-05-07"] \
  + [i for i in M if i.startswith(("mat-06","mat-07","mat-08","mat-09","mat-10","mat-11","mat-12","mat-14"))]
assert sorted(mat_order)==sorted(M), set(M)^set(mat_order)
mat["sciezka"] = mat_order

ep = {d["id"]: ([d["id"]] if d["id"]!="pol-01" else []) + [x["id"] for x in d.get("lektury",[])] for d in pol["dzialy"] if d["id"]!="pol-00"}
w = lambda n: f"pol-00-{n:02d}"
pol_order = [w(1), w(11), w(2), w(3), w(4), w(5)] + ep["pol-01"] + ep["pol-02"] + [w(10), w(6), w(7)] + ep["pol-03"] + ep["pol-04"] + [w(8)] \
  + ep["pol-05"] + ep["pol-06"] + [w(9)] + ep["pol-07"] + [w(12)] + sum((ep[k] for k in ["pol-08","pol-09","pol-10","pol-11","pol-12","pol-13"]), [])
allpol = [x["id"] for x in pol["dzialy"][0]["moduly"]] + sum(ep.values(), [])
assert sorted(pol_order)==sorted(allpol), set(pol_order)^set(allpol)
pol["sciezka"] = pol_order

ang_order = ["ang-01","ang-B5","ang-02","ang-B1","ang-03","ang-B2","ang-04","ang-B3","ang-05","ang-06","ang-B4","ang-07","ang-B7","ang-08","ang-B8","ang-09","ang-10","ang-11","ang-12","ang-B6","ang-13","ang-14"]
assert sorted(ang_order)==sorted(ids_of(ang))
ang["sciezka"] = ang_order

# statusy i ścieżki plików z frontmattera gotowych modułów
import os, re, glob
base = sys.argv[1]
found = {}
for f in glob.glob(base + "/**/*.md", recursive=True):
    rel = os.path.relpath(f, base)
    if rel.startswith("podglad") or "/" not in rel: continue
    head = open(f).read().split("---")[1] if open(f).read().startswith("---") else ""
    mid = re.search(r"^id:\s*(\S+)", head, re.M); mst = re.search(r"^status:\s*(\S+)", head, re.M)
    if mid: found[mid.group(1)] = (rel, mst.group(1) if mst else S)
def upd(x):
    if x["id"] in found:
        rel, st = found[x["id"]]
        x["plik"] = rel; x["status"] = st
        sl = rel.replace(".md", "")
        for j in glob.glob(os.path.join(base, os.path.dirname(rel), x["id"] + "-slownictwo.json")):
            x["slownictwo"] = os.path.relpath(j, base)
for pp in [mat, pol, ang]:
    for d in pp["dzialy"]:
        upd(d)
        for x in d.get("moduly", []) + d.get("lektury", []): upd(x)
out = {"wersja": "0.4", "data": "2026-12-14", "cel": "matura 2027, formuła 2023",
       "sciezka_opis": "Każdy przedmiot ma jedną kolejność nauki (pole sciezka). Ekran główny pokazuje pierwszy nieukończony element ścieżki każdego przedmiotu. Powtórki i fiszki działają osobno i obejmują tylko to, co uczeń już przerobił.",
       "legenda_status": {"wzorcowy": "gotowy wzór do akceptacji", "gotowy": "pełna treść gotowa do aplikacji", "planowany": "jest w spisie, treść do napisania"},
       "przedmioty": [mat, pol, ang]}
json.dump(out, open(base + "/spis-tresci.json", "w"), ensure_ascii=False, indent=2)

L = ["# Spis treści bazy wiedzy L3RN", "", "Wersja 0.4, 14 grudnia 2026, sprawdzona z informatorami CKE od 2024/2025. Cel: matura 2027 (formuła 2023). ★ = moduł wzorcowy, ✓ = moduł gotowy. 🎞 = zaplanowana wizualizacja (opis obok).", ""]
for p in out["przedmioty"]:
    L += [f"## {p['przedmiot']} ({p['poziom']})", "", f"_Egzamin: {p['egzamin']}_", ""]
    if p.get("uklad"): L += [f"Układ: {p['uklad']}", ""]
    for d in p["dzialy"]:
        star = {W: " ★", "gotowy": " ✓"}.get(d.get("status"), "")
        L.append(f"### {d['id']} {d['tytul']}{star}")
        for mm in d.get("moduly", []):
            s = {W: " ★", "gotowy": " ✓"}.get(mm["status"], "")
            L.append(f"- `{mm['id']}` {mm['tytul']}{s}")
            if mm.get("wizualizacja"): L.append(f"  - 🎞 {mm['wizualizacja']}")
            if mm.get("uwagi"): L.append(f"  - {mm['uwagi']}")
        for l in d.get("lektury", []):
            s = {W: " ★", "gotowy": " ✓"}.get(l.get("status"), "")
            a = f"{l['autor']}, " if l.get("autor") else ""
            L.append(f"- `{l['id']}` {a}_{l['tytul']}_{s}" + (f" ({l['fragmenty']})" if l.get('fragmenty') else ""))
        if d.get("wiersze_w_tescie"): L.append(f"- Wiersze z podstawy, które mogą być w teście: {'; '.join(d['wiersze_w_tescie'])}")
        if d.get("z_podstawy_2018"): L.append(f"- Z podstawy 2018, dozwolone w wypracowaniu do 2028: {'; '.join(d['z_podstawy_2018'])}")
        if d.get("warto_znac"): L.append(f"- ✚ Warto znać (spoza wymagań): {'; '.join(d['warto_znac'])}")
        if d.get("uwagi"): L.append(f"- Uwaga: {d['uwagi']}")
        L.append("")
    names={}
    for d in p["dzialy"]:
        names[d["id"]]="Epoka: "+d["tytul"]
        for x in d.get("moduly",[])+d.get("lektury",[]): names[x["id"]]=x["tytul"]
    L += ["**Kolejność nauki:**", ""] + [f"{i+1}. `{x}` {names[x]}" for i,x in enumerate(p["sciezka"])] + [""]
    if p.get("w_kazdej_epoce"):
        L += ["**Lektury dodatkowe:** " + " ".join(f"_{k}_: {v}." for k,v in p["objasnienie_dodatkowych"].items()), ""]
        L += ["**Każda epoka zawiera:** " + "; ".join(p["w_kazdej_epoce"]) + ".", "", "**Każda lektura zawiera:** " + "; ".join(p["w_kazdej_lekturze"]) + ".", ""]
open(base + "/spis-tresci.md", "w").write("\n".join(L))
n = sum(len(d.get("moduly", [])) + len(d.get("lektury", [])) for p in out["przedmioty"] for d in p["dzialy"])
print("elementy:", n)
