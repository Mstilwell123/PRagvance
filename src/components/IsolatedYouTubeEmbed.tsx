"use client";

import { useEffect, useId, useState } from "react";

type Aspect = "short" | "wide";

type Props = {
  videoId: string;
  title: string;
  vid: string;
  aspect?: Aspect;
  letterbox?: boolean;
  className?: string;
};

function embedSrc(videoId: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    playsinline: "1",
    modestbranding: "1",
    loop: "1",
    playlist: videoId,
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

function Poster({
  videoId,
  title,
  onPlay,
  vertical = false,
}: {
  videoId: string;
  title: string;
  onPlay: () => void;
  vertical?: boolean;
}) {
  const [poster, setPoster] = useState(
    vertical
      ? `https://i.ytimg.com/vi/${videoId}/oardefault.jpg`
      : `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
  );

  return (
    <button
      type="button"
      onClick={onPlay}
      className="absolute inset-0 block h-full w-full cursor-pointer bg-black"
      aria-label={`Play ${title}`}
    >
      {/* Official YouTube poster only — the clip itself stays in the embed player. */}
      <img
        src={poster}
        alt=""
        className="h-full w-full object-cover object-center"
        onError={() => {
          const maxres = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
          const fallback = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
          if (vertical && poster !== maxres && poster !== fallback) setPoster(maxres);
          else if (poster !== fallback) setPoster(fallback);
        }}
      />
      <span className="absolute inset-0 bg-black/25" aria-hidden="true" />
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--gold)] text-black shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
        <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" aria-hidden="true">
          <path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" />
        </svg>
      </span>
    </button>
  );
}

function Player({ videoId, title, vid }: { videoId: string; title: string; vid: string }) {
  return (
    <iframe
      className="absolute inset-0 h-full w-full"
      src={embedSrc(videoId)}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      data-pv-vid={vid}
      data-pv-platform="youtube"
    />
  );
}

export default function IsolatedYouTubeEmbed({
  videoId,
  title,
  vid,
  aspect = "short",
  letterbox = false,
  className = "",
}: Props) {
  const [playing, setPlaying] = useState(false);
  const [enlarged, setEnlarged] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!enlarged) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setEnlarged(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [enlarged]);

  function openEnlarge() {
    setPlaying(false);
    setEnlarged(true);
  }

  const frame =
    aspect === "wide"
      ? "relative aspect-video w-full overflow-hidden rounded-xl border border-[color:var(--line)] bg-black"
      : "relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-[color:var(--line)] bg-black";
  const media =
    playing && !enlarged ? (
      <Player videoId={videoId} title={title} vid={vid} />
    ) : (
      <Poster
        videoId={videoId}
        title={title}
        onPlay={() => setPlaying(true)}
        vertical={letterbox}
      />
    );

  return (
    <div className={className} title={title} data-pv-vid={vid} data-pv-platform="youtube">
      {letterbox ? (
        <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-[color:var(--line)] bg-black/90">
          <div className="relative h-full aspect-[9/16] overflow-hidden bg-black">{media}</div>
        </div>
      ) : (
        <div className={frame}>{media}</div>
      )}
      <div className="mt-2 flex justify-end">
        <button
          type="button"
          onClick={openEnlarge}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[color:var(--line)] bg-[color:var(--bg-panel)] px-3 py-2 text-sm font-semibold text-[color:var(--text)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold-bright)]"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
            <path
              d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          Enlarge
        </button>
      </div>

      {enlarged ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={() => setEnlarged(false)}
        >
          <div
            className={
              aspect === "wide" && !letterbox
                ? "relative aspect-video w-full max-w-5xl overflow-hidden rounded-xl border border-[color:var(--line)] bg-black"
                : "relative aspect-[9/16] h-[min(85vh,720px)] max-h-[85vh] w-auto overflow-hidden rounded-xl border border-[color:var(--line)] bg-black"
            }
            onClick={(event) => event.stopPropagation()}
          >
            <p id={titleId} className="sr-only">
              {title}
            </p>
            <Player videoId={videoId} title={title} vid={vid} />
          </div>
          <button
            type="button"
            onClick={() => setEnlarged(false)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/70 text-2xl leading-none text-white"
            aria-label="Close enlarged video"
          >
            ×
          </button>
        </div>
      ) : null}
    </div>
  );
}
