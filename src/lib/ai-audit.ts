/** Copy and structured data for the public AI Audit page. */

export const AI_AUDIT_PATH = "/ai-audit";
export const AI_AUDIT_CANONICAL = "https://www.pragvance.ai/ai-audit";
export const AI_AUDIT_TITLE = "AI Visibility and Foundation Audit";
export const AI_AUDIT_NAV_LABEL = "AI Audit";

export const AI_AUDIT_DESCRIPTION =
  "Free AI Visibility and Foundation Audit for B2B companies. See whether ChatGPT, Google AI Overviews, and Perplexity name your business for its main service, plus a foundation check of Google Business Profile, reviews, listings, and service pages. AEO notes are in the page fine print. No ranking guarantees.";

export const AI_AUDIT_FAQ = [
  {
    q: "What does the AI Visibility and Foundation Audit check?",
    a: "It checks whether ChatGPT, Google AI Overviews, and Perplexity name your business for its main service in your city. It also checks the foundation those answers draw on: Google Business Profile, reviews, listings, and service pages. The checks run several times and the report is a range, with the top 3 fixes.",
  },
  {
    q: "What can the audit not promise?",
    a: "The audit cannot promise rankings, placement in AI answers, or that a named competitor will drop out. Results vary by engine and by run, which is why the report is a range. There is no ranking guarantee.",
  },
  {
    q: "How does AI Audit differ from Done-for-You?",
    a: "AI Audit is the paid next step after the free audit. It tracks those AI answers over time and drafts the fixes for you to review. Done-for-You Complete Setup is a separate offer: Pragvance sets up a team of AI agents around how your business already works, at the prices listed on the Done-for-You page.",
  },
  {
    q: "How is the information I submit handled?",
    a: "We use the business name, website, city, service, and email you submit to prepare the audit and send it to that email. The request goes through the same lead path as the contact form, tagged ai-audit. We do not sell your personal information. See the privacy policy for providers and retention.",
  },
] as const;

export const AI_AUDIT_CHECKS = [
  {
    title: "AI answers",
    body: "Whether ChatGPT, Google AI Overviews, and Perplexity name the business for its main service in its city.",
  },
  {
    title: "Foundation",
    body: "Google Business Profile, reviews, listings, and service pages that those answers can draw on.",
  },
  {
    title: "Repeated runs",
    body: "The same checks run several times. The report is a range, not a single score.",
  },
  {
    title: "Top 3 fixes",
    body: "The report names the three highest-impact fixes and what each one changes.",
  },
] as const;

export const SAMPLE_COMPETITORS = ["Your business", "Competitor A", "Competitor B", "Competitor C"] as const;

export const SAMPLE_ENGINES = [
  { name: "ChatGPT", range: "Named in some runs, not named in others" },
  { name: "Google AI Overviews", range: "Named in some runs, not named in others" },
  { name: "Perplexity", range: "Named in some runs, not named in others" },
] as const;

export const SAMPLE_FIXES = [
  {
    title: "Google Business Profile",
    change: "Makes the business name, main service, and city consistent on the profile AI answers can read.",
  },
  {
    title: "Reviews and listings",
    change: "Aligns the same name, service, and city across reviews and directory listings.",
  },
  {
    title: "Service pages",
    change: "States the main service and city clearly on the site pages those answers can cite.",
  },
] as const;
