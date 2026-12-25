import Image from "next/image";
import CtaButtons from "@/components/CtaButtons";
import IsolatedYouTubeEmbed from "@/components/IsolatedYouTubeEmbed";
import { INDUSTRY_QUOTES, MUSK_PORTRAIT } from "@/lib/industry-quotes";
import { SITE } from "@/lib/site";

const STARSHIP_TITLE =
  "Incredible footage of Starship S43 being caught by the Mechazilla chopsticks!";
const STARSHIP_STATEMENT =
  "SpaceX. They do hard stuff. This is Starship S-43 — Mechazilla caught it. We build with Grok Bot, the same company catching rockets from space.";
const OPTIMUS_TITLE =
  "Elon Musk Shows Off Tesla's Humanoid Robot Optimus at We, Robot Event | TechCrunch";
const OPTIMUS_NAV_TITLE = "Optimus Navigating Around | Tesla";
const CYBERCAB_TITLE = "Tesla Cybercab Picks Me Up 👀😳";
const showcaseCaption =
  "mt-5 text-center text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl";
const showcaseNote =
  "mx-auto mt-3 max-w-md text-center text-xs leading-relaxed text-[color:var(--text-muted)] md:text-sm";
const showcaseEyebrow =
  "mb-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]";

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
          <p className="flex items-center justify-center gap-2 text-lg font-semibold tracking-tight text-[color:var(--text)] md:text-xl">
            <img
              src="/brand/pragvance-mark.webp"
              alt=""
              width={209}
              height={160}
              decoding="async"
              className="h-8 w-auto shrink-0"
              style={{ height: 32, width: "auto" }}
            />
            {SITE.name}
          </p>
          <p className="mt-3 text-base font-semibold text-[color:var(--gold-bright)] md:text-lg">
            {SITE.tagline}
          </p>
          <h1
            id="ai-agents-hero-heading"
            className="mt-3 text-[1.55rem] font-semibold leading-tight tracking-tight text-[color:var(--text)] sm:text-4xl md:text-[2.55rem] md:leading-[1.12]"
          >
            <span className="block">Buying traditional software</span>
            <span className="block">will soon be obsolete.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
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
              <IsolatedYouTubeEmbed
                videoId="DpK7YjT7sKg"
                title={STARSHIP_TITLE}
                vid="vid_starship-s43"
                aspect="short"
                className="mx-auto w-full max-w-[240px]"
              />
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
              Tesla Optimus
            </h2>
            <div className="mt-3">
              <IsolatedYouTubeEmbed
                videoId="rpWQbBYpaUw"
                title={OPTIMUS_TITLE}
                vid="vid_optimus-techcrunch"
                aspect="short"
                className="mx-auto w-full max-w-[240px]"
              />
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

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-12 md:grid-cols-2 md:items-start md:gap-8">
          <div className="min-w-0" aria-labelledby="optimus-caption">
            <p className={showcaseEyebrow}>Tesla Optimus</p>
            <IsolatedYouTubeEmbed
              videoId="DrNcXgoFv20"
              title={OPTIMUS_NAV_TITLE}
              vid="vid_optimus-navigating"
              aspect="wide"
              className="w-full"
            />
            <h2 id="optimus-caption" className={showcaseCaption}>
              They&apos;re not coming, they&apos;re here.
            </h2>
            <p className={showcaseNote}>
              Video: Tesla (@tesla, Oct 2024) · Published footage cited for editorial context, not an
              endorsement of Pragvance.
            </p>
          </div>
          <div className="min-w-0" aria-labelledby="cybercab-caption">
            <p className={showcaseEyebrow}>Tesla Cybercab</p>
            <IsolatedYouTubeEmbed
              videoId="lTxcMigtYYk"
              title={CYBERCAB_TITLE}
              vid="vid_cybercab-picks-me-up"
              aspect="short"
              letterbox
              className="w-full"
            />
            <h2 id="cybercab-caption" className={showcaseCaption}>
              Which side is the driver&apos;s side?
            </h2>
            <p className={showcaseNote}>
              Video: Tesla Flex · Embedded via YouTube for editorial context, not an endorsement of
              Pragvance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
