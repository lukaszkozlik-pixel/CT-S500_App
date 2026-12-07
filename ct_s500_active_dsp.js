window.CTS500_ACTIVE_DSP_DATA = {
  moduleId: 'active-dsp',
  supportedModels: ['ct-s500'],
  categories: [
    'Wszystkie',
    'Przestrzeń i czas',
    'Modulacja',
    'Dynamika i przester',
    'Barwa i filtry'
  ],
  effects: [
    {
      id: 'reverb',
      name: 'Reverb (Pogłos)',
      category: 'Przestrzeń i czas',
      shortDesc: 'Tworzy wrażenie gry w pomieszczeniu lub sali — od małego pokoju po duży hall.',
      howItWorks: 'Łączy wiele bardzo gęstych, krótkich odbić dźwięku, które zlewają się w naturalny „ogon” pogłosowy. Dzięki temu suche brzmienie nabiera głębi i przestrzeni.',
      whenToUse: 'Świetny do fortepianu, pianin elektrycznych, padów i solówek, gdy chcesz „otoczyć” dźwięk przestrzenią bez wyraźnych pojedynczych echa.',
      ctS500Tip: 'W CT-S500 kontroluj poziom pogłosu pokrętłami / menu efektów, aby nie zamulić szybkich partii rytmicznych.'
    },
    {
      id: 'delay',
      name: 'Delay (Opóźnienie / Echo)',
      category: 'Przestrzeń i czas',
      shortDesc: 'Powtarza dźwięk po określonym czasie — od subtelnego podwojenia po wyraźne echo.',
      howItWorks: 'Zapisuje sygnał audio w buforze i odtwarza go z opóźnieniem (np. w rytmie ósemek lub ćwierćnut), często z regulacją liczby powtórzeń (Feedback) i głośności (Mix).',
      whenToUse: 'Dobry do gitar solowych, synth leadów i akcentów, gdy zależy Ci na rytmicznych powtórzeniach zamiast jednolitego pogłosu.',
      ctS500Tip: 'Zbyt długi czas opóźnienia przy szybkim tempie może rozmyć puls rytmu akompaniamentu.'
    },
    {
      id: 'chorus',
      name: 'Chorus (Chór)',
      category: 'Modulacja',
      shortDesc: 'Pogrubia i poszerza dźwięk, imitując grę kilku podobnych instrumentów naraz.',
      howItWorks: 'Tworzy lekko opóźnioną kopię sygnału i delikatnie moduluje jej wysokość dźwięku (LFO). Powstaje efekt pełniejszego, „szerszego” brzmienia.',
      whenToUse: 'Klasyka dla pianin elektrycznych (EP), smyczków, gitar czystych i chórów.',
      ctS500Tip: 'Subtelny Chorus świetnie ożywia pojedynczy głos bez zmiany jego podstawowego charakteru.'
    },
    {
      id: 'flanger',
      name: 'Flanger',
      category: 'Modulacja',
      shortDesc: 'Daje charakterystyczny, „odrzutowy” lub metaliczny ruch w paśmie.',
      howItWorks: 'Używa bardzo krótkiego opóźnienia (zwykle poniżej 15–20 ms) modulowanego wolnym LFO, co powoduje przesuwanie się tzw. grzebieniowych filtrów (comb filtering).',
      whenToUse: 'Do wyrazistych akcentów, gitar, padów syntezatorowych i przejść, gdy chcesz efektu ruchu i „przelotu”.',
      ctS500Tip: 'Stosuj z umiarem — mocny Flanger mocno zmienia barwę i łatwo zdominuje miks.'
    },
    {
      id: 'phaser',
      name: 'Phaser',
      category: 'Modulacja',
      shortDesc: 'Tworzy płynne, „wirujące” przesunięcia fazowe w brzmieniu.',
      howItWorks: 'Dzieli sygnał, przepuszcza część przez filtry przesuwające fazę i miesza z oryginałem. W miejscach przeciwnej fazy powstają ruchome wycięcia pasma.',
      whenToUse: 'Bardzo naturalny przy pianinach elektrycznych (np. w stylu retro/funk), klawinetach i brzmieniach elektrycznych.',
      ctS500Tip: 'Świetnie sprawdza się przy akordach granych w średnim rejestrze z umiarkowaną prędkością modulacji.'
    },
    {
      id: 'tremolo-autopan',
      name: 'Tremolo / Auto-Pan',
      category: 'Modulacja',
      shortDesc: 'Pulsuje głośnością (Tremolo) lub przesuwa dźwięk lewo–prawo (Auto-Pan).',
      howItWorks: 'LFO cyklicznie zmienia głośność sygnału (Tremolo) albo balans między lewym a prawym kanałem (Auto-Pan).',
      whenToUse: 'Idealny do vintage E.Piano, gitar czy długich akordów, aby dodać im równomiernego pulsu.',
      ctS500Tip: 'Na słuchawkach lub dobrych monitorach Auto-Pan daje wyraźny ruch w panoramie.'
    },
    {
      id: 'distortion-overdrive',
      name: 'Overdrive / Distortion (Przester)',
      category: 'Dynamika i przester',
      shortDesc: 'Dodaje ciepłe nasycenie (Overdrive) lub mocniejszy, agresywny przester (Distortion).',
      howItWorks: 'Obcina lub zaokrągla szczyty sygnału (clipping), co dodaje harmoniczne i zwiększa sustain oraz zadziorność.',
      whenToUse: 'Do gitar, basów syntezatorowych, organów i mocnych partii solowych.',
      ctS500Tip: 'Przy przesterze akordy wielodźwiękowe mogą brzmieć gęściej — w akordach lepiej sprawdzają się kwinty, oktawy lub prostsze układy.'
    },
    {
      id: 'compressor',
      name: 'Compressor (Kompresor)',
      category: 'Dynamika i przester',
      shortDesc: 'Wyrównuje dynamikę — ściszając najgłośniejsze piki i podbijając ogólną czytelność.',
      howItWorks: 'Tłumi sygnał przekraczający zadany próg (Threshold), a po kompresji często wyrównuje poziom (Makeup Gain), dzięki czemu dźwięk jest bardziej równy.',
      whenToUse: 'Gdy brzmienie ma duże skoki głośności między lekkim a mocnym uderzeniem w klawisz.',
      ctS500Tip: 'Pomaga utrzymać stabilny poziom dźwięku podczas gry na żywo.'
    },
    {
      id: 'eq-filter',
      name: 'EQ / Filter (Korekcja i Filtr)',
      category: 'Barwa i filtry',
      shortDesc: 'Kształtuje jasność, dół lub środek brzmienia — od otwartego po ciemne, stłumione.',
      howItWorks: 'Wycina lub podbija wybrane częstotliwości (EQ) albo ogranicza pasmo np. od góry (Low-Pass Filter — filtr dolnoprzepustowy).',
      whenToUse: 'Gdy brzmienie jest zbyt ostre/jasne (przytnij górę) albo zbyt „chude” (dopasuj pasmo do reszty).',
      ctS500Tip: 'Bardzo przydatne przy łączeniu dwóch brzmień (Layer), żeby nie wchodziły sobie w paradę pasmami.'
    }
  ]
};