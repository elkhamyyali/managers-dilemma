# The Manager's Dilemma

A 90-second football manager game. Six big calls, fifteen seconds each. Keep the **Fans**, the **Board** and the **Squad** on your side and don't get sacked.

**Play it:** https://managers-dilemma.vercel.app

- Daily match: everyone gets the same six situations each day. Streak and best score saved in your browser (localStorage), no sign-up.
- Quick random match from 50+ original scenarios.
- Shareable result card (image + link preview).
- Mobile-first, no club names, badges or player photos. All content is original.

## Stack
Next.js 14 (App Router), plain CSS, JSON scenarios in `data/scenarios.json`. No database, no trackers. Free to host on Vercel.

## Run locally
```
npm install
npm run dev
```

## Add a scenario
Add an object to `data/scenarios.json` with `title`, `text`, `min`, `score` and three `options`, each with `label`, `out` (outcome text) and `fx` (`[fans, board, squad]` change).

Made by [TacticPulse](https://tacticpulse.vercel.app).
