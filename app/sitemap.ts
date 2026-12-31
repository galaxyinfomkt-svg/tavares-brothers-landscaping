import type { MetadataRoute } from 'next';
import { posts } from '@/lib/content';
import { CITIES, ALL_SERVICES } from '@/lib/locations';
import { getCityCopy, getCityServiceCopy, getServiceCopy, hasCityServicePage } from '@/lib/local-content';

// Last real change of the shared templates (not the build date).
const TEMPLATE_DATE = new Date('2026-12-22');
const when = (updated?: string) => (updated ? new Date(updated) : TEMPLATE_DATE);

const BASE_URL = 'https://www.tavareslandscape.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = TEMPLATE_DATE;

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/service-areas`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
  ];

  const blogPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const servicePages: MetadataRoute.Sitemap = ALL_SERVICES.map((s) => ({
    url: `${BASE_URL}/services/${s.slug}`,
    lastModified: when(getServiceCopy(s.slug)?.updated),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const cityPages: MetadataRoute.Sitemap = CITIES.map((c) => ({
    url: `${BASE_URL}/${c.slug}`,
    lastModified: when(getCityCopy(c.slug)?.updated),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const cityServicePages: MetadataRoute.Sitemap = CITIES.flatMap((c) =>
    ALL_SERVICES.filter((s) => hasCityServicePage(c.slug, s.slug)).map((s) => ({
      url: `${BASE_URL}/${c.slug}/${s.slug}`,
      lastModified: when(getCityServiceCopy(c.slug, s.slug)?.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  return [
    ...staticPages,
    ...servicePages,
    ...blogPages,
    ...cityPages,
    ...cityServicePages,
  ];
}
