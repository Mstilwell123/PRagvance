"use client";

import { useEffect, useRef } from "react";
import { appendUtmContent, readBrowserAttribution } from "@/lib/attribution";

/** Public intro-call link. The server render keeps the plain URL; the browser adds utm_content from the cookie. */
export default function AttributedCalendlyLink({
  href,
  className,
  label,
}: {
  href: string;
  className: string;
  label: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const vid = readBrowserAttribution()?.vid ?? null;
    if (ref.current) ref.current.href = appendUtmContent(href, vid);
  }, [href]);
  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`Start Here: ${label}`}
    >
      Start Here
    </a>
  );
}
