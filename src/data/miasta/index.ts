import type { City } from './types';
import { poznan } from './poznan';
import { kielce } from './kielce';
import { warszawa } from './warszawa';
import { krakow } from './krakow';

/** Kolejność = kolejność na stronie zbiorczej, w stopce i na /uslugi. Kielce pierwsze (prośba Waldka, 2.12.2026), dalej od największego ruchu. */
export const CITIES: City[] = [kielce, poznan, warszawa, krakow];

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}
