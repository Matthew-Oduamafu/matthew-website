import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Pill } from '@/components/kit';
import { GITHUB_URL, LINKEDIN_URL, VERDIQ_URL } from '@/data/site';

const columns: { title: string; links: { label: string; to?: string; href?: string }[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'What I do', to: '/#about' },
      { label: 'Projects', to: '/#projects' },
      { label: 'Experience', to: '/#experience' },
      { label: 'Education', to: '/#education' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Certificates', to: '/certificates' },
      { label: 'Verdiq', to: '/#verdiq' },
      { label: 'Contact', to: '/#contact' },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { label: 'GitHub', href: GITHUB_URL },
      { label: 'LinkedIn', href: LINKEDIN_URL },
      { label: 'Verdiq Ltd', href: VERDIQ_URL },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-[1240px] px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <h2 className="font-heading text-lg font-semibold text-ink">Follow the work</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Boards, firmware and the odd developer tool — published as they're finished.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill href={GITHUB_URL} variant="outline">GitHub</Pill>
              <Pill href={LINKEDIN_URL} variant="outline">LinkedIn</Pill>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13.5px] text-muted-foreground transition-colors hover:text-primary"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        to={l.to!}
                        className="text-[13.5px] text-muted-foreground transition-colors hover:text-primary"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 border-t border-border pt-10 sm:grid-cols-3">
          <span className="flex items-center gap-2.5 text-[13.5px] text-muted-foreground">
            <Mail className="h-4 w-4 text-primary" /> matthewoduamafu@gmail.com
          </span>
          <span className="flex items-center gap-2.5 text-[13.5px] text-muted-foreground">
            <Phone className="h-4 w-4 text-primary" /> +233 55 223 5521
          </span>
          <span className="flex items-center gap-2.5 text-[13.5px] text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" /> Accra, Ghana
          </span>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <p className="font-heading text-[40px] font-semibold leading-[0.95] tracking-[-0.035em] text-ink sm:text-[56px]">
            Matthew
            <br />
            Oduamafu
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Matthew Emmanuel Oduamafu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
