import type { City } from './types';

const MF_DOCS =
  'https://www.messefrankfurt.com/content/dam/messefrankfurt-redaktion/corporate/documents/en/services';

export const frankfurt: City = {
  slug: 'frankfurt',
  country: 'DE',
  realizacjeCity: 'Frankfurt',
  areaServed: 'Frankfurt am Main',
  checkedAt: '2026-12-03',
  sources: [
    {
      label: 'Messe Frankfurt: Technical Guidelines, stan na wrzesień 2025 (PDF)',
      url: `${MF_DOCS}/technical-information/technical-guidelines-messe-frankfurt-2026-with-construction-heights.pdf`,
    },
    {
      label: 'Messe Frankfurt: zatwierdzanie projektu stoiska (PDF)',
      url: `${MF_DOCS}/technical-information/factsheet-stand-construction-authorisation-2026.pdf`,
    },
    {
      label: 'Messe Frankfurt: wysokości zabudowy w halach (PDF)',
      url: `${MF_DOCS}/technical-information/factsheet-construction-heights.pdf`,
    },
    {
      label: 'Messe Frankfurt: podwieszenia (PDF)',
      url: `${MF_DOCS}/technical-information/factsheet-suspensions.pdf`,
    },
    {
      label: 'Messe Frankfurt: zasady wjazdu na Heimtextil 2027 (PDF)',
      url: `${MF_DOCS}/parking-and-traffic-regulations-/parking-and-traffic-regulations-heimtextil-2027.pdf`,
    },
    {
      label: 'Messe Frankfurt: teren targowy',
      url: 'https://www.messefrankfurt.com/frankfurt/en/location.html',
    },
    {
      label: 'Messe Frankfurt: usługi techniczne i dokumenty',
      url: 'https://www.messefrankfurt.com/frankfurt/en/services/technology.html',
    },
    {
      label: 'Heimtextil: informacje dla wystawców',
      url: 'https://heimtextil.messefrankfurt.com/frankfurt/en/planning-preparation/exhibitors.html',
    },
    {
      label: 'Ambiente: informacje dla wystawców',
      url: 'https://ambiente.messefrankfurt.com/frankfurt/en/planning-preparation/exhibitors.html',
    },
    { label: 'ISH', url: 'https://ish.messefrankfurt.com/frankfurt/en.html' },
    { label: 'IMEX Frankfurt', url: 'https://frankfurt.imexevents.com/' },
    { label: 'ACHEMA', url: 'https://www.achema.de/en' },
    { label: 'Eurobike', url: 'https://eurobike.com/frankfurt/en.html' },
    { label: 'Frankfurter Buchmesse', url: 'https://www.buchmesse.de/en' },
    { label: 'Formnext', url: 'https://formnext.mesago.com/frankfurt/en.html' },
    { label: 'Automechanika', url: 'https://automechanika.messefrankfurt.com/frankfurt/en.html' },
    { label: 'Light + Building', url: 'https://light-building.messefrankfurt.com/frankfurt/en.html' },
  ],
  content: {
    pl: {
      name: 'Frankfurt',
      inCity: 'we Frankfurcie',
      metaTitle: 'Stoiska targowe Frankfurt: zabudowa na Messe Frankfurt',
      metaDescription:
        'Zabudowa stoisk na Messe Frankfurt: Heimtextil, Ambiente, ISH, ACHEMA, Formnext. Zgłoszenie projektu, wysokości w halach, podwieszenia, montaż i targi 2027.',
      h1: 'Stoiska targowe we Frankfurcie',
      lead:
        'Projektujemy i budujemy stoiska na targi we Frankfurcie nad Menem. Stoisko powstaje w całości u nas w Polsce, na Messe Frankfurt przywozimy gotowe elementy i składamy je na miejscu. W Niemczech budowaliśmy już w Kolonii, na targach FSB 2023.',
      venuesHeading: 'Messe Frankfurt w liczbach',
      venues: [
        {
          name: 'Messe Frankfurt',
          address: 'Ludwig-Erhard-Anlage 1, 60327 Frankfurt am Main',
          facts: [
            'Około 400 000 m² powierzchni w halach i około 60 000 m² terenu zewnętrznego',
            'Hale mają po kilka poziomów (np. 3.0 i 3.1, 4.0-4.2, 9.0-9.3). Dopuszczalna wysokość zabudowy i podwieszenia zależą od poziomu',
            'Wjazd na teren tylko przez punkt odprawy (Check-In), po wcześniejszej rejestracji pojazdu online',
          ],
        },
      ],
      rulesHeading: 'Co trzeba wiedzieć przed zabudową na Messe Frankfurt',
      rulesLead:
        'Najważniejsze zasady z wytycznych technicznych Messe Frankfurt. Organizator konkretnych targów może je zmienić, a targi gościnne (np. ACHEMA, Frankfurter Buchmesse) mają własne limity wysokości.',
      rules: [
        {
          title: 'Projekt do akceptacji',
          items: [
            'Planów nie trzeba zatwierdzać dla stoisk parterowych do 100 m² i do 4 m wysokości, które nie są konstrukcją specjalną',
            'Płatnego zezwolenia wymagają stoiska powyżej 100 m², piętrowe, mobilne, na terenie zewnętrznym i konstrukcje specjalne',
            'Konstrukcja specjalna to m.in. zabudowa powyżej 4 m, zamknięty sufit, podest wyższy niż 0,20 m, konstrukcje szklane i elementy ruchome',
            'Plany w PDF (rzuty, przekroje i widoki perspektywiczne, po angielsku albo niemiecku) wysyła się najpóźniej 6 tygodni przed rozpoczęciem montażu przez messefrankfurt.com/standapproval',
            'Budowy nie wolno zacząć, zanim plany wrócą z pieczątką zatwierdzenia',
          ],
        },
        {
          title: 'Wysokość zabudowy',
          items: [
            'Stoiska do 30 m²: najwyżej 4 m. Większe stoiska mogą być wyższe, zależnie od hali',
            'Większe stoiska: do 8 m w halach 3.0, 3.1, 5.1, 8.0, 11.0, 11.1, 12.0 i 12.1 (niżej przy ścianach hali), 7,5 m w 9.0, 7 m w 4.0, 6,5 m w 1.2, 6 m w 6.0, 5 m w 5.0',
            'Poziomy z niższym limitem: 4 m w 1.1, 4.1, 4.2 i 9.1-9.3, 3,7 m w 6.1 i 6.2, 3,5 m w 10.2-10.4, 3 m w 10.0 i 10.1',
            'Tabela dotyczy targów organizowanych przez Messe Frankfurt. Przy targach gościnnych limit podaje ich organizator',
          ],
        },
        {
          title: 'Ściany, sufit, piętro',
          items: [
            'Tył stoiska od strony sąsiada ma być od wysokości 2,50 m gładki i biały, albo odsunięty co najmniej 1 m od granicy',
            'Front od strony alejki powinien być w 70% otwarty. Długie zamknięte ściany wzdłuż alejek są niedozwolone',
            'Sufit jest otwarty, gdy przykryte jest najwyżej 30% powierzchni. Bez dodatkowych środków można zamknąć do 30 m² w jednym kawałku, nie więcej niż połowę stoiska',
            'Większy zamknięty sufit wymaga zezwolenia i zabezpieczeń przeciwpożarowych: do 100 m² sygnalizacja pożaru, powyżej 100 m² hydranty ścienne, od 401 m² tryskacze',
            'Stoisko piętrowe: co najmniej 2,30 m w świetle. Piętro o powierzchni 30 m² lub większej wymaga automatycznej sygnalizacji pożaru. W hali 5.0 stoisk piętrowych się nie buduje',
          ],
        },
        {
          title: 'Materiały i prace w hali',
          items: [
            'Materiały co najmniej trudno zapalne: klasa B1 według DIN 4102 albo C-s2, d2 według EN 13501-1, nad głową C-s2, d0. Atesty trzeba mieć na stoisku',
            'W konstrukcjach szklanych tylko szkło bezpieczne',
            'Wykładziny mocuje się dwustronną taśmą PE/PP, która schodzi bez śladów. Kotwienie w posadzce jest zabronione',
            'Pistolety natryskowe oraz farby i lakiery z rozpuszczalnikami są zabronione. Spawanie, cięcie i szlifowanie tylko po zgłoszeniu i za zgodą Messe Frankfurt',
            'Maszyny do drewna tylko z odciągiem wiórów. Własnych wózków widłowych nie wolno używać',
          ],
        },
        {
          title: 'Podwieszenia',
          items: [
            'Podwieszenia wykonuje tylko Messe Frankfurt i jej wykonawcy',
            'Zapytanie ze szkicem punktów i obciążeniami składa się najpóźniej 6 tygodni przed rozpoczęciem targów',
            'Lekkie obciążenia do 50 kg na punkt. Cięższe, do 250 kg, po zapytaniu w halach 1.1, 4.0-4.2, 6.0-6.2, 9.0-9.3 i 10.1-10.3',
            'W hali 10.0 podwieszeń nie ma. Najniższy punkt podwieszenia to 2,30 m nad posadzką',
          ],
        },
        {
          title: 'Montaż i wjazd',
          items: [
            'Montaż zaczyna się zwykle 5 dni kalendarzowych przed otwarciem targów i trwa całą dobę. W ostatnim dniu prace kończy się zwykle o 15:00',
            'Demontaż trzeba zakończyć do końca drugiego dnia kalendarzowego po targach',
            'Heimtextil 2027 (12-15 stycznia): montaż od czwartku 7 stycznia 7:00 bez przerwy do poniedziałku 11 stycznia 22:00. Demontaż od 15 stycznia 20:00 do 17 stycznia 23:00',
            'Ambiente 2027: montaż od 23 stycznia, demontaż od 2 lutego 20:30 do 5 lutego 21:00',
            'Heimtextil 2027: auta do 3,5 t wjeżdżają na godzinę za kaucją 100 euro',
          ],
        },
      ],
      fairsHeading: 'Najważniejsze targi we Frankfurcie w 2027 roku',
      fairs: [
        { name: 'Heimtextil', when: '12-15.01.2027' },
        { name: 'Ambiente i Christmasworld', when: '29.01-2.02.2027' },
        { name: 'ISH', when: '15-19.03.2027' },
        { name: 'IMEX Frankfurt', when: '11-13.05.2027' },
        { name: 'ACHEMA', when: '14-18.06.2027' },
        { name: 'Eurobike', when: '30.06-2.07.2027' },
        { name: 'Frankfurter Buchmesse', when: '6-10.10.2027' },
        { name: 'Formnext', when: '26-29.10.2027' },
      ],
      faq: [
        {
          q: 'Ile wcześniej trzeba zgłosić projekt stoiska na Messe Frankfurt?',
          a: 'Stoisko parterowe do 100 m² i do 4 m wysokości nie wymaga zatwierdzania planów. Większe, wyższe, piętrowe i z zamkniętym sufitem wymagają płatnego zezwolenia, a plany trzeba wysłać najpóźniej 6 tygodni przed rozpoczęciem montażu. Przy targach za granicą radzimy zacząć 4-6 miesięcy przed terminem.',
        },
        {
          q: 'Jak wysokie może być stoisko we Frankfurcie?',
          a: 'Stoisko do 30 m² może mieć najwyżej 4 m. Większe stoiska mogą być wyższe, zależnie od hali: do 8 m m.in. w halach 3.0, 3.1, 8.0, 11.0 i 12.0, a na górnych poziomach zwykle 3-4 m. Targi gościnne ustalają własne limity.',
        },
        {
          q: 'Czy można podwiesić oświetlenie albo baner pod sufitem hali?',
          a: 'Tak, poza halą 10.0. Podwieszenia wykonuje tylko Messe Frankfurt, a zapytanie ze szkicem i obciążeniami trzeba wysłać najpóźniej 6 tygodni przed targami. Standardowo do 50 kg na punkt, w części hal po zapytaniu do 250 kg.',
        },
        {
          q: 'Ile trwa montaż i demontaż na Messe Frankfurt?',
          a: 'Montaż zaczyna się zwykle 5 dni przed otwarciem targów, a demontaż trzeba zakończyć do końca drugiego dnia po targach. Dokładny harmonogram podaje organizator, np. Heimtextil 2027: montaż 7-11 stycznia, demontaż do 17 stycznia.',
        },
        {
          q: 'Kiedy odbędą się Automechanika i Light + Building?',
          a: 'Nie w 2027 roku. Light + Building: 5-10 marca 2028, Automechanika: 5-9 września 2028.',
        },
        {
          q: 'Ile kosztuje stoisko na targach we Frankfurcie?',
          a: 'Zależy od metrażu i wykończenia. Widełki wyżej dotyczą targów w Polsce, przy targach w Niemczech dochodzą transport i noclegi ekipy. Dokładną wycenę dajemy po briefie w ciągu jednego dnia roboczego.',
        },
      ],
    },
    en: {
      name: 'Frankfurt',
      inCity: 'in Frankfurt',
      metaTitle: 'Exhibition stands in Frankfurt: stand builder for Messe Frankfurt',
      metaDescription:
        'Stand design and build for fairs at Messe Frankfurt: Heimtextil, Ambiente, ISH, ACHEMA, Formnext. Stand approval, height limits per hall, rigging, 2027 dates.',
      h1: 'Exhibition stands in Frankfurt',
      lead:
        'We design and build stands for trade fairs in Frankfurt am Main. The whole stand is made in our workshop in Poland. We bring finished elements to Messe Frankfurt and assemble them on site. In Germany we have already built in Cologne, at FSB 2023.',
      venuesHeading: 'Messe Frankfurt in numbers',
      venues: [
        {
          name: 'Messe Frankfurt',
          address: 'Ludwig-Erhard-Anlage 1, 60327 Frankfurt am Main, Germany',
          facts: [
            'Around 400,000 m² of hall space and around 60,000 m² of outdoor area',
            'Halls have several levels (for example 3.0 and 3.1, 4.0-4.2, 9.0-9.3). Permitted stand height and rigging depend on the level',
            'Vehicles enter only through the Check-In, after online registration in advance',
          ],
        },
      ],
      rulesHeading: 'What to know before building a stand at Messe Frankfurt',
      rulesLead:
        'The key points of the Messe Frankfurt Technical Guidelines. The organiser of a specific fair can change them, and guest events (such as ACHEMA and Frankfurter Buchmesse) have their own height limits.',
      rules: [
        {
          title: 'Design approval',
          items: [
            'No plans need approval for single-storey stands up to 100 m² and up to 4 m high that are not special constructions',
            'A paid permit is needed for stands over 100 m², two-storey stands, mobile stands, outdoor stands and special constructions',
            'Special constructions include anything over 4 m, closed ceilings, platforms higher than 0.20 m, glass constructions and moving components',
            'PDF plans (floor plans, sections and perspective views, in English or German) are submitted no later than 6 weeks before set-up starts via messefrankfurt.com/standapproval',
            'Building may not start before the plans come back stamped as approved',
          ],
        },
        {
          title: 'Construction height',
          items: [
            'Stands up to 30 m²: 4 m at most. Larger stands can be higher, depending on the hall',
            'Larger stands: up to 8 m in halls 3.0, 3.1, 5.1, 8.0, 11.0, 11.1, 12.0 and 12.1 (lower along the hall walls), 7.5 m in 9.0, 7 m in 4.0, 6.5 m in 1.2, 6 m in 6.0, 5 m in 5.0',
            'Levels with a lower limit: 4 m in 1.1, 4.1, 4.2 and 9.1-9.3, 3.7 m in 6.1 and 6.2, 3.5 m in 10.2-10.4, 3 m in 10.0 and 10.1',
            'The table applies to Messe Frankfurt’s own events. For guest events the limit comes from their organiser',
          ],
        },
        {
          title: 'Walls, ceiling, upper floor',
          items: [
            'The rear of the stand facing a neighbour must be smooth and white from a height of 2.50 m, or set back at least 1 m from the boundary',
            'The frontage on an aisle should be 70% open. Long closed walls along aisles are not permitted',
            'A ceiling counts as open when no more than 30% of the area is covered. Without extra measures you can close up to 30 m² in one piece, and no more than half of the stand',
            'A larger closed ceiling needs a permit and fire protection: a fire alarm up to 100 m², wall hydrants over 100 m², sprinklers from 401 m²',
            'Two-storey stands: a clear height of at least 2.30 m. An upper storey covering 30 m² or more needs an automatic fire alarm. Two-storey stands cannot be built in hall 5.0',
          ],
        },
        {
          title: 'Materials and work in the hall',
          items: [
            'Materials at least flame-retardant: class B1 under DIN 4102 or C-s2, d2 under EN 13501-1, overhead C-s2, d0. Certificates must be kept at the stand',
            'Only safety glass in glass structures',
            'Floor coverings are fixed with double-sided PE/PP tape that comes off without residue. Anchoring in the hall floor is not allowed',
            'Spray guns and solvent-based paints and lacquers are banned. Welding, cutting and grinding only after notification and with approval from Messe Frankfurt',
            'Woodworking machines only with chip extraction. Exhibitors’ own forklifts may not be used',
          ],
        },
        {
          title: 'Rigging',
          items: [
            'Suspensions are installed only by Messe Frankfurt and its contractors',
            'The enquiry with a sketch of the points and the loads must be sent no later than 6 weeks before the fair starts',
            'Light loads up to 50 kg per point. Heavy loads up to 250 kg on request in halls 1.1, 4.0-4.2, 6.0-6.2, 9.0-9.3 and 10.1-10.3',
            'No suspensions in hall 10.0. The lowest suspension point is 2.30 m above the hall floor',
          ],
        },
        {
          title: 'Build-up and vehicle access',
          items: [
            'Set-up usually starts 5 calendar days before the fair opens and runs around the clock. On the last day work normally stops at 15:00',
            'Dismantling must be finished by the end of the second calendar day after the fair',
            'Heimtextil 2027 (12-15 January): set-up from Thursday 7 January 7:00 continuously until Monday 11 January 22:00. Dismantling from 15 January 20:00 to 17 January 23:00',
            'Ambiente 2027: set-up from 23 January, dismantling from 2 February 20:30 to 5 February 21:00',
            'Heimtextil 2027: vehicles up to 3.5 t get one hour on the grounds against a EUR 100 deposit',
          ],
        },
      ],
      fairsHeading: 'Major trade fairs in Frankfurt in 2027',
      fairs: [
        { name: 'Heimtextil', when: '12-15.01.2027' },
        { name: 'Ambiente and Christmasworld', when: '29.01-2.02.2027' },
        { name: 'ISH', when: '15-19.03.2027' },
        { name: 'IMEX Frankfurt', when: '11-13.05.2027' },
        { name: 'ACHEMA', when: '14-18.06.2027' },
        { name: 'Eurobike', when: '30.06-2.07.2027' },
        { name: 'Frankfurter Buchmesse', when: '6-10.10.2027' },
        { name: 'Formnext', when: '26-29.10.2027' },
      ],
      faq: [
        {
          q: 'How early must the stand design be submitted at Messe Frankfurt?',
          a: 'A single-storey stand up to 100 m² and up to 4 m high needs no plans approved. Larger, higher or two-storey stands and stands with a closed ceiling need a paid permit, and the plans must be sent no later than 6 weeks before set-up starts. For fairs abroad we advise starting 4-6 months before the date.',
        },
        {
          q: 'How high can a stand be in Frankfurt?',
          a: 'A stand up to 30 m² can be 4 m high at most. Larger stands can be higher, depending on the hall: up to 8 m in halls 3.0, 3.1, 8.0, 11.0 and 12.0, among others, and usually 3-4 m on the upper levels. Guest events set their own limits.',
        },
        {
          q: 'Can lighting or a banner be hung from the hall ceiling?',
          a: 'Yes, except in hall 10.0. Suspensions are installed only by Messe Frankfurt, and the enquiry with a sketch and the loads must be sent no later than 6 weeks before the fair. The standard is up to 50 kg per point; in some halls up to 250 kg on request.',
        },
        {
          q: 'How long do set-up and dismantling take at Messe Frankfurt?',
          a: 'Set-up usually starts 5 days before the fair opens, and dismantling must be finished by the end of the second day after the fair. The exact schedule comes from the organiser, for example Heimtextil 2027: set-up on 7-11 January, dismantling until 17 January.',
        },
        {
          q: 'When are Automechanika and Light + Building?',
          a: 'Not in 2027. Light + Building: 5-10 March 2028, Automechanika: 5-9 September 2028.',
        },
        {
          q: 'How much does a stand at a Frankfurt fair cost?',
          a: 'It depends on floor area and finish. The ranges above are for fairs in Poland; for fairs in Germany, transport and crew accommodation come on top. We give an exact quote after the brief within one working day.',
        },
      ],
    },
  },
};
