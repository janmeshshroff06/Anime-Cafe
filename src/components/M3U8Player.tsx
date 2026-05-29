"use client";

import { useEffect, useRef } from "react";
import Artplayer from "artplayer";
import Hls from "hls.js";

type M3U8PlayerProps = {
  videoUrl: string;
  onPlaybackCrash: () => void;
};

export default function M3U8Player({
  videoUrl,
  onPlaybackCrash,
}: M3U8PlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let hls: Hls | null = null;
    const art = new Artplayer({
      container: containerRef.current,
      url: videoUrl,
      type: "m3u8",
      autoplay: false,
      setting: true,
      fullscreen: true,
      fullscreenWeb: true,
      pip: true,
      customType: {
        m3u8(video, url) {
          if (Hls.isSupported()) {
            hls = new Hls();
            hls.loadSource(url);
            hls.attachMedia(video);
            hls.on(Hls.Events.ERROR, (_event, data) => {
              if (data.fatal) onPlaybackCrash();
            });
            return;
          }

          if (video.canPlayType("application/vnd.apple.mpegurl")) {
            video.src = url;
            return;
          }

          onPlaybackCrash();
        },
      },
    });

    return () => {
      hls?.destroy();
      art.destroy(false);
    };
  }, [onPlaybackCrash, videoUrl]);

  return <div ref={containerRef} className="h-full w-full" />;
}
