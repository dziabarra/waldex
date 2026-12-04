import type { City } from './types';

export const kolonia: City = {
  slug: 'kolonia',
  enSlug: 'cologne',
  country: 'DE',
  realizacjeCity: 'Kolonia',
  areaServed: 'Köln',
  checkedAt: '2026-12-03',
  sources: [
    {
      label: 'Koelnmesse: Technical Guidelines, wydanie z lipca 2024 (PDF)',
      url: 'https://media.koelnmesse.io/interzum2021/redaktionell/global/downloads/for-exhibitor/booth_construction_and_dismantling/technische-richtlinien_en.pdf',
    },
    {
      label: 'interzum 2027: informacje dla wykonawców stoisk',
      url: 'https://www.interzum.com/en/for-exhibitors/booth-construction-dismantling/compact-information-for-stand-constructors/',
    },
    {
      label: 'interzum 2027: terminy montażu i demontażu',
      url: 'https://www.interzum.com/en/for-exhibitors/booth-construction-dismantling/set-up-and-dismantling-times/',
    },
    {
      label: 'interzum 2027: wjazd i system eSlot',
      url: 'https://www.interzum.com/en/for-exhibitors/booth-construction-dismantling/eslot-logistics-management/',
    },
    {
      label: 'Koelnmesse: hale i plan terenu',
      url: 'https://www.koelnmesse.com/location-and-services/halls-and-trade-fair-grounds/hall-and-site-plan/',
    },
    {
      label: 'Koelnmesse: kalendarz targów',
      url: 'https://www.koelnmesse.com/current-dates/all-trade-fairs/',
    },
    { label: 'FSB: strona targów', url: 'https://www.fsb-cologne.com/' },
  ],
  content: {
    pl: {
      name: 'Kolonia',
      inCity: 'w Kolonii',
      metaTitle: 'Stoiska targowe Kolonia: zabudowa na Koelnmesse',
      metaDescription:
        'Zabudowa stoisk na Koelnmesse: imm cologne, ISM, Anuga, interzum, FSB. Zgłoszenie projektu, wysokość zabudowy, podwieszenia, wjazd przez eSlot i targi 2027.',
      h1: 'Stoiska targowe w Kolonii',
      lead:
        'Na targach FSB 2023 w Kolonii postawiliśmy stoisko dla BSG. Projektujemy i budujemy stoiska na Koelnmesse: całość powstaje u nas w Polsce, do Kolonii przywozimy gotowe elementy i składamy je na miejscu.',
      venuesHeading: 'Koelnmesse w liczbach',
      venues: [
        {
          name: 'Koelnmesse',
          address: 'Messeplatz 1, 50679 Köln',
          facts: [
            '284 000 m² powierzchni w 11 połączonych halach i 100 000 m² terenu zewnętrznego',
            'Hale 2-5, 10 i 11 mają po kilka poziomów o wysokości w świetle od 4,75 m (3.1) do 6,45 m (3.2)',
            'Nośność posadzki: 50 kN/m² w halach 6-9, 20 kN/m² na większości pozostałych poziomów, mniej na górnych (3.2: 10, 11.2: 15, 11.3: 7,5 kN/m²)',
          ],
        },
      ],
      rulesHeading: 'Co trzeba wiedzieć przed zabudową na Koelnmesse',
      rulesLead:
        'Najważniejsze zasady z wytycznych technicznych Koelnmesse. Wysokość zabudowy i godziny montażu ustala się dla każdych targów osobno, dlatego tam, gdzie to możliwe, podajemy przykład interzum 2027.',
      rules: [
        {
          title: 'Projekt do akceptacji',
          items: [
            'Stoisko parterowe w hali, zgodne z wytycznymi, nie wymaga przedkładania dokumentacji. Zgłasza się je w ankiecie na platformie Delegatis, najpóźniej 6 tygodni przed rozpoczęciem montażu',
            'Link do ankiety dostaje wystawca. Przy interzum 2027 przychodzi mailem około 12 tygodni przed montażem',
            'Stoiska piętrowe, konstrukcje specjalne, stoiska mobilne i zabudowa na terenie zewnętrznym wymagają zgody Koelnmesse',
            'Wniosek składa się najpóźniej 6 tygodni przed rozpoczęciem montażu. Dokumenty po niemiecku: poświadczone obliczenia statyczne według norm niemieckich, opis konstrukcji i rysunki w skali 1:100',
            'Koszt procedury zatwierdzenia ponosi wystawca albo wykonawca stoiska',
          ],
        },
        {
          title: 'Wysokość zabudowy',
          items: [
            'Koelnmesse nie ma jednej tabeli wysokości. Limit dla danych targów jest w dokumentach zgłoszeniowych',
            'Zabudowa powyżej tego limitu wymaga zgody Koelnmesse',
            'interzum 2027: 4,50 m, a w halach 1 i 6-9 do 6,50 m bez osobnego odbioru',
            'Powyżej 2,5 m zabudowa na granicy z sąsiednim stoiskiem musi być neutralna',
          ],
        },
        {
          title: 'Ściany, sufit, piętro',
          items: [
            'Zamknięte ściany od strony alejek wymagają zgody Koelnmesse',
            'Stoisko ma być otwarte od góry: zamknięte może być najwyżej 50% sufitu',
            'Tkaniny napinane z atestem można rozpinać w polach do 30 m², większe pola wymagają dodatkowej konstrukcji',
            'Stoisko piętrowe: co najmniej 2,30 m w świetle na parterze i na piętrze. Od 50 do 100 m² czujki dymu podłączone do systemu Koelnmesse, powyżej 100 m² dodatkowo tryskacze',
            'Piętro powyżej 100 m² musi mieć co najmniej dwie klatki schodowe. Schody mają mieć co najmniej 1,20 m szerokości',
          ],
        },
        {
          title: 'Materiały i prace w hali',
          items: [
            'Materiały dekoracyjne co najmniej trudno zapalne: klasa B1 według DIN 4102 albo C-s2, d0 według EN 13501-1',
            'Szkło tylko bezpieczne',
            'Taśma klejąca tylko taka, która schodzi bez śladów. Posadzki nie wolno malować, kleić ani w niej kotwić',
            'Pistolety natryskowe i farby rozpuszczalnikowe są zabronione. Spawanie, cięcie, lutowanie i szlifowanie też, wyjątkowo za osobnym zezwoleniem',
            'Maszyny do drewna tylko z odciągiem pyłu',
          ],
        },
        {
          title: 'Podwieszenia',
          items: [
            'Elementy pod sufitem hali zawiesza wyłącznie Koelnmesse, w przygotowanych do tego punktach',
            'Dopuszczalne obciążenia i wysokość podaje formularz T.03 danych targów',
            'Element stojący na podłodze musi być stabilny sam. Konstrukcje, które stoją tylko dzięki podwieszeniu, są niedozwolone',
          ],
        },
        {
          title: 'Montaż i wjazd',
          items: [
            'Godziny montażu i demontażu podają warunki uczestnictwa konkretnych targów',
            'interzum 2027 (11-14 maja): montaż w halach 1 i 4-11 od 30 kwietnia, w godzinach 6:00-22:00, do 10 maja do 18:00. Demontaż od 14 maja po 17:00 do 18 maja do 18:00',
            'Każdy pojazd trzeba przed wjazdem zarejestrować w systemie eSlot (eslot.koelnmesse.com). Do hal pojazdy nie wjeżdżają',
            'Bez zarezerwowanego slotu kierowca zgłasza się najpierw do centrum logistycznego P22',
            'Rozładunek i załadunek ciężarówek oraz ustawianie kontenerów wykonują tylko firmy współpracujące z Koelnmesse. To samo dotyczy dźwigów i wózków widłowych z kierowcą',
          ],
        },
      ],
      fairsHeading: 'Najważniejsze targi w Kolonii w 2027 roku',
      fairs: [
        { name: 'imm cologne', when: '19-22.01.2027' },
        { name: 'ISM', when: '31.01-3.02.2027' },
        { name: 'Anuga FoodTec', when: '23-26.02.2027' },
        { name: 'IDS', when: '16-20.03.2027' },
        { name: 'FIBO', when: '8-11.04.2027' },
        { name: 'interzum', when: '11-14.05.2027' },
        { name: 'spoga+gafa', when: '15-17.06.2027' },
        { name: 'Anuga', when: '9-13.10.2027' },
        { name: 'FSB i aquanale', when: '26-29.10.2027', path: 'realizacje/bsg-fsb-2023-kolonia' },
      ],
      faq: [
        {
          q: 'Czy budowaliście już stoisko w Kolonii?',
          a: 'Tak. W 2023 roku postawiliśmy na Koelnmesse stoisko dla BSG na targach FSB. Następna edycja FSB odbędzie się 26-29 października 2027.',
        },
        {
          q: 'Ile wcześniej trzeba zgłosić projekt stoiska na Koelnmesse?',
          a: 'Najpóźniej 6 tygodni przed rozpoczęciem montażu. Stoisko parterowe w hali zgłasza się w ankiecie na platformie Delegatis, bez dokumentacji. Stoiska piętrowe i konstrukcje specjalne wymagają zgody, a do wniosku dochodzą obliczenia statyczne po niemiecku. Przy targach za granicą radzimy zacząć 4-6 miesięcy przed terminem.',
        },
        {
          q: 'Jak wysokie może być stoisko na Koelnmesse?',
          a: 'Limit jest ustalany dla każdych targów osobno i podany w dokumentach zgłoszeniowych. Na interzum 2027 to 4,50 m, a w halach 1 i 6-9 do 6,50 m. Wyższa zabudowa wymaga zgody Koelnmesse.',
        },
        {
          q: 'Czy można podwiesić oświetlenie albo baner pod sufitem hali?',
          a: 'Tak, ale zawiesza je wyłącznie Koelnmesse, w przygotowanych punktach. Element stojący na podłodze musi być stabilny bez podwieszenia.',
        },
        {
          q: 'Jak wygląda wjazd z elementami stoiska na teren Koelnmesse?',
          a: 'Każdy pojazd rejestruje się wcześniej w systemie eSlot. Ciężarówki rozładowują firmy współpracujące z Koelnmesse, a do hal pojazdy nie wjeżdżają. Transport i slot rozładunku uzgadniamy sami.',
        },
        {
          q: 'Ile kosztuje stoisko na targach w Kolonii?',
          a: 'Zależy od metrażu i wykończenia. Widełki wyżej dotyczą targów w Polsce, przy targach w Niemczech dochodzą transport i noclegi ekipy. Dokładną wycenę dajemy po briefie w ciągu jednego dnia roboczego.',
        },
      ],
    },
    en: {
      name: 'Cologne',
      inCity: 'in Cologne',
      metaTitle: 'Exhibition stands in Cologne: stand builder for Koelnmesse fairs',
      metaDescription:
        'Stand design and build for fairs at Koelnmesse: imm cologne, ISM, Anuga, interzum, FSB. Approval process, stand height, rigging, eSlot access and 2027 dates.',
      h1: 'Exhibition stands in Cologne',
      lead:
        'At FSB 2023 in Cologne we built a stand for BSG. We design and build stands for fairs at Koelnmesse: everything is made in our workshop in Poland, and we bring finished elements to Cologne and assemble them on site.',
      venuesHeading: 'Koelnmesse in numbers',
      venues: [
        {
          name: 'Koelnmesse',
          address: 'Messeplatz 1, 50679 Köln, Germany',
          facts: [
            '284,000 m² of space in 11 connected halls plus 100,000 m² of outdoor area',
            'Halls 2-5, 10 and 11 have several levels with a clear height of 4.75 m (3.1) to 6.45 m (3.2)',
            'Floor load: 50 kN/m² in halls 6-9, 20 kN/m² on most other levels, less on the upper ones (3.2: 10, 11.2: 15, 11.3: 7.5 kN/m²)',
          ],
        },
      ],
      rulesHeading: 'What to know before building a stand at Koelnmesse',
      rulesLead:
        'The key points of the Koelnmesse Technical Guidelines. Stand height and build-up hours are set for each fair separately, so where possible we give interzum 2027 as an example.',
      rules: [
        {
          title: 'Design approval',
          items: [
            'A single-storey stand in a hall that follows the guidelines needs no construction documents. It is registered through a questionnaire on the Delegatis platform, no later than 6 weeks before construction starts',
            'The link to the questionnaire is sent to the exhibitor. For interzum 2027 it arrives by e-mail about 12 weeks before set-up',
            'Two-storey stands, special structures, mobile stands and outdoor structures need approval from Koelnmesse',
            'The request must be made no later than 6 weeks before construction starts. Documents in German: a certified structural calculation to German standards, a description of the structure and drawings at 1:100',
            'The cost of the approval process is charged to the exhibitor or the stand builder',
          ],
        },
        {
          title: 'Construction height',
          items: [
            'Koelnmesse has no single height table. The limit for each fair is given in the registration documents',
            'Anything above that limit needs approval from Koelnmesse',
            'interzum 2027: 4.50 m, and up to 6.50 m in halls 1 and 6-9 without a separate acceptance',
            'Above 2.5 m, structures on the boundary with a neighbouring stand must be neutral',
          ],
        },
        {
          title: 'Walls, ceiling, upper floor',
          items: [
            'Closed walls facing visitor aisles need approval from Koelnmesse',
            'The stand must be open at the top: no more than 50% of the ceiling may be closed',
            'Certified stretch fabrics can span fields of up to 30 m²; larger fields need extra support',
            'Two-storey stands: a clear height of at least 2.30 m on both floors. From 50 to 100 m², smoke alarms connected to the Koelnmesse system; over 100 m², sprinklers as well',
            'An upper floor over 100 m² needs at least two staircases. Stairs must be at least 1.20 m wide',
          ],
        },
        {
          title: 'Materials and work in the hall',
          items: [
            'Decoration materials at least flame-retardant: class B1 under DIN 4102 or C-s2, d0 under EN 13501-1',
            'Only safety glass',
            'Only adhesive tape that comes off without residue. The hall floor may not be painted, glued or anchored into',
            'Spray guns and solvent-based paints are forbidden. So are welding, cutting, soldering and grinding, except with a special permit',
            'Woodworking machines only with dust extraction',
          ],
        },
        {
          title: 'Rigging',
          items: [
            'Objects are hung from the hall ceiling by Koelnmesse only, at the fittings provided for this',
            'Permissible loads and heights are given on form T.03 of the specific fair',
            'Anything standing on the floor must be stable on its own. Structures that stand only thanks to suspension are not permitted',
          ],
        },
        {
          title: 'Build-up and vehicle access',
          items: [
            'Construction and dismantling times are given in the participation conditions of each fair',
            'interzum 2027 (11-14 May): set-up in halls 1 and 4-11 from 30 April, 6:00-22:00, until 10 May at 18:00. Dismantling from 14 May after 17:00 until 18 May at 18:00',
            'Every vehicle must be registered in eSlot (eslot.koelnmesse.com) before entering the grounds. Vehicles may not enter the halls',
            'Without a booked slot, the driver reports to the P22 logistics centre first',
            'Loading and unloading of trucks and placing of containers is done only by Koelnmesse contract partners. The same applies to cranes and ride-on forklifts',
          ],
        },
      ],
      fairsHeading: 'Major trade fairs in Cologne in 2027',
      fairs: [
        { name: 'imm cologne', when: '19-22.01.2027' },
        { name: 'ISM', when: '31.01-3.02.2027' },
        { name: 'Anuga FoodTec', when: '23-26.02.2027' },
        { name: 'IDS', when: '16-20.03.2027' },
        { name: 'FIBO', when: '8-11.04.2027' },
        { name: 'interzum', when: '11-14.05.2027' },
        { name: 'spoga+gafa', when: '15-17.06.2027' },
        { name: 'Anuga', when: '9-13.10.2027' },
        { name: 'FSB and aquanale', when: '26-29.10.2027', path: 'realizacje/bsg-fsb-2023-kolonia' },
      ],
      faq: [
        {
          q: 'Have you built a stand in Cologne before?',
          a: 'Yes. In 2023 we built a stand for BSG at FSB, held at Koelnmesse. The next FSB takes place on 26-29 October 2027.',
        },
        {
          q: 'How early must the stand design be submitted at Koelnmesse?',
          a: 'No later than 6 weeks before construction starts. A single-storey stand in a hall is registered through a questionnaire on the Delegatis platform, with no construction documents. Two-storey stands and special structures need approval, and the request must include a structural calculation in German. For fairs abroad we advise starting 4-6 months before the date.',
        },
        {
          q: 'How high can a stand be at Koelnmesse?',
          a: 'The limit is set for each fair separately and given in the registration documents. At interzum 2027 it is 4.50 m, and up to 6.50 m in halls 1 and 6-9. Anything higher needs approval from Koelnmesse.',
        },
        {
          q: 'Can lighting or a banner be hung from the hall ceiling?',
          a: 'Yes, but only Koelnmesse hangs objects from the ceiling, at the fittings provided. Anything standing on the floor must be stable without suspension.',
        },
        {
          q: 'How does vehicle access to Koelnmesse work?',
          a: 'Every vehicle is registered in eSlot in advance. Trucks are unloaded by Koelnmesse contract partners, and vehicles may not enter the halls. We arrange transport and the unloading slot ourselves.',
        },
        {
          q: 'How much does a stand at a Cologne fair cost?',
          a: 'It depends on floor area and finish. The ranges above are for fairs in Poland; for fairs in Germany, transport and crew accommodation come on top. We give an exact quote after the brief within one working day.',
        },
      ],
    },
  },
};
