/**
 * LegalPage — the public face of the app's promises.
 *
 * Reads without an account, without onboarding, on any device: these pages
 * are where someone decides whether to trust Bloom, so they render before
 * any gate and say only what the code actually does.
 */

import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { BloomLogo } from "@/components/BloomLogo";

export interface LegalSection {
  heading: string;
  paras: string[];
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-2xl px-[var(--space-5)] pb-24 pt-[var(--space-5)] sm:px-[var(--space-6)]">
        <Link
          to="/"
          className="inline-flex items-center gap-[var(--space-2)] text-[length:var(--text-caption)] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4.5" /> Bloom
        </Link>

        <header className="mt-[var(--space-8)] flex items-start gap-[var(--space-4)]">
          <BloomLogo size={40} />
          <div>
            <p className="text-[length:var(--text-meta)] uppercase tracking-[0.2em] text-muted-foreground">
              Bloom · legal
            </p>
            <h1 className="mt-[var(--space-1)] font-display text-[clamp(26px,5vw,38px)] italic leading-tight">
              {title}
            </h1>
          </div>
        </header>

        <p className="mt-[var(--space-3)] text-[length:var(--text-meta)] text-muted-foreground">Last updated {updated}</p>

        <p className="mt-[var(--space-6)] text-[length:var(--text-callout)] leading-relaxed text-foreground/90">{intro}</p>

        {sections.map((s) => (
          <section key={s.heading} className="mt-[var(--space-6)]">
            <h2 className="text-[length:var(--text-caption)] font-medium uppercase tracking-[0.16em] text-foreground">
              {s.heading}
            </h2>
            {s.paras.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="mt-[var(--space-3)] text-[length:var(--text-callout)] leading-relaxed text-muted-foreground"
              >
                {p}
              </p>
            ))}
          </section>
        ))}

        <footer className="mt-[var(--space-12)] border-t border-border pt-[var(--space-5)]">
          <p className="text-[length:var(--text-caption)] leading-relaxed text-muted-foreground">
            Bloom Vitalis runs this app, and this copy of the page ships with the app itself, so
            what you read here is what the code does. Questions about anything on it:{" "}
            <a
              href="mailto:maelix67@gmail.com"
              className="underline underline-offset-2 hover:text-foreground"
            >
              maelix67@gmail.com
            </a>
            .
          </p>
          <p className="mt-[var(--space-4)] flex flex-wrap gap-[var(--space-4)] text-[length:var(--text-caption)]">
            <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
              Privacy
            </Link>
            <Link to="/terms" className="underline underline-offset-2 hover:text-foreground">
              Terms
            </Link>
            <Link to="/refund" className="underline underline-offset-2 hover:text-foreground">
              Refunds
            </Link>
            <Link to="/contact" className="underline underline-offset-2 hover:text-foreground">
              Contact
            </Link>
            <Link
              to="/accessibility"
              className="underline underline-offset-2 hover:text-foreground"
            >
              Accessibility
            </Link>
          </p>
        </footer>
      </main>
    </div>
  );
}
