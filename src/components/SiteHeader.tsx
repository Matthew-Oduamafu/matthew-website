import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Pill } from '@/components/kit';
import { navLinks } from '@/data/site';

const hrefOf = (l: { hash?: string; to?: string }) => l.to ?? `/#${l.hash}`;

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-6">
        <Link to="/" className="font-heading text-[17px] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">
          Matthew
          <br />
          Oduamafu
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={hrefOf(link)}
              className="text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Pill to="/#contact">Get in Touch</Pill>
        </div>

        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] border-l border-border bg-white">
              <SheetTitle className="mb-6 border-b border-border pb-4 text-left font-heading text-lg font-semibold text-ink">
                Matthew Oduamafu
              </SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={hrefOf(link)}
                    onClick={() => setIsOpen(false)}
                    className="border-b border-border/70 py-3 font-heading text-base font-medium text-ink transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="pt-6">
                <Pill to="/#contact" className="w-full justify-center">Get in Touch</Pill>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
