import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Player Stories | Baltimore Kings",
  description: "Stories from Baltimore Kings players.",
}

export default function StoriesPage() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1776px] px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Player stories
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          No stories posted yet.
        </p>
      </div>
    </section>
  )
}
