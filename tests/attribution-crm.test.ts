import { test } from "node:test";
import assert from "node:assert/strict";
import { contactLeadNote, contactLeadUpsert, sendLeadToCrm, upsertAssessmentLead } from "../src/lib/crm.server.ts";
import { readFileSync } from "node:fs";
import type { LeadInput } from "../src/lib/lead.ts";
import type { AssessmentLead } from "../src/lib/assessment-lead.ts";

const lead: LeadInput = {
  name: "Ada Lovelace",
  email: "Ada@Example.com",
  offer: "General",
  building: "a desk",
  message: "hello",
  utm: { utm_source: "youtube", utm_medium: "video", utm_content: "vid_demo-reel" },
  attribution: {
    vid: "vid_demo-reel",
    utm: { utm_source: "youtube", utm_medium: "video", utm_content: "vid_demo-reel" },
    first_touch_at: "2026-01-01T00:00:00.000Z",
    landing_path: "/",
  },
};

const LOCATION = "aiWorkforceLocation";

test("contact lead sends utm, video id, and first touch, and skips unset field ids", async () => {
  const posts: { path: string; body: Record<string, unknown> }[] = [];
  const env = {
    GHL_PRIVATE_TOKEN: "token",
    GHL_LOCATION_ID: LOCATION,
  } as NodeJS.ProcessEnv;
  await sendLeadToCrm(lead, {
    env,
    recordTouch: async () => {},
    post: async (path, body) => {
      posts.push({ path, body: body as Record<string, unknown> });
      return {
        ok: true,
        status: 200,
        text: async () => "",
        json: async () => (path === "/contacts/upsert" ? { contact: { id: "abc12345" } } : null),
      };
    },
  });
  assert.equal(posts[0]?.body.locationId, LOCATION);
  assert.equal((posts[0]?.body.attributionSource as { utmContent?: string }).utmContent, "vid_demo-reel");
  assert.equal((posts[0]?.body.attributionSource as { utmSource?: string }).utmSource, "youtube");
  const fields = posts[0]?.body.customFields as { id: string }[];
  assert.equal(fields.some((field) => field.id !== "ptTwJX1zKJGm2BAIkQVM"), false);
  assert.match(contactLeadNote(lead), /utm_content: vid_demo-reel/);
  assert.match(contactLeadNote(lead), /Video ID: vid_demo-reel/);
  assert.match(contactLeadNote(lead), /First touch: 2026-01-01T00:00:00.000Z/);

  posts.length = 0;
  const withFields = { ...env, GHL_FIELD_VIDEO_ID: "videoField1", GHL_FIELD_FIRST_TOUCH_AT: "touchField1" };
  await sendLeadToCrm(lead, {
    env: withFields,
    recordTouch: async () => {},
    post: async (path, body) => {
      posts.push({ path, body: body as Record<string, unknown> });
      return {
        ok: true,
        status: 200,
        text: async () => "",
        json: async () => (path === "/contacts/upsert" ? { contact: { id: "abc12345" } } : null),
      };
    },
  });
  const custom = posts[0]?.body.customFields as { id: string; field_value: string }[];
  assert.deepEqual(
    custom.filter((field) => field.id !== "ptTwJX1zKJGm2BAIkQVM"),
    [
      { id: "videoField1", field_value: "vid_demo-reel" },
      { id: "touchField1", field_value: "2026-01-01T00:00:00.000Z" },
    ],
  );
  assert.equal(contactLeadUpsert(lead, LOCATION, withFields).locationId, LOCATION);
});

test("assessment lead uses the same location and the video fields", async () => {
  const posts: { path: string; body: Record<string, unknown> }[] = [];
  const sample: AssessmentLead = {
    name: "Jane Doe",
    company: "Acme",
    phone: "5035550100",
    email: "jane@acme.test",
    score: 42,
    band: "Real workflows, weak ops",
    nextWant: "consult",
    submittedAt: "2026-03-22T18:04:00.000Z",
    attribution: {
      vid: "vid_demo-reel",
      utm: { utm_content: "vid_demo-reel", utm_medium: "video" },
      first_touch_at: "2026-03-01T00:00:00.000Z",
      landing_path: "/assessment",
    },
  };
  await upsertAssessmentLead(sample, {
    locationId: LOCATION,
    env: { GHL_FIELD_VIDEO_ID: "videoField1", GHL_FIELD_FIRST_TOUCH_AT: "not a field id!" },
    post: async (path, body) => {
      posts.push({ path, body: body as Record<string, unknown> });
      return {
        ok: true,
        status: 200,
        json: async () => (path === "/contacts/upsert" ? { contact: { id: "abc12345" } } : null),
      };
    },
  });
  assert.equal(posts[0]?.body.locationId, LOCATION);
  assert.deepEqual(posts[0]?.body.customFields, [{ id: "videoField1", field_value: "vid_demo-reel" }]);
  assert.equal((posts[0]?.body.attributionSource as { utmContent?: string }).utmContent, "vid_demo-reel");
  assert.match(String(posts[2]?.body.body), /Video ID: vid_demo-reel/);
  assert.match(String(posts[2]?.body.body), /First touch: 2026-03-01T00:00:00.000Z/);
  assert.match(String(posts[2]?.body.body), /Score: 42 \/ 84/);
});

test("crm source does not hardcode a location id", () => {
  const src = readFileSync(new URL("../src/lib/crm.server.ts", import.meta.url), "utf8");
  assert.match(src, /GHL_LOCATION_ID/);
  assert.doesNotMatch(src, /locationId:\s*["']/);
});
