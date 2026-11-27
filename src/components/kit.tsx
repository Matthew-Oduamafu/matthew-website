import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* Bracketed section eyebrow, e.g. [ Case Studies ] */
export function SectionLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`bracket-label inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground ${className}`}
    >
      {children}
    </span>
  );
}

/* Blue keyline around one highlighted word */
export function Marked({ children }: { children: ReactNode }) {
  return <span className="hl-box">{children}</span>;
}

/* Hand-drawn underline that sits under a statistic */
export function Squiggle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 16" fill="none" className={className} aria-hidden="true" preserveAspectRatio="none">
      <path
        d="M3 11.5C34 4.5 72 3.2 108 6.4c34 3 72 5.6 109 1.2"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Loose arrow doodle pointing inward, as used either side of a heading */
export function DoodleArrow({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 56"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M4 6c22 6 46 18 62 33"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M67 24.5 66.8 40.5 51 39"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type PillProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'solid' | 'outline' | 'ghost';
  className?: string;
};

/* Small pill button with a trailing arrow, the sample's primary control */
export function Pill({ children, to, href, variant = 'solid', className = '' }: PillProps) {
  const base =
    'group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-200';
  const styles = {
    solid: 'bg-primary text-white hover:bg-[color:var(--secondary)] shadow-sm shadow-primary/25',
    outline: 'bg-white text-ink ring-1 ring-border hover:ring-primary/50 hover:text-primary',
    ghost: 'bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20',
  }[variant];
  const inner = (
    <>
      {children}
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
    </>
  );
  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined}
         rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
         className={`${base} ${styles} ${className}`}>
        {inner}
      </a>
    );
  }
  return (
    <Link to={to ?? '/'} className={`${base} ${styles} ${className}`}>
      {inner}
    </Link>
  );
}

/* Light grey panel used for nearly every block on the page */
export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[28px] bg-surface ${className}`}>{children}</div>;
}
