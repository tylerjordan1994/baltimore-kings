import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "The Pathway | Baltimore Kings",
  description: "How players move up at the Baltimore Kings: Kings 2, then Kings 1, then the Salisbury Steaks.",
}

export default function PathwayPage() {
  return (
    <>
      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Pathway
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Level, attendance and paying your share decide minutes. Level comes first.
          </p>
        </div>
      </section>

      <section className="bg-paper pb-24">
        <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-2xl space-y-4 pl-6">
            <div className="absolute left-[11px] top-4 bottom-4 w-px bg-border" />
            <PathwayStep
              label="Kings 2"
              description="Pro-SA League 1 Futsal. Most new players start here."
              active
            />
            <PathwayStep
              label="Kings 1"
              description="Pro-SA League 1 Futsal. 2026 L1F champions."
              active
            />
            <PathwayStep
              label="Salisbury Steaks"
              description="The club's arena team, in the PRO-SA Indoor Soccer League."
              active
            />
          </div>
        </div>
      </section>
    </>
  )
}

function PathwayStep({
  label,
  description,
  active,
}: {
  label: string
  description: string
  active: boolean
}) {
  return (
    <div className="relative flex items-start gap-4">
      {/* Dot */}
      <div
        className={`absolute -left-6 top-1.5 h-3 w-3 rounded-full border-2 ${
          active
            ? "border-accent bg-accent/20"
            : "border-muted-foreground/30 bg-paper"
        }`}
      />
      <div className="min-w-0">
        <p className={`text-base font-semibold ${active ? "text-accent" : "text-muted-foreground"}`}>
          {label}
        </p>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
