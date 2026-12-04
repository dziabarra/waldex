import type { Locale } from '@i18n/routes';

/**
 * Treść strony głównej, PL i EN. Układ jest w `src/components/HomePage.astro`
 * i `src/components/HeroBuild.astro`, tu są tylko słowa i liczby.
 *
 * Zasady: nic o firmie, czego Waldek nie potwierdził (bez „własnej hali”,
 * „24/7”, nazwiska). Widełki cen są te same co we wpisie o kosztach stoiska:
 * PL w złotych, EN w euro. Zmiana tam oznacza zmianę tutaj.
 */

interface Beat {
  step: string;
  title: string;
  text: string;
  fact?: string;
}

interface HomeCase {
  /** canonicalSlug realizacji */
  slug: string;
  image: 'mcLamele' | 'insotech' | 'bsg';
  tag: string;
  meta: string;
  name: string;
  text: string;
  alt: string;
}

export interface HomeCopy {
  ids: { cases: string; process: string; prices: string; cities: string; quote: string };
  hero: {
    aria: string;
    titleLead: string;
    titleAccent: string;
    lead: string;
    secondary: string;
    hint: string;
    beats: [Beat, Beat, Beat, Beat];
    final: { step: string; title: string; text: string; cta: string; slug: string };
    rail: [string, string, string, string];
    hudStand: string;
    hudParts: string;
    caption: string;
    aisle: string;
    brand: [string, string];
  };
  cases: { title: string; all: string; items: [HomeCase, HomeCase, HomeCase] };
  process: {
    title: string;
    sub: string;
    figAlt: string;
    figCaption: string;
    steps: Array<{ title: string; text: string }>;
  };
  prices: {
    title: string;
    sub: string;
    more: string;
    head: [string, string, string, string];
    rows: Array<[string, string, string, string]>;
    note: string;
  };
  cities: { title: string; sub: string; tile: string; note: string };
  contact: { title: string; sub: string; label: string; hours: string };
}

export const HOME: Record<Locale, HomeCopy> = {
  pl: {
    ids: {
      cases: 'realizacje',
      process: 'proces',
      prices: 'ceny',
      cities: 'miasta',
      quote: 'wycena',
    },
    hero: {
      aria: 'Jak powstaje stoisko',
      titleLead: 'Stoiska targowe',
      titleAccent: 'od projektu po demontaż',
      lead: 'Projektujemy, produkujemy, przywozimy i montujemy stoiska na targach w Polsce i UE. Wstępną wycenę dostajesz w 1 dzień roboczy.',
      secondary: 'Zobacz realizacje',
      hint: 'Przewiń, a stoisko zbuduje się samo ↓',
      beats: [
        {
          step: '01 · Rzut i projekt',
          title: 'Zaczynamy od planu hali',
          text: 'Bierzemy wymiary Twojego placu i opis tego, co chcesz pokazać. Dostajesz wizualizację 3D, zanim cokolwiek wytniemy.',
          fact: 'Na ekranie: plac 10 × 8 m, wieża 4 m',
        },
        {
          step: '02 · Produkcja',
          title: 'Budujemy w warsztacie',
          text: 'Podłoga, ściany, wieża i lada powstają przed wyjazdem: cięcie CNC, druk wielkoformatowy, aluminium, meble na wymiar.',
        },
        {
          step: '03 · Transport i montaż',
          title: 'Składamy na hali',
          text: 'Przywozimy elementy na targi i montujemy stoisko przed otwarciem. Ty przyjeżdżasz na gotowe.',
        },
        {
          step: '04 · Targi',
          title: 'Światło i gotowe',
          text: 'Stoisko czeka na gości. Po ostatnim dniu wracamy, rozbieramy je i chowamy elementy na następny raz.',
        },
      ],
      final: {
        step: 'A tak wyszło naprawdę',
        title: 'Master Colors, Plastpol 2026',
        text: '80 m² w Kielcach: logotyp z liter podświetlanych od środka, lamele wokół strefy rozmów, maszyny pracujące na froncie.',
        cta: 'Zobacz tę realizację',
        slug: 'master-colors-plastpol-2026',
      },
      rail: ['01 Projekt', '02 Produkcja', '03 Montaż', '04 Targi'],
      hudStand: 'Stoisko C-12 · 10 × 8 m',
      hudParts: 'Elementy',
      caption: 'Master Colors · Plastpol 2026 · Kielce · 80 m²',
      aisle: 'ALEJA',
      brand: ['TWOJA', 'MARKA'],
    },
    cases: {
      title: 'Stoiska, które stały na targach',
      all: 'Wszystkie realizacje',
      items: [
        {
          slug: 'master-colors-plastpol-2026',
          image: 'mcLamele',
          tag: '80 m²',
          meta: 'Plastpol 2026 · Kielce',
          name: 'Master Colors',
          text: 'Wieża z podświetlanym logotypem, lamele wokół strefy rozmów i maszyny pracujące na froncie.',
          alt: 'Stoisko Master Colors na Plastpol 2026: wieża z logotypem i lamele wokół strefy rozmów',
        },
        {
          slug: 'insotech-plastpol-2026',
          image: 'insotech',
          tag: '16 m²',
          meta: 'Plastpol 2026 · Kielce',
          name: 'Insotech',
          text: 'Budżetowa zabudowa narożna. Całą robotę robi grafika na napinanych tkaninach.',
          alt: 'Narożne stoisko Insotech na Plastpol 2026 z grafiką na napinanych tkaninach',
        },
        {
          slug: 'bsg-fsb-2023-kolonia',
          image: 'bsg',
          tag: 'Niemcy',
          meta: 'FSB 2023 · Kolonia',
          name: 'BSG',
          text: 'Otwarta zabudowa z dużą strefą ekspozycji produktu na targach sportu i rekreacji.',
          alt: 'Stoisko BSG na targach FSB 2023 w Kolonii',
        },
      ],
    },
    process: {
      title: 'Co robimy po kolei',
      sub: 'Jedna firma prowadzi stoisko od pierwszego szkicu do wywiezienia z hali. Nie szukasz osobno projektanta, drukarni i ekipy montażowej.',
      figAlt: 'Podświetlany logotyp przestrzenny na wieży stoiska',
      figCaption: 'Logotyp z liter podświetlanych od środka',
      steps: [
        {
          title: 'Projekt',
          text: 'Opis potrzeb, koncepcja 3D, dobór materiałów. Wizualizację widzisz przed produkcją.',
        },
        {
          title: 'Produkcja',
          text: 'Cięcie CNC, druk wielkoformatowy, aluminium modułowe, meble i logotypy na wymiar.',
        },
        {
          title: 'Transport',
          text: 'Dowozimy stoisko na targi w Polsce i UE i pilnujemy terminu wjazdu na halę.',
        },
        {
          title: 'Montaż',
          text: 'Ekipa składa stoisko na miejscu, tak żeby było gotowe na otwarcie.',
        },
        {
          title: 'Demontaż',
          text: 'Po targach rozbieramy stoisko, a elementy do ponownego użycia trafiają do magazynu.',
        },
      ],
    },
    prices: {
      title: 'Ile kosztuje stoisko',
      sub: 'Widełki dla trzech typowych wielkości. Twoją wycenę liczymy osobno, po krótkim opisie.',
      more: 'Z czego składa się cena',
      head: ['Powierzchnia', 'Modułowe', 'Na wymiar', 'Na wymiar, wyższy standard'],
      rows: [
        ['18 m² (3 × 6)', '15 000 do 30 000 zł', '30 000 do 60 000 zł', 'od 65 000 zł'],
        ['30 m² (5 × 6)', '25 000 do 45 000 zł', '45 000 do 90 000 zł', 'od 100 000 zł'],
        ['80 m² (8 × 10)', '65 000 do 120 000 zł', '110 000 do 220 000 zł', 'od 250 000 zł'],
      ],
      note: 'Ceny netto, orientacyjnie na 2026 rok, dla targów w Polsce. Opłaty dla organizatora targów (plac, prąd, rejestracja) płacisz osobno i nie ma ich w naszej wycenie.',
    },
    cities: {
      title: 'Gdzie budujemy',
      sub: 'Każda hala ma własny regulamin zabudowy. Dla tych miast spisaliśmy zasady, terminy i najważniejsze targi.',
      tile: 'Regulamin i terminy',
      note: 'Jeździmy też za granicę, na przykład na FSB do Kolonii.',
    },
    contact: {
      title: 'Wyceń stoisko',
      sub: 'Napisz, na jakie targi jedziesz i ile masz metrów. Wstępną wycenę odsyłamy w 1 dzień roboczy.',
      label: 'Zadzwoń albo napisz',
      hours: 'pn-pt, 8:00-17:00, także WhatsApp',
    },
  },

  en: {
    ids: {
      cases: 'projects',
      process: 'process',
      prices: 'prices',
      cities: 'cities',
      quote: 'quote',
    },
    hero: {
      aria: 'How a stand is built',
      titleLead: 'Trade fair stands',
      titleAccent: 'from design to dismantling',
      lead: 'We design, build, deliver and install stands at trade fairs in Poland and across the EU. You get a first quote within 1 business day.',
      secondary: 'See our stands',
      hint: 'Scroll and the stand builds itself ↓',
      beats: [
        {
          step: '01 · Plan and design',
          title: 'We start from the hall plan',
          text: 'We take the size of your plot and a short note on what you want to show. You get a 3D visual before we cut anything.',
          fact: 'On screen: 10 × 8 m plot, 4 m tower',
        },
        {
          step: '02 · Production',
          title: 'We build it in the workshop',
          text: 'The floor, walls, tower and counter are made before we leave: CNC cutting, large-format print, aluminium, made-to-measure furniture.',
        },
        {
          step: '03 · Transport and build-up',
          title: 'We put it together in the hall',
          text: 'We bring the parts to the venue and build the stand before opening day. You arrive to a finished stand.',
        },
        {
          step: '04 · The fair',
          title: 'Lights on, ready',
          text: 'The stand is waiting for visitors. After the last day we come back, take it down and store the parts for next time.',
        },
      ],
      final: {
        step: 'And this is the real one',
        title: 'Master Colors, Plastpol 2026',
        text: '80 m² in Kielce: a logo made of internally lit letters, slats around the meeting area, machines running at the front.',
        cta: 'See this project',
        slug: 'master-colors-plastpol-2026',
      },
      rail: ['01 Design', '02 Production', '03 Build-up', '04 Fair'],
      hudStand: 'Stand C-12 · 10 × 8 m',
      hudParts: 'Parts',
      caption: 'Master Colors · Plastpol 2026 · Kielce · 80 m²',
      aisle: 'AISLE',
      brand: ['YOUR', 'BRAND'],
    },
    cases: {
      title: 'Stands we have built',
      all: 'All projects',
      items: [
        {
          slug: 'master-colors-plastpol-2026',
          image: 'mcLamele',
          tag: '80 m²',
          meta: 'Plastpol 2026 · Kielce',
          name: 'Master Colors',
          text: 'A tower with a lit logo, slats around the meeting area and machines running at the front.',
          alt: 'Master Colors stand at Plastpol 2026: a tower with the logo and slats around the meeting area',
        },
        {
          slug: 'insotech-plastpol-2026',
          image: 'insotech',
          tag: '16 m²',
          meta: 'Plastpol 2026 · Kielce',
          name: 'Insotech',
          text: 'A budget corner stand. Graphics on tensioned fabric do all the work.',
          alt: 'Insotech corner stand at Plastpol 2026 with graphics on tensioned fabric',
        },
        {
          slug: 'bsg-fsb-2023-kolonia',
          image: 'bsg',
          tag: 'Germany',
          meta: 'FSB 2023 · Cologne',
          name: 'BSG',
          text: 'An open stand with a large product display area at the sports and leisure facilities fair.',
          alt: 'BSG stand at the FSB 2023 fair in Cologne',
        },
      ],
    },
    process: {
      title: 'What we do, step by step',
      sub: 'One company runs your stand from the first sketch until it leaves the hall. You do not have to find a designer, a print shop and a build crew separately.',
      figAlt: 'Illuminated 3D logo on the stand tower',
      figCaption: 'Logo made of internally lit letters',
      steps: [
        {
          title: 'Design',
          text: 'Your needs, a 3D concept, choice of materials. You see the visual before production.',
        },
        {
          title: 'Production',
          text: 'CNC cutting, large-format print, modular aluminium, made-to-measure furniture and logos.',
        },
        {
          title: 'Transport',
          text: 'We deliver the stand to fairs in Poland and the EU and keep to the hall access slot.',
        },
        {
          title: 'Build-up',
          text: 'The crew assembles the stand on site so that it is ready for opening.',
        },
        {
          title: 'Dismantling',
          text: 'After the fair we take the stand down, and reusable parts go into storage.',
        },
      ],
    },
    prices: {
      title: 'How much a stand costs',
      sub: 'Ranges for three typical sizes. We price your stand separately, after a short description.',
      more: 'What the price is made of',
      head: ['Floor area', 'Modular', 'Custom', 'Custom, higher standard'],
      rows: [
        ['18 m² (3 × 6)', '€3,500 to 7,000', '€7,000 to 14,000', 'from €15,000'],
        ['30 m² (5 × 6)', '€5,800 to 10,500', '€10,500 to 21,000', 'from €23,000'],
        ['80 m² (8 × 10)', '€15,100 to 28,000', '€25,500 to 51,200', 'from €58,000'],
      ],
      note: 'Net prices, indicative for 2026, for fairs in Poland. Fees charged by the fair organiser (floor space, power, registration) are paid separately and are not part of our quote.',
    },
    cities: {
      title: 'Where we build',
      sub: 'Every venue has its own stand-building rules. For these cities we wrote down the rules, deadlines and main fairs.',
      tile: 'Rules and deadlines',
      note: 'We also work abroad, for example at FSB in Cologne.',
    },
    contact: {
      title: 'Get a quote',
      sub: 'Tell us which fair you are going to and how much floor space you have. We send a first quote within 1 business day.',
      label: 'Call or write',
      hours: 'Mon-Fri, 8:00-17:00, WhatsApp too',
    },
  },
};
