import type { Locale } from './routes';

/**
 * Flat UI dictionary: small, no runtime i18n lib.
 * Keys are dotted strings; missing EN falls back to PL.
 *
 * Convention: keep strings semantic, not positional.
 *  GOOD:  'cta.brief'
 *  BAD:   'home.section3.button1'
 */
export const UI = {
  pl: {
    'site.name': 'Strefa Expo',
    'site.tagline': 'Stoiska targowe szyte na miarę',

    'nav.realizations': 'Realizacje',
    'nav.services': 'Usługi',
    'nav.blog': 'Blog',
    'nav.contact': 'Kontakt',
    'nav.cities': 'Miasta',
    'nav.primary': 'Główna',
    'nav.menu': 'Menu',
    'nav.menu_close': 'Zamknij menu',
    'nav.call': 'Zadzwoń',
    'nav.skip': 'Przejdź do treści',

    'cta.brief': 'Wyceń stoisko',
    'cta.see_realizations': 'Zobacz realizacje',
    'cta.read_more': 'Czytaj dalej',

    'lang.switch_to': 'EN',
    'lang.switch_aria': 'Zmień język na angielski',

    'footer.company': 'Firma',
    'footer.legal': 'Informacje prawne',
    'footer.cities': 'Stoiska targowe',
    'footer.privacy': 'Polityka prywatności',
    'footer.cookies': 'Polityka cookies',
    'footer.cookie_settings': 'Ustawienia cookies',
    'footer.copyright': '© {year} Strefa Expo. Wszelkie prawa zastrzeżone.',

    'meta.home.title': 'Stoiska targowe od projektu po demontaż | Strefa Expo',
    'meta.home.description':
      'Projektujemy, produkujemy, przywozimy i montujemy stoiska targowe w Polsce i UE. Wstępną wycenę dostajesz w 1 dzień roboczy.',

    'realizations.heading': 'Wybrane realizacje',
    'realizations.empty': 'Pierwsze realizacje pojawią się wkrótce.',
    'realizations.meta.client': 'Klient',
    'realizations.meta.fair': 'Targi',
    'realizations.meta.year': 'Rok',
    'realizations.meta.city': 'Miasto',
    'realizations.meta.area': 'Powierzchnia',

    'contact.heading': 'Powiedz, czego potrzebujesz',
    'contact.subheading':
      'Napisz, na jakie targi jedziesz i ile masz metrów. Wstępną wycenę odsyłamy w 1 dzień roboczy.',

    'consent.title': 'Cookies i analytics',
    'consent.message':
      'Używamy plików cookies do analizy ruchu (Google Analytics 4). Bez Twojej zgody nie ładujemy żadnych skryptów śledzących.',
    'consent.accept': 'Akceptuj wszystkie',
    'consent.reject': 'Tylko niezbędne',
    'consent.preferences': 'Ustawienia',
  },

  en: {
    'site.name': 'Strefa Expo',
    'site.tagline': 'Custom-built trade fair stands',

    'nav.realizations': 'Realizations',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.cities': 'Cities',
    'nav.primary': 'Primary',
    'nav.menu': 'Menu',
    'nav.menu_close': 'Close menu',
    'nav.call': 'Call',
    'nav.skip': 'Skip to main content',

    'cta.brief': 'Get a quote',
    'cta.see_realizations': 'View realizations',
    'cta.read_more': 'Read more',

    'lang.switch_to': 'PL',
    'lang.switch_aria': 'Switch language to Polish',

    'footer.company': 'Company',
    'footer.legal': 'Legal',
    'footer.cities': 'Exhibition stands',
    'footer.privacy': 'Privacy policy',
    'footer.cookies': 'Cookie policy',
    'footer.cookie_settings': 'Cookie preferences',
    'footer.copyright': '© {year} Strefa Expo. All rights reserved.',

    'meta.home.title': 'Trade fair stands from design to dismantling | Strefa Expo',
    'meta.home.description':
      'We design, build, deliver and install trade fair stands in Poland and across the EU. You get a first quote within 1 business day.',

    'realizations.heading': 'Selected realizations',
    'realizations.empty': 'The first realizations will appear here soon.',
    'realizations.meta.client': 'Client',
    'realizations.meta.fair': 'Fair',
    'realizations.meta.year': 'Year',
    'realizations.meta.city': 'City',
    'realizations.meta.area': 'Area',

    'contact.heading': 'Tell us what you need',
    'contact.subheading':
      'Tell us which fair you are going to and how much floor space you have. We send a first quote within 1 business day.',

    'consent.title': 'Cookies and analytics',
    'consent.message':
      'We use cookies for traffic analytics (Google Analytics 4). No tracking scripts load without your consent.',
    'consent.accept': 'Accept all',
    'consent.reject': 'Only necessary',
    'consent.preferences': 'Preferences',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof UI)['pl'];
