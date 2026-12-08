import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { decodeTouch } from "../../src/lib/attribution.ts";

test("a landing with utm_content sets pv_attr and the contact payload carries it", async ({ page }) => {
  await page.goto("/?utm_source=youtube&utm_medium=video&utm_content=vid_test");
  const set = await page.context().cookies();
  const raw = set.find((cookie) => cookie.name === "pv_attr");
  expect(raw?.value).toBeTruthy();
  expect(raw?.sameSite).toBe("Lax");
  expect(raw?.secure).toBe(true);
  const touch = decodeTouch(raw?.value);
  expect(touch?.vid).toBe("vid_test");
  expect(touch?.utm_source).toBe("youtube");
  expect(touch?.utm_medium).toBe("video");

  await page.goto("/contact");
  let posted: { utm?: { utm_content?: string }; attribution?: { vid?: string } } | null = null;
  await page.route("**/api/lead", async (route) => {
    posted = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
  });
  await page.getByLabel("Name").fill("Ada Lovelace");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("What are you building?").fill("A buyer from a video");
  await page.getByLabel("Message").fill("Hello from the tagged landing");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText("we’ve got it");
  expect(posted?.attribution?.vid).toBe("vid_test");
  expect(posted?.utm?.utm_content).toBe("vid_test");
});

test("admin videos is gated and the fixture dashboard renders at both widths", async ({ page }) => {
  const blocked = await page.goto("/admin/videos");
  expect(blocked?.status()).toBe(401);
  const api = await page.request.get("/api/admin/videos");
  expect(api.status()).toBe(401);

  await page.context().addCookies([
    {
      name: "pv_admin",
      value: "test-admin-token",
      url: "http://127.0.0.1:3456",
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
    },
  ]);
  const open = await page.goto("/admin/videos");
  expect(open?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Video attribution" })).toBeVisible();
  await expect(page.getByRole("note")).toContainText("Fixture data — not live results");
  await expect(page.getByText("Demo reel (fixture)")).toBeVisible();
  await expect(page.getByText("$2,450.00")).toBeVisible();
  await expect(page.getByText("Unattributed")).toBeVisible();

  mkdirSync("/opt/cursor/artifacts", { recursive: true });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.screenshot({ path: "/opt/cursor/artifacts/admin-videos-1280.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "/opt/cursor/artifacts/admin-videos-390.png", fullPage: true });

  const authed = await page.request.get("/api/admin/videos", {
    headers: { "x-admin-token": "test-admin-token" },
  });
  expect(authed.status()).toBe(200);
  const json = await authed.json();
  expect(json.fixture).toBe(true);
  expect(json.rows.some((row: { vid: string | null }) => row.vid === "vid_demo-reel")).toBe(true);
});
