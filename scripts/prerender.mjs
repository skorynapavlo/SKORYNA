// Runs after `vite build`. Writes language-specific copies of index.html
// (dist/uk/index.html, dist/en/index.html) with the right <title>, meta tags,
// hreflang and JSON-LD already in the HTML, so crawlers do not depend on JavaScript for them.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const seo = JSON.parse(readFileSync("src/seo/seo.json", "utf8"));
const template = readFileSync(join(dist, "index.html"), "utf8");

if (!template.includes("<!--SEO-->")) {
  throw new Error("index.html has no <!--SEO--> marker; nothing to replace.");
}

const fill = (s) => s.split("{{SITE}}").join(seo.siteUrl);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const headFor = (loc) => {
  const l = seo.locales[loc];
  const url = seo.siteUrl + l.path;
  const img = seo.siteUrl + "/og-image.png";
  return [
    `<title>${esc(l.title)}</title>`,
    `<meta name="description" content="${esc(l.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="uk" href="${seo.siteUrl + seo.locales.uk.path}" />`,
    `<link rel="alternate" hreflang="en" href="${seo.siteUrl + seo.locales.en.path}" />`,
    `<link rel="alternate" hreflang="x-default" href="${seo.siteUrl}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${seo.brand}" />`,
    `<meta property="og:title" content="${esc(l.title)}" />`,
    `<meta property="og:description" content="${esc(l.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${l.ogLocale}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(l.ogAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(l.title)}" />`,
    `<meta name="twitter:description" content="${esc(l.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<meta name="twitter:image:alt" content="${esc(l.ogAlt)}" />`,
    `<script type="application/ld+json">${fill(JSON.stringify(seo.jsonLd[loc]))}</script>`,
  ].join("\n    ");
};

const pageFor = (loc) =>
  template
    .replace("<!--SEO-->", headFor(loc))
    .replace(/<html lang="[^"]*"/, `<html lang="${seo.locales[loc].htmlLang}"`);

// "/" is a client-side redirect to /uk or /en; give it the Ukrainian tags.
writeFileSync(join(dist, "index.html"), pageFor("uk"));

for (const loc of Object.keys(seo.locales)) {
  mkdirSync(join(dist, loc), { recursive: true });
  writeFileSync(join(dist, loc, "index.html"), pageFor(loc));
}
console.log("Prerendered head tags for:", Object.keys(seo.locales).join(", "));
