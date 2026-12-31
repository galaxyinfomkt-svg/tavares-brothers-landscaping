import fs from 'fs';
import path from 'path';
import { MAIN_ONLY_SERVICES, SERVICES } from './locations';

/**
 * Page-specific copy stored as data (one JSON per page), read at build time.
 *   /[city]/[service] -> data/local/<city>/<service>.json
 *   /[city]           -> data/local/<city>/_city.json
 *   /services/[slug]  -> data/local/_services/<slug>.json
 * A page without a JSON keeps the original template.
 * Links inside paragraphs use [text](/path).
 */
export type LocalSection = { heading: string; paragraphs?: string[]; bullets?: string[] };
export type LocalPage = {
  meta: string;
  answer: string;
  sections: LocalSection[];
  faqs: { q: string; a: string }[];
  sources?: string;
  updated?: string;
};

const ROOT = path.join(process.cwd(), 'data', 'local');

function read(rel: string): LocalPage | null {
  try {
    const file = path.join(ROOT, rel);
    if (!fs.existsSync(file)) return null;
    return JSON.parse(fs.readFileSync(file, 'utf8')) as LocalPage;
  } catch {
    return null;
  }
}

export const getCityServiceCopy = (city: string, service: string) => read(`${city}/${service}.json`);

/**
 * A service listed in MAIN_ONLY_SERVICES (lib/locations.ts) gets a city page only
 * where data/local/<city>/<service>.json was written. No file: the URL is a 404,
 * stays out of the sitemap, and links go to /services/<service>.
 */
export const hasCityServicePage = (city: string, service: string) =>
  SERVICES.some((s) => s.slug === service) ||
  (MAIN_ONLY_SERVICES.some((s) => s.slug === service) && getCityServiceCopy(city, service) !== null);
export const cityServiceHref = (city: string, service: string) =>
  hasCityServicePage(city, service) ? `/${city}/${service}` : `/services/${service}`;

export const getCityCopy = (city: string) => read(`${city}/_city.json`);
export const getServiceCopy = (service: string) => read(`_services/${service}.json`);
