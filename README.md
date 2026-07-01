# July 2026 · Discipline Tracker

A 31-day habit tracker built with Next.js 14, TypeScript, and Tailwind CSS.
Everything is saved to your browser's `localStorage` — no account, no server.

## The five habits (pre-seeded)

| Habit | Goal | Type |
|---|---|---|
| 🏋️ Gym Sessions | 20 sessions | total count |
| 💊 Creatine, Protein & Supplements | 25 days | days hit |
| 🧘 21-Day Reset Challenge · Open | 21-day streak | consecutive |
| 🍳 Home-Cooked Meals | 15 meals | total count |
| 🎯 Product Pitches | 10 pitches | total count |

Plus a discipline/consistency quote that rotates each day of the month.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy

Push to a Git repo and import into **Vercel** (zero config for Next.js), or run
`npm run build` and host the output on any Node host.

## How it works

- **Tap a day** in any habit's calendar to mark it done.
- **Tap the small corner dot** on a day to add or edit a note.
- Progress bars, streaks, and the overall consistency % update live.
- **Export** downloads your month as JSON; **Reset** clears everything.

## Customize

- Habits, targets, colors, and emoji: `lib/habits.ts`
- Quotes: `lib/quotes.ts`
- Month/year: `lib/habits.ts` (`YEAR`, `MONTH_INDEX`, `DAYS_IN_MONTH`)
- Theme tokens: `tailwind.config.ts` and `app/globals.css`

## Use it on your phone (Add to Home Screen)

This app must be **hosted at a URL first** — a zip on your phone can't run on its
own. Fastest path: push this folder to GitHub and import it into
[Vercel](https://vercel.com) (free, zero config). You'll get a URL like
`your-tracker.vercel.app`.

Then, on your phone:

- **iPhone (Safari):** open the URL → tap the Share button → **Add to Home
  Screen**.
- **Android (Chrome):** open the URL → menu (⋮) → **Add to Home screen** /
  **Install app**.

It's configured as an installable web app: custom icon, dark theme color, and it
launches full-screen (`display: standalone`).

**Note on your data:** progress is stored in that phone's browser storage, tied
to that device. It isn't synced to the cloud. Use the **Export** button to keep a
JSON backup. (The app still needs a connection to load; it isn't offline-cached.)
