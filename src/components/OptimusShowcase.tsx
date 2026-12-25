const OPTIMUS_EMBED = "https://www.youtube.com/embed/DrNcXgoFv20";
const OPTIMUS_TITLE = "Optimus Navigating Around | Tesla";

export default function OptimusShowcase() {
  return (
    <section
      className="border-b border-[color:var(--line)] bg-[color:var(--bg-void)]"
      aria-labelledby="optimus-caption"
    >
      <div className="section-pad mx-auto max-w-6xl py-10 md:py-14">
        <div className="relative mx-auto aspect-video w-full max-w-3xl overflow-hidden rounded-xl border border-[color:var(--line)] bg-black shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={OPTIMUS_EMBED}
            title={OPTIMUS_TITLE}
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
          className="mx-auto mt-6 max-w-3xl text-center text-2xl font-semibold leading-tight tracking-tight text-[color:var(--text)] md:text-4xl"
        >
          They&apos;re not coming, they&apos;re here.
        </h2>
        <p className="mx-auto mt-3 max-w-3xl text-center text-xs leading-relaxed text-[color:var(--text-muted)] md:text-sm">
          Video: Tesla (@tesla, Oct 2024) · Published footage cited for editorial context, not an
          endorsement of Pragvance.
        </p>
      </div>
    </section>
  );
}
