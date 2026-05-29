import { getAnimeDetails } from "@/lib/jikan";
import WatchClient from "./WatchClient";

type WatchPageProps = {
  params: Promise<{ id: string }>;
};

export default async function WatchPage({ params }: WatchPageProps) {
  const { id } = await params;
  const anime = await getAnimeDetails(id);

  return <WatchClient anime={anime} animeId={id} />;
}
