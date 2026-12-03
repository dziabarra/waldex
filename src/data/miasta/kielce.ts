import type { City } from './types';

export const kielce: City = {
  slug: 'kielce',
  realizacjeCity: 'Kielce',
  areaServed: 'Kielce',
  checkedAt: '2026-12-03',
  sources: [
    {
      label: 'Targi Kielce: mapa terenu i plan hal (wysokości hal i zabudowy)',
      url: 'https://targikielce.pl/en/for-visitors/fairs-map-and-halls-plan',
    },
    {
      label: 'Targi Kielce: Regulamin dla projektujących stoiska targowe (PDF)',
      url: 'https://www.targikielce.pl/storage/file/core_files/2019/12/10/a363d9b5fdfd74a0dd710378b6a00b15/regulamin-dla-projektujacych-stoiska-targowe.pdf',
    },
    {
      label: 'Targi Kielce: Regulamin dla wykonawców zabudowy (PDF)',
      url: 'https://targikielce.pl/storage/file/core_files/2019/12/10/7e84800d7d5068868eff81c8ca7e5584/regulamin-dla-wykonawcow-zabudowy-w-trakcie-montazu-i-demontazu-stoisk-i-oswiadczenie.pdf',
    },
    {
      label: 'Targi Kielce: Regulamin wjazdu na teren (PDF)',
      url: 'https://targikielce.pl/regulamin-wjazdu-na-teren-tk.pdf',
    },
    {
      label: 'STOM 2025: informacje dla wystawców (przykładowe godziny montażu, PDF)',
      url: 'https://www.targikielce.pl/storage/file/core_files/2025/2/5/f7e460a20ea53f12045ee898f64e1697/stom-2025-informacje-dla-wystawcow.pdf',
    },
    { label: 'Targi Kielce: nowa hala (wymiary, wysokość zabudowy, wydarzenia)', url: 'https://www.targikielce.pl/wynajmij-obiekt/nowa-hala' },
    { label: 'Plastpol 2027', url: 'https://www.targikielce.pl/en/plastpol' },
    { label: 'Agrotech 2027', url: 'https://www.targikielce.pl/en/agrotech' },
    { label: 'MSPO 2027', url: 'https://www.targikielce.pl/en/mspo' },
  ],
  content: {
    pl: {
      name: 'Kielce',
      inCity: 'w Kielcach',
      metaTitle: 'Stoiska targowe Kielce: projekt i zabudowa na Targach Kielce',
      metaDescription:
        'Zabudowa stoisk na Targach Kielce: Plastpol, Agrotech, MSPO. Wysokości hal, terminy zgłoszenia projektu, nasze stoiska z Plastpolu i orientacyjne ceny.',
      h1: 'Stoiska targowe w Kielcach',
      lead:
        'Na Plastpolu w Kielcach postawiliśmy już trzy stoiska, od 16 do 80 m². Znamy hale Targów Kielce, ich regulamin i tempo montażu. Projektujemy, produkujemy u siebie, przywozimy i stawiamy stoisko gotowe na otwarcie targów.',
      venuesHeading: 'Targi Kielce w liczbach',
      venues: [
        {
          name: 'Targi Kielce (Expo Kielce)',
          address: 'ul. Zakładowa 1, 25-672 Kielce',
          facts: [
            '9 hal wystawienniczych, łącznie 90 000 m² powierzchni wystawienniczej (z terenem otwartym)',
            'Największa hala 5 ma 15 m wysokości, pozostałe od 5,4 do 12,1 m',
            'Nowa hala działa od listopada 2026: 15 500 m² w parterze i 3 000 m² antresoli, 15 m wysokości, podłoga 100 kN/m²',
          ],
        },
      ],
      rulesHeading: 'Co trzeba wiedzieć przed zabudową w Kielcach',
      rulesLead:
        'Najważniejsze zasady z regulaminów Targów Kielce. Pilnujemy ich za klienta, ale dobrze wiedzieć, skąd biorą się terminy.',
      rules: [
        {
          title: 'Projekt do akceptacji',
          items: [
            'Projekt trzeba zgłosić najpóźniej 14 dni przed oficjalnym początkiem montażu, w formularzu zgłoszeniowym',
            'Do zgłoszenia: rzut z wymiarami i przyłączami, przekrój z wysokościami, wizualizacja 3D ze wszystkich stron',
            'Projekt weryfikują Targi Kielce. Za stoisko wykonane niezgodnie z regulaminem grozi kara 10 000 zł',
          ],
        },
        {
          title: 'Wysokość zabudowy',
          items: [
            'Hale 1, 2, 3, 4, 6, 7 i 9: do 5,5 m',
            'Hala 5: do 12 m',
            'Hala 8: do 4,5 m na parterze i 2,5 m na piętrze',
            'Nowa hala: do 8 m, z podwieszeniami (według strony organizatora)',
          ],
        },
        {
          title: 'Ściany, szkło, piętro',
          items: [
            'Tylne ściany widoczne od sąsiadów muszą być białe, bez grafiki w odległości do 1,5 m',
            'Stoisko wyspowe lub czołowe: ściany zewnętrzne mogą zajmować najwyżej 60% długości każdego boku',
            'Szkło stoi na cokole o wysokości co najmniej 30 cm',
            'Stoisko piętrowe: podłoga piętra co najmniej 2,5 kN/m², organizator zaleca obliczenia statyczne podpisane przez osobę z uprawnieniami',
          ],
        },
        {
          title: 'Podwieszenia i montaż',
          items: [
            'Podwieszenie pod sufitem (oświetlenie, banery) jest możliwe tylko w halach 5, 6, 7, 9 i w nowej hali, po uzgodnieniu z działem technicznym. W halach 1, 2, 3, 4 i 8 nie',
            'Godziny montażu i demontażu ustala osobne zarządzenie dla każdych targów. Na STOM 2025 montaż trwał 7 dni',
            'Wjazd na teren jest płatny, a rozładunek ustala się z kierownikiem hali, zaczynając od stoisk położonych najgłębiej',
          ],
        },
      ],
      fairsHeading: 'Największe targi w Kielcach w 2027 roku',
      fairs: [
        { name: 'Agrotech', when: '12-14.03.2027' },
        { name: 'STOM (Industrial Spring)', when: 'kwiecień' },
        { name: 'Plastpol', when: '18-21.05.2027', path: 'blog/targi-tworzyw-sztucznych-w-polsce-2026' },
        { name: 'MSPO', when: '31.08-3.09.2027' },
      ],
      faq: [
        {
          q: 'Ile wcześniej trzeba zgłosić projekt stoiska w Targach Kielce?',
          a: 'Regulamin wymaga zgłoszenia projektu najpóźniej 14 dni przed oficjalnym początkiem montażu. Żeby zmieścić projekt, poprawki i produkcję bez dopłat za tryb ekspresowy, zaczynamy zwykle 8-10 tygodni przed targami.',
        },
        {
          q: 'Jak wysokie może być stoisko w Kielcach?',
          a: 'W większości hal (1, 2, 3, 4, 6, 7, 9) do 5,5 m. W hali 5 do 12 m, w nowej hali do 8 m, w hali 8 do 4,5 m na parterze. Obowiązuje limit przypisany do konkretnej lokalizacji stoiska, więc sprawdzamy go na planie hali przed projektem.',
        },
        {
          q: 'Czy można podwiesić oświetlenie albo baner pod sufitem hali?',
          a: 'Tylko w halach 5, 6, 7, 9 i w nowej hali, po uzgodnieniu z działem technicznym Targów Kielce. W halach 1, 2, 3, 4 i 8 podwieszeń nie ma, więc oświetlenie i grafikę montujemy na konstrukcji stoiska.',
        },
        {
          q: 'Ile kosztuje stoisko na Plastpolu?',
          a: 'Zależy od metrażu i wykończenia. Na Plastpolu budowaliśmy zarówno budżetowe stoisko 16 m² z grafiką na tkaninach, jak i 80 m² z podświetlanym logotypem i strefą rozmów. Orientacyjne widełki są wyżej, dokładną wycenę dajemy po briefie w ciągu jednego dnia roboczego.',
        },
        {
          q: 'Czy zajmujecie się też zgłoszeniem projektu do organizatora?',
          a: 'Tak. Przygotowujemy rzut, przekrój i wizualizacje w formie, jakiej wymagają Targi Kielce, i pilnujemy terminu zgłoszenia.',
        },
      ],
    },
    en: {
      name: 'Kielce',
      inCity: 'in Kielce',
      metaTitle: 'Exhibition stands in Kielce: stand design and build at Targi Kielce',
      metaDescription:
        'Stand building at Targi Kielce: Plastpol, Agrotech, MSPO. Hall heights, design submission deadlines, our Plastpol stands and indicative prices.',
      h1: 'Exhibition stands in Kielce',
      lead:
        'We have built three stands at Plastpol in Kielce so far, from 16 to 80 m². We know the Targi Kielce halls, their rules and the pace of build-up. We design, produce in our own workshop, deliver and build the stand ready for opening day.',
      venuesHeading: 'Targi Kielce in numbers',
      venues: [
        {
          name: 'Targi Kielce (Expo Kielce)',
          address: 'ul. Zakładowa 1, 25-672 Kielce, Poland',
          facts: [
            '9 exhibition halls, 90,000 m² of exhibition space in total (including outdoor area)',
            'The largest, hall 5, is 15 m high; the others range from 5.4 to 12.1 m',
            'A new hall has been open since November 2026: 15,500 m² on the ground floor plus a 3,000 m² mezzanine, 15 m high, floor load 100 kN/m²',
          ],
        },
      ],
      rulesHeading: 'What to know before building a stand in Kielce',
      rulesLead:
        'The key points of the Targi Kielce regulations. We handle them for our clients, but it helps to know where the deadlines come from.',
      rules: [
        {
          title: 'Design approval',
          items: [
            'The stand design must be submitted no later than 14 days before the official start of build-up, via the application form',
            'Required: floor plan with dimensions and utility connections, a section with heights, and 3D views from every side',
            'Targi Kielce reviews the design. A stand built against the regulations can be fined PLN 10,000',
          ],
        },
        {
          title: 'Build height',
          items: [
            'Halls 1, 2, 3, 4, 6, 7 and 9: up to 5.5 m',
            'Hall 5: up to 12 m',
            'Hall 8: up to 4.5 m on the ground floor and 2.5 m on the upper floor',
            'New hall: up to 8 m, with rigging (according to the organiser’s website)',
          ],
        },
        {
          title: 'Walls, glass, double-deck',
          items: [
            'Back walls visible from neighbouring stands must be white, with no graphics within 1.5 m',
            'Island or head stands: outer walls may cover at most 60% of the length of each side',
            'Glass must stand on a plinth at least 30 cm high',
            'Double-deck stands: the upper floor must carry at least 2.5 kN/m², and the organiser recommends structural calculations signed by a licensed engineer',
          ],
        },
        {
          title: 'Rigging and build-up',
          items: [
            'Ceiling rigging (lighting, banners) is possible only in halls 5, 6, 7, 9 and the new hall, after agreeing it with the technical team. Not in halls 1, 2, 3, 4 and 8',
            'Build-up and dismantling hours are set separately for each fair. At STOM 2025 build-up lasted 7 days',
            'Vehicle entry is paid, and unloading is scheduled with the hall manager, starting with the stands furthest inside',
          ],
        },
      ],
      fairsHeading: 'Biggest fairs in Kielce in 2027',
      fairs: [
        { name: 'Agrotech', when: '12-14.03.2027' },
        { name: 'STOM (Industrial Spring)', when: 'April' },
        { name: 'Plastpol', when: '18-21.05.2027', path: 'blog/targi-tworzyw-sztucznych-w-polsce-2026' },
        { name: 'MSPO', when: '31.08-3.09.2027' },
      ],
      faq: [
        {
          q: 'How early must the stand design be submitted to Targi Kielce?',
          a: 'The regulations require the design no later than 14 days before the official start of build-up. To fit design, revisions and production without rush surcharges, we usually start 8-10 weeks before the fair.',
        },
        {
          q: 'How tall can a stand be in Kielce?',
          a: 'In most halls (1, 2, 3, 4, 6, 7, 9) up to 5.5 m. In hall 5 up to 12 m, in the new hall up to 8 m, in hall 8 up to 4.5 m on the ground floor. The limit assigned to your specific stand location applies, so we check it on the hall plan before designing.',
        },
        {
          q: 'Can lighting or banners be hung from the hall ceiling?',
          a: 'Only in halls 5, 6, 7, 9 and the new hall, after agreeing it with the Targi Kielce technical team. Halls 1, 2, 3, 4 and 8 have no rigging, so we mount lighting and graphics on the stand structure.',
        },
        {
          q: 'How much does a stand at Plastpol cost?',
          a: 'It depends on floor area and finish. At Plastpol we have built both a budget 16 m² stand with fabric graphics and an 80 m² stand with an illuminated logo and a meeting area. Indicative ranges are above; we give an exact quote after the brief within one working day.',
        },
        {
          q: 'Do you handle the design submission to the organiser?',
          a: 'Yes. We prepare the floor plan, section and visuals in the format Targi Kielce requires and keep track of the submission deadline.',
        },
      ],
    },
  },
};
