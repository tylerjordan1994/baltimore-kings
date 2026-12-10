import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"

// basePath handled by next.config.ts

export const metadata: Metadata = {
  title: "About the Club | Baltimore Kings",
  description:
    "Baltimore Kings is a futsal club in Baltimore, founded in 2015. Kings 1 and Kings 2 play in Pro-SA League 1 Futsal. The Salisbury Steaks play arena soccer in the PRO-SA Indoor Soccer League.",
}

const stats = [
  { value: "2015", label: "Founded" },
  { value: "3", label: "Teams" },
  { value: "L1F", label: "Futsal league" },
  { value: "2026", label: "L1F champions" },
]

const venues = [
  {
    name: "Benfield Sportscenter",
    role: "Futsal",
    address: "1031 Benfield Blvd, Millersville, MD 21108",
    icon: "court",
  },
  {
    name: "GOALS Baltimore",
    role: "Futsal and arena",
    address: "6159 Edmondson Ave, Catonsville, MD 21228",
    icon: "arena",
  },
  {
    name: "The Court",
    role: "Training",
    address: "98 Industry Ln, Forest Hill, MD 21050",
    icon: "court",
  },
]

const teams = [
  {
    name: "Futsal Kings 1",
    description:
      "Pro-SA League 1 Futsal. 2026 L1F champions.",
    href: "/teams/futsal-kings-1",
  },
  {
    name: "Futsal Kings 2",
    description:
      "Pro-SA League 1 Futsal. Most new players start here.",
    href: "/teams/futsal-kings-2",
  },
  {
    name: "Salisbury Steaks",
    description:
      "The club's arena team, in the PRO-SA Indoor Soccer League. Home games at GOALS Baltimore.",
    href: "/teams/salisbury-steaks",
  },
]

export default function ClubAboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-court">
        <img
          src="/project/football-team/photos/futsal-kings-combined.jpg"
          alt="Baltimore Kings futsal team"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative mx-auto max-w-[1776px] px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
          <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-widest text-accent">
            Baltimore, Maryland. Founded 2015
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            About the club
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            The Baltimore Kings are a futsal and arena soccer club in Baltimore. We started in 2015.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/join/apply"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-heading text-sm font-semibold text-ink transition-colors hover:bg-accent/90"
            >
              Apply for Tryout
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/club/affiliations"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-heading text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Leagues
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-border bg-brand">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="px-6 py-8 text-center">
                <div className="font-heading text-2xl font-bold text-accent sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Identity */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
                What we do
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Adult futsal and arena soccer
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Kings 1 and Kings 2 play in Pro-SA League 1 Futsal. The Salisbury Steaks are our arena team in the PRO-SA Indoor Soccer League.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Players split the court rental. RSVPs and team chat run on Heja.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/project/football-team/photos/futsal-action.jpg"
                alt="Kings in action on the futsal court"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="border-t border-border bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1 overflow-hidden rounded-2xl">
              <img
                src="/project/football-team/photos/player-light.jpg"
                alt="Baltimore Kings player"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
                History
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Since 2015
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                The Baltimore Kings started in Baltimore in 2015.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                In 2026 Kings 1 won the L1F title at 10-0-1. We beat Fuego FC 5-1 in the final at Benfield Sportscenter. Gavin Boyer was invited to U.S. Futsal Men&apos;s National Team camp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teams */}
      <section className="border-t border-border bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
            The Teams
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Our teams
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teams.map((team) => (
              <Link
                key={team.name}
                href={team.href}
                className="group rounded-xl border border-border bg-paper p-6 transition-all hover:border-accent/30"
              >
                <h3 className="font-heading text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                  {team.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {team.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                  View team
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Venues / Where we play */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
                Where We Play
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Venues
              </h2>
              <div className="mt-8 space-y-5">
                {venues.map((venue) => (
                  <div
                    key={venue.name}
                    className="flex items-start gap-4 rounded-xl border border-border bg-white p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-ink">{venue.name}</p>
                      <p className="text-xs font-medium text-accent">{venue.role}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{venue.address}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href="/join/facilities"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent/80"
                >
                  Full venue details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/project/football-team/photos/court-sunset.jpg"
                alt="Futsal court at dusk"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-brand py-20">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Try out
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Fill out the application and we will get back to you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/join/apply"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-heading text-base font-semibold text-ink transition-colors hover:bg-accent/90"
            >
              Apply for Tryout
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/club/affiliations"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-heading text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              Leagues
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
