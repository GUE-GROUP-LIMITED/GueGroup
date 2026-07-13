import fs from "node:fs";
import path from "node:path";
import { routes, siteUrl } from "./seo-routes.mjs";

const distDir = path.resolve("dist");
const robotsPath = path.join(distDir, "robots.txt");
const sitemapPath = path.join(distDir, "sitemap.xml");

const errors = [];

const requireFile = (filePath) => {
  if (!fs.existsSync(filePath)) {
    errors.push(`${filePath}: file is missing.`);
    return null;
  }
  return fs.readFileSync(filePath, "utf8");
};

const robots = requireFile(robotsPath);
const sitemap = requireFile(sitemapPath);

if (robots) {
  const expectedSitemapLine = `Sitemap: ${siteUrl}/sitemap.xml`;
  if (!robots.includes("User-agent: *")) {
    errors.push(`${robotsPath}: missing 'User-agent: *'.`);
  }
  if (!robots.includes("Allow: /")) {
    errors.push(`${robotsPath}: missing 'Allow: /'.`);
  }
  if (!robots.includes(expectedSitemapLine)) {
    errors.push(`${robotsPath}: missing '${expectedSitemapLine}'.`);
  }
}

if (sitemap) {
  const locMatches = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const uniqueLocs = new Set(locMatches);
  const expectedLocs = routes.map((route) => `${siteUrl}${route.path}`);

  if (!sitemap.includes("<urlset") || !sitemap.includes("</urlset>")) {
    errors.push(`${sitemapPath}: invalid XML structure for urlset.`);
  }

  if (locMatches.length !== uniqueLocs.size) {
    errors.push(`${sitemapPath}: duplicate <loc> entries found.`);
  }

  for (const loc of locMatches) {
    if (!loc.startsWith(siteUrl)) {
      errors.push(`${sitemapPath}: URL outside siteUrl scope found: ${loc}`);
    }
  }

  for (const expectedLoc of expectedLocs) {
    if (!uniqueLocs.has(expectedLoc)) {
      errors.push(`${sitemapPath}: missing route URL ${expectedLoc}`);
    }
  }

  if (uniqueLocs.size !== expectedLocs.length) {
    errors.push(
      `${sitemapPath}: URL count mismatch. Expected ${expectedLocs.length}, found ${uniqueLocs.size}.`
    );
  }
}

if (errors.length > 0) {
  console.error("Sitemap/robots verification failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(`Sitemap/robots verification passed for ${routes.length} routes.`);
