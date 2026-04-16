# Daily Reps — The Last 100

A high-energy fitness accountability challenge prototype built for Skye Mackintosh (@dailyrepsguy). 100 days. No excuses. Together.

**Live:** https://dailyreps.itsmenate.com (or https://dailyreps-challenge.vercel.app)

## Run Locally

```bash
git clone https://github.com/nate-and-pebble/dailyreps-challenge.git
cd dailyreps-challenge
npm install
npm run dev
```

Open http://localhost:3000.

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4** with custom theme
- **Framer Motion** for animations
- **Lucide React** for icons
- Hardcoded mock data (structured for Supabase migration)

## Pages

| Route | Description |
|---|---|
| `/` | Landing — animated countdown, social proof, CTA |
| `/dashboard` | Today's check-in card, Skye's daily post, streak stats |
| `/feed` | Community feed of check-ins with photos and notes |
| `/leaderboard` | Ranked by streak with podium and filters |
| `/progress-wall` | Grid of progress photos (blur-on-hover reveal) |
| `/profile/[username]` | Streak history, contribution calendar, photo timeline |
| `/about` | Skye's story, how it works, the rules |
| `/faq` | Expandable FAQ accordion |

## Wiring to Production

The mock data layer is in `src/lib/mock-data.ts`. Types are in `src/types/index.ts`. To connect to Supabase:

1. Replace mock data imports with Supabase queries
2. Add auth via `@supabase/ssr`
3. Add photo uploads via Supabase Storage
4. Add real-time feed via Supabase Realtime

## Pitch Script (2-Minute Demo for Skye)

> **Setup:** Open the site on your phone (or a phone-sized browser window). Start on the landing page.

1. **The Hook (20s):** "Skye, imagine your audience lands here. They see DAY 73 OF 100 — a massive countdown. 2,847 people are already in. The button is pulsing. They can't NOT tap it."

2. **The Dashboard (20s):** "Once they're in, this is their daily home. One big button: did you do your reps today? Tap it, and you're checked in. They see YOUR daily post right here — the workout, the motivation. Their streak counter is front and center."

3. **The Feed (20s):** "This is where the magic happens. Everyone's check-ins, photos, notes — all in one live feed. It's social proof on steroids. When someone sees 60 other people checked in today, they don't want to be the one who didn't."

4. **The Leaderboard (15s):** "Gamification. Ranked by streak. Your audience will fight to stay in the top 10. And look — you're #1. Because you haven't missed a day."

5. **The Progress Wall (15s):** "Progress photos, tastefully blurred until you hover. This is the emotional payoff. People see transformation happening in real time."

6. **The Close (30s):** "This is a fully custom platform — YOUR brand, YOUR audience, YOUR data. No Skool fees, no Circle limitations. Charge $29 to join, and at even 1% of your following, that's $46K. We can have this wired up and live in 3 weeks."
