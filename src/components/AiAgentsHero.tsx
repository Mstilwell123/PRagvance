import Image from "next/image";
import CtaButtons from "@/components/CtaButtons";
import { INDUSTRY_QUOTES, MUSK_PORTRAIT } from "@/lib/industry-quotes";
import { SITE } from "@/lib/site";

const STARSHIP_EMBED = "https://www.youtube.com/embed/DpK7YjT7sKg";
const STARSHIP_TITLE =
  "Incredible footage of Starship S43 being caught by the Mechazilla chopsticks!";
const STARSHIP_STATEMENT =
  "SpaceX. We do hard stuff. This is Starship S-43 — Mechazilla caught it. Same company building with GrokBot's AI development tools.";

export default function AiAgentsHero() {
  return (
    <section
      className="relative overflow-x-clip border-b border-[color:var(--line)] bg-[#030b15]"
      aria-labelledby="ai-agents-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(9,155,228,0.16),transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(208,162,86,0.12),transparent_48%)]"
        aria-hidden="true"
      />
      <div className="section-pad relative mx-auto max-w-6xl py-6 md:py-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--electric-bright)]">
            AI Agents
          </p>
          <p className="mt-2 text-base font-semibold text-[color:var(--gold-bright)] md:text-lg">
            {SITE.tagline}
          </p>
          <h1
            id="ai-agents-hero-heading"
            className="mt-3 text-[1.55rem] font-semibold leading-tight tracking-tight text-[color:var(--text)] sm:text-4xl md:text-[2.5rem] md:leading-[1.12]"
          >
            <span className="block">Buying traditional software</span>
            <span className="block">will soon be obsolete.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
            Developers, AI trainers, and everyday users will direct AI agents now and in the future.
          </p>
          <CtaButtons className="mt-6" />
        </div>

        <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-2 md:items-start md:gap-8">
          <div className="min-w-0">
            <h2
              id="starship-heading"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]"
            >
              Starship S-43
            </h2>
            <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div className="relative aspect-[9/16] w-[min(100%,220px)] shrink-0 overflow-hidden rounded-xl border border-[color:var(--line)] bg-black shadow-[0_16px_50px_rgba(0,0,0,0.45)] sm:w-[200px] md:w-[210px]">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={STARSHIP_EMBED}
                  title={STARSHIP_TITLE}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  data-pv-vid="vid_starship-s43"
                  data-pv-platform="youtube"
                />
              </div>
              <p className="max-w-sm text-base leading-relaxed text-[color:var(--text)] md:text-lg">
                {STARSHIP_STATEMENT}
              </p>
            </div>
          </div>

          <aside
            className="panel min-w-0 p-4 md:p-5"
            aria-labelledby="industry-perspective-heading"
          >
            <figure className="flex items-start gap-3">
              <figcaption className="min-w-0 flex-1">
                <p
                  id="industry-perspective-heading"
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]"
                >
                  Industry Perspective
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[color:var(--text-muted)]">
                  Editorial citation for industry context. These remarks are not an endorsement of
                  Pragvance.
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-[color:var(--text-muted)]">
                  Photo: The Royal Society / Duncan Hull,{" "}
                  <a
                    href={MUSK_PORTRAIT.commonsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[color:var(--electric-bright)] underline-offset-2 hover:underline"
                  >
                    Wikimedia Commons
                  </a>{" "}
                  <span className="whitespace-nowrap">
                    (
                    <a
                      href={MUSK_PORTRAIT.licenseHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[color:var(--electric-bright)] underline-offset-2 hover:underline"
                    >
                      CC BY-SA 4.0
                    </a>
                    )
                  </span>
                </p>
              </figcaption>
              <div className="relative h-[124px] w-[96px] shrink-0 overflow-hidden rounded-lg border border-[color:var(--line)] bg-[color:var(--bg-elevated)]">
                <Image
                  src={MUSK_PORTRAIT.src}
                  alt={MUSK_PORTRAIT.alt}
                  fill
                  sizes="96px"
                  preload
                  fetchPriority="high"
                  className="object-cover object-top"
                />
              </div>
            </figure>

            <div className="mt-3 space-y-2.5">
              {INDUSTRY_QUOTES.map((item) => (
                <blockquote
                  key={item.sourceHref}
                  className="border-l-2 border-[color:var(--gold)] pl-3"
                >
                  <p className="text-[13px] leading-snug text-[color:var(--text)]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-1 text-[11px] leading-relaxed text-[color:var(--text-muted)]">
                    — {item.attribution} · Source:{" "}
                    <a
                      href={item.sourceHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[color:var(--electric-bright)] underline-offset-2 hover:underline"
                    >
                      {item.sourceLabel}
                    </a>
                  </footer>
                </blockquote>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
