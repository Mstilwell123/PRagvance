import Link from "next/link";
import KitCtaPlaceholder from "@/components/agents/KitCtaPlaceholder";
import { PRICING } from "@/lib/pricing";
import { SETUP_CALL_PRICE, SKOOL_PRICE } from "@/lib/agents-a-la-carte";

const btnGold =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]";

export default function OfferLadder() {
  return (
    <aside aria-labelledby="offer-ladder-heading">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
        Offer ladder
      </p>
      <h2 id="offer-ladder-heading" className="mt-3 text-2xl font-semibold text-[color:var(--text)] md:text-4xl">
        Start with a kit. Step up when you want more help.
      </h2>
      <p className="mt-4 max-w-3xl text-[color:var(--text-muted)]">
        Three rungs, in order. The kit credit can be used once, within 30 days, on Skool or on
        Done-for-You. It is not cash and cannot be used on both.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <article className="panel p-6" aria-labelledby="ladder-kit">
          <p className="text-2xl font-semibold text-[color:var(--gold)]">1</p>
          <h3 id="ladder-kit" className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            $99 one-time kit
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
            The $99 is a one-time kit price. It also becomes a 30-day credit you can apply once, toward
            AI Workforce on Skool or toward Done-for-You.
          </p>
          <div className="mt-6">
            <KitCtaPlaceholder />
          </div>
        </article>
        <article className="panel p-6" aria-labelledby="ladder-skool">
          <p className="text-2xl font-semibold text-[color:var(--gold)]">2</p>
          <h3 id="ladder-skool" className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            AI Workforce on Skool
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
            Membership is {SKOOL_PRICE.short}. Use the kit credit toward your first month if you upgrade
            within 30 days. Classroom and community stay on Skool.
          </p>
          <a
            href={SKOOL_PRICE.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnGold} mt-6`}
          >
            AI Workforce on Skool — {SKOOL_PRICE.short}
          </a>
        </article>
        <article className="panel p-6" aria-labelledby="ladder-dfy">
          <p className="text-2xl font-semibold text-[color:var(--gold)]">3</p>
          <h3 id="ladder-dfy" className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            Done-for-You
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
            We build the setup for you. As listed on the Done-for-You page: {PRICING.doneForYou.setup}{" "}
            {PRICING.doneForYou.setupBasis}, plus {PRICING.doneForYou.support}
            {PRICING.doneForYou.supportBasis}. The kit credit can apply toward this offer if you use it
            within 30 days.
          </p>
          <Link href="/done-for-you" className={`${btnGold} mt-6`}>
            See Done-for-You
          </Link>
          <p className="mt-6 text-sm leading-relaxed text-[color:var(--text-muted)]">
            <span className="font-semibold text-[color:var(--text)]">
              Optional setup call, {SETUP_CALL_PRICE.range}.
            </span>{" "}
            {SETUP_CALL_PRICE.note}
          </p>
        </article>
      </div>
    </aside>
  );
}
