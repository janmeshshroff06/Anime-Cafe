import Image from "next/image";
import Link from "next/link";
import { getSeasonAnime } from "@/lib/jikan";

export default async function HomePage() {
  const trendingAnimeList = await getSeasonAnime();

  return (
    <main className="min-h-screen bg-[#08080a] text-white">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              Seasonal Index
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-normal text-white sm:text-5xl">
              Anime Cafe
            </h1>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-400">
            Browse current anime metadata through Jikan, then route playback
            through a configured HLS source with automatic backup handoff.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {trendingAnimeList.map((anime) => {
            const image =
              anime.images.webp?.large_image_url ??
              anime.images.jpg?.large_image_url ??
              anime.images.jpg?.image_url;

            return (
              <Link
                href={`/watch/${anime.mal_id}`}
                key={anime.mal_id}
                className="group block rounded-lg border border-white/10 bg-zinc-950 p-2 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/60 hover:bg-zinc-900"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-zinc-900">
                  {image ? (
                    <Image
                      src={image}
                      alt={anime.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <h2 className="mt-3 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-zinc-100 group-hover:text-cyan-200">
                  {anime.title_english ?? anime.title}
                </h2>
                <div className="mt-2 flex items-center justify-between text-xs text-zinc-500">
                  <span>{anime.episodes ? `${anime.episodes} eps` : "Current"}</span>
                  <span>{anime.score ? anime.score.toFixed(1) : "New"}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
