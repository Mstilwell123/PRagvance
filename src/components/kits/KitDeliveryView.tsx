import AgentPortrait from "@/components/agents/AgentPortrait";
import SetupCallCheckoutCta from "@/components/agents/SetupCallCheckoutCta";
import CopyPromptButton from "@/components/kits/CopyPromptButton";
import { KIT_PRICE, SETUP_CALL_PRICE } from "@/lib/agents-a-la-carte";
import { resolveKitDelivery } from "@/lib/agents/kit-delivery";
import type { KitOrder } from "@/lib/checkout/kit-orders.server";

const installBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]";

export default function KitDeliveryView({ order }: { order: KitOrder }) {
  const kits = order.agentSlugs
    .map((slug) => resolveKitDelivery(slug))
    .filter((kit): kit is NonNullable<typeof kit> => kit != null);

  return (
    <section className="section-pad mx-auto max-w-3xl py-16 md:py-24">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">Private access</p>
      <h1 className="mt-3 text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
        {kits.length === 1 ? "Your agent kit is ready" : "Your agent kits are ready"}
      </h1>
      <div className="panel mt-8 space-y-3 p-6">
        <p className="text-[color:var(--text-muted)]">
          Order confirmed
          {order.buyerName ? (
            <>
              {" "}
              for <span className="text-[color:var(--text)]">{order.buyerName}</span>
            </>
          ) : null}
          . This page shows only the kit{kits.length === 1 ? "" : "s"} you purchased.
        </p>
        <p className="text-sm text-[color:var(--text-muted)]">
          Bookmark this private link. Anyone with the URL can open these install instructions, so keep it to yourself.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        {kits.length === 0 ? (
          <div className="panel p-6">
            <p className="text-[color:var(--text-muted)]">
              This order is paid, but the purchased kits could not be matched. Email support@pragvance.ai and we will
              finish delivery.
            </p>
          </div>
        ) : null}
        {kits.map((kit) => (
          <article key={kit.agent.slug} className="panel space-y-5 p-6">
            <div className="flex items-start gap-4">
              <AgentPortrait slug={kit.agent.slug} title={kit.agent.title} size="card" photo={kit.agent.photo} />
              <div className="min-w-0">
                <h2 className="text-2xl font-semibold text-[color:var(--text)]">{kit.agent.title}</h2>
                <p className="mt-1 text-sm text-[color:var(--text-muted)]">{kit.agent.summary}</p>
              </div>
            </div>

            {kit.ready && kit.templateShareUrl ? (
              <a href={kit.templateShareUrl} target="_blank" rel="noopener noreferrer" className={installBtn}>
                Install in Grok Bot
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <div className="space-y-2">
                <p className="inline-flex rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--gold-bright)]">
                  Template link finalizing
                </p>
                <p className="text-sm text-[color:var(--text-muted)]">
                  The one-click Grok Bot template link for {kit.agent.title} is being finalized. Use the setup steps
                  below, then paste the first-run prompt. This page will show Install in Grok Bot as soon as the link is
                  ready. Bookmark it and check back.
                </p>
              </div>
            )}

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">
                Setup steps
              </h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[color:var(--text-muted)]">
                {kit.setupSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">
                First-run prompt
              </h3>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[color:var(--line)] bg-[color:var(--bg-elevated)] p-4 text-sm leading-relaxed text-[color:var(--text)]">
                {kit.firstRunPrompt}
              </pre>
              <CopyPromptButton prompt={kit.firstRunPrompt} />
            </div>
          </article>
        ))}
      </div>

      <div className="panel mt-10 space-y-4 p-6">
        <h2 className="text-xl font-semibold text-[color:var(--text)]">Your $99 credit and live setup</h2>
        <p className="text-sm leading-relaxed text-[color:var(--text-muted)]">{KIT_PRICE.credit}</p>
        <p className="text-sm leading-relaxed text-[color:var(--text-muted)]">{SETUP_CALL_PRICE.note}</p>
        <SetupCallCheckoutCta
          agentSlug={kits[0]?.agent.slug}
          agentName={kits[0]?.agent.title}
        />
      </div>
    </section>
  );
}
