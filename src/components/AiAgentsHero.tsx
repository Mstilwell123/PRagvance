import Image from "next/image";
import CtaButtons from "@/components/CtaButtons";
import { INDUSTRY_QUOTES, MUSK_PORTRAIT } from "@/lib/industry-quotes";
import { SITE } from "@/lib/site";

const STARSHIP_EMBED = "https://www.youtube.com/embed/DpK7YjT7sKg";
const STARSHIP_TITLE =
  "Incredible footage of Starship S43 being caught by the Mechazilla chopsticks!";
const STARSHIP_STATEMENT =
  "SpaceX. We do hard stuff. This is Starship S-43 — Mechazilla caught it. Same company building with GrokBot's AI development tools.";
const OPTIMUS_EMBED = "https://www.youtube.com/embed/rpWQbBYpaUw";
const OPTIMUS_TITLE =
  "Elon Musk Shows Off Tesla's Humanoid Robot Optimus at We, Robot Event | TechCrunch";
const OPTIMUS_NAV_EMBED = "https://www.youtube.com/embed/DrNcXgoFv20";
const OPTIMUS_NAV_TITLE = "Optimus Navigating Around | Tesla";

const shortFrame =
  "relative mx-auto aspect-[9/16] w-full max-w-[240px] overflow-hidden rounded-xl border border-[color:var(--line)] bg-black shadow-[0_18px_50px_rgba(0,0,0,0.45)]";

export default function AiAgentsHero() {
  return (
    <section
      className="relative overflow-x-clip border-b border-[color:var(--line)] bg-[#030b15]"
      aria-labelledby="ai-agents-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(9,155,228,0.16),transparent_46%),radial-gradient(ellipse_at_bottom,rgba(208,162,86,0.12),transparent_42%)]"
        aria-hidden="true"
      />
      <div className="section-pad relative mx-auto max-w-7xl py-7 md:py-9">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--electric-bright)]">
            AI Agents
          </p>
          <p className="mt-2 text-base font-semibold text-[color:var(--gold-bright)] md:text-lg">
            {SITE.tagline}
          </p>
          <h1
            id="ai-agents-hero-heading"
            className="mt-3 text-[1.55rem] font-semibold leading-tight tracking-tight text-[color:var(--text)] sm:text-4xl md:text-[2.55rem] md:leading-[1.12]"
          >
            <span className="block">Buying traditional software</span>
            <span className="block">will soon be obsolete.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
            Developers, AI trainers, and everyday users will direct AI agents now and in the future.
          </p>
          <CtaButtons className="mt-6 justify-center" />
        </div>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(240px,280px)_minmax(0,1fr)_minmax(240px,280px)] lg:items-start lg:gap-8">
          <div className="order-2 min-w-0 lg:order-1">
            <h2
              id="starship-heading"
              className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]"
            >
              Starship S-43
            </h2>
            <div className="mt-3">
              <div className={shortFrame}>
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
              <p className="mx-auto mt-4 max-w-[260px] text-center text-sm leading-relaxed text-[color:var(--text)] md:text-[15px]">
                {STARSHIP_STATEMENT}
              </p>
            </div>
          </div>

          <aside
            className="panel order-1 min-w-0 p-5 md:p-6 lg:order-2"
            aria-labelledby="industry-perspective-heading"
          >
            <figure className="text-center">
              <p
                id="industry-perspective-heading"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]"
              >
                Industry Perspective
              </p>
              <div className="relative mx-auto mt-4 h-[156px] w-[120px] overflow-hidden rounded-xl border border-[color:var(--line)] bg-[color:var(--bg-elevated)]">
                <Image
                  src={MUSK_PORTRAIT.src}
                  alt={MUSK_PORTRAIT.alt}
                  fill
                  sizes="120px"
                  preload
                  fetchPriority="high"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mx-auto mt-3 max-w-md">
                <p className="text-xs leading-relaxed text-[color:var(--text-muted)]">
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
            </figure>

            <div className="mt-5 space-y-4">
              {INDUSTRY_QUOTES.map((item) => (
                <blockquote
                  key={item.sourceHref}
                  className="border-l-2 border-[color:var(--gold)] pl-3.5"
                >
                  <p className="text-sm leading-relaxed text-[color:var(--text)]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-1.5 text-xs leading-relaxed text-[color:var(--text-muted)]">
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

          <div className="order-3 min-w-0">
            <h2
              id="optimus-heading"
              className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]"
            >
              We, Robot — Optimus
            </h2>
            <div className="mt-3">
              <div className={shortFrame}>
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={OPTIMUS_EMBED}
                  title={OPTIMUS_TITLE}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  data-pv-vid="vid_optimus-techcrunch"
                  data-pv-platform="youtube"
                />
              </div>
              <blockquote className="mx-auto mt-4 max-w-[260px] text-center">
                <p className="text-base font-bold leading-snug tracking-tight text-[color:var(--text)] md:text-lg">
                  &ldquo;Whatever you can think of, it will do.&rdquo;
                </p>
                <footer className="mt-2 text-[11px] leading-relaxed text-[color:var(--text-muted)]">
                  — Elon Musk, We, Robot Event (Oct 10, 2024) · Video: TechCrunch (@TechCrunch)
                </footer>
              </blockquote>
              <p className="mx-auto mt-2 max-w-[260px] text-center text-[11px] leading-relaxed text-[color:var(--text-muted)]">
                Embedded via YouTube for editorial context, not an endorsement of Pragvance.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-12" aria-labelledby="optimus-caption">
          <div className="relative mx-auto aspect-video w-full max-w-3xl overflow-hidden rounded-xl border border-[color:var(--line)] bg-black shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={OPTIMUS_NAV_EMBED}
              title={OPTIMUS_NAV_TITLE}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              data-pv-vid="vid_optimus-navigating"
              data-pv-platform="youtube"
            />
          </div>
          <h2
            id="optimus-caption"
            className="mx-auto mt-6 max-w-4xl text-center text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            They&apos;re not coming, they&apos;re here.
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-center text-xs leading-relaxed text-[color:var(--text-muted)] md:text-sm">
            Video: Tesla (@tesla, Oct 2024) · Published footage cited for editorial context, not an
            endorsement of Pragvance.
          </p>
        </div>
      </div>
    </section>
  );
}
