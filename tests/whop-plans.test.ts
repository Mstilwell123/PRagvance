import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { WHOP_API_VERSION_DATE, WHOP_PLAN_KEYS, WHOP_PLANS, whopApiBase } from "../src/lib/billing/whop/catalog.ts";
import { giftPlanKey, planIdFor, planKeyForPlanId } from "../src/lib/billing/whop/plans.ts";
import { checkoutProvider } from "../src/lib/billing/provider.ts";

test("plan ids follow the environment and are not secrets", () => {
  assert.equal(WHOP_API_VERSION_DATE, "2026-12-09-3");
  assert.equal(whopApiBase("sandbox"), "https://sandbox-api.whop.com/api/v1");
  assert.equal(whopApiBase("production"), "https://api.whop.com/api/v1");

  assert.equal(planIdFor("sandbox", "consulting_1hr"), "plan_fVREIRdvFE1hX");
  assert.equal(planIdFor("production", "consulting_1hr"), "plan_cWm0WWXyrpo1P");
  assert.equal(planIdFor("sandbox", "done_for_you_deposit"), "plan_DHhnhm6iF6l65");
  assert.equal(planIdFor("production", "done_for_you_deposit"), "plan_kDY5YPWiK1gkl");
  assert.equal(planIdFor("sandbox", "done_for_you_balance"), "plan_0btYYa9qYefL2");
  assert.equal(planIdFor("production", "done_for_you_balance"), "plan_PzmBCI4mk4BNf");
  assert.equal(planIdFor("sandbox", "done_for_you_support"), "plan_MnbX4C3bV651s");
  assert.equal(planIdFor("production", "done_for_you_support"), "plan_HvejWvOkY81ry");
  assert.equal(planIdFor("sandbox", "gift_starter"), "plan_CdfZt4CLY8gtG");
  assert.equal(planIdFor("production", "gift_starter"), "plan_IDtO3Dk8VZuBJ");
  assert.equal(planIdFor("sandbox", "gift_headstart_installment"), "plan_mrv35s2gJ9yBf");
  assert.equal(planIdFor("production", "gift_headstart_installment"), "plan_xo76pYINK02gl");
  assert.equal(planIdFor("sandbox", "gift_builder_installment"), "plan_QQPbLnWi9xOyY");
  assert.equal(planIdFor("production", "gift_builder_installment"), "plan_lvfAF0HUq7sKE");
  assert.equal(planIdFor("sandbox", "done_for_you_setup"), null);
  assert.equal(planIdFor("production", "done_for_you_setup"), "plan_g2rTWSgmaRAHB");
  assert.equal(planIdFor("sandbox", "training_visit"), "plan_lnq9R8zU4WLcX");
  assert.equal(planIdFor("production", "training_visit"), "plan_MsDQNaE9IvYpK");
  assert.equal(planIdFor("sandbox", "hourly_consult"), "plan_x6MpCy6eOh94M");
  assert.equal(planIdFor("production", "hourly_consult"), "plan_z4lImGWSS3UOy");
  assert.equal(planIdFor("sandbox", "agent_kit"), null);
  assert.equal(planIdFor("production", "agent_kit"), "plan_OewEh9bK2kolh");
  assert.equal(planIdFor("sandbox", "agent_setup_call"), null);
  assert.equal(planIdFor("production", "agent_setup_call"), "plan_GulNVKf5Z9evq");
  assert.equal(planIdFor("sandbox", "my_briefing"), null);
  assert.equal(planIdFor("production", "my_briefing"), "plan_JyVsDuRN6tMMs");

  for (const environment of ["sandbox", "production"] as const) {
    for (const key of WHOP_PLAN_KEYS) {
      const id = WHOP_PLANS[environment][key];
      if (id === null) continue;
      assert.match(id, /^plan_[A-Za-z0-9]+$/);
      assert.equal(id.includes("sk_"), false);
      assert.equal(id.startsWith("ws_"), false);
    }
  }

  assert.equal(planKeyForPlanId("plan_fVREIRdvFE1hX"), "consulting_1hr");
  assert.equal(planKeyForPlanId("plan_cWm0WWXyrpo1P"), "consulting_1hr");
  assert.equal(planKeyForPlanId("plan_IDtO3Dk8VZuBJ"), "gift_starter");
  assert.equal(planKeyForPlanId("plan_xo76pYINK02gl"), "gift_headstart_installment");
  assert.equal(planKeyForPlanId("plan_lvfAF0HUq7sKE"), "gift_builder_installment");
  assert.equal(planKeyForPlanId("plan_g2rTWSgmaRAHB"), "done_for_you_setup");
  assert.equal(planKeyForPlanId("plan_OewEh9bK2kolh"), "agent_kit");
  assert.equal(planKeyForPlanId("plan_GulNVKf5Z9evq"), "agent_setup_call");
  assert.equal(planKeyForPlanId("plan_JyVsDuRN6tMMs"), "my_briefing");
  assert.equal(planKeyForPlanId("plan_missing"), null);
  assert.equal(giftPlanKey("starter", "full"), "gift_starter");
  assert.equal(giftPlanKey("headstart", "installment"), "gift_headstart_installment");
  assert.equal(giftPlanKey("builder", "installment"), "gift_builder_installment");
  assert.equal(giftPlanKey("headstart", "full"), null);
  assert.equal(giftPlanKey("starter", "installment"), null);
});

test("checkout provider defaults to whop only when Whop env is set", () => {
  assert.equal(checkoutProvider({} as NodeJS.ProcessEnv), "stripe");
  const whop = {
    WHOP_API_KEY: "whop_test_key",
    WHOP_ACCOUNT_ID: "biz_test",
    WHOP_ENVIRONMENT: "sandbox",
  } as NodeJS.ProcessEnv;
  assert.equal(checkoutProvider(whop), "whop");
  assert.equal(checkoutProvider({ ...whop, CHECKOUT_PROVIDER: "stripe" }), "stripe");
  assert.equal(checkoutProvider({ CHECKOUT_PROVIDER: "whop" } as NodeJS.ProcessEnv), "whop");
  assert.equal(checkoutProvider({ ...whop, CHECKOUT_PROVIDER: "nope" }), "whop");
  assert.equal(checkoutProvider({ WHOP_API_KEY: "whop_test_key" } as NodeJS.ProcessEnv), "stripe");
  assert.equal(
    checkoutProvider({
      Whop_API_KEY: "whop_mixed_key",
      WHOP_ACCOUNT_ID: "biz_test",
      WHOP_ENVIRONMENT: "production",
    } as NodeJS.ProcessEnv),
    "whop",
  );
});

test("stripe checkout and webhook routes stay in place", () => {
  const checkout = readFileSync(join(process.cwd(), "src/app/api/checkout/route.ts"), "utf8");
  const stripeHook = readFileSync(join(process.cwd(), "src/app/api/webhooks/stripe/route.ts"), "utf8");
  const alias = readFileSync(join(process.cwd(), "src/app/api/webhook/stripe/route.ts"), "utf8");
  assert.match(checkout, /handleCheckout/);
  assert.match(checkout, /getStripe/);
  assert.match(checkout, /handleWhopCheckout/);
  assert.match(checkout, /agent_kit/);
  assert.match(checkout, /agent_setup_call/);
  assert.match(checkout, /my_briefing/);
  assert.match(stripeHook, /handleWebhook/);
  assert.match(alias, /webhooks\/stripe/);
});
