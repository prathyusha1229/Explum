# Explum

A web-based travel journal where you drop your best photos of a place and an AI
companion with a personality reacts to them — differently every time you open
the app. Think travel scrapbook: tilted Polaroids, passport-stamp cards, a
handwritten feel, and a small recurring companion with a speech bubble.

Everything lives in your browser. No accounts, no login, no cloud — your journal
stays on your device.

## What v1 is (and isn't)

**In scope**

- Add a place, attach up to 10 photos, store it locally in the browser.
- A companion that "sees" your photos and produces a reaction.
- A home page that greets you with a mood-of-the-day and one resurfaced memory.
- The scrapbook look and feel.

**Not in v1**

- Accounts, login, or cloud sync.
- The heavier quirks (trip horoscope, postcard export).

## Three screens

- **Home (`/`)** — mood-of-the-day banner, one resurfaced old photo, and a grid
  of place cards. Reads like a scrapbook spread on a wide screen.
- **Add a place (`/add`)** — pick a location, drag in up to 10 photos.
- **Place detail (`/place/:id`)** — the photos, the companion's reaction, a vibe
  card (essence word, color palette, made-up soundtrack), and an absurd badge.

## Tech stack

- **UI** — React + Tailwind, responsive web.
- **Storage** — IndexedDB, on-device.
- **Routing** — three routes, no more.

## Getting started

> Not runnable yet — this repo is being built one file at a time. Once the
> config and entry files land, the steps below will work.

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

## Roadmap

- **Phase 0** — Skeleton: three routes, fake data, get the scrapbook feel right.
- **Phase 1** — Photos + storage: drag-and-drop upload, in-browser resize, IndexedDB, the 10-photo cap.
- **Phase 2** — The companion: reaction, vibe card, and badge on place detail.
- **Phase 3** — Quirks: mood-of-the-day and memory ambush (both AI-free), persona rotation.
- **Phase 4** — Polish: thinking animation, streaming reveal, graceful failures.
- **Phase 5** — Ship: hosting, and move any AI call behind a serverless proxy.
