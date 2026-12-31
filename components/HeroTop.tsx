import type { ReactNode } from 'react';
import Image from 'next/image';
import { CheckCircle2, Phone } from 'lucide-react';
import { business } from '@/lib/content';
import GHLForm from './GHLForm';

/** Opening sentence(s) up to ~170 characters, and what is left. Nothing is cut or rewritten. */
function splitLead(text: string): [string, string] {
  const parts = text.split(/(?<=[a-z0-9%)\]][.!?])\s+(?=[A-Z])/);
  let short = parts[0];
  let i = 1;
  while (i < parts.length && (short.length + parts[i].length < 170 || short.length < 45)) {
    short += ` ${parts[i++]}`;
  }
  return [short, parts.slice(i).join(' ')];
}

/**
 * Hero of every inner page. Phones: centered tag, headline, short text, call button, estimate
 * button, checks and the estimate form. Desktop: text on the left, form on the right.
 */
export default function HeroTop({
  image,
  alt,
  tag,
  title,
  lead,
  crumbs,
  note,
}: {
  image: string;
  alt: string;
  tag: ReactNode;
  title: string;
  lead: string;
  crumbs?: ReactNode;
  note?: ReactNode;
}) {
  const at = title.indexOf(' in ');
  const [short, rest] = splitLead(lead);
  return (
    <section className="relative flex items-center overflow-hidden pt-36 lg:min-h-[60vh] lg:pt-40">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: 'center 35%' }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      </div>
      <div className="container-px relative z-10 grid items-center gap-10 py-10 max-lg:flex max-lg:flex-col max-lg:gap-0 max-lg:pt-6 max-lg:text-center lg:grid-cols-[1.1fr_minmax(380px,460px)]">
        <div className="max-lg:contents">
          {crumbs && <div className="mb-5 max-lg:hidden">{crumbs}</div>}
          <div className="inline-flex items-center gap-2 rounded-full bg-sage px-3.5 py-1.5 text-xs font-bold text-charcoal">
            {tag}
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-[1.75rem] font-bold leading-[1.16] text-white sm:text-4xl lg:text-5xl lg:leading-tight">
            {at > 2 ? (
              <>
                <span className="max-lg:text-sage">{title.slice(0, at)}</span>
                {title.slice(at)}
              </>
            ) : (
              title
            )}
          </h1>
          <p className="max-w-2xl text-lg text-cream/90 max-lg:contents lg:mt-4">
            <span className="max-lg:mx-auto max-lg:mt-3 max-lg:max-w-[460px] max-lg:text-balance max-lg:text-base max-lg:text-cream/90">
              {short}
            </span>
            {rest && (
              <span className="max-lg:order-3 max-lg:mx-auto max-lg:mt-6 max-lg:max-w-[460px] max-lg:text-base max-lg:text-cream/90">
                {' '}
                {rest}
              </span>
            )}
          </p>
          {note && <div className="mt-4 lg:mt-6">{note}</div>}
          <div className="mt-5 flex w-full max-w-[460px] flex-col gap-2.5 lg:mt-8 lg:max-w-none lg:flex-row">
            <a href={business.phoneHref} className="btn-primary min-h-[52px] max-lg:text-lg">
              <Phone className="h-5 w-5" />
              <span className="max-lg:hidden">Free Estimate:</span> {business.phone}
            </a>
            <a href="#hero-form" className="btn-ghost min-h-[52px] max-lg:border-2 max-lg:normal-case max-lg:text-base lg:hidden">
              Get Your Free Estimate
            </a>
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium text-white lg:justify-start">
            {['Licensed & insured', 'Since 1994', 'Free estimates'].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-sage" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div
          id="hero-form"
          className="w-full scroll-mt-28 max-lg:order-2 max-lg:mx-auto max-lg:mt-7 max-lg:max-w-[460px]"
        >
          <GHLForm instanceId="hero" title="Get a Free Estimate" height={440} />
        </div>
      </div>
    </section>
  );
}
