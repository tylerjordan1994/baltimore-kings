"use client"
import { useEffect, useState } from "react"

export type CartLine = { slug: string; size: string; qty: number }
const KEY = "kings-cart"
const EVT = "kings-cart-change"

export function readCart(): CartLine[] {
  if (typeof window === "undefined") return []
  try { return JSON.parse(localStorage.getItem(KEY) || "[]") } catch { return [] }
}
export function writeCart(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines))
  window.dispatchEvent(new Event(EVT))
}
export function addToCart(slug: string, size: string, qty = 1) {
  const lines = readCart()
  const hit = lines.find((l) => l.slug === slug && l.size === size)
  if (hit) hit.qty += qty
  else lines.push({ slug, size, qty })
  writeCart(lines)
}
export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([])
  useEffect(() => {
    const sync = () => setLines(readCart())
    sync()
    window.addEventListener(EVT, sync)
    window.addEventListener("storage", sync)
    return () => { window.removeEventListener(EVT, sync); window.removeEventListener("storage", sync) }
  }, [])
  return lines
}
