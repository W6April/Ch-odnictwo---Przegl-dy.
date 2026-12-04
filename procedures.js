
const PROCEDURES = [
  {
    id: "step-1",
    category: "1. Diagnostyka wstępna",
    title: "Wywiad z obsługą, odczyt sterownika i historia alarmów",
    tools: [
      "Termometr wzorcowy z sondą powietrzną",
      "Latarka czołowa",
      "Karta urządzenia (CRO / F-gazy)",
      "Dokumentacja kodów błędów sterownika (Dixell / Eliwell / Carel)"
    ],
    meterSetup: "Termometr wzorcowy ustawiony na pomiar temperatury powietrza (°C). Odczekaj 2-3 minuty po wejściu do komory, aby czujnik wyrównał temperaturę.",
    steps: [
      "Zapytaj obsługę o alarmy dźwiękowe, wycieki wody pod parownikiem oraz wahania temperatury towaru.",
      "Sprawdź kartę urządzenia F-gaz (ilość czynnika, wcześniejsze nieszczelności i naprawy).",
      "Zanotuj ikony aktywne na wyświetlaczu sterownika (sprężarka, wentylatory, defrost) oraz bieżącą temperaturę.",
      "Odczytaj z pamięci sterownika temperaturę maksymalną (Hi) i minimalną (Lo) oraz historię zapisanych kodów alarmów (np. HP, LP, P1, P2, HA, LA).",
      "Sprawdź nastawę główną (Set Point) – upewnij się, że obsługa nie przestawiła temperatury zadanej.",
      "Porównaj odczyt sondy komorowej (Pb1) z termometrem wzorcowym i po zapisaniu danych wyzeruj pamięć Hi/Lo."
    ],
    norms: "Różnica wskazań sterownika i termometru wzorcowego <= 1,0 K. Brak powtarzających się alarmów HP/LP oraz błędów sond. Set Point zgodny z technologią komory.",
    warning: "Nigdy nie kasuj historii alarmów przed ich zanotowaniem. Przed zmianą jakiegokolwiek parametru w menu serwisowym (Pr2) zapisz jego wartość wyjściową."
  },
  {
    id: "step-2",
    category: "2. Kontrola mechaniczna",
    title: "Oględziny rurociągów, izolacji, wentylatorów i komory",
    tools: [
      "Latarka czołowa",
      "Lusterko inspekcyjne",
      "Zestaw kluczy płaskich / imbusowych (do dokręcenia obejm)",
      "Taśma izolacyjna kauczukowa (Armaflex)"
    ],
    meterSetup: "Kontrola wizualna i dotykowa (bez użycia mierników).",
    steps: [
      "Sprawdź rurociąg ssawny i cieczowy pod kątem przetarć miedzi o obudowę lub inne rury oraz pęknięć na tłumikach drgań (anakondach).",
      "Oceń stan otuliny termicznej na rurze ssawnej – czy nie jest popękana, rozklejona lub nasiąknięta wodą/oblodzona.",
      "Sprawdź stan amortyzatorów gumowych pod sprężarką oraz dokręcenie śrub mocujących.",
      "Oceń łopatki wentylatorów skraplacza i parownika (brak pęknięć, wyważenie, brak bicia na łożyskach).",
      "W komorze sprawdź przyleganie uszczelek drzwiowych, działanie grzałki ościeżnicy (w mroźniach) oraz drożność zaworu wyrównawczego ciśnienia."
    ],
    norms: "Brak przetarć rur miedzianych, szczelna i sucha izolacja rurociągu ssawnego, cicha praca łożysk wentylatorów, szczelne domykanie drzwi komory.",
    warning: "Nie wkładaj rąk w okolice łopatek wentylatorów przy załączonym zasilaniu – wentylator skraplacza może wystartować automatycznie bez ostrzeżenia."
  },
  {
    id: "step-3",
    category: "3. Wymienniki ciepła",
    title: "Czyszczenie skraplacza, kontrola parownika i odpływu skroplin",
    tools: [
      "Szczotka z miękkim włosiem / grzebień do lamel",
      "Opryskiwacz z preparatem do mycia skraplaczy (bezpiecznym dla aluminium)",
      "Sprężone powietrze lub myjka niskociśnieniowa",
      "Butelka z ciepłą wodą (do testu odpływu)"
    ],
    meterSetup: "Przed myciem wyłącz zasilanie główne agregatu na rozłączniku serwisowym.",
    steps: [
      "Oceń zabrudzenie lamel skraplacza od strony wlotu powietrza (często kurz tworzy zbity 'filc' od wewnętrznej strony).",
      "Przedmuchaj lamele sprężonym powietrzem lub umyj dedykowaną chemią zgodnie z kierunkiem przepływu powietrza (od wewnątrz na zewnątrz) i spłucz wodą.",
      "Wyprostuj zagięte lamele grzebieniem chłodniczym.",
      "W komorze sprawdź czystość lamel parownika oraz czy nie zalega na nich lód lub szron blokujący przepływ powietrza.",
      "Wlej ok. 0,5 litra wody na tacę ociekową parownika i sprawdź, czy swobodnie spływa przez syfon na zewnątrz."
    ],
    norms: "Prześwit przez lamele skraplacza na całej powierzchni. Brak zalegającego lodu na parowniku. Natychmiastowy odpływ wody z tacy ociekowej.",
    warning: "Nie używaj myjki wysokociśnieniowej z bliska – strumień pod dużym ciśnieniem trwale pozagina aluminiowe lamele."
  },
  {
    id: "step-4",
    category: "4. Szczelność (F-gazy)",
    title: "Kontrola szczelności układu detektorem i kontrola oleju",
    tools: [
      "Elektroniczny wykrywacz nieszczelności (czułość min. 5 g/rok)",
      "Lusterko inspekcyjne i latarka",
      "Czysta szmatka (do przetarcia złączy przed pomiarem)"
    ],
    meterSetup: "Włącz detektor na świeżym powietrzu (poza maszynownią) i odczekaj aż wykona auto-kalibrację. Ustaw wysoką czułość.",
    steps: [
      "Obejrzyj wszystkie połączenia skręcane i lutowane pod kątem tłustych plam oleju (pierwszy objaw mikro-wycieku).",
      "Przesuwaj końcówkę sondy detektora powoli (ok. 1-2 cm/s) bezpośrednio pod badanymi punktami (czynnik jest cięższy od powietrza i opada w dół).",
      "Zbadaj kolejno: zawory serwisowe Schradera (pod nakrętkami), śrubunki przy TZR, presostaty, kapilary, wziernik, filtr-odwadniacz oraz luty przy sprężarce.",
      "Sprawdź poziom i kolor oleju we wzierniku sprężarki podczas pracy."
    ],
    norms: "Brak alarmu detektora nieszczelności w żadnym punkcie. Poziom oleju w 1/2 do 3/4 wziernika, olej klarowny (nie ciemny/czarny).",
    warning: "Nie dotykaj końcówką sensora detektora do oleju ani wody – zanieczyszczenie uszkodzi głowicę pomiarową."
  },
  {
    id: "step-5",
    category: "5. Pomiary termodynamiczne",
    title: "Pomiar ciśnień LP/HP, przegrzania (SH) i dochłodzenia (SC)",
    tools: [
      "Zestaw manometrów chłodniczych (analogowych lub elektronicznych)",
      "2 termometry przylgowe (kleszczowe) na rury",
      "Klucz grzechotkowy do zaworów serwisowych (typu Rotalock)"
    ],
    meterSetup: "Węże manometrów odpowietrzone przed otwarciem zaworów. Czujniki przylgowe założone na oczyszczoną miedź (z pastą termoprzewodzącą lub pod izolacją).",
    steps: [
      "Podepnij niebieski wąż (LP) do zaworu ssawnego, a czerwony (HP) do zaworu cieczowego/tłocznego (po uprzednim przedmuchaniu węży).",
      "Załóż pierwszy termometr na rurę ssawną ok. 15-20 cm za wyjściem z parownika (do pomiaru SH parownika) oraz przed sprężarką.",
      "Załóż drugi termometr na rurę cieczową na wyjściu ze skraplacza / zbiornika cieczy.",
      "Odczekaj 10-15 minut ciągłej pracy sprężarki do ustabilizowania parametrów.",
      "Wpisz odczytane ciśnienia i temperatury do kalkulatora P-T w górnej części aplikacji i sprawdź wyniki SH oraz SC.",
      "Sprawdź wziernik cieczowy (brak pęcherzyków gazu, zielony wskaźnik wilgotności) oraz różnicę temperatur przed i za filtrem-odwadniaczem."
    ],
    norms: "Przegrzanie na parowniku: 4–7 K (na ssaniu sprężarki max 10–15 K). Dochłodzenie: 3–8 K. Różnica temperatur na filtrze-odwadniaczu < 1 K. Wziernik pełny i zielony.",
    warning: "Przy czynnikach z poślizgiem (np. R449A) przegrzanie licz od punktu rosy (Dew), a dochłodzenie od punktu wrzenia (Bubble). Przy odpinaniu węża HP uważaj na poparzenie ciekłym czynnikiem."
  },
  {
    id: "step-6",
    category: "6. Pomiary elektryczne",
    title: "Pomiar poboru prądu sprężarki, wentylatorów i asymetrii faz",
    tools: [
      "Miernik cęgowy True RMS",
      "Śrubokręt izolowany VDE 1000V",
      "Rękawice elektroizolacyjne i okulary ochronne"
    ],
    meterSetup: "Pokrętło miernika cęgowego ustaw na pomiar prądu przemiennego AC (A~). Jeśli brak auto-zakresu, wybierz 40A lub 200A.",
    steps: [
      "Zlokalizuj stycznik główny sprężarki (KM1) w rozdzielnicy.",
      "Obejmij cęgami pojedynczo przewód fazowy L1 (na wyjściu ze stycznika lub wyłącznika silnikowego) – cęgi muszą być w pełni domknięte.",
      "Odczytaj wartość po ustabilizowaniu pracy i wpisz do kalkulatora elektrycznego w aplikacji (pola L1, L2, L3).",
      "Porównaj prądy z wartością FLA/RLA na tabliczce znamionowej sprężarki.",
      "Zmierz pobór prądu wentylatorów skraplacza oraz parownika i porównaj z ich tabliczkami.",
      "Sprawdź dotykiem lub pirometrem temperaturę cewek zaworów elektromagnetycznych."
    ],
    norms: "Prąd na każdej fazie <= FLA z tabliczki znamionowej. Asymetria prądowa między fazami <= 5%.",
    warning: "Nie dotykaj nieizolowanych szyn i zacisków pod napięciem. Nigdy nie obejmuj cęgami całego kabla wielożyłowego (wynik wyjdzie 0 A)."
  },
  {
    id: "step-7",
    category: "7. Odszranianie (Defrost)",
    title: "Test cyklu odszraniania i pomiar grzałek",
    tools: [
      "Miernik cęgowy True RMS",
      "Multimetr z pomiarem rezystancji / izolacji"
    ],
    meterSetup: "Miernik cęgowy ustawiony na prąd AC (A~).",
    steps: [
      "Wymuś ręcznie cykl odszraniania ze sterownika (zwykle przytrzymanie przycisku z płatkiem śniegu/kroplą przez 3-5 sekund).",
      "Potwierdź na sterowniku pojawienie się ikony defrostu i zatrzymanie sprężarki oraz wentylatorów parownika.",
      "Zmierz miernikiem cęgowym pobór prądu na przewodach zasilających grzałki parownika oraz grzałkę tacy ociekowej i przewód grzejny odpływu (w mroźni).",
      "Oblicz moc z pomiaru (P = U * I) i porównaj z mocą znamionową grzałek.",
      "Obserwuj ociekanie wody z parownika oraz moment automatycznego zakończenia defrostu (osiągnięcie temp. dtE na sondzie Pb2) i czas ociekania (Fdt)."
    ],
    norms: "Pobór prądu grzałek zgodny z mocą znamionową (+/- 10%). Całkowite stopienie szronu z lamel przed ponownym startem wentylatorów.",
    warning: "Jeśli grzałki wybijają zabezpieczenie różnicowoprądowe (RCD), odłącz zasilanie i sprawdź rezystancję izolacji grzałek do masy (wymagane > 2 MOhm)."
  },
  {
    id: "step-8",
    category: "8. Rozdzielnica i zabezpieczenia",
    title: "Dokręcenie zacisków, kontrola styczników i test presostatów",
    tools: [
      "Zestaw wkrętaków izolowanych VDE 1000V (płaskie i PZ2)",
      "Dwubiegunowy wskaźnik napięcia (próbnik)",
      "Klucz płaski (do regulacji presostatów)"
    ],
    meterSetup: "Wskaźnik napięcia w trybie pomiaru AC (V~). Zasilanie główne wyłączone przed pracą w rozdzielnicy!",
    steps: [
      "Wyłącz wyłącznik główny zasilania i sprawdź dwubiegunowym wskaźnikiem brak napięcia na wszystkich fazach L1, L2, L3.",
      "Dokręć wszystkie połączenia śrubowe w rozdzielnicy: na wyłączniku głównym, stycznikach sprężarki i grzałek, wyłącznikach silnikowych oraz listwach zaciskowych.",
      "Zwróć uwagę na przebarwienia izolacji przewodów świadczące o przegrzewaniu się styków.",
      "Załącz zasilanie i wykonaj test presostatu wysokiego ciśnienia (HP) – np. przez chwilowe przysłonięcie skraplacza (obserwując manometr HP) – potwierdź wyłączenie sprężarki przy zadanej nastawie.",
      "Sprawdź nastawę i działanie presostatu niskiego ciśnienia (LP) oraz grzałki karteru sprężarki (powinna grzać po zatrzymaniu sprężarki)."
    ],
    norms: "Wszystkie zaciski śrubowe dokręcone bez luzów. Presostat HP wyłącza sprężarkę poniżej dopuszczalnego ciśnienia PS układu.",
    warning: "Bezwzględnie stosuj procedurę odłączenia i weryfikacji braku napięcia przed włożeniem śrubokręta do rozdzielnicy. Po teście HP nie zapomnij odsłonić skraplacza i skasować blokady presostatu (jeśli jest z resetem ręcznym)."
  }
];
