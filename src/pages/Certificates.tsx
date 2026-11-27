import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SectionLabel, Squiggle } from '@/components/kit';
import { accents } from '@/lib/accents';
import {
  certificates, certGroups, certIssuers, certAccentOf, verifyUrl, type CertGroup,
} from '@/data/certificates';

const WRAP = 'mx-auto w-full max-w-[1240px] px-6';

const thumb = (id: string) => `/certificates/thumb/${id}.webp`;
const full = (id: string) => `/certificates/full/${id}.webp`;

export default function Certificates() {
  const [filter, setFilter] = useState<CertGroup | 'All'>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    window.scrollTo(0, 0);
    const previous = document.title;
    document.title = 'Certifications | Matthew Oduamafu';
    return () => { document.title = previous; };
  }, []);

  const shown = certificates.filter((c) => filter === 'All' || c.group === filter);
  const active = openIndex === null ? null : shown[openIndex];

  const step = useCallback(
    (d: number) => setOpenIndex((i) => (i === null ? null : (i + d + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, step]);

  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />

      <main className="relative overflow-hidden pb-16 pt-10">
        <div className="pointer-events-none absolute inset-x-0 top-8 select-none" aria-hidden="true">
          <p className="ghost-name whitespace-nowrap text-center text-[19vw] lg:text-[12rem]">
            Certificates
          </p>
        </div>

        <div className={`${WRAP} relative`}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>

          <header className="mt-10 max-w-[54ch]">
            <SectionLabel>Certifications</SectionLabel>
            <h1 className="mt-4 font-heading text-[30px] font-semibold leading-[1.15] text-ink sm:text-[40px]">
              Every certificate, and the <span className="text-primary">proof</span> behind it
            </h1>
            <Squiggle className="mt-1 h-3 w-[210px] text-primary/70" />
            <p className="mt-5 text-[14px] leading-relaxed text-muted-foreground">
              The coursework behind the embedded, hardware and backend work. Click any card to see
              the certificate itself, or go straight to its verification page.
            </p>
          </header>

          <dl className="mt-11 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { v: String(certificates.length), l: 'Certificates' },
              { v: String(certGroups.length), l: 'Disciplines' },
              { v: String(certIssuers.length), l: 'Providers' },
              { v: '2021\u201326', l: 'Spanning' },
            ].map(({ v, l }) => (
              <div key={l} className="rounded-[22px] bg-surface px-5 py-6 text-center">
                <dd className="font-heading text-[26px] font-semibold text-primary sm:text-[30px]">{v}</dd>
                <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] leading-tight text-muted-foreground">
                  {l}
                </dt>
              </div>
            ))}
          </dl>

          <div
            className="mt-9 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter certificates by discipline"
          >
            {[{ key: 'All' as const, Icon: null }, ...certGroups.map((g) => ({ key: g.key, Icon: g.icon }))].map(
              ({ key, Icon }) => {
                const count =
                  key === 'All' ? certificates.length : certificates.filter((c) => c.group === key).length;
                const on = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setFilter(key);
                      setOpenIndex(null);
                    }}
                    aria-pressed={on}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-all duration-200 ${
                      on
                        ? 'bg-primary text-white shadow-sm shadow-primary/25'
                        : 'bg-surface text-ink/70 hover:text-primary'
                    }`}
                  >
                    {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                    {key} <span className="opacity-60">{count}</span>
                  </button>
                );
              },
            )}
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((c, i) => {
              const a = accents[certAccentOf(c.group)];
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    className="group/cert flex h-full w-full flex-col overflow-hidden rounded-[22px] bg-surface text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="block overflow-hidden bg-white">
                      <img
                        src={thumb(c.id)}
                        alt={`Certificate of completion: ${c.title}`}
                        width={460}
                        height={342}
                        loading="lazy"
                        decoding="async"
                        className="w-full object-cover transition-transform duration-500 group-hover/cert:scale-[1.03]"
                      />
                    </span>
                    <span className="flex flex-1 flex-col gap-1 p-5">
                      <span className={`font-heading text-[14.5px] font-semibold leading-snug text-ink transition-colors ${a.title}`}>
                        {c.title}
                      </span>
                      <span className="text-[12.5px] text-muted-foreground">{c.instructor}</span>
                      <span className="mt-auto flex items-center gap-2 pt-4 text-[11.5px] font-semibold text-muted-foreground">
                        {c.date}
                        <span className={`rounded-full px-2 py-0.5 ${a.chip}`}>
                          {c.hours ? `${c.hours} h` : c.issuer}
                        </span>
                        <span className="ml-auto inline-flex items-center gap-1 text-ink transition-colors group-hover/cert:text-primary">
                          View
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="mt-12 text-center text-[13px] text-muted-foreground">
            {certificates.length} certificates, issued by {certIssuers.join(' and ')}.
          </p>
        </div>
      </main>

      <SiteFooter />

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {shown.length > 1 && (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-center gap-4 sm:inset-x-3 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous certificate"
                className="pointer-events-auto rounded-full bg-white/15 p-2.5 text-white backdrop-blur-sm hover:bg-white/25 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next certificate"
                className="pointer-events-auto rounded-full bg-white/15 p-2.5 text-white backdrop-blur-sm hover:bg-white/25 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}

          <figure
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-card shadow-2xl mb-16 sm:mb-0"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={full(active.id)}
              alt={`Certificate of completion: ${active.title}`}
              className="w-full bg-muted object-contain"
            />
            <figcaption className="flex flex-col gap-3 border-t border-border/60 p-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="min-w-0">
                <span className="block text-sm font-bold text-foreground">{active.title}</span>
                <span className="block text-xs text-muted-foreground">
                  {active.instructor} &middot; {active.date}
                  {active.hours ? ` · ${active.hours} h` : ''} &middot; {active.issuer}
                </span>
              </span>
              <a
                href={verifyUrl(active)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-primary/90 transition-colors"
              >
                Verify on {active.issuer} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
