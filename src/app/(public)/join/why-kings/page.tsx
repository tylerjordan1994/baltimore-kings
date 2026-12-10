import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About the Kings | Baltimore Kings",
  description: "Baltimore Kings: founded 2015, two teams in Pro-SA League 1 Futsal, and the Salisbury Steaks in the PRO-SA Indoor Soccer League.",
}

const differentiators = [
  {
    title: "Founded 2015",
    description: "A Baltimore futsal club since 2015.",
  },
  {
    title: "2026 L1F champions",
    description: "Kings 1 went 10-0-1 and beat Fuego FC 5-1 in the final at Benfield Sportscenter.",
  },
  {
    title: "National team camp",
    description: "Gavin Boyer was invited to U.S. Futsal Men's National Team camp.",
  },
  {
    title: "Arena soccer",
    description: "The Salisbury Steaks play in the PRO-SA Indoor Soccer League at GOALS Baltimore.",
  },
  {
    title: "How minutes work",
    description: "Level, attendance and paying your share decide minutes. Level comes first.",
  },
  {
    title: "Costs",
    description: "Court rental is split among the players. RSVPs and chat run on Heja.",
  },
]

export default function WhyKingsPage() {
  return (
    <>
      {/* Hero with image */}
      <section className="relative overflow-hidden bg-court py-28 sm:py-36">
        <img
          src="/project/football-team/photos/futsal-action.jpg"
          alt="Kings in action"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About the Kings
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            The basics on the club before you apply.
          </p>
        </div>
      </section>

      <section className="bg-paper pb-12 pt-16">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-white p-6"
              >
                <h2 className="font-heading text-lg font-semibold text-accent">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo evidence section */}
      <section className="bg-paper py-16">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <img
              src="/project/football-team/photos/masl3-huddle.jpg"
              alt="Team huddle"
              className="h-48 w-full rounded-xl object-cover sm:h-64"
            />
            <img
              src="/project/football-team/photos/player-kick.jpg"
              alt="Player in action"
              className="h-48 w-full rounded-xl object-cover sm:h-64"
            />
            <img
              src="/project/football-team/photos/masl3-team.jpg"
              alt="Kings team"
              className="h-48 w-full rounded-xl object-cover sm:h-64"
            />
          </div>
        </div>
      </section>
    </>
  )
}
