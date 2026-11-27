import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { footerNavigation, mainNavigation } from "@/components/academy/data";
import type { ReactNode } from "react";

export function SiteHeader() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-background focus:px-4 focus:py-3 focus:text-foreground"
      >
        Skip to content
      </a>
      <header className="relative z-40 border-b border-border/80 bg-background">
        <div className="academy-container flex h-[76px] items-center justify-between gap-5">
          <Link to="/" className="group flex min-w-0 items-center gap-3" aria-label="Trizen Academy home">
            <span className="flex size-10 shrink-0 items-center justify-center border border-primary bg-primary text-primary-foreground font-display text-lg font-semibold">
              T
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-base font-semibold text-foreground">TRIZEN</span>
              <span className="block text-[11px] font-medium uppercase text-muted-foreground">Academy</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {mainNavigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link to="/contact">
                Enquire <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open navigation">
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(88vw,380px)]">
                <SheetHeader className="mb-7 text-left">
                  <SheetTitle className="font-display">Trizen Academy</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile navigation" className="flex flex-col">
                  {[...mainNavigation, ...footerNavigation.filter((item) => !mainNavigation.some((nav) => nav.to === item.to))].map((item) => (
                    <SheetClose asChild key={item.to}>
                      <Link to={item.to} className="border-b border-border py-3 text-sm font-medium text-foreground">
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Enquire <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="academy-container grid gap-12 py-14 md:grid-cols-[1.1fr_1fr] md:gap-16 md:py-16">
        <div className="max-w-md">
          <Link to="/" className="inline-flex items-center gap-3" aria-label="Trizen Academy home">
            <span className="flex size-10 items-center justify-center border border-primary-foreground/35 font-display text-lg font-semibold">T</span>
            <span className="font-display text-lg font-semibold">Trizen Academy</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-primary-foreground/75">
            Bridging Education and Industry. An education and skill-development initiative by Trizen.
          </p>
          <Button asChild variant="secondary" className="mt-7">
            <Link to="/contact">Start an enquiry <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase text-primary-foreground/65">Explore</h2>
          <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-7 gap-y-3 sm:grid-cols-3">
            {footerNavigation.map((item) => (
              <Link key={item.to} to={item.to} className="text-sm text-primary-foreground/85 transition-colors hover:text-accent">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="academy-container flex flex-col gap-2 py-4 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Trizen Academy</span>
          <span>Learning · Projects & research · Institutional programs</span>
        </div>
      </div>
    </footer>
  );
}

export function PageIntro({
  eyebrow,
  title,
  intro,
  action,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  action?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-secondary/60">
      <div className="academy-container py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase text-primary">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{intro}</p>
        {action ? <div className="mt-7">{action}</div> : null}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow ? <p className="text-xs font-semibold uppercase text-primary">{eyebrow}</p> : null}
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-7 text-muted-foreground">{intro}</p> : null}
    </div>
  );
}

export function ActionBand({
  eyebrow,
  title,
  description,
  buttonLabel,
  to = "/contact",
}: {
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  to?: "/contact" | "/institutional-programs";
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="academy-container flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between sm:py-14">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase text-primary-foreground/65">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-primary-foreground/75 sm:text-base">{description}</p>
        </div>
        <Button asChild variant="secondary" className="shrink-0">
          <Link to={to}>{buttonLabel} <ArrowRight aria-hidden="true" /></Link>
        </Button>
      </div>
    </section>
  );
}

export function IconLink({ to, children }: { to: " /courses" | "/courses" | "/contact" | "/institutional-programs" | "/student-showcase" | "/research"; children: ReactNode }) {
  return (
    <Link to={to.trim() as "/courses" | "/contact" | "/institutional-programs" | "/student-showcase" | "/research"} className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent-foreground">
      {children}<ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}