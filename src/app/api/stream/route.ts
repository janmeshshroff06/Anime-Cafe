import { NextResponse } from "next/server";
import { slugifyTitle } from "@/lib/urls";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title");
  const episode = searchParams.get("episode") ?? "1";
  const demoUrl = process.env.NEXT_PUBLIC_DEMO_HLS_URL;
  const streamApiBase = process.env.STREAM_API_BASE_URL;

  if (demoUrl) {
    return NextResponse.json({ url: demoUrl, source: "demo" });
  }

  if (!title || !streamApiBase) {
    return NextResponse.json(
      { error: "No legal stream source is configured." },
      { status: 503 },
    );
  }

  const upstream = new URL("/stream", streamApiBase);
  upstream.searchParams.set("title", slugifyTitle(title));
  upstream.searchParams.set("episode", episode);

  const response = await fetch(upstream, { cache: "no-store" });
  if (!response.ok) {
    return NextResponse.json(
      { error: "Configured stream source is unavailable." },
      { status: 502 },
    );
  }

  const payload = (await response.json()) as { url?: string };
  if (!payload.url) {
    return NextResponse.json(
      { error: "Configured stream source did not return a playable URL." },
      { status: 502 },
    );
  }

  return NextResponse.json({ url: payload.url, source: "configured" });
}
