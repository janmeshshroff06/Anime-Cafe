export function slugifyTitle(title: string) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function backupWatchUrl(animeId: string, episode = "episode-1") {
  const base =
    process.env.NEXT_PUBLIC_BACKUP_WATCH_BASE_URL ??
    "https://anime-caf.vercel.app/watch";
  return `${base.replace(/\/$/, "")}/${animeId}/${episode}`;
}
