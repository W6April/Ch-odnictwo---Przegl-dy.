const PROCEDURES = [
  {
    id: "step-1",
    category: "1. Diagnostyka wstępna",
    title: "Wywiad, oględziny sterownika i odczyt historii alarmów",
    tools: [
      "Termometr wzorcowy z sondą powietrzną (np. Testo lub dowolny dokładny termometr elektroniczny)",
      "Latarka czołowa (wolne ręce przy pracy)",
      "Karta urządzenia F-gaz (CRO / zeszyt serwisowy obiektu)",
      "Telefon ze zdjęciem lub PDF instrukcji sterownika (np. Dixell XR, Eliwell, Carel)"
    ],
    meterSetup: "Termometr wzorcowy: włącz przyciskiem ON, ustaw jednostkę na °C. Jeśli przyniosłeś go z zimnego auta do ciepłego sklepu (lub odwrotnie), połóż go na 3 minuty w komorze, żeby czujnik wyrównał temperaturę zanim odczytasz wynik.",
    steps: [
      "Porozmawiaj z obsługą sklepu/zakładu zanim otworzysz jakiekolwiek obudowy. Zapytaj o 3 rzeczy: 1) Czy sterownik piszczał lub migał na czerwono? 2) Czy towar w środku nie jest za ciepły albo przymarznięty? 3) Czy pod chłodnicą lub przed drzwiami nie zbiera się woda lub lód?",
      "Zajrzyj do karty urządzenia (F-gaz). Sprawdź, ile kilogramów czynnika wchodzi fabrycznie do tego układu i czy w przeszłości były robione dolewki (jeśli tak, wiesz, że układ miał problem ze szczelnością).",
      "Podejdź do sterownika (wyświetlacz na obudowie komory lub rozdzielnicy) i ZANIM cokolwiek naciśniesz, spójrz na małe ikonki obok cyfr: ikonka płatka śniegu/sprężarki (świeci ciągle = sprężarka pracuje; miga = sprężarka czeka na start po postoju), ikonka wiatraczka (wentylatory parownika pracują), ikonka kropli/grzałki (trwa odszranianie).",
      "Sprawdź, czy na ekranie nie miga kod błędu zamiast temperatury: 'HA' (za wysoka temp. w komorze), 'LA' (za niska temp.), 'P1' (uszkodzona sonda komory), 'P2' (uszkodzona sonda parownika), 'HP' (wybiło wysokie ciśnienie), 'LP' (wybiło niskie ciśnienie).",
      "Odczytaj zapamiętaną temperaturę maksymalną (Hi) i minimalną (Lo): w najpopularniejszych sterownikach (Dixell/Eliwell) naciśnij krótko przycisk strzałki W GÓRĘ (pokaże się napis 'Hi' i najwyższa temperatura) oraz strzałki W DÓŁ (pokaże się 'Lo' i najniższa temperatura). Zapisz te wartości.",
      "Sprawdź nastawę (Set Point), czyli temperaturę, jaką układ ma utrzymać: naciśnij krótko przycisk 'SET' (wyświetli się zadana temperatura, np. +2.0°C). Upewnij się, że nikt z obsługi przypadkiem jej nie przestawił (np. na -10°C w zwykłej chłodni).",
      "Porównaj wskazanie sterownika z Twoim termometrem wzorcowym umieszczonym obok czujnika w komorze (zwykle biały lub czarny kabelek wchodzący do parownika od góry lub z boku). Na koniec wyzeruj pamięć Hi/Lo (przytrzymaj strzałkę W GÓRĘ przez 3-5 sekund, aż mignie napis 'rSt')."
    ],
    norms: "Różnica między ekranem sterownika a Twoim termometrem wzorcowym: maksymalnie 0,5°C do 1,0°C. Brak aktywnych kodów błędów. Set Point zgodny z tym, co jest przechowywane w komorze (nabiał/mięso: 0 do +4°C; mroźnia: -18 do -22°C).",
    warning: "NIGDY nie kasuj historii alarmów przed ich zapisaniem w notatkach! Nie wchodź w ukryte menu serwisowe (Pr2) i nie zmieniaj parametrów bez wcześniejszego spisania na kartce wartości fabrycznych."
  },
  {
    id: "step-2",
    category: "2. Kontrola mechaniczna",
    title: "Oględziny rurociągów, izolacji, wentylatorów i uszczelek komory",
    tools: [
      "Latarka czołowa",
      "Małe lusterko inspekcyjne na teleskopie (do zaglądania za sprężarkę i pod rury)",
      "Zestaw kluczy płaskich (10, 13, 17 mm) do dokręcenia luźnych obejm",
      "Czarna taśma izolacyjna kauczukowa (Armaflex) do zaklejenia pęknięć otuliny"
    ],
    meterSetup: "Etap bez mierników – pracujesz wzrokiem, słuchem i dotykiem (z zachowaniem ostrożności przy ruchomych elementach).",
    steps: [
      "Obejdź agregat chłodniczy dookoła. Przyjrzyj się miedzianym rurkom – sprężarka podczas pracy drży, więc sprawdź, czy żadna miedziana rurka nie dotyka i nie ociera o metalową obudowę, śrubę lub inną rurkę (przetarcie miedzi to najczęstsza przyczyna ucieczki gazu).",
      "Sprawdź czarną piankową otulinę na grubszej rurze (ssawnej). Jeśli jest popękana, rozklejona na łączeniach albo mokra/oblodzona – zaklej ją taśmą kauczukową, bo na gołej zimnej miedzi będzie skraplać się woda.",
      "Spójrz pod sprężarkę na gumowe podkładki (amortyzatory). Sprawdź, czy guma nie jest sparciała i czy nakrętki na szpilkach nie są poluzowane.",
      "Posłuchaj pracy wentylatorów przy skraplaczu (na agregacie) oraz przy parowniku (w komorze). Jeśli słyszysz metaliczne tarcie, buczenie lub widzisz, że śmigło bije na boki – łożyska silnika wentylatora są do wymiany.",
      "Wejdź do komory chłodniczej i zamknij za sobą drzwi (zgaś światło w środku na 10 sekund). Jeśli przez szparę wokół uszczelki drzwiowej widać światło z zewnątrz – uszczelka jest zużyta i do komory wpada ciepłe, wilgotne powietrze (co powoduje szybkie zalodzenie parownika).",
      "W mroźni dotknij dłonią framugi drzwi (powinna być lekko ciepła – działa grzałka ościeżnicy zapobiegająca przymarznięciu drzwi) oraz sprawdź, czy okrągły zawór wyrównawczy ciśnienia na ścianie nie jest zaklejony lodem."
    ],
    norms: "Brak przetarć rur miedzianych, sucha i ciągła izolacja rury ssawnej, cicha praca wentylatorów bez bicia, brak prześwitów na uszczelce drzwi komory.",
    warning: "Nie zbliżaj palców, luźnych rękawów ani przewodów miernika do łopatek wentylatora skraplacza – nawet jeśli w danej chwili stoi, presostat lub sterownik może go uruchomić w ułamku sekundy!"
  },
  {
    id: "step-3",
    category: "3. Wymienniki ciepła",
    title: "Czyszczenie skraplacza, kontrola parownika i drożności odpływu",
    tools: [
      "Miękka szczotka / pędzel malarski",
      "Grzebień do prostowania lamel chłodniczych",
      "Opryskiwacz ręczny z płynem do mycia skraplaczy (bezpiecznym dla aluminium)",
      "Sprężone powietrze lub wąż z wodą / myjka niskociśnieniowa",
      "Butelka 0,5 litra ciepłej wody (do sprawdzenia odpływu skroplin)"
    ],
    meterSetup: "Przed czyszczeniem skraplacza WYŁĄCZ zasilanie agregatu na głównym wyłączniku serwisowym, aby wentylator nie ruszył podczas mycia.",
    steps: [
      "Zlokalizuj skraplacz (wygląda jak duża chłodnica samochodowa z cienkimi aluminiowymi blaszkami – lamelami). Poświeć latarką na wylot przez blaszki – jeśli nie widzisz światła po drugiej stronie, skraplacz jest zatkany kurzem i tłuszczem.",
      "Pamiętaj: kurz zbiera się od strony, z której wentylator ZACIĄGA powietrze. Jeśli możesz, zdejmij obudowę lub wentylator, żeby dostać się od wewnętrznej strony. Odkurz lub omiataj miękką szczotką ZAWSZE wzdłuż blaszek (z góry na dół), nigdy w poprzek, bo je pogniesz.",
      "Spryskaj lamele dedykowaną chemią do skraplaczy, odczekaj 3-5 minut aż piana wypchnie brud ze środka, a następnie spłucz wodą (od wewnątrz na zewnątrz, czyli odwrotnie niż leci powietrze). Zabezpiecz folią puszkę elektryczną sprężarki przed zalaniem!",
      "Przejdź do parownika (chłodnica wisząca pod sufitem w komorze). Sprawdź, czy między jego blaszkami nie narosła gruba bryła lodu (jeśli jest lód, oznacza to awarię odszraniania – patrz krok 7).",
      "Sprawdź odpływ wody: zdejmij lub odchyl dolną tacę pod parownikiem, sprawdź czy nie leży tam szlam/folia blokująca dziurkę odpływową. Wlej powoli 0,5 litra ciepłej wody na tacę i zobacz, czy woda szybko spływa rurką na zewnątrz komory."
    ],
    norms: "Czyste lamele skraplacza (prześwit światła na całej powierzchni). Brak lodu na parowniku. Woda wlana na tacę spływa od razu bez przelewania się przez krawędź.",
    warning: "Nie myj skraplacza myjką ciśnieniową typu Karcher z bliska – wysokie ciśnienie wody złoży aluminiowe blaszki na płasko i całkowicie zablokuje przepływ powietrza."
  },
  {
    id: "step-4",
    category: "4. Szczelność (F-gazy)",
    title: "Kontrola szczelności detektorem elektronicznym i kontrola oleju",
    tools: [
      "Elektroniczny wykrywacz nieszczelności (detektor F-gazów)",
      "Latarka czołowa i lusterko inspekcyjne",
      "Czysta sucha szmatka / ręcznik papierowy"
    ],
    meterSetup: "Wyjdź na zewnątrz na świeże powietrze (z dala od agregatu) i tam włącz detektor. Odczekaj ok. 30-60 sekund na rozgrzanie sensora i automatyczne wyzerowanie. Ustaw najwyższą czułość (High).",
    steps: [
      "Zanim użyjesz detektora, szukaj oczami tłustych, ciemnych plam na rurkach i złączach. Czynnik chłodniczy krąży w układzie razem z olejem – tam, gdzie ucieka gaz, zawsze wypycha na zewnątrz odrobinę oleju, do którego przykleja się kurz.",
      "Przesuwaj końcówkę sondy detektora bardzo powoli (ok. 1-2 cm na sekundę), trzymając ją ok. 3-5 mm POD badanym złączem. Gazy chłodnicze są cięższe od powietrza i opadają w dół.",
      "Sprawdź po kolei najważniejsze punkty: 1) Odkręć mosiężne kapturki z zaworów serwisowych (Schradera) i przyłóż czujnik (wentylki lubią puszczać), 2) Nakrętki przy zaworze rozprężnym (TZR) w komorze, 3) Przyłącza presostatów i cienkie rurki kapilarne, 4) Wziernik i filtr-odwadniacz, 5) Luty przy samej sprężarce.",
      "Jeśli detektor zacznie piszczeć – odsuń go na 5 sekund na czyste powietrze, poczekaj aż ucichnie i przyłóż ponownie w to samo miejsce, aby potwierdzić, że to nie był fałszywy alarm od oparów chemii do mycia.",
      "Spójrz na małe okrągłe szkiełko z boku sprężarki (wziernik oleju). Podczas pracy sprężarki poziom oleju powinien znajdować się w połowie okienka, a sam olej powinien być przezroczysty/lekko słomkowy (czarny olej oznacza przegrzanie lub spalenie uzwojeń)."
    ],
    norms: "Brak powtarzalnego sygnału wycieku na detektorze w żadnym punkcie. Poziom oleju w 1/2 do 3/4 wziernika sprężarki, olej klarowny.",
    warning: "Nie dotykaj końcówką detektora do mokrych rur ani kropli oleju – wciągnięcie cieczy trwale zniszczy czujnik w detektorze!"
  },
  {
    id: "step-5",
    category: "5. Pomiary termodynamiczne",
    title: "Podłączenie manometrów, pomiar LP/HP, przegrzania (SH) i dochłodzenia (SC)",
    tools: [
      "Zestaw manometrów chłodniczych (niebieski LP, czerwony HP, żółty serwisowy)",
      "2 termometry przylgowe (kleszczowe) lub z sondą na rurę + taśma izolacyjna",
      "Klucz grzechotkowy chłodniczy (kwadratowy) do zaworów serwisowych Rotalock"
    ],
    meterSetup: "1. Zakręć oba pokrętła na manometrach (w prawo do oporu). 2. Załóż czujniki termometrów na oczyszczoną miedź (bezpośrednio na metal, nie na piankę!) i owiń je kawałkiem otuliny, żeby powietrze z zewnątrz nie fałszowało pomiaru.",
    steps: [
      "Zlokalizuj zawory serwisowe przy agregacie: zawór na grubszej rurze (ssawnej) to niskie ciśnienie (LP – niebieski wąż), a zawór na cieńszej rurze za zbiornikiem cieczy to wysokie ciśnienie (HP – czerwony wąż).",
      "Podepnij niebieski wąż do zaworu ssawnego (LP). Jeśli zawór jest typu Rotalock (ma trzpień na klucz kwadratowy), pamiętaj: wykręcony w lewo do oporu zamyka port serwisowy! Aby pojawiło się ciśnienie na wężu, musisz wkręcić trzpień o 1-2 obroty w prawo (pozycja pośrednia).",
      "Odpowietrz niebieski wąż: poluzuj lekko nakrętkę węża przy samym manometrze na 1 sekundę, aż syknie gaz (wypchnie powietrze z węża) i dokręć z powrotem. Powtórz to samo z czerwonym wężem na stronie wysokiego ciśnienia (HP).",
      "Przymocuj pierwszy termometr na rurze ssawnej ok. 15-20 cm za wyjściem z parownika (w komorze), a drugi na rurze cieczowej za skraplaczem/zbiornikiem.",
      "Poczekaj, aż agregat popracuje ciągle przez 10-15 minut. Wpisz odczytane ciśnienia (LP i HP) oraz temperatury rur do kalkulatora P-T na górze tej aplikacji – kalkulator sam policzy Przegrzanie (SH) i Dochłodzenie (SC).",
      "Spójrz na wziernik cieczowy (szkiełko na cienkiej rurce przed zaworem rozprężnym): podczas normalnej pracy ma być pełny (bez bąbelków gazu), a kółko w środku ma mieć kolor ZIELONY (żółty oznacza wilgoć w układzie).",
      "Dotknij dłonią (lub pirometrem) rurki tuż przed i tuż za filtrem-odwadniaczem (metalowa puszka na rurce cieczowej). Obie strony muszą mieć tę samą temperaturę – jeśli za filtrem jest wyraźnie zimniej, filtr jest zatkany."
    ],
    norms: "Przegrzanie (SH) na parowniku: 4–7 K (jeśli < 3 K, zawór za mocno otwiera i grozi zalaniem sprężarki cieczą; jeśli > 10 K, brakuje gazu lub zatkany filtr/TZR). Dochłodzenie (SC): 3–8 K. Wziernik pełny i zielony.",
    warning: "ZACHOWAJ OSTROŻNOŚĆ przy odpinaniu czerwonego węża (HP)! W środku jest ciekły czynnik pod ciśnieniem 15-20 bar, który przy rozprężeniu ma -40°C i błyskawicznie odmraża palce. Zawsze zakładaj rękawice i okulary ochronne."
  },
  {
    id: "step-6",
    category: "6. Pomiary elektryczne (pod napięciem)",
    title: "Pomiar napięcia zasilania (230V/400V) oraz poboru prądu cęgami (L1, L2, L3)",
    tools: [
      "Miernik cęgowy True RMS z sondami pomiarowymi (czerwona i czarna)",
      "Wkrętak izolowany VDE 1000V (z czerwoną/żółtą izolacją na grocie)",
      "Rękawice elektroizolacyjne i okulary ochronne"
    ],
    meterSetup: "CZĘŚĆ A (Napięcie): Włóż czarny przewód w gniazdo COM, czerwony w gniazdo V/Ohm. Pokrętło ustaw na V~ (napięcie zmienne AC, symbol falowanej linii). CZĘŚĆ B (Prąd): Wyjmij przewody pomiarowe z miernika! Pokrętło ustaw na A~ (prąd zmienny AC, zakres 40A lub 200A).",
    steps: [
      "Otwórz pokrywę rozdzielnicy elektrycznej lub puszki przyłączeniowej agregatu. Zanim dotkniesz czegokolwiek, rozejrzyj się, czy nie ma luźnych, wiszących przewodów.",
      "POMIAR NAPIĘCIA (230V / 400V): Trzymając sondy wyłącznie za izolowane uchwyty (za kołnierzem ochronnym!), przyłóż końcówki sond do śrub na wejściu wyłącznika głównego lub stycznika sprężarki podczas pracy układu.",
      "W układzie 1-fazowym (230V) mierzysz między L (brązowy/czarny) a N (niebieski) -> powinno być ok. 230V. W układzie 3-fazowym (400V) mierzysz każdą parę faz: L1-L2, L2-L3 oraz L1-L3 -> na każdej parze powinno być ok. 400V (dopuszczalne 380–415V).",
      "POMIAR PRĄDU SPRĘŻARKI (CĘGAMI): Odłóż sondy na bok. Naciśnij spust miernika cęgowego, otwórz szczęki i obejmij nimi TYLKO JEDEN pojedynczy przewód fazowy (np. L1 wychodzący ze stycznika do sprężarki). Puść spust – szczęki muszą się całkowicie zamknąć (bez szczeliny).",
      "Odczytaj wynik w Amperach [A] i wpisz go w aplikacji w pole L1. Powtórz dokładnie ten sam pomiar na pojedynczym przewodzie L2 oraz L3. Aplikacja sama policzy asymetrię między fazami.",
      "Odczytaj z tabliczki znamionowej sprężarki wartość oznaczoną jako FLA (Full Load Amps) lub RLA – Twój zmierzony prąd na każdej fazie musi być mniejszy lub równy tej wartości (nigdy nie porównuj z LRA, bo LRA to chwilowy prąd rozruchowy przy zablokowanym wirniku!).",
      "W ten sam sposób zmierz prąd pojedynczych przewodów zasilających wentylatory skraplacza i parownika oraz dotknij obudowy cewki zaworu elektromagnetycznego (powinna być ciepła, ale nie parząca i nie powinna głośno brzęczeć)."
    ],
    norms: "Napięcie fazowe: 230V (+/- 10%), międzyfazowe: 400V (+/- 10%). Prąd roboczy sprężarki <= FLA z tabliczki znamionowej. Asymetria prądowa między fazami L1, L2, L3 maksymalnie 5%.",
    warning: "BŁĄD AMATORA: Nigdy nie obejmuj cęgami całego grubego kabla (np. 3-żyłowego lub 5-żyłowego) naraz! Prądy płynące w przeciwnych kierunkach znoszą się i miernik pokaże 0,0 A. Zawsze łapiesz TYLKO JEDNĄ żyłę. Nie dotykaj metalowych śrubek palcami!"
  },
  {
    id: "step-7",
    category: "7. Odszranianie (Defrost)",
    title: "Wymuszenie odszraniania, pomiar grzałek i kontrola izolacji",
    tools: [
      "Miernik cęgowy True RMS",
      "Multimetr z pomiarem rezystancji (Ohm) lub miernik rezystancji izolacji (induktor)"
    ],
    meterSetup: "Pokrętło miernika cęgowego na A~ (prąd zmienny AC).",
    steps: [
      "Wymuś ręcznie cykl odszraniania na sterowniku: przytrzymaj przycisk z ikoną płatka śniegu lub kropli przez 3-5 sekund, aż na ekranie zapali się ikonka odszraniania.",
      "Sprawdź reakcję układu: sprężarka oraz wentylatory parownika muszą się natychmiast zatrzymać (chyba że parametr sterownika przewiduje pracę wentylatorów przy defroście powietrznym w chłodni plusowej).",
      "Jeśli parownik ma odszranianie elektryczne (grzałki rurkowe włożone w lamele + grzałka tacy ociekowej + przewód grzejny w rurce odpływowej): znajdź w rozdzielnicy stycznik grzałek (często opisany jako KM2 lub DEF).",
      "Obejmij cęgami pojedynczy przewód zasilający grzałki (każdą fazę po kolei) i odczytaj pobór prądu [A]. Policz orientacyjną moc ze wzoru: Moc [W] = 230V × Prąd [A] (dla 1 fazy) i porównaj z mocą grzałek podaną w dokumentacji parownika (jeśli wynik jest o połowę niższy, jedna z grzałek jest przepalona).",
      "Obserwuj parownik w komorze – woda ze stopionego szronu musi zacząć kapać na tacę i spływać odpływem. Sprawdź, czy po osiągnięciu temperatury końca odszraniania (parametr dtE, zwykle +8°C do +12°C) grzałki się wyłączają, a wentylatory ruszają dopiero po czasie ociekania (Fdt, zwykle 2-3 minuty), żeby nie rozchlapać wody po komorze."
    ],
    norms: "Pobór prądu grzałek zgodny z ich mocą znamionową (+/- 10%). Brak wybijania wyłącznika różnicowoprądowego (RCD) podczas załączenia grzałek.",
    warning: "Grzałki parownika pracują w wilgoci i często dostają przebicia do obudowy (wybija 'różnicówka'). Jeśli chcesz sprawdzić przebicie po odłączeniu zasilania: ustaw multimetr na pomiar rezystancji (zakres 20 MOhm), jedną sondę przyłóż do zacisku grzałki, a drugą do metalowej obudowy parownika – wynik musi być nieskończony ('OL' / '1.') lub powyżej 2 MOhm."
  },
  {
    id: "step-8",
    category: "8. Rozdzielnica (po odłączeniu napięcia!)",
    title: "Dokręcenie zacisków śrubowych, ocena styków i test presostatów",
    tools: [
      "Wkrętaki izolowane VDE 1000V (płaski oraz krzyżakowy PZ2)",
      "Dwubiegunowy wskaźnik napięcia (próbnik z dwiema sondami – nie zwykły śrubokręt-neonówka!)",
      "Klucz płaski (do regulacji presostatów)"
    ],
    meterSetup: "Wskaźnik napięcia ustawiony na pomiar AC (V~). ZASILANIE GŁÓWNE WYŁĄCZONE!",
    steps: [
      "PROCEDURA BEZPIECZEŃSTWA (LOTO): Wyłącz główny wyłącznik zasilania agregatu i rozdzielnicy (przekręć na '0' / OFF).",
      "SPRAWDZENIE BRAKU NAPIĘCIA (3 kroki): 1) Sprawdź swój próbnik napięcia na gniazdku 230V, żeby mieć pewność, że baterie w próbniku działają. 2) W rozdzielnicy przyłóż sondy próbnika między L1-N, L2-N, L3-N oraz między parami faz L1-L2, L2-L3, L1-L3 – na każdym pomiarze musi być 0V. 3) Ponownie sprawdź próbnik na sprawnym źródle napięcia.",
      "Weź wkrętak izolowany i po kolei dokręć WSZYSTKIE śruby zaciskowe w rozdzielnicy: na wyłączniku głównym, bezpiecznikach nadprądowych (S-kach), wyłączniku silnikowym (termiku), stycznikach (od góry i od dołu) oraz na listwach zaciskowych. W chłodnictwie drgania sprężarki luzują śruby – luźny przewód grzeje się, topi izolację i powoduje zanik fazy!",
      "Obejrzyj dokładnie plastikowe obudowy styczników i końcówki przewodów. Jeśli widzisz okopcenia, stopiony plastik lub czujesz zapach spalenizny – stycznik ma wypalone styki i kwalifikuje się do wymiany.",
      "Załącz zasilanie główne i przetestuj presostat wysokiego ciśnienia (HP – zabezpieczenie przed wybuchem rur przy braku chłodzenia skraplacza): zasłoń kartonem wlot powietrza do skraplacza, obserwując czerwony manometr HP. Ciśnienie zacznie rosnąć – przy wartości ustawionej na skali presostatu HP (np. 24-26 bar dla R449A) presostat musi rozłączyć sprężarkę. Natychmiast zabierz karton! Jeśli presostat ma przycisk ręcznego resetu (zielony/czerwony guzik na obudowie), wciśnij go po spadku ciśnienia.",
      "Dotknij dolnej części obudowy sprężarki (miski olejowej) podczas postoju – powinna być wyczuwalnie ciepła, co potwierdza sprawność grzałki karteru (chroni olej przed rozcieńczeniem czynnikiem w chłodne dni)."
    ],
    norms: "Wszystkie śruby w rozdzielnicy dokręcone z wyczuciem (bez zerwania gwintu). Brak okopceń na stycznikach. Presostat HP wyłącza układ poniżej maksymalnego dopuszczalnego ciśnienia (PS) z tabliczki urządzenia.",
    warning: "NIGDY nie ufaj samej pozycji dźwigni wyłącznika – zawsze potwierdzaj brak napięcia dwubiegunowym próbnikiem przed włożeniem wkrętaka. Zwykła jednobiegunowa 'neonówka' może oszukać przy indukowanym napięciu!"
  }
];
