/**
 * Strony miast ("stoiska targowe <miasto>"). Każde miasto ma treść PL i EN
 * w jednym pliku, a slug jest wspólny dla obu języków (jak canonicalSlug
 * w kolekcjach), więc /stoiska-targowe/kielce <-> /en/exhibition-stands/kielce.
 * Wyjątek: miasto z `enSlug` ma po angielsku własny adres
 * (/stoiska-targowe/kolonia <-> /en/exhibition-stands/cologne). Linki tłumaczy
 * localizedUrl, więc w szablonach zawsze podawaj polski slug.
 *
 * Zasada treści: tylko fakty ze źródeł (regulaminy techniczne obiektów,
 * strony organizatorów). Każdy fakt o obiekcie ma wpis w `sources`.
 */
import type { Locale } from '@i18n/routes';

export interface Venue {
  name: string;
  address: string;
  /** Krótkie fakty o obiekcie: powierzchnia, hale, wysokości. */
  facts: string[];
}

export interface RuleGroup {
  title: string;
  items: string[];
}

export interface Fair {
  name: string;
  /** Miesiąc albo konkretny termin, np. "maj" / "18-21.05.2027". */
  when: string;
  /** Opcjonalny link wewnętrzny (ścieżka bez locale), np. do realizacji. */
  path?: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface CityContent {
  /** Nazwa miasta w danym języku, np. "Warszawa" / "Warsaw". */
  name: string;
  /** Fraza z przyimkiem: "w Poznaniu" / "in Poznań". */
  inCity: string;
  /** <title>, bez nazwy firmy (dokleja ją szablon). */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  venuesHeading: string;
  venues: Venue[];
  rulesHeading: string;
  rulesLead?: string;
  rules: RuleGroup[];
  fairsHeading: string;
  fairs: Fair[];
  faq: Faq[];
}

export interface City {
  /** Wspólny slug PL/EN, bez polskich znaków. */
  slug: string;
  /** Slug strony EN, gdy angielska nazwa miasta jest inna (Kolonia -> cologne). */
  enSlug?: string;
  /**
   * Kraj obiektu, domyślnie 'PL'. Miasta spoza Polski dostają na stronie dopisek
   * przy cenach (widełki są liczone dla targów w Polsce) i osobną grupę na stronie zbiorczej.
   */
  country?: 'PL' | 'DE';
  /**
   * Wartość pola `city` w realizacjach, po której szablon dobiera case studies.
   * Szablon porównuje też z `content[locale].name`, bo realizacje zagraniczne
   * mają miasto w języku wpisu (Kolonia / Cologne).
   */
  realizacjeCity: string;
  /** Obszar dla schema.org (areaServed). */
  areaServed: string;
  sources: { label: string; url: string }[];
  /** Data sprawdzenia faktów (ISO), pokazywana pod źródłami. */
  checkedAt: string;
  content: Record<Locale, CityContent>;
}
