import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("commercial routes link to the relevant approved Rune Gibril proof", () => {
  const targets = {
    "instagram-management-services": "",
    "instagram-content-creation-services": "/strategy-before-posting",
    "instagram-marketing-for-founders": "/strategy-before-posting",
    "instagram-marketing-for-small-business": "/first-week-growth",
    "instagram-reels-agency": "/first-reel",
    "viral-mandate": "/trial-reels",
  };

  for (const [page, suffix] of Object.entries(targets)) {
    assert.ok(read(`app/${page}/page.tsx`).includes(`href: "/results/rune-gibril${suffix}"`), page);
  }
  assert.match(read("app/viral-mandate/page.tsx"), /not a Viral Mandate guarantee/);
});

test("sitemap reflects the published policy revisions and audit flow update", () => {
  const routes = read("app/lib/routes.ts");
  for (const [path, date] of [
    ["/privacy", "2026-11-17"],
    ["/terms", "2026-11-17"],
    ["/cookies", "2026-10-25"],
    ["/audit-terms", "2026-10-25"],
    ["/instagram-audit", "2026-11-17"],
  ]) {
    assert.ok(routes.includes(`path: "${path}", lastModified: "${date}"`) ||
      routes.includes(`path: "${path}",\n    lastModified: "${date}"`), path);
  }
});

test("Reels production proof sits beside the primary audit action", () => {
  const reels = read("app/instagram-reels-agency/page.tsx");
  const service = read("app/components/service-page.tsx");
  assert.ok(reels.includes('heroProof: { href: "/results/rune-gibril/first-reel", label: "Rune Gibril case study: 334,944 organic views in 24 hours" }'));
  assert.match(service, /<PageHero[^>]+>[\s\S]*?href=\{data\.heroProof\.href\}[\s\S]*?<\/PageHero>/);
});
