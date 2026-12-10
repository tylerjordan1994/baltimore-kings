"use client"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart"

export function MerchCartLink() {
  const count = useCart().reduce((n, l) => n + l.qty, 0)
  return (
    <Link href="/merch/cart" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-accent">
      <ShoppingBag className="h-4 w-4" /> Cart{count > 0 ? ` (${count})` : ""}
    </Link>
  )
}
