import type { City } from './types';

export const poznan: City = {
  slug: 'poznan',
  realizacjeCity: 'Poznań',
  areaServed: 'Poznań',
  checkedAt: '2026-12-01',
  sources: [
    {
      label: 'MTP: Przepisy techniczne i przeciwpożarowe, od 15.11.2024 (PDF)',
      url: 'https://reg.mtp.pl/terms/Przepisy-techniczne-i-przeciwpozarowe.pdf',
    },
    {
      label: 'MTP: Regulamin dla uczestników targów, od 1.07.2024 (PDF)',
      url: 'https://reg.mtp.pl/terms/Regulamin-dla-uczestnikow-targow.pdf',
    },
    { label: 'MTP: regulaminy', url: 'https://www.mtp.pl/pl/uslugi/regulaminy/' },
  ],
  content: {
    pl: {
      name: 'Poznań',
      inCity: 'w Poznaniu',
      metaTitle: 'Stoiska targowe Poznań: projekt i zabudowa na MTP',
      metaDescription:
        'Zabudowa stoisk na Międzynarodowych Targach Poznańskich: Budma, Drema, Polagra, ITM. Pawilony, termin zgłoszenia projektu, zasady MTP i orientacyjne ceny.',
      h1: 'Stoiska targowe w Poznaniu',
      lead:
        'Projektujemy i budujemy stoiska na Międzynarodowe Targi Poznańskie. Produkujemy u siebie, przywozimy na teren MTP i stawiamy stoisko gotowe na otwarcie, a zgłoszenie projektu do koordynatora technicznego bierzemy na siebie.',
      venuesHeading: 'MTP w liczbach',
      venues: [
        {
          name: 'Międzynarodowe Targi Poznańskie (MTP)',
          address: 'ul. Głogowska 14, 60-734 Poznań',
          facts: [
            'Kilkanaście pawilonów wystawienniczych (m.in. 1, 2, 3, 3A, 5, 6, 7, 8, 8A) oraz Poznań Congress Center',
            'Pawilony mają różną wysokość: w pawilonach 1, 2 i 3A do ok. 10 m, w części pawilonów niżej',
            'Nośność posadzki w pawilonach 1, 2, 3, 3A, 7A i 8 to 30 kPa, w pawilonie 8A 50 kPa. Ciężkie eksponaty trzeba zgłosić',
          ],
        },
      ],
      rulesHeading: 'Co trzeba wiedzieć przed zabudową na MTP',
      rulesLead:
        'Najważniejsze zasady z przepisów technicznych MTP. Terminy montażu i wjazdu podaje regulamin konkretnych targów.',
      rules: [
        {
          title: 'Projekt do akceptacji',
          items: [
            'Projekt w 2 egzemplarzach (rzut i przekrój z wysokością) trzeba złożyć najpóźniej 10 dni przed rozpoczęciem budowy',
            'Zatwierdza go koordynator techniczny MTP dla danego rejonu terenu',
            'Wykonawca składa też oświadczenia, m.in. o zapoznaniu się z przepisami i opłacie za wywóz odpadów',
          ],
        },
        {
          title: 'Wysokość i stoiska piętrowe',
          items: [
            'MTP nie ma jednego limitu wysokości, wysokość zatwierdza się na projekcie',
            'Zabudowa powyżej 3,5 m wymaga obliczeń statycznych albo oświadczenia osoby z uprawnieniami budowlanymi',
            'Stoisko piętrowe zawsze wymaga takich obliczeń. Piętro może zająć najwyżej 60% parteru, każda kondygnacja ma mieć co najmniej 2,4 m wysokości',
            'Ściany wyższe niż 2,5 m od strony sąsiadów wykańcza się na biało',
          ],
        },
        {
          title: 'Materiały i prace na hali',
          items: [
            'Tylko materiały niepalne, trudno zapalne albo zabezpieczone przed ogniem. Certyfikaty muszą być na stoisku',
            'Na terenie MTP nie wolno ciąć płyt g-k, pilśniowych i wiórowych, spawać, wstrzeliwać kołków ani malować natryskowo',
            'Prace pylące trzeba skończyć co najmniej 24 h przed otwarciem targów',
          ],
        },
        {
          title: 'Podwieszenia, media, demontaż',
          items: [
            'Przyłącza (prąd, woda, sprężone powietrze, internet) i podwieszenia wykonuje wyłącznie MTP',
            'W pawilonach 1, 2, 4 i w starej części 3A podwieszeń nie ma. W pozostałych są możliwe na wysokości od 5,5 do 8,5 m, zależnie od pawilonu',
            'Wjazd i parkowanie zamawia się przez portal mtp24.pl. Demontaż przed końcem targów jest zabroniony',
          ],
        },
      ],
      fairsHeading: 'Duże targi branżowe w Poznaniu',
      fairs: [
        { name: 'Budma', when: 'styczeń' },
        { name: 'ITM Industry Europe', when: 'termin 2027 do potwierdzenia' },
        { name: 'Drema', when: 'wrzesień' },
        { name: 'Polagra', when: 'wrzesień' },
        { name: 'Taropak', when: 'termin 2027 do potwierdzenia' },
      ],
      faq: [
        {
          q: 'Ile wcześniej trzeba zgłosić projekt stoiska na MTP?',
          a: 'Przepisy MTP wymagają złożenia projektu najpóźniej 10 dni przed rozpoczęciem budowy. Sam projekt, poprawki i produkcja zajmują więcej, więc zaczynamy zwykle 8-10 tygodni przed targami.',
        },
        {
          q: 'Czy na MTP można postawić stoisko piętrowe?',
          a: 'Tak, ale zawsze z obliczeniami statycznymi albo oświadczeniem osoby z uprawnieniami budowlanymi. Piętro może zająć najwyżej 60% powierzchni parteru, a każda kondygnacja musi mieć co najmniej 2,4 m wysokości.',
        },
        {
          q: 'Czy można podwiesić oświetlenie pod sufitem pawilonu?',
          a: 'Podwieszenia wykonuje wyłącznie MTP. W pawilonach 1, 2, 4 i w starej części 3A nie są możliwe, w pozostałych tak, na wysokości od 5,5 do 8,5 m zależnie od pawilonu.',
        },
        {
          q: 'Dlaczego część stoiska trzeba przygotować poza terenem MTP?',
          a: 'Przepisy zabraniają na terenie targów m.in. cięcia płyt meblowych i g-k, spawania i malowania natryskowego. Dlatego elementy stoiska robimy w całości w naszej hali, a na miejscu tylko je składamy.',
        },
        {
          q: 'Ile kosztuje stoisko na targach w Poznaniu?',
          a: 'Zależy od metrażu i wykończenia. Orientacyjne widełki są wyżej, dokładną wycenę dajemy po briefie w ciągu jednego dnia roboczego.',
        },
      ],
    },
    en: {
      name: 'Poznań',
      inCity: 'in Poznań',
      metaTitle: 'Exhibition stands in Poznań: stand design and build at MTP',
      metaDescription:
        'Stand building at Poznań International Fair (MTP): Budma, Drema, Polagra, ITM. Pavilions, design submission deadline, MTP rules and indicative prices.',
      h1: 'Exhibition stands in Poznań',
      lead:
        'We design and build stands for the Poznań International Fair (MTP). We produce in our own workshop, deliver to the MTP grounds and build the stand ready for opening day, and we take care of submitting the design to the technical coordinator.',
      venuesHeading: 'MTP in numbers',
      venues: [
        {
          name: 'Poznań International Fair (MTP)',
          address: 'ul. Głogowska 14, 60-734 Poznań, Poland',
          facts: [
            'More than a dozen exhibition pavilions (including 1, 2, 3, 3A, 5, 6, 7, 8, 8A) plus the Poznań Congress Center',
            'Pavilion heights vary: up to about 10 m in pavilions 1, 2 and 3A, lower in some others',
            'Floor load is 30 kPa in pavilions 1, 2, 3, 3A, 7A and 8, and 50 kPa in pavilion 8A. Heavy exhibits must be declared',
          ],
        },
      ],
      rulesHeading: 'What to know before building a stand at MTP',
      rulesLead:
        'The key points of the MTP technical regulations. Build-up hours and vehicle access are set in the regulations of each specific fair.',
      rules: [
        {
          title: 'Design approval',
          items: [
            'The design (floor plan and section with heights, 2 copies) must be submitted no later than 10 days before build-up starts',
            'It is approved by the MTP technical coordinator for the relevant area of the grounds',
            'The stand builder also signs declarations, including on the regulations and waste removal fees',
          ],
        },
        {
          title: 'Height and double-deck stands',
          items: [
            'MTP has no single height limit; height is approved on the design',
            'Anything above 3.5 m needs structural calculations or a declaration by a licensed engineer',
            'Double-deck stands always need them. The upper floor may cover at most 60% of the ground floor, and each level must be at least 2.4 m high',
            'Walls taller than 2.5 m facing neighbours must be finished in white',
          ],
        },
        {
          title: 'Materials and work in the hall',
          items: [
            'Only non-flammable, flame-retardant or fire-protected materials. Certificates must be kept on the stand',
            'Cutting plasterboard, fibreboard or chipboard, welding, powder-actuated fixings and spray painting are not allowed on site',
            'Dusty work must finish at least 24 h before the fair opens',
          ],
        },
        {
          title: 'Rigging, utilities, dismantling',
          items: [
            'Utility connections (power, water, compressed air, internet) and rigging are done by MTP only',
            'No rigging in pavilions 1, 2, 4 and the old part of 3A. In the others it is possible at 5.5 to 8.5 m, depending on the pavilion',
            'Vehicle access and parking are booked via the mtp24.pl portal. Dismantling before the fair ends is not allowed',
          ],
        },
      ],
      fairsHeading: 'Major trade fairs in Poznań',
      fairs: [
        { name: 'Budma', when: 'January' },
        { name: 'ITM Industry Europe', when: '2027 dates to be confirmed' },
        { name: 'Drema', when: 'September' },
        { name: 'Polagra', when: 'September' },
        { name: 'Taropak', when: '2027 dates to be confirmed' },
      ],
      faq: [
        {
          q: 'How early must the stand design be submitted at MTP?',
          a: 'MTP regulations require the design no later than 10 days before build-up starts. Design, revisions and production take longer, so we usually start 8-10 weeks before the fair.',
        },
        {
          q: 'Can I have a double-deck stand at MTP?',
          a: 'Yes, but always with structural calculations or a declaration by a licensed engineer. The upper floor may cover at most 60% of the ground floor, and each level must be at least 2.4 m high.',
        },
        {
          q: 'Can lighting be hung from the pavilion ceiling?',
          a: 'Rigging is done by MTP only. It is not possible in pavilions 1, 2, 4 and the old part of 3A; in the others it is, at 5.5 to 8.5 m depending on the pavilion.',
        },
        {
          q: 'Why do stand parts have to be made off site?',
          a: 'The regulations forbid cutting boards, welding and spray painting on the fairgrounds, among other things. That is why we make all stand elements in our own workshop and only assemble them on site.',
        },
        {
          q: 'How much does a stand at a Poznań fair cost?',
          a: 'It depends on floor area and finish. Indicative ranges are above; we give an exact quote after the brief within one working day.',
        },
      ],
    },
  },
};
