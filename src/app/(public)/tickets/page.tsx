import { ArrowUpRight, MapPin, CalendarDays } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import type { Tables } from "@/types/database"
import { TicketsBrowser } from "./tickets-browser"

export const metadata = {
  title: "Tickets | Baltimore Kings",
  description: "Tickets for Salisbury Steaks home games at GOALS Baltimore.",
}

const ACTIVE_URL = "https://campsself.active.com/BaltimoreProSoccer"

export default async function TicketsPage() {
  const supabase = await createClient()
  const { data } = await supabase
    .from("ticketed_events")
    .select("*")
    .eq("is_published", true)
    .order("event_date", { ascending: true })
  const events = (data as Tables<"ticketed_events">[]) ?? []

  return (
    <div className="bg-paper">
      <section className="mx-auto max-w-[1776px] px-6 pb-8 pt-16 sm:pt-24 lg:px-10">
        <h1 className="font-heading text-5xl text-ink sm:text-6xl">Tickets</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Watch the Salisbury Steaks in the PRO-SA Indoor Soccer League at GOALS Baltimore.
        </p>
      </section>

      <section className="mx-auto max-w-[1776px] px-6 pb-20 lg:px-10">
        <div className="grid overflow-hidden rounded-2xl border border-border bg-white lg:grid-cols-[1.2fr_1fr]">
          <div className="p-8 sm:p-10">
            <p className="text-sm font-semibold text-brand">2027 indoor season</p>
            <h2 className="mt-2 font-heading text-4xl text-ink">Season ticket</h2>
            <p className="mt-2 font-heading text-6xl text-ink">$50</p>
            <ul className="mt-6 space-y-3 text-ink">
              <li className="flex gap-3"><CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-accent" />Every home game, January 1 to April 18</li>
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />GOALS Baltimore, 6159 Edmondson Ave, Catonsville, MD</li>
            </ul>
            <a href={ACTIVE_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-paper hover:bg-brand">
              Buy on ACTIVE <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-3 text-sm text-muted-foreground">Checkout happens on ACTIVE, the league&apos;s ticketing site.</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/project/football-team/photos/player-arena.jpg" alt="Salisbury Steaks arena game" className="h-full min-h-[280px] w-full object-cover" />
        </div>

        {events.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 font-heading text-3xl text-ink">Single games and events</h2>
            <TicketsBrowser events={events} />
          </div>
        )}
      </section>
    </div>
  )
}
