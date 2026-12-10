import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Costs | Baltimore Kings",
  description: "What it costs to play with the Baltimore Kings. Court rental is split among the players.",
}

export default function CostsPage() {
  return (
    <>
      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Costs
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Court rental is split among the players.
          </p>
        </div>
      </section>

      <section className="bg-paper pb-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {/* Court rental */}
            <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <h2 className="font-heading text-lg font-semibold text-ink">Court rental</h2>
                <span className="text-sm font-medium text-accent">Split among attendees</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                We rent court time and split the cost among the players. Paying your share is one of the things that decides minutes.
              </p>
            </div>

            {/* Gear */}
            <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <h2 className="font-heading text-lg font-semibold text-ink">Gear</h2>
                <span className="text-sm font-medium text-accent">Player-provided</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                All-black kit. Players bring their own black shirt, black shorts, black socks, flat-sole non-marking futsal shoes and shin guards.
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
