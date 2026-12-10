"use client"

import { DbSiteHeader } from "@/components/db-site-header"
import type { NavNode } from "@/lib/nav"

const BASE = "/project/football-team"

/* Hardcoded fallback nav, rendered through the same mega-menu header as the
   CMS-driven nav. Hrefs include the basePath because DbSiteHeader uses raw
   anchors (nav_items hrefs arrive pre-prefixed). */
const fallbackNav: NavNode[] = [
  {
    id: "teams",
    label: "Teams",
    href: null,
    isCta: false,
    featureCard: {
      title: "Our teams",
      blurb: "Two futsal teams and the Salisbury Steaks arena side.",
      href: `${BASE}/teams/futsal-kings-1`,
      imageUrl: `${BASE}/photos/futsal-kings-combined.jpg`,
    },
    children: [
      { label: "Futsal Kings 1", href: `${BASE}/teams/futsal-kings-1`, description: "Pro-SA League 1 Futsal. 2026 L1F champions." },
      { label: "Futsal Kings 2", href: `${BASE}/teams/futsal-kings-2`, description: "Pro-SA League 1 Futsal. Most new players start here." },
      { label: "How players move up", href: `${BASE}/teams/pathway`, description: "Kings 2 to Kings 1 to the Steaks." },
    ],
  },
  { id: "roster", label: "Roster", href: `${BASE}/roster`, isCta: false, featureCard: null, children: [] },
  {
    id: "club",
    label: "Club",
    href: null,
    isCta: false,
    featureCard: {
      title: "The club",
      blurb: "Who we are, how minutes work and what it costs.",
      href: `${BASE}/club`,
      imageUrl: `${BASE}/photos/futsal-kings-1.jpg`,
    },
    children: [
      { label: "About", href: `${BASE}/club`, description: "Founded in Baltimore in 2015." },
      { label: "Why Kings", href: `${BASE}/join/why-kings`, description: "The basics before you apply." },
      { label: "Coaches", href: `${BASE}/join/coaches`, description: "Meet the coaching staff." },
      { label: "Development", href: `${BASE}/join/development`, description: "How minutes work." },
      { label: "Expectations", href: `${BASE}/club/expectations`, description: "What every player signs." },
      { label: "Costs", href: `${BASE}/join/costs`, description: "Court rental split among players." },
      { label: "Locations", href: `${BASE}/join/facilities`, description: "Where we train and play." },
      { label: "Trial", href: `${BASE}/join/apply`, description: "Apply to join the club." },
      { label: "Alumni", href: `${BASE}/join/alumni`, description: "Former Kings players." },
      { label: "Achievements", href: `${BASE}/club/achievements`, description: "Titles and player honors." },
    ],
  },
  { id: "tickets", label: "Tickets", href: `${BASE}/tickets`, isCta: false, featureCard: null, children: [] },
  { id: "merch", label: "Merch", href: "https://baltimorekings.printify.me/", isCta: false, featureCard: null, children: [] },
  // The header renders a dedicated tonal "Log in" button; the primary CTA here is Apply.
  { id: "apply", label: "Apply", href: `${BASE}/join/apply`, isCta: true, featureCard: null, children: [] },
]

export function SiteHeader({ logoUrl }: { logoUrl?: string | null } = {}) {
  return <DbSiteHeader nav={fallbackNav} logoUrl={logoUrl} />
}
