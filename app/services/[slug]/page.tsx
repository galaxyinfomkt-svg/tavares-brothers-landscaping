import HeroTop from '@/components/HeroTop';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CheckCircle2,
  Phone,
  ArrowRight,
  ArrowLeft,
  MapPin,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { business } from '@/lib/content';
import LocalBody from '@/components/LocalBody';
import { getServiceCopy, hasCityServicePage } from '@/lib/local-content';
import {
  STATE,
  STATE_ABBR,
  CITIES,
  ALL_SERVICES,
  MAIN_ONLY_SERVICES,
} from '@/lib/locations';

const BASE_URL = 'https://www.tavareslandscape.com';

type Params = { params: { slug: string } };

const getService = (slug: string) => ALL_SERVICES.find((s) => s.slug === slug);
/** Set only for services that have no city versions. */
const getMainOnly = (slug: string) => MAIN_ONLY_SERVICES.find((s) => s.slug === slug);

export function generateStaticParams() {
  return ALL_SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const service = getService(params.slug);
  if (!service) return { title: 'Service Not Found' };

  const mainOnly = getMainOnly(service.slug);
  const title = mainOnly
    ? `${service.name} in ${mainOnly.baseCity}, ${STATE_ABBR} | Tavares Brothers`
    : `${service.name} in ${STATE} | Tavares Brothers Landscaping`;
  const copy = getServiceCopy(service.slug);
  const description = copy?.meta ?? `${service.description} Professional ${service.category} across 100+ ${STATE} cities. Family-owned since 1994. Free estimates — ${business.phone}.`;
  const url = `${BASE_URL}/services/${service.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      type: 'website',
      images: [{ url: service.images[0], width: 1200, height: 630, alt: title }],
    },
  };
}

export default function ServicePage({ params }: Params) {
  const service = getService(params.slug);
  if (!service) notFound();

  const mainOnly = getMainOnly(service.slug);
  const heading = mainOnly
    ? `${service.name} in ${mainOnly.baseCity}, ${STATE_ABBR}`
    : `${service.name} in ${STATE}`;
  const others = ALL_SERVICES.filter((s) => s.slug !== service.slug);
  // Show a generous spread of cities for internal linking.
  // Services written town by town list those towns first, then the priority ones.
  const rank = (slug: string) =>
    !mainOnly ? 0 : hasCityServicePage(slug, service.slug) ? 0 : mainOnly.firstTowns.includes(slug) ? 1 : 2;
  const written = mainOnly ? CITIES.filter((c) => rank(c.slug) === 0).length : 0;
  const featuredCities = [...CITIES]
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .slice(0, Math.max(36, written));
  const copy = getServiceCopy(service.slug);
  const faqs = copy ? copy.faqs : service.faqs;

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: heading,
    serviceType: service.name,
    description: service.description,
    areaServed: { '@type': 'State', name: STATE },
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: business.name,
      telephone: '+1-978-562-1048',
      foundingDate: '1994',
    },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbLd = mainOnly && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.name,
        item: `${BASE_URL}/services/${service.slug}`,
      },
    ],
  };

  const rest = (
    <>
        {/* Overview: benefits + offerings */}
        <section className="bg-cream bg-leaf-texture py-16 sm:py-20">
          <div className="container-px grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="eyebrow">What We Offer</span>
              <h2 className="mt-3 font-display text-3xl font-bold text-charcoal sm:text-4xl">
                Professional {service.shortName} You Can Count On
              </h2>
              <p className="mt-5 leading-relaxed text-charcoal/75">
                Ideal for {service.idealFor}. With 25+ years serving{' '}
                {STATE} homeowners and businesses, Tavares Brothers delivers{' '}
                {service.category} that holds up and looks sharp.
              </p>
              <ul className="mt-6 grid gap-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
                    <span className="font-medium text-charcoal/85">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src={service.images[1] ?? service.images[0]}
                  alt={mainOnly ? 'Front yard lawn and planting bed by Tavares Brothers' : `${service.shortName} project by Tavares Brothers`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {service.offerings.map((o) => (
                  <div
                    key={o}
                    className="rounded-xl bg-white p-4 text-sm font-semibold text-charcoal ring-1 ring-charcoal/5"
                  >
                    {o}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-white py-16 sm:py-20">
          <div className="container-px">
            <h2 className="text-center font-display text-2xl font-bold text-charcoal sm:text-3xl">
              Our {service.shortName} Process
            </h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.processSteps.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-charcoal/10 bg-cream p-6"
                >
                  <span className="font-display text-3xl font-bold text-leaf">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/65">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cities */}
        <section className="bg-cream bg-leaf-texture py-16 sm:py-20">
          <div className="container-px">
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">
              {service.shortName} Across {STATE}
            </h2>
            <p className="mt-2 text-charcoal/60">
              {mainOnly
                ? 'See the lawn and landscaping work we do in your town:'
                : `Pick your town for local ${service.name.toLowerCase()}:`}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {featuredCities.map((c) => (
                <Link
                  key={c.slug}
                  href={hasCityServicePage(c.slug, service.slug) ? `/${c.slug}/${service.slug}` : `/${c.slug}`}
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-charcoal ring-1 ring-charcoal/10 transition hover:bg-leaf hover:text-white"
                >
                  {!hasCityServicePage(c.slug, service.slug) ? `${c.name}, ${STATE_ABBR}` : `${service.shortName} in ${c.name}`}
                </Link>
              ))}
            </div>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:text-forest"
            >
              View all service areas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* FAQ */}
        {service.faqs.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="container-px max-w-3xl">
            <h2 className="text-center font-display text-2xl font-bold text-charcoal sm:text-3xl">
              {service.shortName} — FAQs
            </h2>
            <div className="mt-10 space-y-4">
              {service.faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl bg-cream p-5 shadow-sm ring-1 ring-charcoal/5"
                >
                  <summary className="flex cursor-pointer items-center justify-between font-semibold text-charcoal">
                    {f.q}
                    <ArrowRight className="h-4 w-4 shrink-0 text-leaf transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-charcoal/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* Other services */}
        <section className="bg-charcoal py-16 text-cream sm:py-20">
          <div className="container-px">
            <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">
              Explore Our Other Services
            </h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/services/${o.slug}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-leaf hover:bg-white/[0.06]"
                >
                  <h3 className="font-display text-lg font-semibold">
                    {o.shortName}
                  </h3>
                  <p className="mt-2 text-sm text-cream/65">{o.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sage">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
    </>
  );

  return (
    <>
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />

        {breadcrumbLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
          />
        )}

        {/* Hero */}
        <HeroTop
          image={service.images[0]}
          alt={mainOnly ? `Lawn cared for by Tavares Brothers Landscaping in ${STATE}` : `${service.name} by Tavares Brothers Landscaping in ${STATE}`}
          crumbs={
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-cream/80 transition-colors hover:text-sage"
            >
              <ArrowLeft className="h-4 w-4" />
              All Services
            </Link>
          }
          tag={<><MapPin className="h-3.5 w-3.5" /> Serving 100+ cities across {STATE}</>}
          title={heading}
          lead={copy ? copy.meta : service.description}
          note={
            service.slug === 'firewood-delivery' ? (
              <div className="inline-flex items-center gap-3 rounded-xl border-2 border-sage bg-black/50 px-4 py-2 text-sm font-bold text-white sm:text-lg">
                <span className="rounded-md bg-sage px-2 py-1 text-xs font-extrabold uppercase tracking-wider text-charcoal max-sm:hidden">
                  Firewood season
                </span>
                Available only in September &amp; October
              </div>
            ) : undefined
          }
        />

        {copy ? <LocalBody copy={copy} /> : rest}
      </main>
      {copy && (
        <aside aria-label={`More about ${service.shortName.toLowerCase()} from Tavares Brothers`}>
          {rest}
        </aside>
      )}
      <Footer />
    </>
  );
}
