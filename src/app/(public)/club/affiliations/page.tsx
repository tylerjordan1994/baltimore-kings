import type { Metadata } from "next"
import Link from "next/link"
import { ExternalLink, ArrowRight } from "lucide-react"

// basePath handled by next.config.ts

export const metadata: Metadata = {
  title: "Leagues | Baltimore Kings",
  description:
    "The leagues Baltimore Kings teams play in: Pro-SA League 1 Futsal and the PRO-SA Indoor Soccer League.",
}

const affiliations = [
  {
    name: "Pro-SA League 1 Futsal",
    shortName: "L1F",
    category: "Futsal",
    tagline: "Kings 1 and Kings 2",
    description:
      "Kings 1 and Kings 2 both play in Pro-SA League 1 Futsal (L1F). Kings 1 won the 2026 title at 10-0-1.",
    url: "http://www.prosocceralliance.com/",
    detail:
      "Home games at Benfield Sportscenter in Millersville and GOALS Baltimore.",
    logoPlaceholder: "PRO-SA",
    accent: true,
  },
  {
    name: "PRO-SA Indoor Soccer League",
    shortName: "PRO-SA Indoor",
    category: "Arena",
    tagline: "Salisbury Steaks",
    description:
      "The Salisbury Steaks are the club's arena team. They play in the PRO-SA Indoor Soccer League.",
    url: undefined,
    detail:
      "Home games at GOALS Baltimore, 6159 Edmondson Ave, Catonsville MD, January 1 to April 18, 2027.",
    logoPlaceholder: "PRO-SA",
    accent: false,
  },
]

export default function AffiliationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-paper py-24 sm:py-28">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
            Leagues
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Where our teams play
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Two futsal teams in L1F and one arena team in the PRO-SA Indoor Soccer League.
          </p>
        </div>
      </section>

      {/* Affiliation cards */}
      <section className="bg-paper pb-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8 space-y-8">
          {affiliations.map((aff) => (
            <div
              key={aff.name}
              className={`overflow-hidden rounded-2xl border ${aff.accent ? "border-accent/30 bg-accent/5" : "border-border bg-white"}`}
            >
              <div className="grid gap-0 lg:grid-cols-3">
                {/* Logo block */}
                <div className={`flex items-center justify-center border-b border-border lg:border-b-0 lg:border-r p-10 ${aff.accent ? "bg-accent/10" : "bg-paper"}`}>
                  <div className={`flex h-28 w-28 items-center justify-center rounded-2xl border-2 ${aff.accent ? "border-accent/40 bg-white" : "border-border bg-paper"}`}>
                    <span className={`font-heading text-xl font-bold ${aff.accent ? "text-accent" : "text-brand"}`}>
                      {aff.logoPlaceholder}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="col-span-2 p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full bg-paper px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground border border-border">
                        {aff.category}
                      </span>
                      <h2 className="mt-3 font-heading text-2xl font-bold text-ink">
                        {aff.name}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-accent">{aff.tagline}</p>
                    </div>
                    {aff.url && (
                      <a
                        href={aff.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/30 hover:text-accent"
                      >
                        Visit Website
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                    {aff.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-border bg-paper p-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <span className="font-semibold text-ink">In practice: </span>
                      {aff.detail}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How the ladder works */}
      <section className="border-t border-border bg-brand py-20">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
              The Pathway
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How players move up
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/80">
              Level, attendance and paying your share decide minutes. Level comes first.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              { step: "01", title: "Kings 2", sub: "Pro-SA League 1 Futsal" },
              { step: "02", title: "Kings 1", sub: "Pro-SA League 1 Futsal" },
              { step: "03", title: "Salisbury Steaks", sub: "PRO-SA Indoor Soccer League" },
            ].map((item, i) => (
              <div key={item.step} className="relative rounded-xl bg-white/10 p-6 text-center">
                {i < 2 && (
                  <div className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 sm:block">
                    <ArrowRight className="h-4 w-4 text-accent" />
                  </div>
                )}
                <span className="font-heading text-3xl font-bold text-accent">{item.step}</span>
                <p className="mt-2 font-heading text-base font-semibold text-white">{item.title}</p>
                <p className="mt-1 text-sm text-white/70">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/teams/pathway"
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-6 py-3 font-heading text-sm font-semibold text-accent transition-colors hover:bg-accent/10"
            >
              The pathway
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
