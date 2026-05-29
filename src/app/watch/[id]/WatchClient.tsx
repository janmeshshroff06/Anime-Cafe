"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { AnimeDetails } from "@/lib/jikan";
import { backupWatchUrl } from "@/lib/urls";

const M3U8Player = dynamic(() => import("@/components/M3U8Player"), {
  ssr: false,
});

type WatchClientProps = {
  anime: AnimeDetails;
  animeId: string;
};

export default function WatchClient({ anime, animeId }: WatchClientProps) {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  const fallbackUrl = useMemo(() => backupWatchUrl(animeId), [animeId]);

  const handleFailSafeRedirect = useCallback(() => {
    setHasError(true);
    window.location.href = fallbackUrl;
  }, [fallbackUrl]);

  useEffect(() => {
    let active = true;

    async function fetchWatchData() {
      try {
        const response = await fetch(
          `/api/stream?title=${encodeURIComponent(anime.title)}&episode=1`,
          { cache: "no-store" },
        );

        if (!response.ok) {
          throw new Error("Stream source unavailable.");
        }

        const payload = (await response.json()) as { url?: string };
        if (!payload.url) {
          throw new Error("No stream URL returned.");
        }

        if (active) setVideoUrl(payload.url);
      } catch {
        if (active) handleFailSafeRedirect();
      }
    }

    fetchWatchData();
    return () => {
      active = false;
    };
  }, [anime.title, handleFailSafeRedirect]);

  const image =
    anime.images.webp?.large_image_url ??
    anime.images.jpg?.large_image_url ??
    anime.images.jpg?.image_url;

  if (hasError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold">Re-routing to backup</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            The primary playback source did not respond, so Anime Cafe is
            opening the backup watch page.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#08080a] px-5 py-6 text-white sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section>
          <div className="aspect-video overflow-hidden rounded-lg border border-white/10 bg-black shadow-2xl">
            {videoUrl ? (
              <M3U8Player
                videoUrl={videoUrl}
                onPlaybackCrash={handleFailSafeRedirect}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                Synchronizing playback source...
              </div>
            )}
          </div>

          <h1 className="mt-6 text-3xl font-black tracking-normal">
            {anime.title_english ?? anime.title}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
            {anime.synopsis ?? "No synopsis is available yet."}
          </p>
        </section>

        <aside className="lg:pt-1">
          <div className="rounded-lg border border-white/10 bg-zinc-950 p-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-zinc-900">
              {image ? (
                <Image
                  src={image}
                  alt={anime.title}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              ) : null}
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-zinc-500">Score</dt>
                <dd className="mt-1 font-semibold">{anime.score ?? "New"}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Episodes</dt>
                <dd className="mt-1 font-semibold">{anime.episodes ?? "TBA"}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Year</dt>
                <dd className="mt-1 font-semibold">{anime.year ?? "TBA"}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Status</dt>
                <dd className="mt-1 font-semibold">{anime.status ?? "Unknown"}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </main>
  );
}
