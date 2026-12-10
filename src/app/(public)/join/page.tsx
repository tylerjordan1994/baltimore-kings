import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Join the Baltimore Kings",
  description: "Baltimore futsal and arena soccer club. Teams, costs and how to apply.",
}

const sections = [
  {
    title: "About the club",
    description: "Founded in 2015. Two futsal teams in Pro-SA League 1 Futsal and an arena team, the Salisbury Steaks.",
    href: "/join/why-kings",
  },
  {
    title: "Pathway",
    description: "Kings 2, then Kings 1, then the Salisbury Steaks.",
    href: "/join/pathway",
  },
  {
    title: "Development",
    description: "How we decide minutes and how new players get started.",
    href: "/join/development",
  },
  {
    title: "Costs",
    description: "Court rental is split among the players.",
    href: "/join/costs",
  },
  {
    title: "Apply",
    description: "Fill out the form and we will get back to you.",
    href: "/join/apply",
  },
]

export default function JoinPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-court py-28 sm:py-36">
        <img
          src="/project/football-team/photos/futsal-kings-1.jpg"
          alt="Baltimore Kings futsal team"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Join the Kings
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            Adult futsal in Pro-SA League 1 Futsal, plus arena soccer with the Salisbury Steaks.
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="bg-paper pb-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="group rounded-xl border border-border bg-white p-6 transition-colors hover:border-accent/30"
              >
                <h2 className="font-heading text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {section.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Link
              href="/join/apply"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-semibold text-paper transition-colors hover:bg-brand/90"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
