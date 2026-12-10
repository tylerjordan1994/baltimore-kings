"use client"
import { useState } from "react"
import Link from "next/link"
import { MERCH } from "@/lib/merch-data"
import { useCart, writeCart } from "@/lib/cart"
import { DemoStoreNote } from "@/components/demo-store-note"

const FIELDS = [
  ["Full name", "name", "wide"], ["Email", "email", "wide"],
  ["Address", "address", "wide"], ["City", "city", ""], ["State", "state", ""], ["ZIP", "zip", ""],
] as const

export default function CheckoutPage() {
  const lines = useCart()
  const [done, setDone] = useState(false)
  const rows = lines.map((l) => ({ ...l, item: MERCH.find((m) => m.slug === l.slug) })).filter((r) => r.item)
  const subtotal = rows.reduce((n, r) => n + r.item!.price * r.qty, 0)

  if (done) {
    return (
      <div className="bg-paper">
        <section className="mx-auto max-w-[1776px] px-6 py-24 lg:px-10">
          <h1 className="font-heading text-5xl text-ink">Order preview complete</h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">In the live store, payment would go through Stripe here and the order would go straight to our printer. Nothing was charged or ordered.</p>
          <Link href="/merch" className="mt-8 inline-flex rounded-full bg-ink px-7 py-3 text-sm font-bold uppercase tracking-wide text-paper hover:bg-brand">Back to merch</Link>
        </section>
      </div>
    )
  }

  return (
    <div className="bg-paper">
      <section className="mx-auto max-w-[1776px] px-6 pb-20 pt-14 lg:px-10">
        <h1 className="font-heading text-5xl text-ink">Checkout</h1>
        <div className="mt-6 max-w-3xl"><DemoStoreNote /></div>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
          <form onSubmit={(e) => { e.preventDefault(); writeCart([]); setDone(true) }} className="grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            <h2 className="col-span-full font-heading text-2xl text-ink">Shipping</h2>
            {FIELDS.map(([label, name, span]) => (
              <label key={name} className={`grid gap-1.5 text-sm font-semibold text-ink ${span ? "col-span-2 sm:col-span-4" : "col-span-1"}`}>
                {label}
                <input name={name} required className="h-11 rounded-lg border border-ink/20 bg-white px-3 font-normal" />
              </label>
            ))}
            <h2 className="col-span-full mt-6 font-heading text-2xl text-ink">Payment</h2>
            <div className="col-span-full rounded-lg border border-dashed border-ink/25 bg-white p-5 text-sm text-muted-foreground">
              Card payment by Stripe goes here in the live store.
            </div>
            <button type="submit" disabled={rows.length === 0} className="col-span-full mt-4 h-12 rounded-full bg-ink text-sm font-bold uppercase tracking-wide text-paper hover:bg-brand disabled:opacity-40">
              Place order (preview)
            </button>
          </form>
          <aside className="h-fit rounded-2xl border border-border bg-white p-6">
            <h2 className="font-heading text-xl text-ink">Your order</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {rows.map((r) => (
                <li key={r.slug + r.size} className="flex justify-between gap-4"><span>{r.item!.name}, {r.size} x {r.qty}</span><span>${r.item!.price * r.qty}</span></li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t border-border pt-4 text-ink"><span>Subtotal</span><span className="font-heading text-xl">${subtotal}</span></div>
          </aside>
        </div>
      </section>
    </div>
  )
}
