import { Resend } from "resend";
import { agentBySlug, KIT_PRICE, SETUP_CALL_PRICE } from "../agents-a-la-carte";
import { safeLogDetail } from "./paid";
import { markKitEmailSent, type KitOrder } from "./kit-orders.server";

export type KitNotifyResult = "sent" | "logged" | "duplicate";

export type KitEmailMessage = {
  to: string;
  subject: string;
  text: string;
};

function kitTitles(order: KitOrder): string[] {
  return order.agentSlugs.map((slug) => agentBySlug(slug)?.title ?? slug);
}

export function kitDeliverySubject(count: number): string {
  return `Your Pragvance Agent Kit${count > 1 ? "s are" : " is"} ready`;
}

export function kitDeliveryText(order: KitOrder, siteUrl: string): string {
  const titles = kitTitles(order);
  const accessUrl = `${siteUrl.replace(/\/$/, "")}/access/kits/${order.accessToken}`;
  const lines = [
    order.buyerName ? `Hi ${order.buyerName},` : "Hi,",
    "",
    titles.length === 1
      ? `Your ${titles[0]} kit is ready.`
      : `Your ${titles.length} agent kits are ready:`,
  ];
  if (titles.length !== 1) {
    for (const title of titles) lines.push(`- ${title}`);
  }
  lines.push(
    "",
    "Open your private access page (bookmark this link):",
    accessUrl,
    "",
    "Quick start:",
    "1. Install the Grok Bot desktop app and sign in.",
    "2. Open each kit on your private page and use Install in Grok Bot when the template link is ready.",
    "3. Paste the first-run prompt on that page and approve any action cards before the bot continues.",
    "",
    KIT_PRICE.credit,
    SETUP_CALL_PRICE.note,
    "",
    "If the private link does not open, reply to this email or write to support@pragvance.ai.",
  );
  return lines.join("\n");
}

/**
 * Emails the buyer their permanent kit access link. Reuses the same Resend
 * transport and from-address fallbacks as gift fulfillment mail.
 * Missing RESEND_API_KEY logs a redacted line and does not throw.
 */
export async function notifyKitFulfillment(
  order: KitOrder,
  siteUrl: string,
  env: NodeJS.ProcessEnv = process.env,
  transport?: (message: KitEmailMessage) => Promise<void>,
): Promise<KitNotifyResult> {
  if (order.status !== "paid") return "logged";
  if (order.emailSentAt) return "duplicate";

  const to = order.buyerEmail?.trim() ?? "";
  if (!to) {
    console.info(`[kit] fulfillment recorded session=${order.sessionId} (no buyer email)`);
    return "logged";
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey && !transport) {
    console.info(`[kit] fulfillment recorded session=${order.sessionId} kits=${order.agentSlugs.length} (no mailer configured)`);
    await markKitEmailSent(order.sessionId);
    return "logged";
  }

  const subject = kitDeliverySubject(order.agentSlugs.length);
  const text = kitDeliveryText(order, siteUrl);
  const from =
    env.GIFT_FROM_EMAIL?.trim() || env.ASSESSMENT_FROM_EMAIL?.trim() || "Pragvance Education <onboarding@resend.dev>";
  try {
    if (transport) {
      await transport({ to, subject, text });
    } else {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({ from, to, subject, text });
      if (error) throw new Error(error.message || "resend error");
    }
    await markKitEmailSent(order.sessionId);
    return "sent";
  } catch (err) {
    console.error("[kit] notify failed", safeLogDetail(err));
    throw err;
  }
}
