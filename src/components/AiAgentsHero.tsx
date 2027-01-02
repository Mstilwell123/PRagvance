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
  "mx-auto mt-3 max-w-md text-center text-xs leading-relaxed text-[color:var(--home-muted)] md:text-sm";
const showcaseEyebrow =
  "mb-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--home-gold)]";

export default function AiAgentsHero() {
  return (
    <section
      className="relative overflow-x-clip border-b border-[color:var(--home-line)] bg-[color:var(--home-void)]"
      aria-labelledby="ai-agents-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[color:var(--home-gold)]"
        aria-hidden="true"
      />
      <div className="section-pad relative mx-auto max-w-7xl pb-12 pt-8 md:pb-16 md:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="sr-only">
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
          <p className="text-balance text-[0.95rem] font-semibold leading-snug text-[color:var(--home-gold)] min-[390px]:text-base md:text-lg">
            {SITE.tagline}
          </p>
          <h1
            id="ai-agents-hero-heading"
            className="mt-4 text-balance text-[1.45rem] font-semibold leading-[1.15] tracking-tight text-[color:var(--home-ink)] [hyphens:none] [overflow-wrap:normal] [word-break:normal] min-[390px]:text-[1.6rem] sm:text-4xl md:text-[2.85rem] md:leading-[1.08]"
          >
            AI agents that take repetitive work off your small business
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[color:var(--home-muted)] md:text-lg">
            Pragvance is an Oregon-based company that helps small businesses across the United States
            build teams of AI agents with Grok Bot. Start with weekly live training in AI Workforce,
            from $50 a month, or choose Done-for-You, where we map your processes and set up a team of
            up to five agents for you.
          </p>
          <CtaButtons className="mt-7 justify-center" />
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[minmax(240px,280px)_minmax(0,1fr)_minmax(240px,280px)] lg:items-start lg:gap-6">
          <div className="order-2 min-w-0 lg:order-1">
            <h2
              id="starship-heading"
              className="home-kicker text-center"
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
              <p className="mx-auto mt-4 max-w-[260px] text-center text-sm leading-relaxed text-[color:var(--home-ink)] md:text-[15px]">
                {STARSHIP_STATEMENT}
              </p>
            </div>
          </div>

          <aside
            className="home-card order-1 min-w-0 p-5 md:p-6 lg:order-2"
            aria-labelledby="industry-perspective-heading"
          >
            <p
              id="industry-perspective-heading"
              className="home-kicker text-center"
            >
              Industry Perspective
            </p>

            <div className="mt-4 space-y-4">
              {INDUSTRY_QUOTES.map((item) => (
                <blockquote
                  key={item.sourceHref}
                  className="border-l-2 border-[color:var(--home-gold)] pl-3.5"
                >
                  <p className="text-sm leading-relaxed text-[color:var(--home-ink)] md:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-1.5 text-xs leading-relaxed text-[color:var(--home-muted)]">
                    — {item.attribution} ·{" "}
                    <a
                      href={item.sourceHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center py-3 -my-3 font-medium text-[color:var(--electric-bright)] underline-offset-2 hover:underline"
                    >
                      Source: {item.sourceLabel}
                    </a>
                  </footer>
                </blockquote>
              ))}
            </div>

            <figure className="mt-5 flex items-center gap-3 border-t border-[color:var(--home-line)] pt-4">
              <div className="relative h-[88px] w-[72px] shrink-0 overflow-hidden rounded-lg border border-[color:var(--home-line)] bg-[color:var(--home-navy)]">
                <Image
                  src={MUSK_PORTRAIT.src}
                  alt={MUSK_PORTRAIT.alt}
                  fill
                  sizes="72px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="min-w-0">
                <p className="text-xs leading-relaxed text-[color:var(--home-muted)]">
                  Editorial citation for industry context. These remarks are not an endorsement of
                  Pragvance.
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-[color:var(--home-muted)]">
                  Photo: The Royal Society / Duncan Hull,{" "}
                  <a
                    href={MUSK_PORTRAIT.commonsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center py-3 -my-3 text-[color:var(--electric-bright)] underline-offset-2 hover:underline"
                  >
                    Wikimedia Commons
                  </a>{" "}
                  <span className="whitespace-nowrap">
                    (
                    <a
                      href={MUSK_PORTRAIT.licenseHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center py-3 -my-3 text-[color:var(--electric-bright)] underline-offset-2 hover:underline"
                    >
                      CC BY-SA 4.0
                    </a>
                    )
                  </span>
                </p>
              </figcaption>
            </figure>
          </aside>

          <div className="order-3 min-w-0">
            <h2
              id="optimus-heading"
              className="home-kicker text-center"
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
                <p className="text-base font-bold leading-snug tracking-tight text-[color:var(--home-ink)] md:text-lg">
                  &ldquo;Whatever you can think of, it will do.&rdquo;
                </p>
                <footer className="mt-2 text-[11px] leading-relaxed text-[color:var(--home-muted)]">
                  — Elon Musk, We, Robot Event (Oct 10, 2024) · Video: TechCrunch (@TechCrunch)
                </footer>
              </blockquote>
              <p className="mx-auto mt-2 max-w-[260px] text-center text-[11px] leading-relaxed text-[color:var(--home-muted)]">
                Embedded via YouTube for editorial context, not an endorsement of Pragvance.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-2 md:items-start md:gap-8">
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
