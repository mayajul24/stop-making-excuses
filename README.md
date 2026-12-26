# Stop Making Excuses

A playful, Duolingo-inspired web app that turns dating into small daily challenges.

**[Try it live](https://stop-making-excuses.vercel.app/?demo)**

## Why I built it

I built this app for a friend, to help them step out of their comfort zone and start dating. It gives them one small, doable push a day, with plenty of humor.

Duolingo was the inspiration: if streaks, XP and a slightly pushy mascot can get people to practice a language every day, maybe they can get someone to send the first message. I borrowed its bright, game-like style so that opening the app feels fun rather than stressful.

## How it works

Every day brings a new challenge. The app always suggests the easiest level first, and going harder is up to the player.

| Level | Example challenge | XP |
|---|---|---|
| 🌱 Easy | Open the app | 5 |
| 😬 Medium | Send a message | 25 |
| 😳 Hard | Suggest coffee | 50 |
| 💀 Nightmare | Go on a date | 75 |

- **Streaks:** finish a challenge every day to keep the streak alive.
- **Freezes:** take a day off without losing the streak. A new freeze arrives every two weeks, up to four.
- **"I'm anxious" button:** swaps the challenge for one that's a level easier.
- **Achievements:** celebrate brave moments, from sending the first message to a 28-day streak.
- **Rewards:** earn coins to spend on small treats, and unlock real-life rewards from me, like coffee or a wine night.
- **Push notifications:** a friendly nudge in the evening and a more urgent one later, only if that day's challenge is still open.

## Tech stack

- **Frontend:** React, TypeScript and Vite, installable as a PWA
- **Database:** Supabase (PostgreSQL)
- **Notifications:** Web Push, sent by a Vercel serverless function on a cron schedule
- **Hosting:** Vercel
- **Built with:** Claude Code

Progress is saved in the browser and copied to Supabase, so the scheduled function can check whether a reminder is needed.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5178. The app works without any setup, and progress stays in your browser.

To enable push notifications, run `supabase/schema.sql` in a Supabase project, deploy to Vercel, and set these environment variables:

| Variable | Used for |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase public key |
| `VITE_VAPID_PUBLIC_KEY` | Web Push public key |
| `VAPID_PRIVATE_KEY` | Web Push private key |
| `CRON_SECRET` | Protects the notification endpoint |

## Project structure

| Path | What's there |
|---|---|
| `src/screens/` | The four main screens: journey, wins, rewards and progress |
| `src/components/` | Mascot, journey path, streak celebration and other UI |
| `src/lib/` | Game rules, notification logic and the app's voice |
| `src/state/` | Player state and saving |
| `api/` | Serverless function that sends the notifications |
| `supabase/` | Database schema |
