/**
 * Whop catalog for pragvance.ai. Plan ids are public checkout ids from the
 * sandbox and production manifests. API keys and the webhook secret stay in env.
 */

export const WHOP_API_VERSION_DATE = "2026-12-09-3";

export const WHOP_APP = "pragvance";

export type WhopEnvironment = "sandbox" | "production";

export type WhopPlanKey =
  | "consulting_1hr"
  | "done_for_you_deposit"
  | "done_for_you_balance"
  | "done_for_you_support"
  | "done_for_you_setup"
  | "gift_starter"
  | "gift_headstart_installment"
  | "gift_builder_installment"
  | "training_visit"
  | "hourly_consult"
  | "agent_kit"
  | "agent_setup_call"
  | "my_briefing";

export const WHOP_PLAN_KEYS: readonly WhopPlanKey[] = [
  "consulting_1hr",
  "done_for_you_deposit",
  "done_for_you_balance",
  "done_for_you_support",
  "done_for_you_setup",
  "gift_starter",
  "gift_headstart_installment",
  "gift_builder_installment",
  "training_visit",
  "hourly_consult",
  "agent_kit",
  "agent_setup_call",
  "my_briefing",
];

/** Null means that environment has no sellable plan yet. */
export const WHOP_PLANS: Record<WhopEnvironment, Record<WhopPlanKey, string | null>> = {
  sandbox: {
    consulting_1hr: "plan_fVREIRdvFE1hX",
    done_for_you_deposit: "plan_DHhnhm6iF6l65",
    done_for_you_balance: "plan_0btYYa9qYefL2",
    done_for_you_support: "plan_MnbX4C3bV651s",
    done_for_you_setup: null,
    gift_starter: "plan_CdfZt4CLY8gtG",
    gift_headstart_installment: "plan_mrv35s2gJ9yBf",
    gift_builder_installment: "plan_QQPbLnWi9xOyY",
    training_visit: "plan_lnq9R8zU4WLcX",
    hourly_consult: "plan_x6MpCy6eOh94M",
    agent_kit: null,
    agent_setup_call: null,
    my_briefing: null,
  },
  production: {
    consulting_1hr: "plan_cWm0WWXyrpo1P",
    done_for_you_deposit: "plan_kDY5YPWiK1gkl",
    done_for_you_balance: "plan_PzmBCI4mk4BNf",
    done_for_you_support: "plan_HvejWvOkY81ry",
    // Done-for-You Setup split-pay, 2 × $2,499, on prod_Zx9kxPOrhojMZ.
    done_for_you_setup: "plan_g2rTWSgmaRAHB",
    gift_starter: "plan_IDtO3Dk8VZuBJ",
    // Gift Head Start, 3 × $1,000, on prod_hTHgiMCE7HVw2.
    gift_headstart_installment: "plan_xo76pYINK02gl",
    // Gift Builder, 3 × $1,700, on prod_hTHgiMCE7HVw2.
    gift_builder_installment: "plan_lvfAF0HUq7sKE",
    training_visit: "plan_MsDQNaE9IvYpK",
    hourly_consult: "plan_z4lImGWSS3UOy",
    // Agents à la Carte Agent Kit, $99 one-time, on prod_KYagnW8WeBs0W.
    agent_kit: "plan_OewEh9bK2kolh",
    // Agents à la Carte Live Setup Call, $199 one-time, on prod_KYagnW8WeBs0W.
    agent_setup_call: "plan_GulNVKf5Z9evq",
    // My Briefing monthly, $30/mo, on prod_lUVZ62NLvxbqG.
    my_briefing: "plan_JyVsDuRN6tMMs",
  },
};

export function whopApiBase(environment: WhopEnvironment): string {
  return environment === "sandbox" ? "https://sandbox-api.whop.com/api/v1" : "https://api.whop.com/api/v1";
}

export function readWhopEnvironment(env: NodeJS.ProcessEnv = process.env): WhopEnvironment | null {
  const value = env.WHOP_ENVIRONMENT?.trim().toLowerCase();
  if (value === "sandbox" || value === "production") return value;
  return null;
}

export function isWhopPlanKey(value: unknown): value is WhopPlanKey {
  return typeof value === "string" && (WHOP_PLAN_KEYS as readonly string[]).includes(value);
}
