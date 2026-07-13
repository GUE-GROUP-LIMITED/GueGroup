import fs from "node:fs";
import path from "node:path";
import { routes, siteUrl } from "./seo-routes.mjs";

const distDir = path.resolve("dist");

if (!fs.existsSync(distDir)) {
  console.error("dist directory not found. Run npm run build first.");
  process.exit(1);
}

const errors = [];

const getRouteFilePath = (routePath) =>
  routePath === "/" ? path.join(distDir, "index.html") : path.join(distDir, routePath.slice(1), "index.html");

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

const checkEqual = (actual, expected, label, filePath) => {
  if (actual !== expected) {
    errors.push(`${filePath}: ${label} mismatch. Expected "${expected}" but got "${actual}".`);
  }
};

for (const route of routes) {
  const filePath = getRouteFilePath(route.path);

  if (!fs.existsSync(filePath)) {
    errors.push(`${filePath}: missing generated route file.`);
    continue;
  }

  const html = fs.readFileSync(filePath, "utf8");
  const expectedUrl = `${siteUrl}${route.path}`;

  const title = find(html, /<title>([\s\S]*?)<\/title>/i);
  const canonical = find(html, /<link\s+rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  const description = findMetaContentByName(html, "description");
  const ogTitle = findMetaContentByProperty(html, "og:title");
  const ogDescription = findMetaContentByProperty(html, "og:description");
  const ogUrl = findMetaContentByProperty(html, "og:url");
  const twitterTitle = findMetaContentByName(html, "twitter:title");
  const twitterDescription = findMetaContentByName(html, "twitter:description");
  const hasRouteJsonLd = /<script\s+type=["']application\/ld\+json["']\s+id=["']route-jsonld["']>/.test(html);

  checkEqual(title, route.title, "title", filePath);
  checkEqual(canonical, expectedUrl, "canonical", filePath);
  checkEqual(description, route.description, "description", filePath);
  checkEqual(ogTitle, route.title, "og:title", filePath);
  checkEqual(ogDescription, route.description, "og:description", filePath);
  checkEqual(ogUrl, expectedUrl, "og:url", filePath);
  checkEqual(twitterTitle, route.title, "twitter:title", filePath);
  checkEqual(twitterDescription, route.description, "twitter:description", filePath);

  if (Boolean(route.schema) !== hasRouteJsonLd) {
    errors.push(
      `${filePath}: route-jsonld presence mismatch. Expected ${Boolean(route.schema)} but got ${hasRouteJsonLd}.`
    );
  }
}

if (errors.length > 0) {
  console.error("SEO route verification failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(`SEO route verification passed for ${routes.length} routes.`);
