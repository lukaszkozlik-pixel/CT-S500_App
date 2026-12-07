// Casio CT-S500 — Kompletny interaktywny przewodnik Active DSP
// Źródło: Instrukcja obsługi Casio CT-S500 (EN-98..108, EN-136, EN-141, EN-156, EN-249, EN-270, EN-284..302)

const DSP_GUIDE_DATA = {
  meta: {
    instrument: "Casio CT-S500",
    totalSelectionPositions: 101,
    presetCount: 100,
    moduleCount: 25,
    ampCabMax: 127
  },

  recipes: [
    {
      title: "Organ Hammond / Leslie (wirujący głośnik)",
      tag: "Rotary / Drive Rotary",
      presetRef: "Preset #16 Rotary / #17 Drive Rotary / #54 DrvRotaryEQ",
      steps: [
        "Włącz ACTIVE DSP i wybierz part (U1/U2 lub L) przez CHG PART / ACT PART.",
        "Ustaw Rotary lub Drive Rotary; dopasuj OD Gain / OD Level dla lekkiego nasycenia lampy.",
        "Steruj Speed (Slow/Fast), Brake oraz Vib/Cho (Off, Vibrato1–3, Chorus1–3) i FallAcel/RiseAcel."
      ]
    },
    {
      title: "Gitara Lead / Crunch z przestrzenią",
      tag: "Amp Cab + Delay",
      presetRef: "Preset #40 DelayDrvAmp / #26 Drive / #27 Amp Cab",
      steps: [
        "W Drive (typy 1–20) dobierz Crunch1–4 (5–8), Overdrv1–4 (9–12) lub Distort1–4 (13–16).",
        "W Amp Cab wybierz typ (1–127, np. MS-J800, VX-A30, FD-TWN) oraz wariację Vari (1–4).",
        "W Delay ustaw Time (1–1099 ms) lub TmpoSync (1/4–1) i FdbkType (Stereo / Cross) oraz Hi Damp."
      ]
    },
    {
      title: "Fortepian akustyczny z rezonansem pokrywy",
      tag: "Piano Effect + Reflection",
      presetRef: "Preset #23 Piano Effect / #84 AmbientEnh 4 / #94 Reflection 1",
      steps: [
        "W Piano Effect ustaw Lid Type (Closed, SemiOpen lub FullOpen) oraz RefLevel.",
        "Dodaj delikatny Reflection lub Delay z umiarkowanym WetLevel, aby zachować czytelność ataku.",
        "Jeśli chcesz zachować konfigurację przy zmianie rejestracji, włącz Active DSP Hold i zapisz w MY SETUP / Registration Memory."
      ]
    },
    {
      title: "Bas i syntezator pod kontrolą dynamiki",
      tag: "Compressor / Limiter + EQ",
      presetRef: "Preset #61 BassAmpAmbi / #8 Compressor / #1–7 EQ / Tone Control",
      steps: [
        "Użyj Compressor (Attack, Release, Ratio 1:1–32:1, Inf:1) lub Limiter (Limit, Attack, Release), aby wyrównać piki.",
        "Skoryguj pasma EQ/Tone Control (Low 50–800 Hz, Mid 100 Hz–8 kHz, High 2–16 kHz, gain -12…+12).",
        "W razie potrzeby użyj Bypass na wybranym module, aby porównać brzmienie przed i po."
      ]
    }
  ],

  homeCustomization: [
    { item: "Recommended Setting 1/2/3", desc: "Szybkie przywołanie zalecanych ustawień przypisanych do knobów." },
    { item: "Bypass Module", desc: "Szybkie pominięcie wskazanego modułu w łańcuchu DSP." },
    { item: "Effect Change Part", desc: "Wybór partu do obsługi/zmiany efektu (U1, U2, L)." },
    { item: "Effect Part U1/U2/L", desc: "Włączanie lub wyłączanie efektu Active DSP dla partów (maks. 2 party naraz)." },
    { item: "Active DSP Hold", desc: "Utrzymanie stanu Active DSP przy innych operacjach — wymagane do zapisu w MY SETUP / Registration Memory." }
  ],

  workflow: [
    {
      step: 1,
      title: "Włączenie Active DSP",
      button: "ACTIVE DSP",
      ref: "EN-99–101",
      details:
        "Naciśnij ACTIVE DSP — zapala się dioda LED, a knoby przełączają się na dedykowane funkcje Active DSP. Ponowne naciśnięcie ACTIVE DSP lub HOME wyłącza funkcję i przywraca poprzednie efekty oraz przypisania knobów."
    },
    {
      step: 2,
      title: "Wybór partu do podglądu/zmiany (CHG PART)",
      button: "CHG PART",
      ref: "EN-99–101",
      details:
        "Wybiera part (U1, U2, L). Domyślnie efekt dotyczy tylko UPPER1 i UPPER2 (dolny part LOWER nie jest objęty domyślnie — EN-101). Zmiana efektu ustawia knobom zalecane parametry (od najbardziej zalecanego) i resetuje wcześniej ręcznie zmienione parametry do wartości domyślnych."
    },
    {
      step: 3,
      title: "Wybór presetu DSP (1: Tone lub 2–101)",
      button: "Dial / – / +",
      ref: "EN-99–101",
      details:
        "Pozycja '1: Tone' uruchamia efekt przypisany do wybranego tonu ('DSP tone'), a knoby przyjmują zalecane parametry. Kolejne pozycje odpowiadają 100 presetom z DSP List (EN-284–286)."
    },
    {
      step: 4,
      title: "Włączanie/wyłączanie efektu dla partów (ACT PART)",
      button: "ACTIVE DSP → ACT PART",
      ref: "EN-102–103",
      details:
        "Przełącza działanie efektu dla UPPER1, UPPER2 lub LOWER (wskaźniki U1/U2/L). Możesz aktywować efekt maksymalnie dla dwóch partów jednocześnie."
    },
    {
      step: 5,
      title: "Edycja parametrów i Bypass modułów",
      button: "ACTIVE DSP → PARAMETER",
      ref: "EN-104",
      details:
        "Wybierz moduł DSP, następnie parametr (wskaźnik U/I), a wartość ustaw pokrętłem (dial) lub przyciskami –/+. Parametr Bypass wyłącza działanie wybranego modułu."
    },
    {
      step: 6,
      title: "Konfiguracja knobów (KNOB)",
      button: "ACTIVE DSP → KNOB",
      ref: "EN-105",
      details:
        "Pozwala zmienić przypisanie knobów (jak w EN-60). Ograniczenia: przy efektach przypisanych do knobów można wybrać tylko jeden part z efektem; przy K1–K2 Link oba knoby sterują tym samym partem."
    },
    {
      step: 7,
      title: "Active DSP Hold i zapis w pamięci",
      button: "ACTIVE DSP → HOLD",
      ref: "EN-106, EN-108, EN-136",
      details:
        "Wyświetla 'HOLD' i pozwala korzystać z innych funkcji bez wyłączania Active DSP. Ustawienia Active DSP (Effect Change Part, Effect, Effect Part, Parameter, Hold) zapisują się w MY SETUP oraz Registration Memory TYLKO przy włączonym Hold."
    }
  ],

  gotchas: [
    {
      title: "Zapis w MY SETUP i Registration Memory",
      tag: "Wymagany HOLD",
      ref: "EN-108, EN-136",
      text: "Bez włączonego Active DSP Hold ustawienia Active DSP nie zapiszą się w MY SETUP ani Registration Memory."
    },
    {
      title: "Funkcja Freeze",
      tag: "Tone / Controller",
      ref: "EN-141",
      text: "Freeze obejmuje 'Effect (Effect)' oraz typy Reverb/Chorus/Delay. Aby zamrozić również Reverb/Chorus/Delay Send, zamroź także Controller i Tone."
    },
    {
      title: "Rejestrator (Recorder)",
      tag: "Wielu ścieżek",
      ref: "EN-156",
      text: "Rejestrator nagrywa dane Active DSP, ale użycie Active DSP na wielu ścieżkach może usunąć efekty tonu i zmienić barwę."
    },
    {
      title: "MIDI Bank Select LSB",
      tag: "LSB 64 vs 0",
      ref: "EN-270",
      text: "Przy Bank Select LSB = 64 typy Chorus/Delay/Reverb dopasowują się do tonu; przy LSB = 0 pozostają bez zmian."
    },
    {
      title: "Zasilanie bateryjne",
      tag: "Zasilacz sieciowy",
      ref: "EN-10",
      text: "Rozbudowane konfiguracje Active DSP (oraz Equalizera) mogą wyraźnie skrócić czas pracy na bateriach — zalecany zasilacz."
    },
    {
      title: "Tone List („DSP Tone”)",
      tag: "Brak nazwy DSP w tabeli",
      ref: "EN-252–258",
      text: "Kolumna 'DSP Tone' oznacza tony z dedykowanym DSP (np. 332 Solo Tenor Sax 1, 380/382 SAW LEAD, 394–398 DSP MODULATED SYNTH 1–3, 512 VOCODER, 552/553 CZ LEAD), ale nie wymienia tam konkretnego presetu."
    }
  ],

  modules: [
    {
      id: "mono-eq",
      name: "Mono 1/2/3-Band EQ",
      indicator: "MONO 1EQ / 2EQ / 3EQ",
      group: "eq",
      description: "Jedno-, dwu- lub trójpasmowy korektor monofoniczny.",
      params: [
        { ind: "Freq (Low/Mid/High)", name: "Częstotliwości pasm", range: "Low: 50–800 Hz; Mid: 100 Hz–8 kHz; High: 2–16 kHz (listy stałe)", note: "Zależnie od liczby pasm (1/2/3)" },
        { ind: "Gain", name: "Wzmocnienie / tłumienie pasma", range: "-12 … 0 … +12", note: "Każde pasmo osobno" },
        { ind: "Bypass", name: "Obejście modułu", range: "Off / On", note: "Blokuje działanie modułu" }
      ]
    },
    {
      id: "stereo-eq",
      name: "Stereo 1/2/3-Band EQ",
      indicator: "STREO 1EQ / 2EQ / 3EQ",
      group: "eq",
      description: "Jedno-, dwu- lub trójpasmowy korektor stereofoniczny.",
      params: [
        { ind: "Freq (Low/Mid/High)", name: "Częstotliwości pasm", range: "Low: 50–800 Hz; Mid: 100 Hz–8 kHz; High: 2–16 kHz (listy stałe)", note: "Zależnie od liczby pasm" },
        { ind: "Gain", name: "Wzmocnienie / tłumienie pasma", range: "-12 … 0 … +12", note: "Stereo" },
        { ind: "Bypass", name: "Obejście modułu", range: "Off / On", note: "Blokuje działanie modułu" }
      ]
    },
    {
      id: "tone-ctrl",
      name: "Tone Control",
      indicator: "TONE CTRL",
      group: "eq",
      description: "Mono regulacja tonów niskich, średnich i wysokich.",
      params: [
        { ind: "Freq", name: "Częstotliwość", range: "Lista stała (Low / Mid / High)", note: "Wg parametru modułu" },
        { ind: "Gain", name: "Wzmocnienie / tłumienie", range: "-12 … 0 … +12", note: "Mono" },
        { ind: "Bypass", name: "Obejście modułu", range: "Off / On", note: "Blokuje działanie modułu" }
      ]
    },
    {
      id: "compressor",
      name: "Compressor",
      indicator: "COMPRESS",
      group: "dynamics",
      description: "Kompresuje sygnał, wyrównuje poziom.",
      params: [
        { ind: "Attack", name: "Czas ataku", range: "Parametr modułu", note: "EN-289–298" },
        { ind: "Release", name: "Czas zwolnienia", range: "Parametr modułu", note: "EN-289–298" },
        { ind: "Ratio", name: "Stopień kompresji", range: "1:1 … 32:1, Inf:1", note: "Wyrównanie dynamiki" },
        { ind: "In / Wet / Dry Level", name: "Poziomy sygnałów", range: "000–127", note: "Wejście, efekt, sygnał czysty" }
      ]
    },
    {
      id: "limiter",
      name: "Limiter",
      indicator: "LIMITER",
      group: "dynamics",
      description: "Ogranicza poziom sygnału do zadanej wartości.",
      params: [
        { ind: "Limit", name: "Próg limitera", range: "Parametr modułu", note: "Ograniczenie szczytów" },
        { ind: "Attack", name: "Czas ataku", range: "Parametr modułu", note: "EN-289–298" },
        { ind: "Release", name: "Czas zwolnienia", range: "Parametr modułu", note: "EN-289–298" }
      ]
    },
    {
      id: "enhancer",
      name: "Enhancer",
      indicator: "ENHANCER",
      group: "dynamics",
      description: "Wzmacnia kontur pasm niskiego i wysokiego.",
      params: [
        { ind: "Low / High / Level", name: "Parametry konturu i poziomu", range: "Parametry modułu", note: "Poprawa wyrazistości i dołu" },
        { ind: "Bypass", name: "Obejście modułu", range: "Off / On", note: "Blokuje działanie modułu" }
      ]
    },
    {
      id: "tremolo",
      name: "Tremolo",
      indicator: "TREMOLO",
      group: "modulation",
      description: "LFO moduluje głośność sygnału wejściowego.",
      params: [
        { ind: "Rate", name: "Szybkość LFO", range: "Parametr modułu", note: "Częstotliwość pulsacji" },
        { ind: "Depth", name: "Głębokość modulacji", range: "Parametr modułu", note: "Siła efektu" },
        { ind: "Waveform", name: "Kształt fali LFO", range: "Sine / Triangle / Trapzoid / Random", note: "Kształt modulacji" }
      ]
    },
    {
      id: "auto-pan",
      name: "Auto Pan",
      indicator: "AUTO PAN",
      group: "modulation",
      description: "LFO przesuwa fazę (pozycję stereo) sygnału.",
      params: [
        { ind: "Rate", name: "Szybkość LFO", range: "Parametr modułu", note: "Tempo panoramowania" },
        { ind: "Depth", name: "Głębokość panoramy", range: "Parametr modułu", note: "Szerokość ruchu L/R" },
        { ind: "Waveform", name: "Kształt fali LFO", range: "Sine / Triangle / Trapzoid / Random", note: "Kształt modulacji" }
      ]
    },
    {
      id: "phaser",
      name: "Phaser",
      indicator: "PHASER",
      group: "modulation",
      description: "Pulsujące, szerokie brzmienie — LFO zmienia fazę sygnału, mieszany z oryginałem.",
      params: [
        { ind: "Rate", name: "Szybkość LFO", range: "Parametr modułu", note: "Tempo przesunięcia faz" },
        { ind: "Depth", name: "Głębokość modulacji", range: "Parametr modułu", note: "Zakres przesunięcia" },
        { ind: "Waveform", name: "Kształt fali LFO", range: "Sine / Triangle / Trapzoid / Random", note: "Kształt modulacji" }
      ]
    },
    {
      id: "chorus",
      name: "Chorus",
      indicator: "CHORUS",
      group: "modulation",
      description: "Pogłębia i poszerza dźwięk.",
      params: [
        { ind: "Rate", name: "Szybkość LFO", range: "Parametr modułu", note: "Modulacja chóru" },
        { ind: "Depth", name: "Głębokość modulacji", range: "Parametr modułu", note: "Rozpiętość odstrojenia" },
        { ind: "Waveform", name: "Kształt fali LFO", range: "Sine / Triangle / Trapzoid / Random", note: "Kształt modulacji" }
      ]
    },
    {
      id: "flanger",
      name: "Flanger",
      indicator: "FLANGER",
      group: "modulation",
      description: "Pulsujące, metaliczne pogłosy; wybór przebiegu LFO.",
      params: [
        { ind: "Rate", name: "Szybkość LFO", range: "Parametr modułu", note: "Tempo flangera" },
        { ind: "Depth", name: "Głębokość modulacji", range: "Parametr modułu", note: "Głębokość filtru grzebieniowego" },
        { ind: "Waveform", name: "Kształt fali LFO", range: "Sine / Triangle / Trapzoid / Random", note: "Kształt modulacji" }
      ]
    },
    {
      id: "rotary",
      name: "Rotary",
      indicator: "ROTARY",
      group: "modulation",
      description: "Symulator głośnika rotacyjnego.",
      params: [
        { ind: "Type", name: "Typ głośnika rotacyjnego", range: "0–3", note: "Wariant symulacji" },
        { ind: "Speed", name: "Prędkość obrotów", range: "Slow / Fast", note: "Przełączanie wolno/szybko" },
        { ind: "Brake", name: "Hamulec obrotów", range: "Off / On (wg modułu)", note: "Zatrzymanie tuby/bębna" },
        { ind: "FallAcel / RiseAcel", name: "Czas zwalniania i przyspieszania", range: "Parametry modułu", note: "Bezwładność rotora" },
        { ind: "SlowRate / FastRate", name: "Tempo wolne / szybkie", range: "Parametry modułu", note: "Prędkości bazowe" },
        { ind: "Vib/Cho", name: "Vibrato / Chorus", range: "Off, Vibrato1–3, Chorus1–3", note: "Wbudowana modulacja" }
      ]
    },
    {
      id: "drive-rotary",
      name: "Drive Rotary",
      indicator: "DRIVE ROT",
      group: "modulation",
      description: "Symulator rotacyjny z możliwością overdrive.",
      params: [
        { ind: "OD Gain", name: "Gain overdrive", range: "Parametr modułu", note: "Nasycenie przesteru" },
        { ind: "OD Level", name: "Poziom overdrive", range: "Parametr modułu", note: "Głośność przesteru" },
        { ind: "Type / Speed / Brake / Vib/Cho", name: "Parametry rotora", range: "Type 0–3, Slow/Fast, Vib/Cho Off/1–3", note: "Jak w Rotary" }
      ]
    },
    {
      id: "pitch",
      name: "Pitch Shifter",
      indicator: "PITCH",
      group: "pitch",
      description: "Zmienia wysokość dźwięku.",
      params: [
        { ind: "Pitch", name: "Transpozycja skokowa", range: "-24 … +24 (ćwierćtony)", note: "Zmiana wysokości" },
        { ind: "Fine", name: "Strojenie precyzyjne", range: "-50 … +50", note: "Mikrostrojenie" },
        { ind: "HighDamp", name: "Tłumienie wysokich tonów", range: "Parametr modułu", note: "Zmiękczenie transponowanego sygnału" },
        { ind: "Feedback", name: "Sprzężenie zwrotne", range: "Parametr modułu", note: "Powtarzanie / warstwowanie" }
      ]
    },
    {
      id: "ring-mod",
      name: "Ring Modulator",
      indicator: "RING MOD",
      group: "pitch",
      description: "Mnoży sygnał z wewnętrznym oscylatorem — metaliczne brzmienie.",
      params: [
        { ind: "Rate / Freq", name: "Częstotliwość oscylatora / LFO", range: "Parametr modułu", note: "Charakter harmonicznych i dzwonów" },
        { ind: "Depth / Waveform", name: "Głębokość / przebieg", range: "Sine / Triangle / Trapzoid / Random", note: "EN-289–298" }
      ]
    },
    {
      id: "piano-eff",
      name: "Piano Effect",
      indicator: "PIANO",
      group: "ambient",
      description: "Efekt dla akustycznego pianina (rezonans pokrywy: Closed / SemiOpen / FullOpen).",
      params: [
        { ind: "Lid Type", name: "Pozycja pokrywy fortepianu", range: "Closed / SemiOpen / FullOpen", note: "Charakter rezonansu i otwarcia" },
        { ind: "RefLevel", name: "Poziom odbić / rezonansu", range: "Parametr modułu", note: "Siła efektu" }
      ]
    },
    {
      id: "lfo-wah",
      name: "LFO Wah",
      indicator: "LFO WAH",
      group: "wah",
      description: "„Wah” sterowane automatycznie przez LFO.",
      params: [
        { ind: "Rate / Depth / Freq", name: "Parametry LFO i filtru", range: "Parametry modułu", note: "Rytmiczne wah" }
      ]
    },
    {
      id: "auto-wah",
      name: "Auto Wah",
      indicator: "AUTO WAH",
      group: "wah",
      description: "„Wah” sterowane poziomem sygnału wejściowego.",
      params: [
        { ind: "Sense / Depth / Freq", name: "Czułość na dynamikę i filtr", range: "Parametry modułu", note: "Reakcja na siłę gry" }
      ]
    },
    {
      id: "model-wah",
      name: "Modeling Wah",
      indicator: "MODEL WAH",
      group: "wah",
      description: "Symuluje różne pedały wah (typy 1–8).",
      params: [
        { ind: "Type", name: "Model pedału wah", range: "1–8", note: "8 modeli pedałów" },
        { ind: "Pedal / Freq", name: "Pozycja / pasmo filtru", range: "Parametry modułu", note: "EN-289–298" }
      ]
    },
    {
      id: "distortion",
      name: "Distortion",
      indicator: "DISTORT",
      group: "amp",
      description: "Distortion + wah + symulator wzmacniacza w jednym (wah 1–6, amp 0–16).",
      params: [
        { ind: "DistGain / Level / Low / High", name: "Gain, poziom i korekcja", range: "Parametry modułu", note: "Kształtowanie przesteru" },
        { ind: "Wah Type", name: "Typ wah", range: "1–6 (LPF, C-Wah, V-Wah, F-Wah, L-Wah, H-Wah)", note: "6 typów filtru wah" },
        { ind: "Routing", name: "Kolejność układów", range: "Dist / Wah / Wah-Dist / Dist-Wah", note: "Przepływ sygnału wewnątrz modułu" },
        { ind: "Amp", name: "Symulator wzmacniacza", range: "0–16 (Bypass, FD-PRNST, FD-TWRV1, RL-J12, FD-TWD, FD-DXRV, VX-AC3, ML-DC3, MB-MK1, MS-STK, FD-TWRV2, SL-SLO, MB-RCTF, PV-51-SK, BASS-CMB, FD-BMAN, BASS-STK)", note: "17 pozycji (0–16)" }
      ]
    },
    {
      id: "drive",
      name: "Drive",
      indicator: "DRIVE",
      group: "amp",
      description: "Symulacja drive wzmacniacza (typy 1–20: Clean1–4, Crunch1–4, Overdrv1–4, Distort1–4, Metal1–4).",
      params: [
        { ind: "Type", name: "Drive Type", range: "1–20 (Clean1–4 [1–4], Crunch1–4 [5–8], Overdrv1–4 [9–12], Distort1–4 [13–16], Metal1–4 [17–20])", note: "Pełna tabela w EN-298" },
        { ind: "Gain", name: "Gain", range: "000–127", note: "Gain sygnału wejściowego drivera" },
        { ind: "OutLevel", name: "Level", range: "000–127", note: "Poziom wyjściowy drive" },
        { ind: "WetLevel", name: "Wet Level", range: "000–127", note: "Poziom dźwięku efektu" },
        { ind: "DryLevel", name: "Dry Level", range: "000–127", note: "Poziom dźwięku bezpośredniego" }
      ]
    },
    {
      id: "amp-cab",
      name: "Amp Cab",
      indicator: "AMP CAB",
      group: "amp",
      description: "Symulacja wzmacniacza i kabiny głośnikowej (typy 1–127 wg Amp Cab Type List, EN-299–300, z wariacjami Vari 1–4).",
      params: [
        { ind: "Type", name: "Typ wzmacniacza / kabiny", range: "1–127 (brak 96–99 w instrukcji; w Drive amp podano 1–92)", note: "Pełna lista poniżej (EN-299–300)" },
        { ind: "Vari", name: "Wariacja", range: "1–4 (zależnie od typu)", note: "Zmienia ustawienia aktualnie wybranego amp" },
        { ind: "Drive / Tone / Level", name: "Parametry wzmacniacza i kabiny", range: "Parametry modułu", note: "EN-289–298" }
      ]
    },
    {
      id: "reflection",
      name: "Reflection",
      indicator: "REFLECT",
      group: "ambient",
      description: "Symuluje pierwsze odbicia pogłosu — ambiens i obecność.",
      params: [
        { ind: "Time / Level / Damp", name: "Parametry pierwszych odbić", range: "Parametry modułu", note: "Przestrzeń bez długiego ogona" }
      ]
    },
    {
      id: "delay",
      name: "Delay",
      indicator: "DELAY",
      group: "ambient",
      description: "Opóźnienie ze sprzężeniem zwrotnym (powtórzenia).",
      params: [
        { ind: "Time", name: "Delay Time", range: "0001–1099 (ms)", note: "Kroki co 1 ms" },
        { ind: "TmRatioL", name: "Delay Ratio L", range: "000–127", note: "Stosunek kanału lewego do całkowitego czasu" },
        { ind: "TmRatioR", name: "Delay Ratio R", range: "000–127", note: "Stosunek kanału prawego do całkowitego czasu" },
        { ind: "Level L", name: "Delay Level L", range: "000–127", note: "Poziom kanału lewego" },
        { ind: "Level R", name: "Delay Level R", range: "000–127", note: "Poziom kanału prawego" },
        { ind: "FdbkType", name: "Feedback Type", range: "Stereo, Cross", note: "Sprzężenie stereo lub krzyżowe" },
        { ind: "Fdbk Lvl", name: "Feedback", range: "000–127", note: "Siła sprzężenia zwrotnego" },
        { ind: "Hi Damp", name: "High Damp", range: "000–127", note: "Mniejsza wartość = większe tłumienie góry" },
        { ind: "TmpoSync", name: "Delay Tempo Sync", range: "Off, 1/4, 1/3, 3/8, 1/2, 2/3, 3/4, 1", note: "Off = Delay Time; 1/4–1 = wg uderzeń" },
        { ind: "In Level", name: "Input Level", range: "000–127", note: "Poziom sygnału wejściowego" },
        { ind: "WetLevel", name: "Wet Level", range: "000–127", note: "Poziom dźwięku efektu" },
        { ind: "DryLevel", name: "Dry Level", range: "000–127", note: "Poziom dźwięku bezpośredniego" }
      ]
    },
    {
      id: "vib-trem",
      name: "Vibraphone Tremolo",
      indicator: "VIB TREM",
      group: "modulation",
      description: "Symuluje tremolo vibrafonu.",
      params: [
        { ind: "Rate / Depth", name: "Prędkość i głębokość łopatek", range: "Parametry modułu", note: "Charakterystyczne wibrato vibrafonu" }
      ]
    }
  ],

  driveTypes: [
    { range: "1–4", display: "Clean1–4", desc: "Czysty dźwięk z minimalnym zniekształceniem" },
    { range: "5–8", display: "Crunch1–4", desc: "Wyraziste „crunch” z niewielkim zniekształceniem" },
    { range: "9–12", display: "Overdrv1–4", desc: "Overdrive o łagodnym zniekształceniu" },
    { range: "13–16", display: "Distort1–4", desc: "Twarde, klasyczne distortion" },
    { range: "17–20", display: "Metal1–4", desc: "Ekstremalne, ciężkie zniekształcenie do heavy metalu" }
  ],

  presets: [
    { id: 1, label: "1: Tone", name: "Tone (efekt zależny od tonu)", category: "tone", modules: ["Efekt przypisany do wybranego tonu ('DSP tone')"], note: "Knoby przyjmują zalecane parametry wybranego tonu." },
    { id: 2, label: "Preset 1 (DSP #1)", name: "Mono 1BandEQ", category: "eq", modules: ["Mono 1-Band EQ"] },
    { id: 3, label: "Preset 2 (DSP #2)", name: "Mono 2BandEQ", category: "eq", modules: ["Mono 2-Band EQ"] },
    { id: 4, label: "Preset 3 (DSP #3)", name: "Mono 3BandEQ", category: "eq", modules: ["Mono 3-Band EQ"] },
    { id: 5, label: "Preset 4 (DSP #4)", name: "Stereo1BndEQ", category: "eq", modules: ["Stereo 1-Band EQ"] },
    { id: 6, label: "Preset 5 (DSP #5)", name: "Stereo2BndEQ", category: "eq", modules: ["Stereo 2-Band EQ"] },
    { id: 7, label: "Preset 6 (DSP #6)", name: "Stereo3BndEQ", category: "eq", modules: ["Stereo 3-Band EQ"] },
    { id: 8, label: "Preset 7 (DSP #7)", name: "Tone Control", category: "eq", modules: ["Tone Control"] },
    { id: 9, label: "Preset 8 (DSP #8)", name: "Compressor", category: "dynamics", modules: ["Compressor"] },
    { id: 10, label: "Preset 9 (DSP #9)", name: "Limiter", category: "dynamics", modules: ["Limiter"] },
    { id: 11, label: "Preset 10 (DSP #10)", name: "Enhancer", category: "dynamics", modules: ["Enhancer"] },
    { id: 12, label: "Preset 11 (DSP #11)", name: "Phaser", category: "modulation", modules: ["Phaser"] },
    { id: 13, label: "Preset 12 (DSP #12)", name: "Chorus", category: "modulation", modules: ["Chorus"] },
    { id: 14, label: "Preset 13 (DSP #13)", name: "Flanger", category: "modulation", modules: ["Flanger"] },
    { id: 15, label: "Preset 14 (DSP #14)", name: "Tremolo", category: "modulation", modules: ["Tremolo"] },
    { id: 16, label: "Preset 15 (DSP #15)", name: "Auto Pan", category: "modulation", modules: ["Auto Pan"] },
    { id: 17, label: "Preset 16 (DSP #16)", name: "Rotary", category: "modulation", modules: ["Rotary"] },
    { id: 18, label: "Preset 17 (DSP #17)", name: "Drive Rotary", category: "modulation", modules: ["Drive Rotary"] },
    { id: 19, label: "Preset 18 (DSP #18)", name: "LFO Wah", category: "wah", modules: ["LFO Wah"] },
    { id: 20, label: "Preset 19 (DSP #19)", name: "Auto Wah", category: "wah", modules: ["Auto Wah"] },
    { id: 21, label: "Preset 20 (DSP #20)", name: "Modeling Wah", category: "wah", modules: ["Modeling Wah"] },
    { id: 22, label: "Preset 21 (DSP #21)", name: "Pitch", category: "pitch", modules: ["Pitch Shifter"] },
    { id: 23, label: "Preset 22 (DSP #22)", name: "Ring Mod", category: "pitch", modules: ["Ring Modulator"] },
    { id: 24, label: "Preset 23 (DSP #23)", name: "Piano Effect", category: "ambient", modules: ["Piano Effect"] },
    { id: 25, label: "Preset 24 (DSP #24)", name: "Distortion", category: "amp", modules: ["Distortion"] },
    { id: 26, label: "Preset 25 (DSP #25)", name: "Drive", category: "amp", modules: ["Drive", "Tone Control"] },
    { id: 27, label: "Preset 26 (DSP #26)", name: "Amp Cab", category: "amp", modules: ["Amp Cab"] },
    { id: 28, label: "Preset 27 (DSP #27)", name: "Re-Amp 1", category: "amp", modules: ["Compressor", "Amp Cab", "Enhancer", "Tone Control"] },
    { id: 29, label: "Preset 28 (DSP #28)", name: "Re-Amp 2", category: "amp", modules: ["Compressor", "Limiter", "Amp Cab", "Delay"] },
    { id: 30, label: "Preset 29 (DSP #29)", name: "Re-Amp 3", category: "amp", modules: ["Compressor", "Limiter", "Amp Cab", "Mono 2-Band EQ"] },
    { id: 31, label: "Preset 30 (DSP #30)", name: "Re-Amp 4", category: "amp", modules: ["Compressor", "Limiter", "Amp Cab", "Delay"] },
    { id: 32, label: "Preset 31 (DSP #31)", name: "Re-Amp 5", category: "amp", modules: ["Distortion", "Delay"] },
    { id: 33, label: "Preset 32 (DSP #32)", name: "Drive Amp 1", category: "amp", modules: ["Mono 3-Band EQ", "Drive", "Tone Control", "Amp Cab"] },
    { id: 34, label: "Preset 33 (DSP #33)", name: "Drive Amp 2", category: "amp", modules: ["Drive", "Tone Control", "Amp Cab", "Tremolo"] },
    { id: 35, label: "Preset 34 (DSP #34)", name: "Drive Amp 3", category: "amp", modules: ["Drive", "Tone Control", "Amp Cab", "Auto Pan"] },
    { id: 36, label: "Preset 35 (DSP #35)", name: "Drive Amp 4", category: "amp", modules: ["Drive", "Tone Control", "Amp Cab", "Phaser"] },
    { id: 37, label: "Preset 36 (DSP #36)", name: "Drive Amp 5", category: "amp", modules: ["Drive", "Tone Control", "Amp Cab", "Flanger"] },
    { id: 38, label: "Preset 37 (DSP #37)", name: "Drive Amp 6", category: "amp", modules: ["Drive", "Tone Control", "Amp Cab", "Pitch Shifter"] },
    { id: 39, label: "Preset 38 (DSP #38)", name: "OctaveDrvAmp", category: "amp", modules: ["Pitch Shifter", "Drive", "Tone Control", "Amp Cab"] },
    { id: 40, label: "Preset 39 (DSP #39)", name: "PhaseDrvAmp", category: "amp", modules: ["Phaser", "Drive", "Tone Control", "Amp Cab"] },
    { id: 41, label: "Preset 40 (DSP #40)", name: "DelayDrvAmp", category: "amp", modules: ["Drive", "Tone Control", "Amp Cab", "Delay"] },
    { id: 42, label: "Preset 41 (DSP #41)", name: "Comp Amp 1", category: "amp", modules: ["Compressor / Drive (druk: Compressoror)", "Mono 1-Band EQ", "Amp Cab"] },
    { id: 43, label: "Preset 42 (DSP #42)", name: "Comp Amp 2", category: "amp", modules: ["Mono 1-Band EQ", "Compressor / Drive (2. moduł)", "Amp Cab"] },
    { id: 44, label: "Preset 43 (DSP #43)", name: "Deley OD Amp", category: "amp", modules: ["Drive", "Enhancer", "Amp Cab", "Delay"] },
    { id: 45, label: "Preset 44 (DSP #44)", name: "Wah Drv Amp", category: "amp", modules: ["Modeling Wah", "Drive", "Amp Cab"] },
    { id: 46, label: "Preset 45 (DSP #45)", name: "DelayWahAmp", category: "amp", modules: ["LFO Wah", "Drive", "Amp Cab", "Delay"] },
    { id: 47, label: "Preset 46 (DSP #46)", name: "Auto Wah Amp", category: "amp", modules: ["Auto Wah", "Drive", "Amp Cab", "Delay"] },
    { id: 48, label: "Preset 47 (DSP #47)", name: "DriveAmpMod1", category: "amp", modules: ["Drive", "Amp Cab", "Phaser", "Flanger"] },
    { id: 49, label: "Preset 48 (DSP #48)", name: "DriveAmpMod2", category: "amp", modules: ["LFO Wah", "Drive", "Amp Cab", "Tremolo"] },
    { id: 50, label: "Preset 49 (DSP #49)", name: "S/H DriveAmp", category: "amp", modules: ["LFO Wah", "Drive", "Amp Cab", "Auto Pan"] },
    { id: 51, label: "Preset 50 (DSP #50)", name: "PhaseDrvAmp2", category: "amp", modules: ["Drive", "Amp Cab", "Phaser", "Delay"] },
    { id: 52, label: "Preset 51 (DSP #51)", name: "FlngrDelyAmp", category: "amp", modules: ["Drive", "Amp Cab", "Flanger", "Delay"] },
    { id: 53, label: "Preset 52 (DSP #52)", name: "PitchModAmp", category: "amp", modules: ["Drive", "Amp Cab", "Pitch Shifter", "Delay"] },
    { id: 54, label: "Preset 53 (DSP #53)", name: "Drive Rotary", category: "modulation", modules: ["Drive Rotary"] },
    { id: 55, label: "Preset 54 (DSP #54)", name: "DrvRotaryEQ", category: "modulation", modules: ["Drive Rotary", "Stereo 3-Band EQ"] },
    { id: 56, label: "Preset 55 (DSP #55)", name: "DrvRotaryPan", category: "modulation", modules: ["Drive Rotary", "Auto Pan"] },
    { id: 57, label: "Preset 56 (DSP #56)", name: "PhaserAmpPan", category: "combo", modules: ["Drive", "Amp Cab", "Phaser", "Auto Pan"] },
    { id: 58, label: "Preset 57 (DSP #57)", name: "FlangrAmpPan", category: "combo", modules: ["Drive", "Amp Cab", "Flanger", "Auto Pan"] },
    { id: 59, label: "Preset 58 (DSP #58)", name: "ReflctAmpPan", category: "combo", modules: ["Drive", "Amp Cab", "Reflection", "Auto Pan"] },
    { id: 60, label: "Preset 59 (DSP #59)", name: "DualDriveAmp", category: "amp", modules: ["Drive", "Drive", "Mono 2-Band EQ", "Amp Cab"] },
    { id: 61, label: "Preset 60 (DSP #60)", name: "DualDrvAmpDl", category: "amp", modules: ["Drive", "Drive", "Amp Cab", "Delay"] },
    { id: 62, label: "Preset 61 (DSP #61)", name: "BassAmpAmbi", category: "combo", modules: ["Tone Control", "Compressor", "Amp Cab", "Delay"] },
    { id: 63, label: "Preset 62 (DSP #62)", name: "Comp Ambi 1", category: "combo", modules: ["Tone Control", "Compressor", "Enhancer", "Reflection"] },
    { id: 64, label: "Preset 63 (DSP #63)", name: "Comp Ambi 2", category: "combo", modules: ["Tone Control", "Compressor", "Amp Cab", "Delay"] },
    { id: 65, label: "Preset 64 (DSP #64)", name: "Comp Ambi 3", category: "combo", modules: ["Drive", "Compressor", "Amp Cab", "Delay"] },
    { id: 66, label: "Preset 65 (DSP #65)", name: "Comp Ambi 4", category: "combo", modules: ["Drive", "Compressor", "Amp Cab", "Delay"] },
    { id: 67, label: "Preset 66 (DSP #66)", name: "EnhanceAmbi 1", category: "combo", modules: ["Drive", "Enhancer", "Amp Cab", "Delay"] },
    { id: 68, label: "Preset 67 (DSP #67)", name: "EnhanceAmbi 2", category: "combo", modules: ["Drive", "Reflection", "Amp Cab", "Delay"] },
    { id: 69, label: "Preset 68 (DSP #68)", name: "Comp Mod 1", category: "combo", modules: ["Tone Control", "Compressor", "Tremolo", "Tone Control"] },
    { id: 70, label: "Preset 69 (DSP #69)", name: "Comp Mod 2", category: "combo", modules: ["Tone Control", "Compressor", "Phaser", "Reflection"] },
    { id: 71, label: "Preset 70 (DSP #70)", name: "Comp Mod 3", category: "combo", modules: ["Tone Control", "Compressor", "Flanger", "Phaser"] },
    { id: 72, label: "Preset 71 (DSP #71)", name: "Comp Mod 4", category: "combo", modules: ["Compressor", "Tremolo", "Flanger", "Delay"] },
    { id: 73, label: "Preset 72 (DSP #72)", name: "VibraphonTrm", category: "modulation", modules: ["Vibraphone Tremolo"] },
    { id: 74, label: "Preset 73 (DSP #73)", name: "EQ Mod 1", category: "combo", modules: ["Tone Control", "Tone Control", "Phaser", "Amp Cab"] },
    { id: 75, label: "Preset 74 (DSP #74)", name: "EQ Mod 2", category: "combo", modules: ["Tone Control", "Flanger", "Tone Control", "Delay"] },
    { id: 76, label: "Preset 75 (DSP #75)", name: "EQ Mod 3", category: "combo", modules: ["Tone Control", "Chorus", "Tone Control", "Delay"] },
    { id: 77, label: "Preset 76 (DSP #76)", name: "EQ Mod 4", category: "combo", modules: ["Tone Control", "Tremolo", "Chorus", "Delay"] },
    { id: 78, label: "Preset 77 (DSP #77)", name: "Double Phase", category: "modulation", modules: ["Amp Cab", "Phaser", "Phaser", "Enhancer"] },
    { id: 79, label: "Preset 78 (DSP #78)", name: "DoubleFlang 1", category: "modulation", modules: ["Amp Cab", "Flanger", "Flanger", "Tone Control"] },
    { id: 80, label: "Preset 79 (DSP #79)", name: "DoubleFlang 2", category: "modulation", modules: ["Amp Cab", "Flanger", "Flanger", "Phaser"] },
    { id: 81, label: "Preset 80 (DSP #80)", name: "Tremolo Spin", category: "modulation", modules: ["Tremolo", "Drive Rotary", "Tone Control"] },
    { id: 82, label: "Preset 81 (DSP #81)", name: "AmbientEnh 1", category: "ambient", modules: ["Enhancer", "Reflection", "Delay", "Tone Control"] },
    { id: 83, label: "Preset 82 (DSP #82)", name: "AmbientEnh 2", category: "ambient", modules: ["Tone Control", "Enhancer", "Reflection", "Delay"] },
    { id: 84, label: "Preset 83 (DSP #83)", name: "AmbientEnh 3", category: "ambient", modules: ["Tone Control", "Drive", "Amp Cab", "Delay"] },
    { id: 85, label: "Preset 84 (DSP #84)", name: "AmbientEnh 4", category: "ambient", modules: ["Piano Effect", "Delay", "Tone Control"] },
    { id: 86, label: "Preset 85 (DSP #85)", name: "AmbientEnh 5", category: "ambient", modules: ["Enhancer", "Delay", "Tone Control"] },
    { id: 87, label: "Preset 86 (DSP #86)", name: "AmbientEnh 6", category: "ambient", modules: ["Drive", "Delay", "Tone Control"] },
    { id: 88, label: "Preset 87 (DSP #87)", name: "Pitch Delay", category: "pitch", modules: ["Delay", "Pitch Shifter", "Phaser", "Auto Pan"] },
    { id: 89, label: "Preset 88 (DSP #88)", name: "ReflectDelay", category: "ambient", modules: ["Reflection", "Enhancer", "Auto Pan", "Delay"] },
    { id: 90, label: "Preset 89 (DSP #89)", name: "Drive Delay", category: "combo", modules: ["Drive", "Delay", "Tone Control"] },
    { id: 91, label: "Preset 90 (DSP #90)", name: "Pitch Mod 1", category: "pitch", modules: ["Tone Control", "Phaser", "Delay", "Pitch Shifter"] },
    { id: 92, label: "Preset 91 (DSP #91)", name: "Pitch Mod 2", category: "pitch", modules: ["Pitch Shifter", "Delay", "Phaser", "Tone Control"] },
    { id: 93, label: "Preset 92 (DSP #92)", name: "Double Enhan", category: "dynamics", modules: ["Amp Cab", "Enhancer", "Enhancer"] },
    { id: 94, label: "Preset 93 (DSP #93)", name: "Drive Enhan", category: "dynamics", modules: ["Drive", "Enhancer", "Enhancer"] },
    { id: 95, label: "Preset 94 (DSP #94)", name: "Reflection 1", category: "ambient", modules: ["Reflection", "Delay", "Tone Control"] },
    { id: 96, label: "Preset 95 (DSP #95)", name: "Reflection 2", category: "ambient", modules: ["Delay", "Reflection", "Enhancer", "Tone Control"] },
    { id: 97, label: "Preset 96 (DSP #96)", name: "Mod Tremolo", category: "modulation", modules: ["Phaser", "Chorus", "Flanger", "Tremolo"] },
    { id: 98, label: "Preset 97 (DSP #97)", name: "Wah Phase", category: "wah", modules: ["LFO Wah", "Phaser", "Delay", "Tone Control"] },
    { id: 99, label: "Preset 98 (DSP #98)", name: "Wah Flanger", category: "wah", modules: ["Flanger", "Flanger", "LFO Wah", "Tone Control"] },
    { id: 100, label: "Preset 99 (DSP #99)", name: "Lo Cut EQ", category: "eq", modules: ["Tone Control (x3)"] },
    { id: 101, label: "Preset 100 (DSP #100)", name: "Hi Cut EQ", category: "eq", modules: ["Tone Control (x3)"] }
  ],

  ampCabTypes: [
    { num: 1, ind: "FD-PRNST", vari: 1 }, { num: 2, ind: "FD-TWRV1", vari: 1 }, { num: 3, ind: "RL-J12", vari: 1 },
    { num: 4, ind: "FD-TWD", vari: 1 }, { num: 5, ind: "FD-DXRV", vari: 1 }, { num: 6, ind: "VX-AC3", vari: 1 },
    { num: 7, ind: "ML-DC3", vari: 1 }, { num: 8, ind: "MB-MK1", vari: 1 }, { num: 9, ind: "MS-STK", vari: 1 },
    { num: 10, ind: "FD-TWRV2", vari: 1 }, { num: 11, ind: "SL-SLO", vari: 1 }, { num: 12, ind: "MB-RCTF", vari: 1 },
    { num: 13, ind: "PV-51-SK", vari: 1 }, { num: 14, ind: "BASS-CMB", vari: 1 }, { num: 15, ind: "FD-BMAN", vari: 1 },
    { num: 16, ind: "BASS-STK", vari: 1 }, { num: 17, ind: "65-MQ", vari: 3 }, { num: 18, ind: "AD-MP+CA", vari: 3 },
    { num: 19, ind: "BC-HC30", vari: 2 }, { num: 20, ind: "BN-SHV", vari: 3 }, { num: 21, ind: "BN-ECS", vari: 3 },
    { num: 22, ind: "BN-UBR", vari: 3 }, { num: 23, ind: "CV-LG3", vari: 3 }, { num: 24, ind: "DR-MZ38", vari: 2 },
    { num: 25, ind: "DZ-V4", vari: 2 }, { num: 26, ind: "DZ-HA", vari: 2 }, { num: 27, ind: "EG-TWK", vari: 4 },
    { num: 28, ind: "EG-VEN", vari: 3 }, { num: 29, ind: "EN-G15", vari: 2 }, { num: 30, ind: "EN-INV", vari: 1 },
    { num: 31, ind: "EN-BM", vari: 1 }, { num: 32, ind: "EN-53+DI", vari: 2 }, { num: 33, ind: "EV-51III", vari: 4 },
    { num: 34, ind: "FD-CHMP", vari: 3 }, { num: 35, ind: "FD-TWN", vari: 3 }, { num: 36, ind: "FD-TWRV3", vari: 3 },
    { num: 37, ind: "FU-OD", vari: 2 }, { num: 38, ind: "GB-LANC", vari: 2 }, { num: 39, ind: "HK-TM18", vari: 3 },
    { num: 40, ind: "HK-SBL", vari: 3 }, { num: 41, ind: "KH-STDT", vari: 2 }, { num: 42, ind: "KR-RV", vari: 3 },
    { num: 43, ind: "LY-IRST", vari: 4 }, { num: 44, ind: "MB-MK3", vari: 3 }, { num: 45, ind: "MB-F3+DI", vari: 3 },
    { num: 46, ind: "MB-D5", vari: 1 }, { num: 47, ind: "MB-DRCT", vari: 4 }, { num: 48, ind: "MB-TX+.5", vari: 1 },
    { num: 49, ind: "MB-TX+DI", vari: 4 }, { num: 50, ind: "MS-VS80", vari: 4 }, { num: 51, ind: "MS-J800", vari: 4 },
    { num: 52, ind: "MS-J2401", vari: 2 }, { num: 53, ind: "MS-J2000", vari: 3 }, { num: 54, ind: "MS-J2+MB", vari: 2 },
    { num: 55, ind: "MS-PLX", vari: 3 }, { num: 56, ind: "MS-J1+DI", vari: 2 }, { num: 57, ind: "MT-CFT", vari: 4 },
    { num: 58, ind: "OR-O15", vari: 4 }, { num: 59, ind: "PN-P7", vari: 2 }, { num: 60, ind: "PR-SE3", vari: 3 },
    { num: 61, ind: "PV-51II", vari: 4 }, { num: 62, ind: "PV-65MH", vari: 4 }, { num: 63, ind: "RA-NBK", vari: 3 },
    { num: 64, ind: "RL-J20", vari: 2 }, { num: 65, ind: "RL-J120", vari: 2 }, { num: 66, ind: "RV-30", vari: 2 },
    { num: 67, ind: "SA-PS1", vari: 4 }, { num: 68, ind: "SL-X8", vari: 2 }, { num: 69, ind: "SL-X9", vari: 2 },
    { num: 70, ind: "SP-1624", vari: 3 }, { num: 71, ind: "SP-1695", vari: 3 }, { num: 72, ind: "SU-BGR3", vari: 3 },
    { num: 73, ind: "VH-SP6", vari: 2 }, { num: 74, ind: "VX-A15", vari: 3 }, { num: 75, ind: "VX-A15TB", vari: 2 },
    { num: 76, ind: "VX-A30", vari: 3 }, { num: 77, ind: "VX-A30TB", vari: 3 }, { num: 78, ind: "YM-DG8", vari: 4 },
    { num: 79, ind: "YM-F112", vari: 4 }, { num: 80, ind: "YM-F115", vari: 4 }, { num: 81, ind: "RD-PET-PRE", vari: 4 },
    { num: 82, ind: "RD-PET-PRE-TRM", vari: 4 }, { num: 83, ind: "RD-MK1-PRE", vari: 4 }, { num: 84, ind: "RD-MK1-PRE-TRM", vari: 4 },
    { num: 85, ind: "RD-MK2-PRE", vari: 4 }, { num: 86, ind: "RD-MK2-PRE-TRM", vari: 4 }, { num: 87, ind: "RD-DMY-PRE", vari: 4 },
    { num: 88, ind: "RD-PRE-STWT", vari: 4 }, { num: 89, ind: "YM-CP-PRE", vari: 4 }, { num: 90, ind: "YM-CP-PRE-TRM", vari: 4 },
    { num: 91, ind: "WR-200-PRE", vari: 4 }, { num: 92, ind: "CLV-TAB-PRE", vari: 4 }, { num: 93, ind: "CLV-CMB-PRE", vari: 4 },
    { num: 94, ind: "LES-CMB-PRE", vari: 4 }, { num: 95, ind: "RL-VP-PRE", vari: 4 },
    { num: 96, ind: "— (brak w instrukcji)", vari: null, missing: true },
    { num: 97, ind: "— (brak w instrukcji)", vari: null, missing: true },
    { num: 98, ind: "— (brak w instrukcji)", vari: null, missing: true },
    { num: 99, ind: "— (brak w instrukcji)", vari: null, missing: true },
    { num: 100, ind: "AC-360", vari: 2 }, { num: 101, ind: "AP-SV4DI", vari: 2 }, { num: 102, ind: "EB-C450", vari: 2 },
    { num: 103, ind: "FD-BMNtw", vari: 2 }, { num: 104, ind: "FD-BMNsv", vari: 2 }, { num: 105, ind: "FD-BMNbk", vari: 2 },
    { num: 106, ind: "FD-STBAS", vari: 2 }, { num: 107, ind: "GK-150", vari: 3 }, { num: 108, ind: "MK-T501", vari: 3 },
    { num: 109, ind: "SW-PB20", vari: 3 }, { num: 110, ind: "SW-SM50", vari: 3 }, { num: 111, ind: "RL-CBKB", vari: 1 },
    { num: 112, ind: "LY-3C-AC", vari: 1 }, { num: 113, ind: "AC-SIM", vari: 4 }, { num: 114, ind: "AP-EXT-VIN", vari: 4 },
    { num: 115, ind: "STR-EXT", vari: 4 }, { num: 116, ind: "MG-MIN-VCF-NEG", vari: 4 }, { num: 117, ind: "MG-MIN-VCF-POS", vari: 4 },
    { num: 118, ind: "MG-MIN-VCF-TOP", vari: 3 }, { num: 119, ind: "MG-MIN-VCF-OVL", vari: 4 }, { num: 120, ind: "MG-MIN-VCF-OVL-T", vari: 4 },
    { num: 121, ind: "SSL-LCUT", vari: 4 }, { num: 122, ind: "SSL-LMCUT", vari: 4 }, { num: 123, ind: "HI-BST", vari: 4 },
    { num: 124, ind: "PARA-BST", vari: 4 }, { num: 125, ind: "BASFIL-DEP", vari: 4 }, { num: 126, ind: "BASFIL-SHL", vari: 4 },
    { num: 127, ind: "EH-SS-SPRK", vari: 4 }
  ]
};

// --- Logika interaktywnego UI ---
(function () {
  const THEME_KEY = "cts500_dsp_theme";
  const CATEGORY_LABELS = {
    all: "Wszystkie (101)",
    tone: "1: Tone (wg tonu)",
    eq: "EQ / Tone Control",
    dynamics: "Kompresor / Limiter / Enhancer",
    modulation: "Modulacja / Rotary / Tremolo",
    wah: "Wah",
    pitch: "Pitch / Ring Mod",
    amp: "Amp / Drive / Distortion / Re-Amp",
    ambient: "Delay / Reflection / Piano",
    combo: "Zestawy złożone (Combo)"
  };

  function getIndexUrl() {
    const root = document.getElementById("dsp-app");
    if (root && root.dataset.indexUrl) return root.dataset.indexUrl;
    if (typeof window.DSP_INDEX_URL === "string" && window.DSP_INDEX_URL) return window.DSP_INDEX_URL;
    return "index.html";
  }

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  let state = {
    theme: getSavedTheme(),
    tab: "presets",
    category: "all",
    search: "",
    ampVariFilter: "all",
    selectedModuleId: DSP_GUIDE_DATA.modules[0].id
  };

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch (_) {}
  }

  function resetToCenter() {
    state.tab = "presets";
    state.category = "all";
    state.search = "";
    state.ampVariFilter = "all";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderTabs() {
    const tabs = [
      { id: "presets", label: "Wybór DSP (1: Tone + 100)" },
      { id: "modules", label: "Moduły i parametry (25)" },
      { id: "amps", label: "Amp Cab Type (1–127)" },
      { id: "recipes", label: "Receptury brzmień" },
      { id: "guide", label: "Obsługa i pułapki" }
    ];
    return `
      <div class="dsp-tabs" role="tablist">
        ${tabs
          .map(
            (t) => `<button type="button" class="dsp-tab ${state.tab === t.id ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`
          )
          .join("")}
      </div>
    `;
  }

  function renderPresetsTab() {
    const q = state.search.trim().toLowerCase();
    const filtered = DSP_GUIDE_DATA.presets.filter((p) => {
      const catOk = state.category === "all" || p.category === state.category;
      const textOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.label.toLowerCase().includes(q) ||
        String(p.id).includes(q) ||
        p.modules.some((m) => m.toLowerCase().includes(q));
      return catOk && textOk;
    });

    return `
      <div class="dsp-toolbar">
        <input type="search" id="dspSearch" class="dsp-input" placeholder="Szukaj presetu, numeru lub modułu (np. Delay, Rotary, Amp Cab, Re-Amp)..." value="${escapeAttr(state.search)}" />
        <div class="dsp-chips">
          ${Object.entries(CATEGORY_LABELS)
            .map(
              ([key, label]) =>
                `<button type="button" class="dsp-chip ${state.category === key ? "active" : ""}" data-cat="${key}">${label}</button>`
            )
            .join("")}
        </div>
      </div>
      <div class="dsp-count">Wyświetlane pozycje: <strong>${filtered.length}</strong> / ${DSP_GUIDE_DATA.presets.length}</div>
      <div class="dsp-grid">
        ${
          filtered.length
            ? filtered
                .map(
                  (p) => `
              <article class="dsp-card">
                <div class="dsp-card-top">
                  <span class="dsp-badge">${p.label}</span>
                  <span class="dsp-cat-tag">${CATEGORY_LABELS[p.category] || p.category}</span>
                </div>
                <h3 class="dsp-card-title">${escapeHtml(p.name)}</h3>
                <div class="dsp-modules-chain">
                  ${p.modules.map((m) => `<span class="dsp-mod-pill">${escapeHtml(m)}</span>`).join("")}
                </div>
                ${p.note ? `<p class="dsp-note">${escapeHtml(p.note)}</p>` : ""}
              </article>
            `
                )
                .join("")
            : `<p class="dsp-empty">Brak pozycji spełniających kryteria wyszukiwania.</p>`
        }
      </div>
    `;
  }

  function renderModulesTab() {
    const q = state.search.trim().toLowerCase();
    const list = DSP_GUIDE_DATA.modules.filter(
      (m) =>
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.indicator.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.params.some((pr) => pr.name.toLowerCase().includes(q) || pr.range.toLowerCase().includes(q))
    );

    const activeMod =
      list.find((m) => m.id === state.selectedModuleId) || list[0] || DSP_GUIDE_DATA.modules[0];

    return `
      <div class="dsp-toolbar">
        <input type="search" id="dspSearch" class="dsp-input" placeholder="Szukaj modułu lub parametru (np. TmpoSync, FdbkType, Lid Type, Clean1–4)..." value="${escapeAttr(state.search)}" />
      </div>
      <div class="dsp-modules-layout">
        <aside class="dsp-mod-list">
          ${list
            .map(
              (m) => `
            <button type="button" class="dsp-mod-item ${activeMod && activeMod.id === m.id ? "active" : ""}" data-mod="${m.id}">
              <strong>${escapeHtml(m.name)}</strong>
              <span>${escapeHtml(m.indicator)}</span>
            </button>
          `
            )
            .join("")}
        </aside>
        <section class="dsp-mod-detail">
          ${
            activeMod
              ? `
            <div class="dsp-card">
              <div class="dsp-card-top">
                <span class="dsp-badge">${escapeHtml(activeMod.indicator)}</span>
                <span class="dsp-cat-tag">${escapeHtml(activeMod.group)}</span>
              </div>
              <h3 class="dsp-card-title">${escapeHtml(activeMod.name)}</h3>
              <p class="dsp-desc">${escapeHtml(activeMod.description)}</p>
              <h4>Parametry modułu</h4>
              <div class="dsp-table-wrap">
                <table class="dsp-table">
                  <thead>
                    <tr>
                      <th>Wskaźnik</th>
                      <th>Parametr</th>
                      <th>Zakres / wartości</th>
                      <th>Uwagi</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${activeMod.params
                      .map(
                        (pr) => `
                      <tr>
                        <td><code>${escapeHtml(pr.ind)}</code></td>
                        <td>${escapeHtml(pr.name)}</td>
                        <td><strong>${escapeHtml(pr.range)}</strong></td>
                        <td>${escapeHtml(pr.note || "")}</td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
              ${
                activeMod.id === "drive"
                  ? `
                <h4>Typy Drive 1–20 (EN-298)</h4>
                <div class="dsp-table-wrap">
                  <table class="dsp-table">
                    <thead><tr><th>Typy</th><th>Wyświetlacz</th><th>Opis</th></tr></thead>
                    <tbody>
                      ${DSP_GUIDE_DATA.driveTypes
                        .map(
                          (d) =>
                            `<tr><td>${escapeHtml(d.range)}</td><td><code>${escapeHtml(d.display)}</code></td><td>${escapeHtml(d.desc)}</td></tr>`
                        )
                        .join("")}
                    </tbody>
                  </table>
                </div>
              `
                  : ""
              }
            </div>
          `
              : ""
          }
        </section>
      </div>
    `;
  }

  function renderAmpsTab() {
    const q = state.search.trim().toLowerCase();
    const filtered = DSP_GUIDE_DATA.ampCabTypes.filter((a) => {
      const variOk =
        state.ampVariFilter === "all" ||
        (state.ampVariFilter === "missing" && a.missing) ||
        String(a.vari) === state.ampVariFilter;
      const textOk =
        !q ||
        String(a.num).includes(q) ||
        a.ind.toLowerCase().includes(q) ||
        (a.vari && String(a.vari).includes(q));
      return variOk && textOk;
    });

    return `
      <div class="dsp-toolbar">
        <input type="search" id="dspSearch" class="dsp-input" placeholder="Szukaj Amp Cab po numerze (1–127) lub wskaźniku (np. VX-A30, MS-J800, RD-PET-PRE)..." value="${escapeAttr(state.search)}" />
        <div class="dsp-chips">
          ${["all", "1", "2", "3", "4", "missing"]
            .map((v) => {
              const label =
                v === "all"
                  ? "Wszystkie (1–127)"
                  : v === "missing"
                  ? "Brak w instrukcji (96–99)"
                  : `Vari: ${v}`;
              return `<button type="button" class="dsp-chip ${state.ampVariFilter === v ? "active" : ""}" data-vari="${v}">${label}</button>`;
            })
            .join("")}
        </div>
      </div>
      <p class="dsp-note">
        Uwaga z instrukcji (EN-299–300): pozycje <strong>96–99 nie występują</strong>, a parametr Drive modułu Amp Cab podaje zakres typu <strong>1–92</strong>, mimo że lista kończy się na 127. Liczba wariacji (<strong>Vari 1–4</strong>) zmienia ustawienia aktualnie wybranego amp.
      </p>
      <div class="dsp-amp-grid">
        ${filtered
          .map(
            (a) => `
          <div class="dsp-amp-cell ${a.missing ? "missing" : ""}">
            <span class="dsp-amp-num">#${a.num}</span>
            <code class="dsp-amp-ind">${escapeHtml(a.ind)}</code>
            <span class="dsp-amp-vari">${a.vari ? `Vari: ${a.vari}` : "—"}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderRecipesTab() {
    return `
      <div class="dsp-grid">
        ${DSP_GUIDE_DATA.recipes
          .map(
            (r) => `
          <article class="dsp-card">
            <div class="dsp-card-top">
              <span class="dsp-badge">${escapeHtml(r.tag)}</span>
              <span class="dsp-ref">${escapeHtml(r.presetRef)}</span>
            </div>
            <h3 class="dsp-card-title">${escapeHtml(r.title)}</h3>
            <ol class="dsp-recipe-steps">
              ${r.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
            </ol>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderGuideTab() {
    return `
      <div class="dsp-guide-section">
        <h3>Obsługa Active DSP krok po kroku</h3>
        <div class="dsp-steps">
          ${DSP_GUIDE_DATA.workflow
            .map(
              (w) => `
            <div class="dsp-step-card">
              <div class="dsp-step-head">
                <span class="dsp-step-num">Krok ${w.step}</span>
                <span class="dsp-badge">${escapeHtml(w.button)}</span>
                <span class="dsp-ref">${escapeHtml(w.ref)}</span>
              </div>
              <h4>${escapeHtml(w.title)}</h4>
              <p>${escapeHtml(w.details)}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <h3>Home Customization — skróty (EN-302)</h3>
        <div class="dsp-table-wrap">
          <table class="dsp-table">
            <thead><tr><th>Pozycja</th><th>Działanie</th></tr></thead>
            <tbody>
              ${DSP_GUIDE_DATA.homeCustomization
                .map((h) => `<tr><td><strong>${escapeHtml(h.item)}</strong></td><td>${escapeHtml(h.desc)}</td></tr>`)
                .join("")}
            </tbody>
          </table>
        </div>

        <h3>Ważne zależności i pułapki w instrukcji</h3>
        <div class="dsp-grid">
          ${DSP_GUIDE_DATA.gotchas
            .map(
              (g) => `
            <article class="dsp-card">
              <div class="dsp-card-top">
                <span class="dsp-badge">${escapeHtml(g.tag)}</span>
                <span class="dsp-ref">${escapeHtml(g.ref)}</span>
              </div>
              <h4 class="dsp-card-title">${escapeHtml(g.title)}</h4>
              <p class="dsp-desc">${escapeHtml(g.text)}</p>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function render() {
    applyTheme();
    const root = document.getElementById("dsp-app") || document.body;
    let bodyHtml = "";
    if (state.tab === "presets") bodyHtml = renderPresetsTab();
    else if (state.tab === "modules") bodyHtml = renderModulesTab();
    else if (state.tab === "amps") bodyHtml = renderAmpsTab();
    else if (state.tab === "recipes") bodyHtml = renderRecipesTab();
    else bodyHtml = renderGuideTab();

    const themeBtnLabel = state.theme === "dark" ? "☀️ Jasny motyw" : "🌙 Ciemny motyw";
    const indexUrl = getIndexUrl();

    root.innerHTML = `
      <div class="dsp-container" id="dsp-top">
        <header class="dsp-header">
          <div>
            <h1>Casio CT-S500 — Przewodnik Active DSP</h1>
            <p class="dsp-subtitle">101 pozycji wyboru (1: Tone + 100 presetów), 25 modułów, parametry (Delay, Drive i in.), 127 typów Amp Cab, receptury i obsługa panelu.</p>
          </div>
          <div class="dsp-actions">
            <a href="${escapeAttr(indexUrl)}" id="dspIndexLink" class="dsp-action-btn dsp-link-btn" title="Wróć do modułów.html">← Moduły</a>
        
            <button type="button" id="dspThemeBtn" class="dsp-action-btn" title="Przełącz motyw jasny/ciemny">${themeBtnLabel}</button>
          </div>
        </header>
        ${renderTabs()}
        <main class="dsp-main">${bodyHtml}</main>
      </div>
      <button type="button" id="dspFloatingCenter" class="dsp-floating-center" title="Powrót do centrum (góra + reset)">⌖ Centrum</button>
    `;

    bindEvents();
  }

  function bindEvents() {
    const themeBtn = document.getElementById("dspThemeBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        render();
      });
    }

    const centerBtn = document.getElementById("dspCenterBtn");
    if (centerBtn) centerBtn.addEventListener("click", resetToCenter);

    const floatingCenter = document.getElementById("dspFloatingCenter");
    if (floatingCenter) floatingCenter.addEventListener("click", resetToCenter);

    document.querySelectorAll(".dsp-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.dataset.tab;
        state.search = "";
        render();
      });
    });

    const searchInput = document.getElementById("dspSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.search = e.target.value;
        renderPartialList();
      });
    }

    document.querySelectorAll(".dsp-chip[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        render();
      });
    });

    document.querySelectorAll(".dsp-chip[data-vari]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.ampVariFilter = btn.dataset.vari;
        render();
      });
    });

    document.querySelectorAll(".dsp-mod-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedModuleId = btn.dataset.mod;
        render();
      });
    });
  }

  function renderPartialList() {
    const cursorPos = document.getElementById("dspSearch")?.selectionStart ?? state.search.length;
    render();
    const nextInput = document.getElementById("dspSearch");
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(cursorPos, cursorPos);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();