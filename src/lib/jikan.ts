export type JikanImageSet = {
  jpg?: {
    image_url?: string;
    large_image_url?: string;
  };
  webp?: {
    image_url?: string;
    large_image_url?: string;
  };
};

export type AnimeSummary = {
  mal_id: number;
  title: string;
  title_english?: string | null;
  score?: number | null;
  episodes?: number | null;
  images: JikanImageSet;
};

export type AnimeDetails = AnimeSummary & {
  synopsis?: string | null;
  year?: number | null;
  status?: string | null;
  rating?: string | null;
  duration?: string | null;
  genres?: Array<{ mal_id: number; name: string }>;
};

export async function getSeasonAnime() {
  const res = await fetch("https://api.jikan.moe/v4/seasons/now?limit=24", {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Could not load seasonal anime.");
  }

  const payload = (await res.json()) as { data: AnimeSummary[] };
  return payload.data;
}

export async function getAnimeDetails(id: string) {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Could not load anime details.");
  }

  const payload = (await res.json()) as { data: AnimeDetails };
  return payload.data;
}
