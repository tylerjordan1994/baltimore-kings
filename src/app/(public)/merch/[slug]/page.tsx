import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { MERCH } from "@/lib/merch-data"
import { AddToCart } from "./add-to-cart"
import { MerchCartLink } from "@/components/merch-cart-link"

const BP = "/project/football-team"

export function generateStaticParams() {
  return MERCH.map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const m = MERCH.find((x) => x.slug === slug)
  return { title: m ? `${m.name} | Baltimore Kings` : "Merch | Baltimore Kings" }
}

export default async function MerchItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const m = MERCH.find((x) => x.slug === slug)
  if (!m) notFound()
  const more = MERCH.filter((x) => x.cat === m.cat && x.slug !== m.slug).slice(0, 4)

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[1776px] px-6 pt-10 lg:px-10">
        <div className="flex items-center justify-between">
          <Link href="/merch" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> All merch
          </Link>
          <MerchCartLink />
        </div>
      </div>
      <section className="mx-auto grid max-w-[1776px] gap-10 px-6 py-10 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="aspect-square overflow-hidden rounded-2xl bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BP}/photos/merch/${m.img}`} alt={m.name} className="h-full w-full object-cover" />
        </div>
        <div className="lg:pt-6">
          <p className="text-sm font-semibold text-muted-foreground">{m.cat}</p>
          <h1 className="mt-2 font-heading text-4xl text-ink sm:text-5xl">{m.name}</h1>
          <p className="mt-3 font-heading text-3xl text-ink">${m.price}</p>
          <AddToCart slug={m.slug} sizes={m.sizes} />
          <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
            Printed to order and shipped to your door. Every order helps pay for the club&apos;s court time.
          </p>
        </div>
      </section>
      {more.length > 0 && (
        <section className="mx-auto max-w-[1776px] px-6 pb-20 lg:px-10">
          <h2 className="mb-6 border-b border-border pb-3 font-heading text-2xl text-ink">More {m.cat.toLowerCase()}</h2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {more.map((x) => (
              <Link key={x.slug} href={`/merch/${x.slug}`} className="group">
                <div className="aspect-square overflow-hidden rounded-xl bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${BP}/photos/merch/${x.img}`} alt={x.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="mt-3 flex justify-between gap-3"><p className="font-semibold text-ink group-hover:underline">{x.name}</p><p className="font-heading text-ink">${x.price}</p></div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
