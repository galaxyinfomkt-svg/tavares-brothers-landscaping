import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { LocalPage } from '@/lib/local-content';

/** Renders [text](/path) links inside a paragraph. */
function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    parts.push(
      href.startsWith('/') ? (
        <Link key={i++} href={href} className="font-semibold text-forest underline decoration-leaf/40 underline-offset-2 hover:text-leaf">
          {m[1]}
        </Link>
      ) : (
        <a key={i++} href={href} rel="noopener" className="font-semibold text-forest underline decoration-leaf/40 underline-offset-2 hover:text-leaf">
          {m[1]}
        </a>
      )
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export default function LocalBody({ copy }: { copy: LocalPage }) {
  return (
    <section className="bg-cream bg-leaf-texture py-16 sm:py-20">
      <div className="container-px max-w-3xl">
        <p className="text-lg leading-relaxed text-charcoal/85">
          <Rich text={copy.answer} />
        </p>
        {copy.sections.map((s) => (
          <div key={s.heading} className="mt-10">
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">{s.heading}</h2>
            {(s.paragraphs ?? []).map((p, i) => (
              <p key={i} className="mt-4 leading-relaxed text-charcoal/75">
                <Rich text={p} />
              </p>
            ))}
            {s.bullets && s.bullets.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-charcoal/75">
                {s.bullets.map((b, i) => (
                  <li key={i}>
                    <Rich text={b} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        {copy.faqs.length > 0 && (
          <div className="mt-12 space-y-4">
            {copy.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5">
                <summary className="flex cursor-pointer items-center justify-between gap-3 font-semibold text-charcoal">
                  {f.q}
                  <ArrowRight className="h-4 w-4 shrink-0 text-leaf transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 leading-relaxed text-charcoal/70">
                  <Rich text={f.a} />
                </p>
              </details>
            ))}
          </div>
        )}
        {copy.sources && <p className="mt-10 text-xs text-charcoal/50">Sources: {copy.sources}</p>}
      </div>
    </section>
  );
}
