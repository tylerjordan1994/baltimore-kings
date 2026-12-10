import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowDown } from "lucide-react"

export const metadata: Metadata = {
  title: "Pathway | Baltimore Kings",
  description:
    "How players move up at the Baltimore Kings: Kings 2, then Kings 1, then the Salisbury Steaks.",
}

const RUNGS = [
  {
    tag: "Step 1",
    title: "Futsal Kings 2",
    href: "/teams/futsal-kings-2",
    photo: "/project/football-team/photos/futsal-kings-2.jpg",
    blurb: "Most new players start here. Kings 2 plays in Pro-SA League 1 Futsal.",
  },
  {
    tag: "Step 2",
    title: "Futsal Kings 1",
    href: "/teams/futsal-kings-1",
    photo: "/project/football-team/photos/futsal-kings-1.jpg",
    blurb: "Kings 1 also plays in Pro-SA League 1 Futsal. 2026 L1F champions.",
  },
  {
    tag: "Step 3",
    title: "Salisbury Steaks",
    href: "/teams/salisbury-steaks",
    photo: "/project/football-team/photos/player-arena.jpg",
    blurb: "The club's arena team, in the PRO-SA Indoor Soccer League. Home games at GOALS Baltimore.",
  },
]

export default function PathwayPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-court">
        <img
          src="/project/football-team/photos/court-aerial-1.jpg"
          alt="Futsal court from above"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-court via-court/75 to-court/40" />
        <div className="relative mx-auto max-w-[1776px] px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-semibold uppercase tracking-widest text-accent">
              Pathway
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-paper sm:text-5xl">
              How players move up
            </h1>
            <p className="mt-4 text-lg text-paper/80">
              Kings 2, then Kings 1, then the Salisbury Steaks.
            </p>
            <div className="mt-8">
              <Link href="/apply">
                <Button size="lg" className="bg-accent font-heading font-semibold text-ink hover:bg-accent/90 rounded-full">
                  Apply
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Who plays
          </h2>
          <div className="mt-6 space-y-4 text-ink/80">
            <p>
              Level, attendance and paying your share decide minutes. Level comes first.
            </p>
          </div>
        </div>
      </section>

      {/* The ladder */}
      <section className="bg-paper pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {RUNGS.map((rung, i) => (
              <div key={rung.title}>
                <Link
                  href={rung.href}
                  className="lift-card group grid overflow-hidden rounded-2xl border border-border bg-white sm:grid-cols-[260px_1fr]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-secondary sm:aspect-auto">
                    <img
                      src={rung.photo}
                      alt={rung.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6">
                    <span className="font-heading text-xs uppercase tracking-widest text-accent-dark">
                      {rung.tag}
                    </span>
                    <h3 className="mt-1 font-heading text-xl text-ink">
                      {rung.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {rung.blurb}
                    </p>
                  </div>
                </Link>
                {i < RUNGS.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowDown className="h-6 w-6 text-accent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Try out
          </h2>
          <p className="mt-3 text-muted-foreground">
            Send an application and we will get back to you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/apply">
              <Button size="lg" className="bg-accent font-heading font-semibold text-ink hover:bg-accent/90 rounded-full">
                Apply for a tryout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/roster">
              <Button size="lg" variant="outline" className="border-border font-heading font-semibold text-ink hover:bg-paper rounded-full">
                Meet the players
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
