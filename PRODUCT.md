# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Prospects:** futsal and arena players in the Baltimore area deciding whether to try out. Many arrive from the club Instagram or a DM bot link, on a phone.
- **Current players:** need schedule, fees, expectations and the pathway, then sign in to the member app.
- **The owner:** runs the club and needs fewer one-off questions. The site should answer them.
- Fans, families and sponsors come after these.

## Product Purpose
The public marketing site recruits and screens players, explains what being a King means (commitment, costs, expectations, pathway), and routes people into the apply flow and the member app. Success: more committed applicants, fewer "when/where/how much" messages to the owner, and players who see a path from development to the top teams.

## Positioning
A Baltimore club with a real ladder: development, Kings 2, Futsal Kings 1 (Pro-SA League 1 Futsal), up to the Salisbury Steaks (PRO-SA Indoor Soccer League, home games at GOALS Baltimore, Jan to Apr 2027). Players have moved on to a national team camp and an MASL2 signing elsewhere.

## Operating Context
- Instagram is the main front door; the DM bot sends prospects to the apply page.
- The club runs on Heja for RSVPs and chat. Training venues include GOALS Baltimore (Catonsville) and Benfield Sports (Millersville).
- MASL3 folded and the Steaks left MASL2 for 2026-27. The club's arena team, the Steaks, now plays in the PRO-SA Indoor Soccer League, which the owner runs. Never mention the MASL2 dispute in public copy.

## Capabilities and Constraints
- Next.js 16 on Vercel, basePath `/project/football-team`, Supabase backend (currently paused, so roster, schedule and sponsors render empty).
- Scope of the current work: marketing pages only. Do not change the member app, admin, API routes, database or auth.
- Existing public routes: home, club (affiliations, expectations, sponsors), join (apply, costs, pathway, development, facilities, coaches, alumni, stories, why-kings), teams, roster, schedule, media, merch, tickets, achievements, CMS pages.

## Brand Commitments
- Name: Baltimore Kings. Club logo exists; colors used so far are navy and gold, still marked as needing confirmation.
- Lineups and money decisions belong to the owner; public copy should not promise minutes or roster spots.

## Evidence on Hand
- Team photos in `public/photos/`. Real sponsors appear in the footer strip.
- Not available, never invent: founding year, coach names and bios, player costs, testimonials, alumni stories. These are marked [NEEDS CONFIRMATION] in NEEDS-ATTENTION.md.

## Product Principles
1. Answer the prospect's real questions (when, where, cost, level, path) before they have to DM.
2. Commitment is the price of entry; say so plainly.
3. Show the ladder, with real people on it.
4. Every page leads somewhere: apply, sign in, or a game.
