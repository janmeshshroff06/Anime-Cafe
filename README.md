# Anime Cafe Main

A Next.js anime discovery and watch shell using Jikan for public anime metadata, Artplayer/HLS.js for HLS playback, and a fail-safe redirect when no playable legal stream is available.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` and set:

```ini
NEXT_PUBLIC_BACKUP_WATCH_BASE_URL=https://anime-caf.vercel.app/watch
NEXT_PUBLIC_DEMO_HLS_URL=https://your-licensed-demo-stream.m3u8
STREAM_API_BASE_URL=https://your-legal-stream-resolver.example.com
```

`NEXT_PUBLIC_DEMO_HLS_URL` is useful for testing the player. `STREAM_API_BASE_URL` is for a backend you control that returns licensed HLS sources.

## Deploy

Push this folder to GitHub, import it into Vercel, then add the same environment variables in the Vercel project settings.
