import type { City } from './types';

export const krakow: City = {
  slug: 'krakow',
  realizacjeCity: 'Kraków',
  areaServed: 'Kraków',
  checkedAt: '2026-12-01',
  sources: [
    {
      label: 'EXPO Kraków: Przepisy techniczne, przeciwpożarowe i BHP dla wykonawców zabudowy, 2022 (PDF)',
      url: 'https://expokrakow.com/storage/file/core_files/2022/12/27/e7e986bc7b418be6d68b1b7b35cc5191/EXPO-Krakow-Przepisy-techniczne-przeciwpozarowe-BHP.pdf',
    },
    {
      label: 'EXPO Kraków: materiały do pobrania (folder, wysokość zabudowy, bramy)',
      url: 'https://expokrakow.com/wynajem/materialy-do-pobrania',
    },
    { label: 'Targi w Krakowie: kalendarz targów', url: 'https://targi.krakow.pl/pl/targi' },
    { label: 'EXPO Kraków', url: 'https://expokrakow.com' },
  ],
  content: {
    pl: {
      name: 'Kraków',
      inCity: 'w Krakowie',
      metaTitle: 'Stoiska targowe Kraków: projekt i zabudowa w EXPO Kraków',
      metaDescription:
        'Zabudowa stoisk w EXPO Kraków: hale Wisła i Dunaj, wysokości, termin akceptacji projektu, krótki montaż i orientacyjne ceny. Krakdent, Targi Książki, HORECA.',
      h1: 'Stoiska targowe w Krakowie',
      lead:
        'Projektujemy i budujemy stoiska w EXPO Kraków. Montaż trwa tu zwykle tylko dzień albo dwa, dlatego stoisko przygotowujemy w całości w naszej hali, a na miejscu je składamy, gotowe na otwarcie targów.',
      venuesHeading: 'EXPO Kraków w liczbach',
      venues: [
        {
          name: 'EXPO Kraków',
          address: 'ul. Galicyjska 9, 31-586 Kraków',
          facts: [
            'Dwie hale wystawiennicze: Wisła (5000 m²) i Dunaj (4000 m²). Operator: Targi w Krakowie',
            'Nośność posadzki w obu halach to 40 kPa. Stropy są wzmocnione pod podwieszenia (Wisła w całości, Dunaj częściowo)',
            'Ponad 700 miejsc parkingowych, hale mają bramy dla samochodów ciężarowych',
          ],
        },
      ],
      rulesHeading: 'Co trzeba wiedzieć przed zabudową w EXPO Kraków',
      rulesLead:
        'Najważniejsze zasady z przepisów technicznych EXPO Kraków i wytycznych dla firm montażowych. Terminy różnią się między targami.',
      rules: [
        {
          title: 'Projekt do akceptacji',
          items: [
            'Przepisy ogólne wymagają projektu (2 rzuty z wysokością) najpóźniej 30 dni przed zabudową. Na HORECA 2025 termin wypadał 4 tygodnie przed targami',
            'Projekt akceptuje dział organizacji technicznej Targów w Krakowie',
            'Bez zaakceptowanego projektu i rozliczonych opłat ekipa nie wejdzie na halę',
          ],
        },
        {
          title: 'Wysokość zabudowy',
          items: [
            'Standardowa zabudowa ma 2,5 m. Wyższa wymaga oświadczenia osoby z uprawnieniami o obliczeniach statycznych',
            'Wytyczne dla HORECA i ENOEXPO 2025: w hali Wisła do 6,5 m, w hali Dunaj do 6,5 m, a w jej przedniej części do 4,2 m',
            'Ściany wyższe niż 2,5 m od strony sąsiadów wykańcza się na biało',
          ],
        },
        {
          title: 'Stoiska piętrowe i prace na hali',
          items: [
            'Piętro: najwyżej 60% powierzchni parteru, co najmniej 2,4 m na każdej kondygnacji, schody szerokie na co najmniej 1 m',
            'Na hali nie wolno ciąć płyt g-k, pilśniowych i wiórowych, spawać, wbijać kołków w posadzkę ani malować natryskowo',
            'Szkło stoi na cokole o wysokości co najmniej 30 cm',
          ],
        },
        {
          title: 'Montaż, podwieszenia, opłaty',
          items: [
            'Montaż bywa krótki: na HORECA 2025 były to dwa dni, a demontaż zaczynał się w ostatnim dniu targów o 16:00',
            'Dodatkowy dzień montażu kosztował w 2025 roku 1250 zł netto, odbiór odpadów budowlanych 1450 zł netto za m³',
            'Podwieszenia do dźwigarów wykonują wyłącznie Targi w Krakowie, po zatwierdzeniu dokumentacji',
          ],
        },
      ],
      fairsHeading: 'Targi w EXPO Kraków',
      fairs: [
        { name: 'KRAKDENT', when: '8-10.04.2027' },
        { name: 'FASTENER POLAND', when: 'październik' },
        { name: 'Międzynarodowe Targi Książki', when: 'październik' },
        { name: 'HORECA i ENOEXPO', when: 'listopad' },
      ],
      faq: [
        {
          q: 'Ile wcześniej trzeba zgłosić projekt stoiska w EXPO Kraków?',
          a: 'Przepisy ogólne mówią o 30 dniach przed zabudową, a konkretne targi podają własną datę (na HORECA 2025 były to 4 tygodnie przed targami). Zaczynamy zwykle 8-10 tygodni wcześniej, żeby zmieścić projekt, poprawki i produkcję.',
        },
        {
          q: 'Jak wysokie może być stoisko w EXPO Kraków?',
          a: 'Standard to 2,5 m, wyżej trzeba dołączyć oświadczenie o obliczeniach statycznych. Według wytycznych z 2025 roku maksimum to 6,5 m w obu halach, z wyjątkiem przedniej części hali Dunaj (4,2 m).',
        },
        {
          q: 'Ile trwa montaż stoiska w Krakowie?',
          a: 'Zwykle krócej niż w Kielcach czy Poznaniu, na HORECA 2025 były to dwa dni. Dlatego wszystkie elementy przygotowujemy wcześniej w naszej hali, a na miejscu tylko je składamy. Dodatkowy dzień montażu jest płatny.',
        },
        {
          q: 'Ile kosztuje stoisko na targach w Krakowie?',
          a: 'Zależy od metrażu i wykończenia. Orientacyjne widełki są wyżej, dokładną wycenę dajemy po briefie w ciągu jednego dnia roboczego.',
        },
      ],
    },
    en: {
      name: 'Kraków',
      inCity: 'in Kraków',
      metaTitle: 'Exhibition stands in Kraków: stand design and build at EXPO Kraków',
      metaDescription:
        'Stand building at EXPO Kraków: Wisła and Dunaj halls, heights, design approval deadline, short build-up and indicative prices. Krakdent, Book Fair, HORECA.',
      h1: 'Exhibition stands in Kraków',
      lead:
        'We design and build stands at EXPO Kraków. Build-up here usually takes just a day or two, so we prepare the whole stand in our own workshop and only assemble it on site, ready for opening day.',
      venuesHeading: 'EXPO Kraków in numbers',
      venues: [
        {
          name: 'EXPO Kraków',
          address: 'ul. Galicyjska 9, 31-586 Kraków, Poland',
          facts: [
            'Two exhibition halls: Wisła (5,000 m²) and Dunaj (4,000 m²). Operator: Targi w Krakowie',
            'Floor load in both halls is 40 kPa. Ceilings are reinforced for rigging (all of Wisła, part of Dunaj)',
            'More than 700 parking spaces; the halls have gates for trucks',
          ],
        },
      ],
      rulesHeading: 'What to know before building a stand at EXPO Kraków',
      rulesLead:
        'The key points of the EXPO Kraków technical regulations and the guidelines for stand builders. Deadlines differ between fairs.',
      rules: [
        {
          title: 'Design approval',
          items: [
            'The general regulations require the design (2 plans with heights) no later than 30 days before build-up. For HORECA 2025 the deadline fell 4 weeks before the fair',
            'The design is approved by the technical department of Targi w Krakowie',
            'Without an approved design and settled fees the crew is not allowed into the hall',
          ],
        },
        {
          title: 'Build height',
          items: [
            'The standard build height is 2.5 m. Anything taller needs a licensed engineer’s declaration on structural calculations',
            'Guidelines for HORECA and ENOEXPO 2025: up to 6.5 m in the Wisła hall, up to 6.5 m in Dunaj and 4.2 m in its front part',
            'Walls taller than 2.5 m facing neighbours must be finished in white',
          ],
        },
        {
          title: 'Double-deck stands and work in the hall',
          items: [
            'Upper floor: at most 60% of the ground floor, at least 2.4 m per level, stairs at least 1 m wide',
            'Cutting plasterboard, fibreboard or chipboard, welding, fixing into the floor and spray painting are not allowed in the hall',
            'Glass must stand on a plinth at least 30 cm high',
          ],
        },
        {
          title: 'Build-up, rigging, fees',
          items: [
            'Build-up can be short: at HORECA 2025 it was two days, and dismantling started at 16:00 on the last day of the fair',
            'In 2025 an extra build-up day cost PLN 1,250 net, and construction waste removal PLN 1,450 net per m³',
            'Rigging from the roof girders is done only by Targi w Krakowie, after the documentation is approved',
          ],
        },
      ],
      fairsHeading: 'Fairs at EXPO Kraków',
      fairs: [
        { name: 'KRAKDENT', when: '8-10.04.2027' },
        { name: 'FASTENER POLAND', when: 'October' },
        { name: 'International Book Fair', when: 'October' },
        { name: 'HORECA and ENOEXPO', when: 'November' },
      ],
      faq: [
        {
          q: 'How early must the stand design be submitted at EXPO Kraków?',
          a: 'The general regulations say 30 days before build-up, and each fair sets its own date (4 weeks before the fair for HORECA 2025). We usually start 8-10 weeks ahead to fit design, revisions and production.',
        },
        {
          q: 'How tall can a stand be at EXPO Kraków?',
          a: 'The standard is 2.5 m; above that a structural calculations declaration is required. According to the 2025 guidelines the maximum is 6.5 m in both halls, except the front part of the Dunaj hall (4.2 m).',
        },
        {
          q: 'How long is build-up in Kraków?',
          a: 'Usually shorter than in Kielce or Poznań; at HORECA 2025 it was two days. That is why we prepare every element in our workshop beforehand and only assemble them on site. An extra build-up day is charged.',
        },
        {
          q: 'How much does a stand at a Kraków fair cost?',
          a: 'It depends on floor area and finish. Indicative ranges are above; we give an exact quote after the brief within one working day.',
        },
      ],
    },
  },
};
