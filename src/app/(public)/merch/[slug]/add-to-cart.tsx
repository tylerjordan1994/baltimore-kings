"use client"
import { useState } from "react"
import Link from "next/link"
import { addToCart } from "@/lib/cart"

export function AddToCart({ slug, sizes }: { slug: string; sizes: string[] }) {
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : "")
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  return (
    <div className="mt-8">
      {sizes.length > 1 && (
        <fieldset>
          <legend className="text-sm font-semibold text-ink">Size</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button key={s} type="button" onClick={() => { setSize(s); setAdded(false) }} aria-pressed={size === s}
                className={`min-w-14 rounded-lg border px-4 py-2.5 text-sm font-semibold ${size === s ? "border-ink bg-ink text-paper" : "border-ink/20 bg-white text-ink hover:border-ink"}`}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <div className="mt-6 flex items-center gap-3">
        <label className="sr-only" htmlFor="qty">Quantity</label>
        <select id="qty" value={qty} onChange={(e) => setQty(Number(e.target.value))} className="h-12 rounded-lg border border-ink/20 bg-white px-3 text-ink">
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
        <button type="button" disabled={!size} onClick={() => { addToCart(slug, size, qty); setAdded(true) }}
          className="h-12 flex-1 rounded-full bg-ink px-8 text-sm font-bold uppercase tracking-wide text-paper hover:bg-brand disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none">
          {size ? "Add to cart" : "Pick a size"}
        </button>
      </div>
      {added && (
        <p className="mt-4 text-sm text-ink" role="status">
          Added. <Link href="/merch/cart" className="font-semibold underline">View cart</Link>
        </p>
      )}
    </div>
  )
}
