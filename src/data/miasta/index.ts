import type { City } from './types';
import { poznan } from './poznan';
import { kielce } from './kielce';
import { warszawa } from './warszawa';
import { krakow } from './krakow';
import { dusseldorf } from './dusseldorf';
import { kolonia } from './kolonia';
import { frankfurt } from './frankfurt';

/**
 * Kolejność = kolejność na stronie zbiorczej, w stopce i na /uslugi. Kielce pierwsze
 * (prośba Waldka, 2.12.2026), dalej polskie miasta od największego ruchu, na końcu
 * miasta w Niemczech (dodane 3.12.2026).
 */
export const CITIES: City[] = [kielce, poznan, warszawa, krakow, dusseldorf, kolonia, frankfurt];

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}
