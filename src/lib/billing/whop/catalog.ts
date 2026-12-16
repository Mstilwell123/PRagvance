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
  | "gift_starter"
  | "gift_headstart_installment"
  | "gift_builder_installment"
  | "training_visit"
  | "hourly_consult";

export const WHOP_PLAN_KEYS: readonly WhopPlanKey[] = [
  "consulting_1hr",
  "done_for_you_deposit",
  "done_for_you_balance",
  "done_for_you_support",
  "gift_starter",
  "gift_headstart_installment",
  "gift_builder_installment",
  "training_visit",
  "hourly_consult",
];

/** Null means that environment has no sellable plan yet (production Builder installment). */
export const WHOP_PLANS: Record<WhopEnvironment, Record<WhopPlanKey, string | null>> = {
  sandbox: {
    consulting_1hr: "plan_fVREIRdvFE1hX",
    done_for_you_deposit: "plan_DHhnhm6iF6l65",
    done_for_you_balance: "plan_0btYYa9qYefL2",
    done_for_you_support: "plan_MnbX4C3bV651s",
    gift_starter: "plan_CdfZt4CLY8gtG",
    gift_headstart_installment: "plan_mrv35s2gJ9yBf",
    gift_builder_installment: "plan_QQPbLnWi9xOyY",
    training_visit: "plan_lnq9R8zU4WLcX",
    hourly_consult: "plan_x6MpCy6eOh94M",
  },
  production: {
    consulting_1hr: "plan_cWm0WWXyrpo1P",
    done_for_you_deposit: "plan_kDY5YPWiK1gkl",
    done_for_you_balance: "plan_PzmBCI4mk4BNf",
    done_for_you_support: "plan_HvejWvOkY81ry",
    gift_starter: "plan_IDtO3Dk8VZuBJ",
    gift_headstart_installment: "plan_xo76pYINK02gl",
    gift_builder_installment: null,
    training_visit: "plan_MsDQNaE9IvYpK",
    hourly_consult: "plan_z4lImGWSS3UOy",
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
