import Link from "next/link";
import KitCtaPlaceholder from "@/components/agents/KitCtaPlaceholder";
import { PRICING } from "@/lib/pricing";
import {
  DFY_NAME,
  KIT_PRICE,
  SETUP_CALL_PRICE,
  SKOOL_NAME,
  SKOOL_PRICE,
  TIERS,
  tierLine,
  type Agent,
} from "@/lib/agents-a-la-carte";

const btnGold =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]";

/**
 * Three rungs, always in this order: $99 kit, Skool membership, Done-for-You.
 * With an agent, each rung opens with the agent's tier wording; prices and
 * terms stay identical on every page.
 */
export default function OfferLadder({
  agent,
  kitCheckout = "placeholder",
  kitNote = true,
  kitLabel,
  setupNote,
}: {
  agent?: Agent;
  /** "closed" replaces the kit button with a plain sentence. Other pages keep the placeholder. */
  kitCheckout?: "placeholder" | "closed";
  /** Hub hides the placeholder note. Detail pages keep it. */
  kitNote?: boolean;
  /** Hub uses a label with no checkout wording. Detail pages keep the default. */
  kitLabel?: string;
  /** Hub can drop the checkout sentence. Detail pages keep the shared note. */
  setupNote?: string;
}) {
  const tier = agent ? TIERS[agent.tier] : undefined;
  const resolvedSetupNote = setupNote ?? SETUP_CALL_PRICE.note;
  const lead = (template: string | undefined) =>
    tier && agent && template ? (
      <p className="mt-2 text-sm font-semibold leading-relaxed text-[color:var(--text)]">
        {tierLine(template, agent.title)}
      </p>
    ) : null;

  return (
    <aside aria-labelledby="offer-ladder-heading">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
        Your path from one kit to a full AI department
      </p>
      <h2 id="offer-ladder-heading" className="mt-3 text-2xl font-semibold text-[color:var(--text)] md:text-4xl">
        {agent ? `Start with the ${agent.title} kit. Step up when you want more help.` : "Start with a kit. Step up when you want more help."}
      </h2>
      <p className="mt-4 max-w-3xl text-[color:var(--text-muted)]">
        Three steps, in order. The kit credit can be used once, within 30 days, on AI Workforce or on
        Done-for-You. It is not cash and cannot be used on both.
      </p>
      <ol className="mt-8 grid list-none gap-5 p-0 md:grid-cols-3">
        <li className="panel flex flex-col p-6" aria-labelledby="ladder-kit">
          <p className="text-2xl font-semibold text-[color:var(--gold)]">1</p>
          <h3 id="ladder-kit" className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            {KIT_PRICE.amount} one-time kit
          </h3>
          {lead(tier?.kit)}
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
            Installed on your own Grok Bot account. {KIT_PRICE.credit}
          </p>
          <div className="mt-auto pt-6">
            {kitCheckout === "closed" ? (
              <p className="text-sm leading-relaxed text-[color:var(--text-muted)]">Checkout isn&apos;t open yet.</p>
            ) : (
              <KitCtaPlaceholder note={kitNote} label={kitLabel} />
            )}
          </div>
        </li>
        <li className="panel flex flex-col p-6" aria-labelledby="ladder-workforce">
          <p className="text-2xl font-semibold text-[color:var(--gold)]">2</p>
          <h3 id="ladder-workforce" className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            {SKOOL_NAME} on Whop, {SKOOL_PRICE.short}
          </h3>
          {lead(tier?.skool)}
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
            Membership is {SKOOL_PRICE.short}, with weekly live training to build a Grok Bot agent team
            for your business. Use the kit credit toward your first month if you join within 30 days.
            Classroom and community stay with AI Workforce on Whop.
          </p>
          <div className="mt-auto pt-6">
            <a href={SKOOL_PRICE.href} target="_blank" rel="noopener noreferrer" className={btnGold}>
              Join {SKOOL_NAME} on Whop
            </a>
          </div>
        </li>
        <li className="panel flex flex-col p-6" aria-labelledby="ladder-dfy">
          <p className="text-2xl font-semibold text-[color:var(--gold)]">3</p>
          <h3 id="ladder-dfy" className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            {DFY_NAME}
          </h3>
          {lead(tier?.dfy)}
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
            As listed on the Done-for-You page: {PRICING.doneForYou.setup}{" "}
            {PRICING.doneForYou.setupBasis}, plus {PRICING.doneForYou.support}
            {PRICING.doneForYou.supportBasis}. The kit credit can apply toward this offer if you use it
            within 30 days.
          </p>
          <div className="mt-auto pt-6">
            <Link href="/done-for-you" className={btnGold}>
              See Done-for-You
            </Link>
          </div>
        </li>
      </ol>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[color:var(--text-muted)]">
        <span className="font-semibold text-[color:var(--text)]">
          Optional live setup call, {SETUP_CALL_PRICE.range}.
        </span>
        {resolvedSetupNote ? <> {resolvedSetupNote}</> : null}
      </p>
    </aside>
  );
}
