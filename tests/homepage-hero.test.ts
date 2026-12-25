import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AiAgentsHero from "../src/components/AiAgentsHero.tsx";
import { INDUSTRY_QUOTES, MUSK_PORTRAIT } from "../src/lib/industry-quotes.ts";
import { SITE } from "../src/lib/site.ts";

function decode(html: string) {
  return html
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&")
    .replaceAll("&ldquo;", "“")
    .replaceAll("&rdquo;", "”");
}

test("homepage hero presents the AI agents thesis with one h1", () => {
  const html = renderToStaticMarkup(createElement(AiAgentsHero));
  const visible = decode(html);
  const home = readFileSync(join(process.cwd(), "src/app/page.tsx"), "utf8");
  const carousel = readFileSync(join(process.cwd(), "src/components/HeroCarousel.tsx"), "utf8");

  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<span class="block">Buying traditional software<\/span>/);
  assert.match(html, /<span class="block">will soon be obsolete\.<\/span>/);
  assert.match(visible.replace(/<[^>]+>/g, " "), /Buying traditional software\s+will soon be obsolete/);
  assert.match(
    visible,
    /Developers, AI trainers, and everyday users will direct AI agents now and in the future/,
  );
  assert.match(visible, new RegExp(SITE.tagline.replaceAll(".", "\\.")));
  assert.equal(html.includes(">AI Agents<"), false);
  assert.match(html, /src="\/brand\/pragvance-mark\.webp"/);
  assert.match(visible, /Pragvance/);
  assert.ok(html.indexOf("pragvance-mark.webp") < html.indexOf(SITE.tagline));
  assert.match(html, /Industry Perspective/);
  assert.match(visible, /not an endorsement of Pragvance/);
  assert.match(html, /<figure\b/);
  assert.match(html, /<blockquote\b/);
  assert.match(html, /<figcaption\b/);
  assert.match(home, /<AiAgentsHero \/>/);
  assert.equal(home.includes("<h1"), false);
  assert.equal(carousel.includes("<h1"), false);
  assert.match(home, /How a department works/);
  assert.match(home, /Live offers/);
  assert.match(home, /Take the AI Assessment/);
  assert.ok(home.indexOf("<AiAgentsHero />") < home.indexOf("<HeroCarousel />"));
  assert.equal(home.includes("OptimusShowcase"), false);
});

test("homepage hero embeds the TechCrunch Optimus Short and the Tesla navigating video", () => {
  const html = renderToStaticMarkup(createElement(AiAgentsHero));
  const visible = decode(html).replace(/<[^>]+>/g, " ");

  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h2\b[^>]*>\s*Tesla Optimus\s*<\/h2>/);
  assert.match(html, /i\.ytimg\.com\/vi\/rpWQbBYpaUw\//);
  assert.match(html, /Play Elon Musk Shows Off Tesla/);
  assert.match(
    html,
    /title="Elon Musk Shows Off Tesla(?:'|&#x27;)s Humanoid Robot Optimus at We, Robot Event \| TechCrunch"/,
  );
  assert.match(html, /data-pv-vid="vid_optimus-techcrunch"/);
  assert.match(html, /grid-cols-1[\s\S]*md:grid-cols-2/);
  assert.match(html, /i\.ytimg\.com\/vi\/DrNcXgoFv20\//);
  assert.match(html, /Play Optimus Navigating Around \| Tesla/);
  assert.match(html, /data-pv-vid="vid_optimus-navigating"/);
  assert.match(html, /i\.ytimg\.com\/vi\/lTxcMigtYYk\/oardefault\.jpg/);
  assert.match(html, /Play Tesla Cybercab Picks Me Up/);
  assert.match(html, /data-pv-vid="vid_cybercab-picks-me-up"/);
  assert.match(html, /aspect-video/);
  assert.match(html, /bg-black\/90/);
  assert.equal(html.includes("0Rxb0mFq5io"), false);
  assert.match(visible, /They're not coming, they're here\./);
  assert.match(visible, /Which side is the driver's side\?/);
  assert.match(html, /text-2xl[\s\S]*font-extrabold[\s\S]*lg:text-4xl/);
  assert.match(visible, /Whatever you can think of, it will do\./);
  assert.match(
    visible,
    /Elon Musk, We, Robot Event \(Oct 10, 2024\) · Video: TechCrunch \(@TechCrunch\)/,
  );
  assert.match(
    visible,
    /Embedded via YouTube for editorial context, not an endorsement of Pragvance\./,
  );
  assert.match(
    visible,
    /Video: Tesla \(@tesla, Oct 2024\) · Published footage cited for editorial context, not an endorsement of Pragvance\./,
  );
  assert.match(
    visible,
    /Video: Tesla Flex · Embedded via YouTube for editorial context, not an endorsement of Pragvance\./,
  );
});

test("homepage hero pairs the Starship S-43 embed with Mark's statement", () => {
  const html = renderToStaticMarkup(createElement(AiAgentsHero));
  const visible = decode(html);

  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h2\b[^>]*>\s*Starship S-43\s*<\/h2>/);
  assert.match(html, /i\.ytimg\.com\/vi\/DpK7YjT7sKg\//);
  assert.match(html, /Play Incredible footage of Starship S43/);
  assert.match(html, />Enlarge</);
  assert.match(html, /data-pv-vid="vid_starship-s43"/);
  const embed = readFileSync(join(process.cwd(), "src/components/IsolatedYouTubeEmbed.tsx"), "utf8");
  assert.match(embed, /youtube-nocookie\.com\/embed/);
  assert.match(embed, /rel: "0"/);
  assert.match(embed, /playsinline: "1"/);
  assert.match(embed, /modestbranding: "1"/);
  assert.match(embed, /loop: "1"/);
  assert.match(embed, /autoplay: "1"/);
  assert.match(
    embed,
    /allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"/,
  );
  assert.match(embed, /referrerPolicy="strict-origin-when-cross-origin"/);
  assert.match(embed, /allowFullScreen/);
  assert.match(html, /vid="vid_starship-s43"/);
  assert.match(html, /aspect-\[9\/16\]/);
  assert.match(
    visible,
    /SpaceX\. They do hard stuff\. This is Starship S-43 — Mechazilla caught it\. We build with Grok Bot, the same company catching rockets from space\./,
  );
});

test("homepage Industry Perspective cites four Musk quotes from local portrait", () => {
  const html = renderToStaticMarkup(createElement(AiAgentsHero));
  const visible = decode(html);

  assert.equal(INDUSTRY_QUOTES.length, 4);
  for (const item of INDUSTRY_QUOTES) {
    assert.match(visible, new RegExp(item.quote.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(visible, new RegExp(item.attribution.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(html, new RegExp(`href="${item.sourceHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
  }
  assert.equal(visible.includes("Grok is the master conductor/navigator"), false);

  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /elon-musk-royal-society\.jpg/);
  assert.match(html, /%2Fimages%2Felon-musk-royal-society\.jpg|\/images\/elon-musk-royal-society\.jpg/);
  assert.ok(visible.indexOf("Industry Perspective") < visible.indexOf(INDUSTRY_QUOTES[0].quote));
  assert.ok(visible.indexOf(INDUSTRY_QUOTES[3].quote) < visible.indexOf("Photo: The Royal Society / Duncan Hull,"));
  assert.ok(html.indexOf(INDUSTRY_QUOTES[3].sourceHref) < html.indexOf("elon-musk-royal-society.jpg"));
  assert.match(html, /h-\[88px\] w-\[72px\]/);
  assert.equal(html.includes("upload.wikimedia.org"), false);
  assert.match(visible, /Photo: The Royal Society \/ Duncan Hull,/);
  assert.match(html, /Wikimedia Commons/);
  assert.match(html, /CC BY-SA 4.0/);
  assert.match(html, new RegExp(MUSK_PORTRAIT.commonsHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(html, new RegExp(MUSK_PORTRAIT.licenseHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.equal(existsSync(join(process.cwd(), "public/images/elon-musk-royal-society.jpg")), true);
});
