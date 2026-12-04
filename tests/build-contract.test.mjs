import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("short homepage keeps proof before pricing, three hero actions, and one H1", () => {
  const page = read("app/page.tsx");
  const hero = read("app/components/hero.tsx");
  const order = ["<Hero", "id=\"results\"", "<ClientResults", "id=\"offers\"", "id=\"method\"", "id=\"services\"", "id=\"faq\"", "final-cta", "<SiteFooter"];
  let cursor = -1;
  for (const marker of order) { const next = page.indexOf(marker, cursor + 1); assert.ok(next > cursor, `${marker} is in order`); cursor = next; }
  assert.equal((`${page}\n${hero}`.match(/<h1/g) ?? []).length, 1);
  assert.match(hero, /Build an Instagram presence people remember — and act on\./);
  assert.match(hero, /Creator-Led Instagram Marketing Agency/);
  assert.match(hero, /Working with clients worldwide\./);
  assert.match(hero, /href="#offers">from <strong>\$1,000\/month<\/strong>/);
  const actions = hero.match(/<div className="hero-actions">([\s\S]*?)<\/div>/)?.[1] ?? "";
  assert.match(actions, /kind="meeting"[^>]*>Check meeting fit[\s\S]*kind="audit"[^>]*>Get a free audit[\s\S]*href="#results">See Results/);
  assert.equal((actions.match(/<LeadFormTrigger\b|<a\b/g) ?? []).length, 3);
  assert.doesNotMatch(page, /problem-section|measurement-section|why-section|audit-section/);
  assert.match(page, /mainEntity: faq\.map/);
  assert.match(page, /className="faq-list">\{faq\.map/);
  assert.doesNotMatch(page, /Founder-led brands|Your founder can become part of the growth engine|small-business-section|You do not need millions of followers/);
  assert.match(page, /className="refund-highlight">50% refund<\/strong>/);
});

test("hero paints its poster before starting the untouched approved video", () => {
  const hero = read("app/components/hero.tsx");
  const media = read("app/components/hero-media.tsx");
  assert.match(hero, /<HeroMedia \/>/);
  assert.match(media, /https:\/\/d8j0ntlcm91z4\.cloudfront\.net\/user_38xzZboKViGWJOttwIXH07lWA1P\/hf_20260813_092641_de52eb87-daf2-41db-92cb-7a56eae012a5\.mp4/);
  for (const attribute of ["autoPlay", "muted", "loop", "playsInline", "preload=\"none\""]) assert.match(media, new RegExp(attribute));
  assert.match(media, /src=\"\/media\/hero-poster.webp\"/);
  assert.match(media, /preload\s*\n/);
  assert.match(media, /prefers-reduced-motion: reduce/);
  assert.match(media, /VIDEO_START_DELAY_MS = 12000/);
  assert.match(media, /INTERACTION_EVENTS = \["pointerdown", "touchstart", "keydown", "scroll"\]/);
  assert.doesNotMatch(hero, /animate-up|animate-scale|animationDelay/);
});

test("Reel images keep the original high-quality Next Image defaults", () => {
  const rail = read("app/components/reel-rail.tsx");
  const config = read("next.config.ts");
  assert.match(rail, /sizes=\"\(max-width: 767px\) 220px, \(max-width: 1688px\) 18vw, 304px\"/);
  assert.doesNotMatch(rail, /quality=|unoptimized/);
  assert.doesNotMatch(config, /qualities:|deviceSizes:/);
});

test("critical CSS and system fonts avoid first-visit render waterfalls", () => {
  const layout = read("app/layout.tsx");
  const config = read("next.config.ts");
  const css = read("app/globals.css");
  assert.doesNotMatch(layout, /next\/font|font-inter/);
  assert.match(css, /font-family: Arial, Helvetica, sans-serif/);
  assert.match(config, /inlineCss: true/);
});

test("proof is attributed and identifies creator experience rather than client results", () => {
  const page = read("app/page.tsx");
  const rail = read("app/components/reel-rail.tsx");
  for (const text of ["Sl6Dl7", "102K followers", "Poetrynyx", "200K followers", "not Project Monet client results"]) assert.match(page, new RegExp(text, "i"));
  assert.match(page, /Results That Speak/);
  assert.match(rail, /Verified founder and team Instagram Reel results/);
});

test("automatic Reel rail cannot trap vertical scrolling", () => {
  const rail = read("app/components/reel-rail.tsx");
  const css = read("app/globals.css");
  assert.doesNotMatch(rail, /preventDefault|onWheel|setPointerCapture|onTouch/);
  assert.match(css, /\.reel-viewport \{[^}]*touch-action: pan-y;/s);
  assert.match(css, /\.reel-card \{[^}]*touch-action: pan-y;/s);
  assert.match(css, /\.reel-track \{[^}]*animation: rail-move/s);
  assert.match(css, /prefers-reduced-motion/);
});

test("both one-question wizards include required success states and do not redirect", () => {
  const modal = read("app/components/lead-form-modal.tsx");
  assert.match(modal, /Step \{index \+ 1\} of \{steps\.length\}/);
  for (const text of ["Your audit request is in.", "Your Viral Mandate application is in.", "aria-modal=\"true\"", "event.key === \"Escape\"", "document.body.style.overflow = \"hidden\""]) assert.ok(modal.includes(text));
  assert.match(modal, /focusableSelector/);
  assert.match(modal, /returnFocusRef\.current\.focus\(\)/);
  assert.doesNotMatch(modal, /window\.location|redirect/);
});

test("metadata and crawl files expose the homepage and live service routes", () => {
  const layout = read("app/layout.tsx");
  const sitemap = read("app/sitemap.ts");
  const routes = read("app/lib/routes.ts");
  const llms = read("public/llms.txt");
  assert.match(layout, /Instagram Marketing Agency for Founders & Businesses \| Project Monet/);
  assert.match(layout, /Project Monet is a creator-led, Instagram-only marketing and management agency for founders and businesses worldwide/);
  assert.match(layout, /areaServed: "Worldwide"/);
  assert.match(read("app/page.tsx"), /areaServed: "Worldwide"/);
  assert.match(read("app/components/service-page.tsx"), /areaServed: "Worldwide"/);
  assert.match(sitemap, /indexableRoutes\.map/);
  for (const route of ["instagram-management-services", "instagram-content-creation-services", "instagram-reels-agency", "instagram-seo-services"]) {
    assert.match(routes, new RegExp(route));
    assert.match(llms, new RegExp(route));
  }
  assert.match(llms, /\[Homepage\]\(https:\/\/www\.projectmonet\.com\/\)/);
  assert.doesNotMatch(routes, /\/blog/);
});

test("robots declares canonical crawl access and sitemap", () => {
  const robots = read("app/robots.ts");
  assert.match(robots, /userAgent: "\*"/);
  assert.match(robots, /allow: "\/"/);
  assert.match(robots, /sitemap: "https:\/\/www\.projectmonet\.com\/sitemap\.xml"/);
  assert.match(robots, /host: "https:\/\/www\.projectmonet\.com"/);
});

test("about is discoverable from the shared footer", () => {
  const framework = read("app/components/page-framework.tsx");
  assert.match(framework, /<Link href="\/about">About<\/Link>/);
});

test("mobile CSS keeps the page, rails, and near-full-screen form usable", () => {
  const css = read("app/globals.css");
  assert.match(css, /@media \(max-width: 767px\)/);
  assert.match(css, /body \{[^}]*overflow-x: hidden/s);
  assert.match(css, /\.service-viewport \{[^}]*touch-action: pan-x pan-y/s);
  assert.match(css, /\.modal-panel \{[^}]*width: 100%;[^}]*height: calc\(100dvh/s);
  assert.match(css, /\.modal-close \{[^}]*position: sticky/s);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /\.wizard-step \{[^}]*overflow-y: auto/s);
});
