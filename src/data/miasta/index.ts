import type { City } from './types';
import { poznan } from './poznan';
import { kielce } from './kielce';
import { warszawa } from './warszawa';
import { krakow } from './krakow';

/** Kolejność = kolejność na stronie zbiorczej i w stopce (od największego ruchu). */
export const CITIES: City[] = [poznan, kielce, warszawa, krakow];

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}
