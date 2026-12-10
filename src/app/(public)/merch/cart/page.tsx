"use client"
import Link from "next/link"
import { MERCH } from "@/lib/merch-data"
import { useCart, writeCart, readCart } from "@/lib/cart"
import { DemoStoreNote } from "@/components/demo-store-note"

const BP = "/project/football-team"

export default function CartPage() {
  const lines = useCart()
  const rows = lines.map((l) => ({ ...l, item: MERCH.find((m) => m.slug === l.slug) })).filter((r) => r.item)
  const subtotal = rows.reduce((n, r) => n + r.item!.price * r.qty, 0)

  function setQty(i: number, qty: number) {
    const all = readCart()
    if (qty <= 0) all.splice(i, 1)
    else all[i].qty = qty
    writeCart(all)
  }

  return (
    <div className="bg-paper">
      <section className="mx-auto max-w-[1776px] px-6 pb-20 pt-14 lg:px-10">
        <h1 className="font-heading text-5xl text-ink">Cart</h1>
        <div className="mt-6 max-w-3xl"><DemoStoreNote /></div>
        {rows.length === 0 ? (
          <div className="mt-12">
            <p className="text-lg text-muted-foreground">Your cart is empty.</p>
            <Link href="/merch" className="mt-6 inline-flex rounded-full bg-ink px-7 py-3 text-sm font-bold uppercase tracking-wide text-paper hover:bg-brand">Shop merch</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
            <ul className="divide-y divide-border border-y border-border">
              {rows.map((r, i) => (
                <li key={r.slug + r.size} className="flex gap-5 py-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${BP}/photos/merch/${r.item!.img}`} alt="" className="h-24 w-24 rounded-lg bg-white object-cover" />
                  <div className="flex-1">
                    <Link href={`/merch/${r.slug}`} className="font-semibold text-ink hover:underline">{r.item!.name}</Link>
                    <p className="text-sm text-muted-foreground">{r.size}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button type="button" aria-label="Remove one" onClick={() => setQty(i, r.qty - 1)} className="h-8 w-8 rounded-md border border-ink/20 bg-white">-</button>
                      <span className="w-6 text-center">{r.qty}</span>
                      <button type="button" aria-label="Add one" onClick={() => setQty(i, r.qty + 1)} className="h-8 w-8 rounded-md border border-ink/20 bg-white">+</button>
                      <button type="button" onClick={() => setQty(i, 0)} className="ml-4 text-sm text-muted-foreground underline hover:text-ink">Remove</button>
                    </div>
                  </div>
                  <p className="font-heading text-lg text-ink">${r.item!.price * r.qty}</p>
                </li>
              ))}
            </ul>
            <aside className="h-fit rounded-2xl border border-border bg-white p-6">
              <div className="flex justify-between text-ink"><span>Subtotal</span><span className="font-heading text-xl">${subtotal}</span></div>
              <p className="mt-2 text-sm text-muted-foreground">Shipping and tax are added at checkout.</p>
              <Link href="/merch/checkout" className="mt-6 flex h-12 items-center justify-center rounded-full bg-ink text-sm font-bold uppercase tracking-wide text-paper hover:bg-brand">Checkout</Link>
            </aside>
          </div>
        )}
      </section>
    </div>
  )
}
