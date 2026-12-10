import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Player Development | Baltimore Kings",
  description: "How Baltimore Kings players get minutes and move up.",
}

export default function DevelopmentPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-court py-28 sm:py-36">
        <img
          src="/project/football-team/photos/futsal-kings-2.jpg"
          alt="Kings players in training"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Player development
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            How minutes work and how players move up.
          </p>
        </div>
      </section>

      <section className="bg-paper pb-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Minutes</h2>
            <p className="mt-3 text-muted-foreground">
              Level, attendance and paying your share decide minutes. Level comes first.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Moving up</h2>
            <p className="mt-3 text-muted-foreground">
              Most new players start on Kings 2. From there players move to Kings 1, then the Salisbury Steaks.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Training</h2>
            <p className="mt-3 text-muted-foreground">
              We train at The Court, 98 Industry Ln, Forest Hill MD 21050. RSVPs and team chat run on Heja.
            </p>
          </div>

          {/* Photo */}
          <div className="overflow-hidden rounded-xl">
            <img
              src="/project/football-team/photos/court-shoes.jpg"
              alt="Futsal court and player equipment"
              className="h-56 w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
