import type { City } from './types';

export const dusseldorf: City = {
  slug: 'dusseldorf',
  country: 'DE',
  realizacjeCity: 'Düsseldorf',
  areaServed: 'Düsseldorf',
  checkedAt: '2026-12-03',
  sources: [
    {
      label: 'Messe Düsseldorf: Technical Guidelines, obowiązują od 1.01.2027 (PDF)',
      url: 'https://standconstruction.messe-duesseldorf.de/cgi-bin/md_sb/lib/all/lob/return_download.cgi/tr2027_en.pdf?ticket=g_u_e_s_t&bid=5129&no_mime_type=0',
    },
    {
      label: 'Messe Düsseldorf: wytyczne techniczne, strona z dokumentami',
      url: 'https://standconstruction.messe-duesseldorf.de/en/General_Information/Technical_Guidelines',
    },
    {
      label: 'Messe Düsseldorf: boot 2027, terminy montażu i demontażu',
      url: 'https://standconstruction.messe-duesseldorf.de/en/Trade_Fairs_Events/Overview_6',
    },
    {
      label: 'Messe Düsseldorf: ProWein 2027, terminy montażu i zasady zabudowy',
      url: 'https://standconstruction.messe-duesseldorf.de/en/Trade_Fairs_Events/Overview_17',
    },
    {
      label: 'Messe Düsseldorf: zasady wjazdu na boot 2027 (PDF)',
      url: 'https://standconstruction.messe-duesseldorf.de/cgi-bin/md_sb/lib/pub/object/downloadfile.cgi/trafficregulations_boot.pdf?oid=2648&lang=2&ticket=g_u_e_s_t',
    },
    {
      label: 'Messe Düsseldorf: teren targowy w liczbach (2023)',
      url: 'https://www.messe-duesseldorf.com/cgi-bin/md_home/lib/pub/tt.cgi?oid=2105&lang=2&ticket=g_u_e_s_t',
    },
    {
      label: 'Messe Düsseldorf: kalendarz targów',
      url: 'https://www.messe-duesseldorf.com/en/Trade_Fairs_Events/Trade_fairs_national_international',
    },
  ],
  content: {
    pl: {
      name: 'Düsseldorf',
      inCity: 'w Düsseldorfie',
      metaTitle: 'Stoiska targowe Düsseldorf: zabudowa na Messe Düsseldorf',
      metaDescription:
        'Zabudowa stoisk na Messe Düsseldorf: boot, ProWein, MEDICA, A+A. Termin zgłoszenia projektu, wysokości w halach, podwieszenia, godziny montażu i targi 2027.',
      h1: 'Stoiska targowe w Düsseldorfie',
      lead:
        'Projektujemy i budujemy stoiska na targi w Düsseldorfie. Stoisko powstaje w całości u nas w Polsce, na Messe Düsseldorf przywozimy gotowe elementy i składamy je na miejscu. W Niemczech budowaliśmy już w Kolonii, na targach FSB 2023.',
      venuesHeading: 'Messe Düsseldorf w liczbach',
      venues: [
        {
          name: 'Messe Düsseldorf',
          address: 'Messeplatz, Stockumer Kirchstraße 61, 40474 Düsseldorf',
          facts: [
            '262 727 m² powierzchni w halach i 43 000 m² terenu otwartego (dane Messe Düsseldorf za 2023 r.)',
            'Wysokość użytkowa hal: 8 m w halach 3-5 i 9-14, 12,55 m w halach 15-17, 14,50 m w halach 8a i 8b, 14,90 m w hali 1',
            'Na poziomach górnych (m.in. 6.1, 7.1 i 7.2) posadzka przenosi do 5 kN/m², czyli 500 kg/m². Na parterze eksponaty powyżej 10 t/m² wymagają konstrukcji rozkładającej ciężar',
          ],
        },
      ],
      rulesHeading: 'Co trzeba wiedzieć przed zabudową na Messe Düsseldorf',
      rulesLead:
        'Najważniejsze zasady z wytycznych technicznych Messe Düsseldorf na 2027 rok. Organizator konkretnych targów może je zaostrzyć, dlatego przy każdym projekcie sprawdzamy warunki danej edycji.',
      rules: [
        {
          title: 'Projekt do akceptacji',
          items: [
            'Stoisko parterowe w hali, zgodne z wytycznymi, nie wymaga przedkładania rysunków',
            'Stoiska piętrowe, konstrukcje specjalne, stoiska mobilne i cała zabudowa na terenie otwartym wymagają zgody Messe Düsseldorf',
            'Dokumenty: zwymiarowane rysunki w skali co najmniej 1:100, po niemiecku albo angielsku, w PDF, najpóźniej 6 tygodni przed rozpoczęciem montażu',
            'Przy stoiskach piętrowych i konstrukcjach specjalnych dochodzą obliczenia statyczne według norm niemieckich, opis konstrukcji i plan dróg ewakuacyjnych',
            'Projekt stoiska parterowego można dać do płatnego sprawdzenia: 115 euro netto w 2027 r., po terminie 6 tygodni o 35% drożej',
          ],
        },
        {
          title: 'Wysokość zabudowy',
          items: [
            'Hale 3-5 i 9-14: do 6 m. Hale 1, 7a, 8a, 8b i 15-17: do 8 m',
            'Hala 6: 8 m w środkowej części, 6 m przy galerii, 3,2 m na galerii',
            'Hala 7.0: 4 m, hale 7.1 i 7.2: 3 m, foyer hali 1: 2,5 m',
            'Na stoiskach przy ścianach hal, za którymi są restauracje, limit to 3,2 m',
            'Targi mogą ustalić własne limity. ProWein 2027: 6 m razem z podwieszeniami w halach 1, 3-5 i 7a, 4 m w hali 7.0',
          ],
        },
        {
          title: 'Ściany, sufit, piętro',
          items: [
            'Tylne ściany o wysokości 2,5 m i więcej mają być czyste i neutralne: białe, szare albo beżowe',
            'Od strony alejki zamknięta ściana może zająć najwyżej około 30% długości boku',
            'Stoisko ma być otwarte od góry. Zamknięty sufit bez tryskaczy do 30 m², większy wymaga instalacji tryskaczowej',
            'Piętro może zająć do 50% powierzchni stoiska i najwyżej 300 m². Powyżej 30 m² potrzebne są tryskacze, każda kondygnacja ma mieć co najmniej 2,5 m w świetle',
            'Stoisk piętrowych nie buduje się m.in. w halach 7.0-7.2, na poziomie 6.1 i w foyer hali 1. ProWein 2027 nie dopuszcza ich wcale',
          ],
        },
        {
          title: 'Materiały i prace w hali',
          items: [
            'Materiały trudno zapalne: klasa B1 według DIN 4102 albo co najmniej C-s3, d0 według EN 13501',
            'Szkło tylko bezpieczne klejone',
            'Wykładziny mocuje się taśmą, która schodzi bez śladów (PE/PP). Kotwienie w posadzce jest zabronione',
            'Farby rozpuszczalnikowe i malowanie natryskowe są zabronione. Spawanie i cięcie tylko za pisemną zgodą straży pożarnej Messe Düsseldorf',
            'Maszyny do drewna tylko z odciągiem wiórów, pił łańcuchowych nie wolno używać',
          ],
        },
        {
          title: 'Podwieszenia',
          items: [
            'Uchwyty w konstrukcji sufitu hali montuje wyłącznie Messe Düsseldorf. Zamawia się je w systemie zamówień online, w pozycji „Suspensions”',
            'Jeden punkt przenosi do 50 kg, obciążenie trzeba wykazać obliczeniami',
            'W halach 7.0-7.2 i 15-17 podwieszenia tylko po indywidualnym zapytaniu',
          ],
        },
        {
          title: 'Montaż i wjazd',
          items: [
            'Standardowe godziny montażu i demontażu: 7:30-20:00, w ostatnim dniu montażu do 22:00. Każde targi podają własny harmonogram',
            'boot 2027: montaż w halach 1 i 3-6 od 14 stycznia 7:30 do 22 stycznia 22:00, całą dobę. Demontaż w halach 1 i 3-5 od 31 stycznia 18:00 do 4 lutego 16:00',
            'ProWein 2027: montaż 3-5 marca w godzinach 7:00-22:00 i 6 marca 7:00-20:00, bez pracy w nocy. Demontaż od 9 marca 17:00 do 11 marca 16:00',
            'Wjazd na boot 2027: kaucja 100 euro gotówką i najwyżej 60 minut na terenie, po przekroczeniu czasu kaucja przepada. Ciężarówki powyżej 7,49 t jadą najpierw na parking P1 i wjeżdżają z kodem PIN zarezerwowanego slotu',
            'Ciężarówek powyżej 7,49 t nie wolno rozładowywać ręcznie. Rozładunek wózkiem albo dźwigiem wykonują tylko spedytorzy dopuszczeni przez Messe Düsseldorf',
          ],
        },
      ],
      fairsHeading: 'Najważniejsze targi w Düsseldorfie w 2027 roku',
      fairs: [
        { name: 'boot Düsseldorf', when: '23-31.01.2027' },
        { name: 'ProWein', when: '7-9.03.2027' },
        { name: 'GIFA, METEC, THERMPROCESS, NEWCAST', when: '21-25.06.2027' },
        { name: 'CARAVAN SALON', when: '27.08-5.09.2027' },
        { name: 'REHACARE', when: '15-18.09.2027' },
        { name: 'A+A', when: '19-22.10.2027' },
        { name: 'MEDICA i COMPAMED', when: '15-18.11.2027' },
      ],
      faq: [
        {
          q: 'Ile wcześniej trzeba zgłosić projekt stoiska na Messe Düsseldorf?',
          a: 'Stoisko parterowe w hali nie wymaga zatwierdzania rysunków. Stoiska piętrowe, konstrukcje specjalne i zabudowa na terenie otwartym wymagają zgody, a dokumenty trzeba wysłać najpóźniej 6 tygodni przed rozpoczęciem montażu. Przy targach za granicą radzimy zacząć 4-6 miesięcy przed terminem.',
        },
        {
          q: 'Jak wysokie może być stoisko w Düsseldorfie?',
          a: 'Zależy od hali: do 6 m w halach 3-5 i 9-14, do 8 m w halach 1, 7a, 8a, 8b i 15-17, niżej na poziomach 7.0-7.2. Organizator konkretnych targów może ten limit zmienić, więc zawsze sprawdzamy warunki danej edycji.',
        },
        {
          q: 'Czy można podwiesić oświetlenie albo baner pod sufitem hali?',
          a: 'Tak. Uchwyty montuje wyłącznie Messe Düsseldorf, zamawia się je w systemie zamówień online. Jeden punkt przenosi do 50 kg. W halach 7.0-7.2 i 15-17 podwieszenia są możliwe tylko po indywidualnym zapytaniu.',
        },
        {
          q: 'Czy na Messe Düsseldorf można postawić stoisko piętrowe?',
          a: 'W większości hal tak, poza m.in. halami 7.0-7.2 i poziomem 6.1. Piętro może zająć do 50% powierzchni stoiska i najwyżej 300 m², a projekt z obliczeniami statycznymi trzeba zgłosić 6 tygodni przed montażem. Część targów stoisk piętrowych nie dopuszcza, np. ProWein 2027.',
        },
        {
          q: 'Kiedy odbędą się K, drupa i interpack?',
          a: 'Nie w 2027 roku. drupa: 9-17 maja 2028, K: 18-25 października 2028, interpack: 10-15 czerwca 2029.',
        },
        {
          q: 'Ile kosztuje stoisko na targach w Düsseldorfie?',
          a: 'Zależy od metrażu i wykończenia. Widełki wyżej dotyczą targów w Polsce, przy targach w Niemczech dochodzą transport i noclegi ekipy. Dokładną wycenę dajemy po briefie w ciągu jednego dnia roboczego.',
        },
      ],
    },
    en: {
      name: 'Düsseldorf',
      inCity: 'in Düsseldorf',
      metaTitle: 'Exhibition stands in Düsseldorf: stand builder for Messe Düsseldorf',
      metaDescription:
        'Stand design and build for fairs at Messe Düsseldorf: boot, ProWein, MEDICA, A+A. Approval deadline, height limits per hall, rigging, build-up hours, 2027 dates.',
      h1: 'Exhibition stands in Düsseldorf',
      lead:
        'We design and build stands for trade fairs in Düsseldorf. The whole stand is made in our workshop in Poland. We bring finished elements to Messe Düsseldorf and assemble them on site. In Germany we have already built in Cologne, at FSB 2023.',
      venuesHeading: 'Messe Düsseldorf in numbers',
      venues: [
        {
          name: 'Messe Düsseldorf',
          address: 'Messeplatz, Stockumer Kirchstraße 61, 40474 Düsseldorf, Germany',
          facts: [
            '262,727 m² of hall space and 43,000 m² of open-air area (Messe Düsseldorf figures for 2023)',
            'Usable hall height: 8 m in halls 3-5 and 9-14, 12.55 m in halls 15-17, 14.50 m in halls 8a and 8b, 14.90 m in hall 1',
            'Upper levels (including 6.1, 7.1 and 7.2) take floor loads of up to 5 kN/m², or 500 kg/m². On the ground floor, exhibits over 10 t/m² need a load-spreading support structure',
          ],
        },
      ],
      rulesHeading: 'What to know before building a stand at Messe Düsseldorf',
      rulesLead:
        'The key points of the Messe Düsseldorf Technical Guidelines for 2027. The organiser of a specific fair can tighten them, so we check the conditions of each edition for every project.',
      rules: [
        {
          title: 'Design approval',
          items: [
            'A single-storey stand in a hall that follows the guidelines needs no drawings submitted',
            'Two-storey stands, special structures, mobile stands and everything built outdoors need clearance from Messe Düsseldorf',
            'Documents: dimensioned plans at a scale of at least 1:100, in German or English, as PDF, no later than 6 weeks before set-up starts',
            'Two-storey stands and special structures also need a structural analysis to German standards, a description and an escape route plan',
            'A single-storey design can be sent for an optional paid check: EUR 115 plus VAT in 2027, 35% more if sent later than 6 weeks before set-up',
          ],
        },
        {
          title: 'Construction height',
          items: [
            'Halls 3-5 and 9-14: up to 6 m. Halls 1, 7a, 8a, 8b and 15-17: up to 8 m',
            'Hall 6: 8 m in the inner section, 6 m next to the gallery, 3.2 m on the gallery',
            'Hall 7.0: 4 m, halls 7.1 and 7.2: 3 m, foyer of hall 1: 2.5 m',
            'Stands along hall walls with restaurants behind them are limited to 3.2 m',
            'Fairs can set their own limits. ProWein 2027: 6 m including suspensions in halls 1, 3-5 and 7a, 4 m in hall 7.0',
          ],
        },
        {
          title: 'Walls, ceiling, upper floor',
          items: [
            'Back panels 2.5 m high or more must be clean and neutral: white, grey or beige',
            'On an aisle side, the enclosed part may take up no more than about 30%',
            'The stand must be open at the top. A closed ceiling without sprinklers is allowed up to 30 m², anything larger needs sprinklers',
            'An upper floor may cover up to 50% of the stand and no more than 300 m². Over 30 m² it needs sprinklers, and each level must have a clear height of at least 2.5 m',
            'Two-storey stands cannot be built in halls 7.0-7.2, on level 6.1 or in the foyer of hall 1, among others. ProWein 2027 does not permit them at all',
          ],
        },
        {
          title: 'Materials and work in the hall',
          items: [
            'Flame-retardant materials: class B1 under DIN 4102 or at least C-s3, d0 under EN 13501',
            'Only laminated safety glass',
            'Floor coverings are fixed with tape that comes off without residue (PE/PP). Anchoring in the hall floor is not allowed',
            'Solvent-based paints and spray painting are prohibited. Welding and cutting only with written permission from the Messe Düsseldorf fire service',
            'Woodworking machines only with chip extraction, chain saws are not permitted',
          ],
        },
        {
          title: 'Rigging',
          items: [
            'Mounting brackets in the hall ceiling structure are fitted by Messe Düsseldorf only. They are ordered under “Suspensions” in the Online Order System',
            'Each point takes up to 50 kg, and the load must be proven by a calculation',
            'In halls 7.0-7.2 and 15-17 suspensions are available on request only',
          ],
        },
        {
          title: 'Build-up and vehicle access',
          items: [
            'Standard construction and dismantling hours: 7:30-20:00, until 22:00 on the last construction day. Each fair publishes its own schedule',
            'boot 2027: construction in halls 1 and 3-6 from 14 January 7:30 to 22 January 22:00, around the clock. Dismantling in halls 1 and 3-5 from 31 January 18:00 to 4 February 16:00',
            'ProWein 2027: construction on 3-5 March from 7:00 to 22:00 and on 6 March from 7:00 to 20:00, no night work. Dismantling from 9 March 17:00 to 11 March 16:00',
            'Access at boot 2027: EUR 100 cash deposit and a maximum of 60 minutes on the grounds; the deposit is lost if you stay longer. Trucks over 7.49 t report to car park P1 first and enter with the PIN of their booked slot',
            'Trucks over 7.49 t may not be unloaded by hand. Unloading by forklift or crane is done only by forwarders authorised by Messe Düsseldorf',
          ],
        },
      ],
      fairsHeading: 'Major trade fairs in Düsseldorf in 2027',
      fairs: [
        { name: 'boot Düsseldorf', when: '23-31.01.2027' },
        { name: 'ProWein', when: '7-9.03.2027' },
        { name: 'GIFA, METEC, THERMPROCESS, NEWCAST', when: '21-25.06.2027' },
        { name: 'CARAVAN SALON', when: '27.08-5.09.2027' },
        { name: 'REHACARE', when: '15-18.09.2027' },
        { name: 'A+A', when: '19-22.10.2027' },
        { name: 'MEDICA and COMPAMED', when: '15-18.11.2027' },
      ],
      faq: [
        {
          q: 'How early must the stand design be submitted at Messe Düsseldorf?',
          a: 'A single-storey stand in a hall needs no drawings approved. Two-storey stands, special structures and anything outdoors need clearance, and the documents must be sent no later than 6 weeks before set-up starts. For fairs abroad we advise starting 4-6 months before the date.',
        },
        {
          q: 'How high can a stand be in Düsseldorf?',
          a: 'It depends on the hall: up to 6 m in halls 3-5 and 9-14, up to 8 m in halls 1, 7a, 8a, 8b and 15-17, lower on levels 7.0-7.2. The organiser of a specific fair can change the limit, so we always check the conditions of that edition.',
        },
        {
          q: 'Can lighting or a banner be hung from the hall ceiling?',
          a: 'Yes. The brackets are fitted by Messe Düsseldorf only and ordered in the Online Order System. Each point takes up to 50 kg. In halls 7.0-7.2 and 15-17 suspensions are available on request only.',
        },
        {
          q: 'Can I have a two-storey stand at Messe Düsseldorf?',
          a: 'In most halls yes, except halls 7.0-7.2 and level 6.1, among others. The upper floor may cover up to 50% of the stand and no more than 300 m², and the design with a structural analysis must be submitted 6 weeks before set-up. Some fairs do not permit two-storey stands, for example ProWein 2027.',
        },
        {
          q: 'When are K, drupa and interpack?',
          a: 'Not in 2027. drupa: 9-17 May 2028, K: 18-25 October 2028, interpack: 10-15 June 2029.',
        },
        {
          q: 'How much does a stand at a Düsseldorf fair cost?',
          a: 'It depends on floor area and finish. The ranges above are for fairs in Poland; for fairs in Germany, transport and crew accommodation come on top. We give an exact quote after the brief within one working day.',
        },
      ],
    },
  },
};
