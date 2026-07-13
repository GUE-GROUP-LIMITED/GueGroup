import { routes, siteUrl } from "./seo-routes.mjs";

const siteBase = (process.env.SITE_URL || siteUrl).replace(/\/$/, "");
const canonicalBase = (process.env.EXPECTED_CANONICAL_BASE || siteUrl).replace(/\/$/, "");
const isLocalhost = /localhost|127\.0\.0\.1/i.test(siteBase);

const errors = [];
const skippedSpaShellRoutes = [];

const find = (html, regex) => {
  const match = html.match(regex);
  return match ? match[1] : null;
};

const findMetaContentByName = (html, name) => {
  const match = html.match(
    new RegExp(
      `<meta\\s+name=["']${name}["'][^>]*content=(["'])([\\s\\S]*?)\\1[^>]*>`,
      "i"
    )
  );
  return match ? match[2] : null;
};

const findMetaContentByProperty = (html, prop) => {
  const match = html.match(
    new RegExp(
      `<meta\\s+property=["']${prop}["'][^>]*content=(["'])([\\s\\S]*?)\\1[^>]*>`,
      "i"
    )
  );
  return match ? match[2] : null;
};

const checkEqual = (actual, expected, label, pageUrl) => {
  if (actual !== expected) {
    errors.push(`${pageUrl}: ${label} mismatch. Expected "${expected}" but got "${actual}".`);
  }
};

const rootResponse = await fetch(`${siteBase}/`, { redirect: "follow" });
if (!rootResponse.ok) {
  console.error(`Unable to fetch root page: ${siteBase}/ (HTTP ${rootResponse.status})`);
  process.exit(1);
}
const rootHtml = await rootResponse.text();

for (const route of routes) {
  const pageUrl = `${siteBase}${route.path}`;
  const expectedCanonical = `${canonicalBase}${route.path}`;

  const response = await fetch(pageUrl, { redirect: "follow" });
  if (!response.ok) {
    errors.push(`${pageUrl}: HTTP ${response.status}`);
    continue;
  }

  const html = await response.text();

  if (isLocalhost) {
    continue;
  }

  // Local dev servers usually return the same SPA shell for all routes.
  if (route.path !== "/" && html === rootHtml) {
    skippedSpaShellRoutes.push(route.path);
    continue;
  }

  const title = find(html, /<title>([\s\S]*?)<\/title>/i);
  const canonical = find(html, /<link\s+rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  const description = findMetaContentByName(html, "description");
  const ogTitle = findMetaContentByProperty(html, "og:title");
  const ogDescription = findMetaContentByProperty(html, "og:description");
  const ogUrl = findMetaContentByProperty(html, "og:url");
  const twitterTitle = findMetaContentByName(html, "twitter:title");
  const twitterDescription = findMetaContentByName(html, "twitter:description");

  checkEqual(title, route.title, "title", pageUrl);
  checkEqual(canonical, expectedCanonical, "canonical", pageUrl);
  checkEqual(description, route.description, "description", pageUrl);
  checkEqual(ogTitle, route.title, "og:title", pageUrl);
  checkEqual(ogDescription, route.description, "og:description", pageUrl);
  checkEqual(ogUrl, expectedCanonical, "og:url", pageUrl);
  checkEqual(twitterTitle, route.title, "twitter:title", pageUrl);
  checkEqual(twitterDescription, route.description, "twitter:description", pageUrl);
}

if (skippedSpaShellRoutes.length > 0 && !isLocalhost) {
  errors.push(
    `${siteBase}: ${skippedSpaShellRoutes.length} non-root routes returned identical SPA shell HTML. This indicates route-level static SEO may not be served by the host.`
  );
}

const robotsResponse = await fetch(`${siteBase}/robots.txt`, { redirect: "follow" });
if (!robotsResponse.ok) {
  errors.push(`${siteBase}/robots.txt: HTTP ${robotsResponse.status}`);
}

const sitemapResponse = await fetch(`${siteBase}/sitemap.xml`, { redirect: "follow" });
if (!sitemapResponse.ok) {
  errors.push(`${siteBase}/sitemap.xml: HTTP ${sitemapResponse.status}`);
}

if (errors.length > 0) {
  console.error("Live SEO smoke test failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

if (isLocalhost) {
  console.log("Localhost smoke mode: route metadata assertions skipped (availability checks only).");
} else if (skippedSpaShellRoutes.length > 0) {
  console.log(
    `SPA shell detected for ${skippedSpaShellRoutes.length} non-root routes during smoke checks.`
  );
}

console.log(`Live SEO smoke test passed for ${routes.length} routes on ${siteBase}.`);
