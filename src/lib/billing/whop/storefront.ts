/**
 * Public Whop destinations for pragvance.ai. Plan ids are not secrets.
 * Multi-plan products open the Whop product page so the buyer can pick a plan.
 */

export const WHOP_STORE = "https://whop.com/pragvance-ai";

export const WHOP_CHECKOUT = {
  aiWorkforce: `${WHOP_STORE}/ai-workforce-28/`,
  aiWorkforceFounders: "https://whop.com/checkout/ch_W1lzuGEJwBQEynU/",
  aiWorkforceStandard: "https://whop.com/checkout/ch_EpSj9uLOWPB4zXP/",
  minutesintel: `${WHOP_STORE}/minutesintel/`,
  showpiece: "https://whop.com/checkout/plan_xAdhI5BLVn9ur",
  intellectualCapital: `${WHOP_STORE}/ai-intellectual-capital/`,
  intellectualCapitalSingle: "https://whop.com/checkout/plan_bGvxQ3JRpyj9b",
  intellectualCapitalBundle: "https://whop.com/checkout/plan_MdTeyAXMDYiSN",
  appNSaasBuilder: `${WHOP_STORE}/app-n-saas-builder/`,
  spinUpLaunch: "https://whop.com/checkout/plan_hCopM8aDBf6Ae",
  voicetalk: `${WHOP_STORE}/voicetalk/`,
  idClare: `${WHOP_STORE}/id-clare/`,
  agentKit: "https://whop.com/checkout/plan_OewEh9bK2kolh",
  agentSetupCall: "https://whop.com/checkout/plan_GulNVKf5Z9evq",
  myBriefing: "https://whop.com/checkout/plan_JyVsDuRN6tMMs",
} as const;
