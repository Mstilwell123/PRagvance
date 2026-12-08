"use client";

import { useEffect } from "react";
import { captureLandingAttribution, recordVideoInteraction } from "@/lib/attribution";

/** Records a tagged landing and any later click or play of an element with data-pv-vid. */
export default function AttributionCapture() {
  useEffect(() => {
    captureLandingAttribution(window.location.href);

    function vidFrom(target: EventTarget | null): { vid: string; platform: string | null } | null {
      if (!(target instanceof Element)) return null;
      const el = target.closest("[data-pv-vid]");
      const vid = el?.getAttribute("data-pv-vid") ?? "";
      if (!vid) return null;
      return { vid, platform: el?.getAttribute("data-pv-platform") ?? null };
    }

    function onClick(event: MouseEvent) {
      const hit = vidFrom(event.target);
      if (!hit) return;
      recordVideoInteraction(hit.vid, window.location.pathname, hit.platform);
    }

    function onPlay(event: Event) {
      const hit = vidFrom(event.target);
      if (!hit) return;
      recordVideoInteraction(hit.vid, window.location.pathname, hit.platform);
    }

    document.addEventListener("click", onClick);
    document.addEventListener("play", onPlay, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("play", onPlay, true);
    };
  }, []);

  return null;
}
