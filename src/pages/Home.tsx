import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  ArrowUpRight, Calendar, MapPin, TrendingUp,
  Award, Building2, Sprout, Layers,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SectionLabel, Marked, Squiggle, DoodleArrow, Pill } from '@/components/kit';
import { accents, type Icon } from '@/lib/accents';
import { VERDIQ_URL, GITHUB_URL, LINKEDIN_URL } from '@/data/site';
import { disciplines, projects, experience, education, skills } from '@/data/home';
import { certificates, certGroups } from '@/data/certificates';

const WRAP = 'mx-auto w-full max-w-[1240px] px-6';

/* Three figures that are all verifiable from the work itself. */
const facts: { icon: Icon; body: React.ReactNode }[] = [
  {
    icon: TrendingUp,
    body: (
      <>
        The e-commerce APIs I built at Hubtel carry <b className="text-primary">100K+ requests a day</b>,
        with response times cut <b className="text-primary">25%</b> by a Redis caching layer.
      </>
    ),
  },
  {
    icon: Layers,
    body: (
      <>
        My STM32 toolkit pulls <b className="text-primary">477 registers</b> out of a{' '}
        <b className="text-primary">1,384-page</b> reference manual — parsed in the browser, with no backend.
      </>
    ),
  },
  {
    icon: Building2,
    body: (
      <>
        The ESP32-C3 sensor board is a <b className="text-primary">4-layer</b> design routed to{' '}
        <b className="text-primary">0.127 mm</b> track and space, inside standard fab limits.
      </>
    ),
  },
];

const featuredCerts = [
  'UC-9f5fa398-bf06-4201-bc00-fe28a02dc7e9',
  'UC-44f5593c-d7d1-4dd6-8cef-8b2a901adeb0',
  'UC-dc8125b6-5424-4334-9b70-873bfe917724',
];

export default function Home() {
  const { hash } = useLocation();
  const [brokenLogos, setBrokenLogos] = useState<Record<string, true>>({});

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }));
  }, [hash]);

  const renderLogo = (skill: { name: string; logo?: string; icon?: Icon }) => {
    const { name, logo, icon: FallbackIcon = Layers } = skill;
    if (!logo || brokenLogos[name]) {
      return <FallbackIcon className="h-[18px] w-[18px] shrink-0 text-muted-foreground" />;
    }
    if (logo === 'custom-simulink') {
      return (
        <svg className="h-[18px] w-[18px] shrink-0 text-[#E05B2B]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="8" width="6" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
          <rect x="16" y="8" width="6" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
          <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M13 9L16 12L13 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    }
    return (
      <img
        src={logo}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setBrokenLogos((p) => ({ ...p, [name]: true }))}
        className="h-[18px] w-[18px] shrink-0 object-contain"
      />
    );
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        {/* ============================================================ HERO */}
        <section className="relative overflow-hidden pb-8 pt-10 sm:pt-14">
          {/* oversized ghost wordmark */}
          <div className={`${WRAP} pointer-events-none absolute inset-x-0 top-10 select-none sm:top-14`} aria-hidden="true">
            <p className="ghost-name whitespace-nowrap text-center text-[10vw] lg:text-[8rem]">
              Matthew Oduamafu
            </p>
          </div>

          <div className={`${WRAP} relative`}>
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-6">
              {/* portrait — first on small screens */}
              <div className="order-1 lg:order-2 lg:col-span-4 lg:col-start-5 lg:pt-16">
                <div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[24px] bg-surface">
                  <picture>
                    <source
                      type="image/webp"
                      srcSet="/img/matthew-portrait.webp 420w, /img/matthew-portrait@2x.webp 840w"
                      sizes="(min-width:1024px) 380px, 85vw"
                    />
                    <img
                      src="/img/matthew-portrait.jpg"
                      srcSet="/img/matthew-portrait.jpg 420w, /img/matthew-portrait@2x.jpg 840w"
                      sizes="(min-width:1024px) 380px, 85vw"
                      width={840}
                      height={1050}
                      alt="Portrait of Matthew Oduamafu"
                      fetchPriority="high"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
              </div>

              {/* left card */}
              <div className="order-2 lg:order-1 lg:col-span-4 lg:pt-28">
                <div className="rounded-[22px] bg-surface p-6">
                  <h2 className="font-heading text-[22px] font-semibold leading-[1.2] text-ink">
                    Let's Build Something
                    <br />
                    <span className="text-primary">That Actually Ships</span>
                  </h2>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                    Boards, firmware and the services behind them. Tell me what you're
                    making and I'll tell you honestly whether I can help.
                  </p>
                  <div className="mt-5">
                    <Pill to="/#contact">Start a Conversation</Pill>
                  </div>
                </div>
              </div>

              {/* right pitch */}
              <div className="order-3 lg:col-span-4 lg:pt-28">
                <h1 className="font-heading text-[26px] font-semibold leading-[1.18] text-ink sm:text-[30px]">
                  Engineering That Runs From
                  <br />
                  <span className="text-primary">Silicon to Cloud</span>
                </h1>
                <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">
                  I design the boards, write the <b className="font-semibold text-ink">firmware</b> that
                  runs on them, and build the backend services they talk to. Four years shipping
                  production software, now aimed at <b className="font-semibold text-ink">embedded intelligence</b>{' '}
                  — as an MSc Mechatronics researcher and the founder of a hardware company.
                </p>

                <div className="mt-7">
                  <p className="flex items-baseline gap-1.5 font-heading text-[30px] font-semibold text-primary">
                    <TrendingUp className="h-5 w-5" /> 100K+
                  </p>
                  <Squiggle className="mt-0.5 h-3 w-[180px] text-primary/70" />
                  <p className="mt-1.5 text-[12.5px] text-muted-foreground">
                    Daily API requests served in production
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== TOOLS STRIP */}
        <section className="py-10">
          <div className={WRAP}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Tools &amp; technologies I work with
            </p>
          </div>
          <div className="relative mt-5 overflow-hidden py-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />
            <div className="animate-marquee flex items-center gap-3">
              {[...skills, ...skills].map((skill, i) => (
                <div
                  key={`s-${i}`}
                  aria-hidden={i >= skills.length}
                  className="flex shrink-0 items-center gap-2.5 rounded-full bg-surface px-4 py-2"
                >
                  {renderLogo(skill)}
                  <span className="text-[12.5px] font-medium text-ink/80">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================== FOCUS BAND */}
        <section className="py-12 sm:py-16">
          <div className={WRAP}>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="overflow-hidden rounded-[26px] bg-surface">
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/img/verdiq-weeder.webp 640w, /img/verdiq-weeder@2x.webp 1280w"
                    sizes="(min-width:1024px) 560px, 90vw"
                  />
                  <img
                    src="/img/verdiq-weeder.webp"
                    width={1280}
                    height={854}
                    loading="lazy"
                    decoding="async"
                    alt="Concept render of the Verdiq battery-powered handheld weeder"
                    className="h-full w-full object-cover"
                  />
                </picture>
              </div>

              <div>
                <h2 className="max-w-[18ch] font-heading text-[26px] font-semibold leading-[1.22] text-ink sm:text-[32px]">
                  If you're building <Marked>hardware</Marked> for the real world,
                  I've been there.
                </h2>
                <p className="mt-5 max-w-[46ch] text-[14px] leading-relaxed text-muted-foreground">
                  Dust, heat, a hard cost ceiling and a charger that may be hours away —
                  those are the constraints I design against. Schematic, board layout, power
                  budget, firmware, then the services behind it. The render is a Verdiq
                  concept: my own venture, and where most of that learning happens.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Pill href={VERDIQ_URL}>Visit Verdiq</Pill>
                  <Pill to="/#projects" variant="outline">
                    See the engineering
                  </Pill>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== DID YOU KNOW */}
        <section className="py-12 sm:py-16">
          <div className={WRAP}>
            <SectionLabel>Did you know?</SectionLabel>
            <h2 className="mt-4 max-w-[22ch] font-heading text-[26px] font-semibold leading-[1.2] text-ink sm:text-[32px]">
              Numbers from the work, not from a brochure
            </h2>

            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {facts.map(({ icon: Ico, body }, i) => (
                <div key={i} className="rounded-[22px] bg-surface p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                    <Ico className="h-[18px] w-[18px]" />
                  </span>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================= WHAT I DO */}
        <section id="about" className="scroll-mt-24 py-12 sm:py-16">
          <div className={WRAP}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionLabel>What I Do</SectionLabel>
                <h2 className="mt-4 max-w-[26ch] font-heading text-[26px] font-semibold leading-[1.2] text-ink sm:text-[32px]">
                  Four disciplines, one stack — from the schematic up
                </h2>
              </div>
              <DoodleArrow className="hidden h-10 w-24 text-primary/50 lg:block" />
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {disciplines.map(({ icon: Ico, accent, title, body, stack }) => {
                const a = accents[accent];
                return (
                  <div key={title} className="rounded-[22px] bg-surface p-7">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white ${a.icon}`}>
                      <Ico className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-heading text-[17px] font-semibold text-ink">{title}</h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-ink/70"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================== PROJECTS */}
        <section id="projects" className="scroll-mt-24 py-12 sm:py-16">
          <div className={WRAP}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionLabel>Selected Work</SectionLabel>
                <h2 className="mt-4 max-w-[24ch] font-heading text-[26px] font-semibold leading-[1.2] text-ink sm:text-[32px]">
                  Open-source projects you can read line by line
                </h2>
              </div>
              <Pill href={GITHUB_URL} variant="outline">
                All repositories
              </Pill>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {projects.map(({ title, domain, blurb, repo, language, tags, icon: Ico, accent }) => {
                const a = accents[accent];
                return (
                  <a
                    key={title}
                    href={repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex flex-col rounded-[22px] bg-surface p-7 transition-colors hover:bg-[#e9ecef]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white ${a.icon}`}>
                        <Ico className="h-5 w-5" />
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-primary group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {domain} · {language}
                    </p>
                    <h3 className="mt-1.5 font-heading text-[17px] font-semibold text-ink">{title}</h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">{blurb}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {tags.map((t) => (
                        <li key={t} className="rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-ink/70">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================== EXPERIENCE */}
        <section id="experience" className="scroll-mt-24 py-12 sm:py-16">
          <div className={WRAP}>
            <SectionLabel>Experience</SectionLabel>
            <h2 className="mt-4 max-w-[24ch] font-heading text-[26px] font-semibold leading-[1.2] text-ink sm:text-[32px]">
              Four years of production software, now pointed at hardware
            </h2>

            <ol className="mt-9 space-y-4">
              {experience.map((job) => (
                <li
                  key={`${job.org}-${job.period}`}
                  className="rounded-[22px] bg-surface p-7 md:grid md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <p className="flex items-center gap-2 text-[12px] font-semibold text-primary">
                      <Calendar className="h-3.5 w-3.5" />
                      {job.period}
                      {job.current && (
                        <span className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em]">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          Now
                        </span>
                      )}
                    </p>
                    <h3 className="mt-2.5 font-heading text-[17px] font-semibold text-ink">{job.role}</h3>
                    <p className="mt-1 text-[13.5px] font-medium text-ink/70">{job.org}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </p>
                  </div>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground md:col-span-8 md:mt-0">
                    {job.summary}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ======================================================= EDUCATION */}
        <section id="education" className="scroll-mt-24 py-12 sm:py-16">
          <div className={WRAP}>
            <SectionLabel>Education</SectionLabel>
            <h2 className="mt-4 max-w-[24ch] font-heading text-[26px] font-semibold leading-[1.2] text-ink sm:text-[32px]">
              Biomedical foundations, mechatronics research
            </h2>

            <div className="mt-9 grid gap-5 md:grid-cols-2">
              {education.map((ed) => (
                <div key={ed.degree} className="rounded-[22px] bg-surface p-7">
                  <p className="flex items-center gap-2 text-[12px] font-semibold text-primary">
                    <Calendar className="h-3.5 w-3.5" />
                    {ed.period}
                  </p>
                  <h3 className="mt-2.5 font-heading text-[17px] font-semibold text-ink">{ed.degree}</h3>
                  <p className="mt-1 text-[13.5px] font-medium text-ink/70">{ed.school}</p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {ed.location}
                  </p>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{ed.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {ed.highlights.map((h) => (
                      <li key={h} className="rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-ink/70">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================== CERTIFICATIONS */}
        <section className="py-12 sm:py-16">
          <div className={WRAP}>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
              <div className="lg:col-span-5">
                <SectionLabel>Certifications</SectionLabel>
                <h2 className="mt-4 font-heading text-[26px] font-semibold leading-[1.2] text-ink sm:text-[32px]">
                  <span className="text-primary">{certificates.length}</span> certificates, and the
                  proof behind each one
                </h2>
                <p className="mt-4 max-w-[42ch] text-[13.5px] leading-relaxed text-muted-foreground">
                  The coursework behind the embedded, hardware and backend work — every
                  certificate viewable in full, with a link straight to its verification page.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {certGroups.map((g) => {
                    const n = certificates.filter((c) => c.group === g.key).length;
                    return (
                      <span
                        key={g.key}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-[11.5px] font-medium text-ink/70"
                      >
                        <g.icon className={`h-3.5 w-3.5 ${accents[g.accent].icon}`} />
                        {g.key}
                        <span className="text-muted-foreground">{n}</span>
                      </span>
                    );
                  })}
                </div>
                <div className="mt-7">
                  <Pill to="/certificates">
                    <Award className="mr-1.5 h-4 w-4" />
                    Browse all certificates
                  </Pill>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {featuredCerts.map((id) => {
                    const cert = certificates.find((c) => c.id === id);
                    if (!cert) return null;
                    return (
                      <Link
                        key={id}
                        to="/certificates"
                        title={cert.title}
                        className="group overflow-hidden rounded-[18px] bg-surface ring-1 ring-border transition-shadow hover:shadow-lg"
                      >
                        <img
                          src={`/certificates/thumb/${id}.webp`}
                          alt={cert.title}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </Link>
                    );
                  })}
                  <Link
                    to="/certificates"
                    className="group flex aspect-[4/3] flex-col items-center justify-center rounded-[18px] bg-surface text-center transition-colors hover:bg-[#e9ecef]"
                  >
                    <span className="font-heading text-[30px] font-semibold text-primary">
                      +{certificates.length - featuredCerts.length}
                    </span>
                    <span className="mt-1 text-[12.5px] font-medium text-ink/70">more certificates</span>
                    <span className="mt-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-primary group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================= CASE STUDY */}
        <section id="verdiq" className="scroll-mt-24 py-12 sm:py-16">
          <div className={WRAP}>
            <div className="rounded-[28px] bg-ink px-7 py-10 text-white sm:px-12 sm:py-14">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-6">
                  <p className="bracket-label text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                    Case Study
                  </p>
                  <h2 className="mt-4 font-heading text-[26px] font-semibold leading-[1.2] sm:text-[32px]">
                    <Sprout className="mb-1 inline h-7 w-7 text-primary" /> Verdiq — building the
                    machines, and the service around them
                  </h2>
                  <p className="mt-5 max-w-[48ch] text-[13.5px] leading-relaxed text-white/70">
                    I founded Verdiq to put affordable, battery- and solar-powered equipment in the
                    hands of small-scale African farmers. Field research with farmers reshaped the
                    plan: lead with an operator-led farm service and live demonstrations rather than
                    selling machines cold. Five products are mapped out; the first two are the ones
                    farmers can see working in their own fields.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Pill href={VERDIQ_URL}>Visit Verdiq</Pill>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <dl className="grid gap-4 sm:grid-cols-2">
                    {[
                      { k: 'My role', v: 'Founder & CEO — product, electronics, firmware, manufacturing strategy' },
                      { k: 'Hardware', v: 'Battery and solar powertrains, custom PCBs, embedded control' },
                      { k: 'Approach', v: 'Demonstration-first: a farm service the equipment proves itself through' },
                      { k: 'Pipeline', v: 'Five products defined, two in active development' },
                    ].map(({ k, v }) => (
                      <div key={k} className="rounded-[18px] bg-white/[0.06] p-5">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">{k}</dt>
                        <dd className="mt-2 text-[13px] leading-relaxed text-white/75">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= CONTACT */}
        <section id="contact" className="scroll-mt-24 pb-20 pt-12 sm:pt-16">
          <div className={WRAP}>
            <div className="rounded-[28px] bg-surface px-7 py-12 text-center sm:px-12 sm:py-16">
              <SectionLabel className="justify-center">Follow the work</SectionLabel>
              <h2 className="mx-auto mt-4 max-w-[30ch] font-heading text-[27px] font-semibold leading-[1.18] text-ink sm:text-[36px]">
                Got a board, a firmware problem, or a venture that needs both?
              </h2>
              <p className="mx-auto mt-4 max-w-[52ch] text-[13.5px] leading-relaxed text-muted-foreground">
                New repositories and Verdiq progress land on GitHub and LinkedIn first. For
                collaborations, research or hardware work, email is the fastest route.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Pill href="mailto:mattoduamafu@gmail.com">Email me</Pill>
                <Pill href={GITHUB_URL} variant="outline">
                  GitHub
                </Pill>
                <Pill href={LINKEDIN_URL} variant="outline">
                  LinkedIn
                </Pill>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
