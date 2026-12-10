import { ArrowUpRight } from "lucide-react"
import { MERCH } from "@/lib/merch-data"

const BP = "/project/football-team"
const CATS = ["Hoodies", "Shirts", "Hats", "Accessories"] as const

export const metadata = {
  title: "Merch | Baltimore Kings",
  description: "Official Baltimore Kings hoodies, tees, hats and more.",
}

export default function MerchPage() {
  return (
    <div className="bg-paper">
      <section className="mx-auto max-w-[1776px] px-6 pb-10 pt-16 sm:pt-24 lg:px-10">
        <h1 className="font-heading text-5xl text-ink sm:text-6xl">Kings Gear</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Hoodies, tees, hats and more. Every order supports the club. Printed and shipped to your door.
        </p>
        <nav className="mt-8 flex flex-wrap gap-2" aria-label="Categories">
          {CATS.map((c) => (
            <a key={c} href={`#${c.toLowerCase()}`} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-accent">
              {c}
            </a>
          ))}
        </nav>
      </section>

      {CATS.map((cat) => {
        const items = MERCH.filter((m) => m.cat === cat)
        return (
          <section key={cat} id={cat.toLowerCase()} className="mx-auto max-w-[1776px] scroll-mt-24 px-6 pb-16 lg:px-10">
            <h2 className="mb-6 border-b border-border pb-3 font-heading text-2xl text-ink">{cat}</h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 xl:grid-cols-5">
              {items.map((m) => (
                <a key={m.url} href={m.url} target="_blank" rel="noopener noreferrer" className="group">
                  <div className="aspect-square overflow-hidden rounded-xl bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${BP}/photos/merch/${m.img}`} alt={m.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <p className="font-semibold text-ink">{m.name}</p>
                    <p className="font-heading text-lg text-ink">${m.price}</p>
                  </div>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Buy <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
