import type { City } from './types';

export const warszawa: City = {
  slug: 'warszawa',
  realizacjeCity: 'Warszawa',
  areaServed: 'Warszawa',
  checkedAt: '2026-12-01',
  sources: [
    { label: 'Ptak Warsaw Expo: o obiekcie', url: 'https://warsawexpo.eu/en/about-us/' },
    {
      label: 'Ptak Warsaw Expo: Regulamin Obiektu, 28.05.2019 (PDF, EN)',
      url: 'https://warsawexpo.eu/wp-content/uploads/2019/08/Regulamin-Obiektu-28.05.2019-EN-1.pdf',
    },
    {
      label: 'Ptak Warsaw Expo: Regulamin targów 2025 (PDF, EN)',
      url: 'https://warsawexpo.eu/docs/regulamin-targow-en-2025.pdf',
    },
    {
      label: 'Warsaw Pack 2027: informacje organizacyjne dla wystawców',
      url: 'https://warsawpack.pl/en/organizational-information-for-exhibitors/',
    },
    { label: 'Ptak Warsaw Expo: kalendarz targów', url: 'https://warsawexpo.eu/en/fair-calendar/' },
    { label: 'EXPO XXI: karty hal do pobrania', url: 'https://expoxxi.pl/download/' },
    {
      label: 'WorldFood Poland (EXPO XXI): Technical Rules and Regulations of Trade Show (PDF)',
      url: 'https://www.worldfood.pl/wp-content/uploads/2026/02/Technical-Rules-and-Regulations-of-Trade-Show.pdf',
    },
    { label: 'EXPO XXI: kalendarz wydarzeń', url: 'https://expoxxi.pl/events_pl/' },
  ],
  content: {
    pl: {
      name: 'Warszawa',
      inCity: 'w Warszawie',
      metaTitle: 'Stoiska targowe Warszawa: zabudowa w Ptak Warsaw Expo i EXPO XXI',
      metaDescription:
        'Zabudowa stoisk w Ptak Warsaw Expo (Nadarzyn) i EXPO XXI: terminy zgłoszenia projektu, wysokości, zasady wjazdu, krótki montaż i orientacyjne ceny.',
      h1: 'Stoiska targowe w Warszawie',
      lead:
        'Projektujemy i budujemy stoiska w Ptak Warsaw Expo w Nadarzynie i w EXPO XXI na Woli. Montaż trwa tu często tylko dwa dni, dlatego stoisko przygotowujemy w całości w naszej hali, a na miejscu je składamy, gotowe na otwarcie targów.',
      venuesHeading: 'Dwa obiekty, różne zasady',
      venues: [
        {
          name: 'Ptak Warsaw Expo',
          address: 'Al. Katowicka 62, 05-830 Nadarzyn',
          facts: [
            '143 000 m² powierzchni w halach i 500 000 m² terenu zewnętrznego.',
            '15 000 miejsc parkingowych',
            'Na Warsaw Pack 2027 dopuszczalne obciążenie podłogi to 2,5 t/m²',
          ],
        },
        {
          name: 'EXPO XXI Warszawa',
          address: 'ul. Prądzyńskiego 12/14, 01-222 Warszawa',
          facts: [
            '4 hale, razem ok. 15 000 m². Największa hala 1 ma 5250 m²',
            'Wysokość hal 1 i 3 to 8 m (miejscowo do 11 m), hali 4 10 m (miejscowo do 12 m), hali 2 3,9 m',
            'Bramy towarowe 4,6 × 4,3 m w halach 1, 3 i 4',
          ],
        },
      ],
      rulesHeading: 'Co trzeba wiedzieć przed zabudową w Warszawie',
      rulesLead:
        'Najważniejsze zasady z regulaminów obu obiektów i z przewodników dla wystawców. Terminy różnią się między targami.',
      rules: [
        {
          title: 'Ptak Warsaw Expo: projekt i materiały',
          items: [
            'Regulamin obiektu wymaga projektu 21 dni przed budową, ale przewodniki konkretnych targów (np. Warsaw Pack 2027) mówią o 40 dniach na projekt i certyfikaty',
            'Standardowa zabudowa ma 2,5 m. Wyższa wymaga rysunków i obliczeń statycznych albo oświadczenia osoby z uprawnieniami oraz zatwierdzenia przez Ptak',
            'Materiały muszą być niepalne albo zabezpieczone ogniochronnie. Bez atestów budowa zostaje wstrzymana',
            'Stoisko piętrowe: piętro najwyżej 60% parteru, co najmniej 2,4 m na kondygnację, schody szerokie na co najmniej 1 m',
          ],
        },
        {
          title: 'Ptak Warsaw Expo: montaż i wjazd',
          items: [
            'Na Warsaw Pack 2027 montaż stoisk indywidualnych trwa dwa dni (11-12.04), demontaż zaczyna się wieczorem ostatniego dnia targów',
            'Na teren wjeżdżają tylko pojazdy oficjalnych spedytorów (Netlog Polska, Transmeble International). Własne wózki widłowe i podnośniki są zakazane',
            'Podwieszenia do 50 kg na punkt, za zgodą organizatora i z dokumentacją złożoną 40 dni wcześniej (Warsaw Pack 2027)',
            'Firma spoza listy akredytowanych płaci według regulaminu obiektu opłatę eksploatacyjną 20 zł netto za m²',
          ],
        },
        {
          title: 'EXPO XXI: projekt i wysokość',
          items: [
            'Projekt architektoniczny, elektryczny i wodno-kanalizacyjny trzeba zatwierdzić najpóźniej 30 dni przed montażem (regulamin techniczny WorldFood Poland)',
            'Standardowa wysokość zabudowy to 3,5 m',
            'Plan podwieszeń zatwierdza organizator co najmniej 30 dni przed otwarciem targów',
          ],
        },
        {
          title: 'W obu obiektach',
          items: [
            'Ściany wyższe niż 2,5 m od strony sąsiadów wykańcza się na biało',
            'Demontaż przed końcem targów jest zakazany. W EXPO XXI kara wynosi 2000 zł',
            'Za folię albo taśmę zostawioną na posadzce Ptak nalicza kary (200 EUR za m² folii)',
          ],
        },
      ],
      fairsHeading: 'Duże targi w Warszawie w 2027 roku',
      fairs: [
        { name: 'Warsaw HVAC Expo (Ptak)', when: '23-25.02.2027' },
        { name: 'EuroGastro (Ptak)', when: '9-11.03.2027' },
        { name: 'Warsaw Pack (Ptak)', when: '13-15.04.2027' },
        { name: 'WorldFood Poland (EXPO XXI)', when: '13-15.04.2027' },
        { name: 'Warsaw Food Expo (Ptak)', when: '8-10.06.2027' },
        { name: 'Warsaw Home & Contract Week (Ptak)', when: '27-30.10.2027' },
        { name: 'TransLogistica (EXPO XXI)', when: '3-5.11.2027' },
      ],
      faq: [
        {
          q: 'Ile wcześniej trzeba zgłosić projekt stoiska w Ptak Warsaw Expo?',
          a: 'Regulamin obiektu mówi o 21 dniach przed budową, ale przewodniki konkretnych targów wymagają projektu i certyfikatów nawet 40 dni wcześniej (tak jest na Warsaw Pack 2027). Zaczynamy zwykle 8-10 tygodni przed targami.',
        },
        {
          q: 'Czy w Ptaku mogę przywieźć stoisko własnym transportem?',
          a: 'Na teren obiektu wjeżdżają tylko pojazdy oficjalnych spedytorów, a ciężkie elementy wchodzą bramami towarowymi w wyznaczonych godzinach. Rozładunek planujemy z wyprzedzeniem razem ze spedytorem.',
        },
        {
          q: 'Ile trwa montaż stoiska w Warszawie?',
          a: 'Często tylko dwa dni, tak jest na Warsaw Pack 2027. Dlatego wszystkie elementy przygotowujemy wcześniej w naszej hali, a na miejscu tylko je składamy. Praca poza wyznaczonymi godzinami wymaga zgody i dodatkowej opłaty.',
        },
        {
          q: 'Jak wysokie może być stoisko?',
          a: 'W Ptaku standard to 2,5 m, wyżej po zatwierdzeniu projektu z obliczeniami statycznymi. W EXPO XXI standard to 3,5 m, a hale mają od 3,9 do 10 m wysokości. Limit dla konkretnej lokalizacji podaje plan techniczny organizatora.',
        },
        {
          q: 'Ile kosztuje stoisko na targach w Warszawie?',
          a: 'Zależy od metrażu i wykończenia. Orientacyjne widełki są wyżej, dokładną wycenę dajemy po briefie w ciągu jednego dnia roboczego.',
        },
      ],
    },
    en: {
      name: 'Warsaw',
      inCity: 'in Warsaw',
      metaTitle: 'Exhibition stands in Warsaw: stand build at Ptak Warsaw Expo and EXPO XXI',
      metaDescription:
        'Stand building at Ptak Warsaw Expo (Nadarzyn) and EXPO XXI: design submission deadlines, heights, vehicle access rules, short build-up and indicative prices.',
      h1: 'Exhibition stands in Warsaw',
      lead:
        'We design and build stands at Ptak Warsaw Expo in Nadarzyn and at EXPO XXI in Wola. Build-up here often takes only two days, so we prepare the whole stand in our own workshop and only assemble it on site, ready for opening day.',
      venuesHeading: 'Two venues, different rules',
      venues: [
        {
          name: 'Ptak Warsaw Expo',
          address: 'Al. Katowicka 62, 05-830 Nadarzyn, Poland',
          facts: [
            '143,000 m² of indoor halls and 500,000 m² of outdoor space.',
            '15,000 parking spaces',
            'At Warsaw Pack 2027 the permitted floor load is 2.5 t/m²',
          ],
        },
        {
          name: 'EXPO XXI Warsaw',
          address: 'ul. Prądzyńskiego 12/14, 01-222 Warszawa, Poland',
          facts: [
            '4 halls, about 15,000 m² in total. The largest, hall 1, has 5,250 m²',
            'Halls 1 and 3 are 8 m high (up to 11 m in places), hall 4 is 10 m (up to 12 m), hall 2 is 3.9 m',
            'Goods gates 4.6 × 4.3 m in halls 1, 3 and 4',
          ],
        },
      ],
      rulesHeading: 'What to know before building a stand in Warsaw',
      rulesLead:
        'The key points of both venues’ regulations and exhibitor guides. Deadlines differ between fairs.',
      rules: [
        {
          title: 'Ptak Warsaw Expo: design and materials',
          items: [
            'The venue regulations require the design 21 days before build-up, but specific fair guides (e.g. Warsaw Pack 2027) ask for the design and certificates 40 days ahead',
            'The standard build height is 2.5 m. Taller stands need drawings and structural calculations or a licensed engineer’s declaration, plus approval by Ptak',
            'Materials must be non-flammable or fire-protected. Without certificates, construction is stopped',
            'Double-deck stands: upper floor at most 60% of the ground floor, at least 2.4 m per level, stairs at least 1 m wide',
          ],
        },
        {
          title: 'Ptak Warsaw Expo: build-up and access',
          items: [
            'At Warsaw Pack 2027 custom stand build-up lasts two days (11-12 April), and dismantling starts on the evening of the last fair day',
            'Only official forwarders’ vehicles (Netlog Polska, Transmeble International) may enter the grounds. Own forklifts and lifts are not allowed',
            'Rigging up to 50 kg per point, with the organiser’s consent and documentation submitted 40 days ahead (Warsaw Pack 2027)',
            'Under the venue regulations, a builder outside the accredited list pays an operating fee of PLN 20 net per m²',
          ],
        },
        {
          title: 'EXPO XXI: design and height',
          items: [
            'Architectural, electrical and plumbing designs must be approved no later than 30 days before build-up (WorldFood Poland technical regulations)',
            'The standard build height is 3.5 m',
            'The rigging plan must be approved by the organiser at least 30 days before the fair opens',
          ],
        },
        {
          title: 'At both venues',
          items: [
            'Walls taller than 2.5 m facing neighbours must be finished in white',
            'Dismantling before the fair ends is not allowed. At EXPO XXI the penalty is PLN 2,000',
            'Ptak charges penalties for foil or tape left on the floor (EUR 200 per m² of foil)',
          ],
        },
      ],
      fairsHeading: 'Major fairs in Warsaw in 2027',
      fairs: [
        { name: 'Warsaw HVAC Expo (Ptak)', when: '23-25.02.2027' },
        { name: 'EuroGastro (Ptak)', when: '9-11.03.2027' },
        { name: 'Warsaw Pack (Ptak)', when: '13-15.04.2027' },
        { name: 'WorldFood Poland (EXPO XXI)', when: '13-15.04.2027' },
        { name: 'Warsaw Food Expo (Ptak)', when: '8-10.06.2027' },
        { name: 'Warsaw Home & Contract Week (Ptak)', when: '27-30.10.2027' },
        { name: 'TransLogistica (EXPO XXI)', when: '3-5.11.2027' },
      ],
      faq: [
        {
          q: 'How early must the stand design be submitted at Ptak Warsaw Expo?',
          a: 'The venue regulations say 21 days before build-up, but specific fair guides require the design and certificates up to 40 days ahead (as at Warsaw Pack 2027). We usually start 8-10 weeks before the fair.',
        },
        {
          q: 'Can I bring the stand to Ptak with my own transport?',
          a: 'Only official forwarders’ vehicles may enter the grounds, and heavy items go through the goods gates at set times. We plan unloading in advance together with the forwarder.',
        },
        {
          q: 'How long is build-up in Warsaw?',
          a: 'Often just two days, as at Warsaw Pack 2027. That is why we prepare every element in our workshop beforehand and only assemble them on site. Working outside set hours requires consent and an extra fee.',
        },
        {
          q: 'How tall can a stand be?',
          a: 'At Ptak the standard is 2.5 m, taller after approval of a design with structural calculations. At EXPO XXI the standard is 3.5 m, and the halls are 3.9 to 10 m high. The limit for a specific location is shown on the organiser’s technical plan.',
        },
        {
          q: 'How much does a stand at a Warsaw fair cost?',
          a: 'It depends on floor area and finish. Indicative ranges are above; we give an exact quote after the brief within one working day.',
        },
      ],
    },
  },
};
