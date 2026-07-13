import fs from "node:fs";
import path from "node:path";
import { routes, siteUrl } from "./seo-routes.mjs";

const today = new Date().toISOString().slice(0, 10);

const distDir = path.resolve("dist");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  throw new Error("dist/index.html not found. Run vite build first.");
}

const baseTemplate = fs.readFileSync(templatePath, "utf8");

const updateHtml = (html, route) => {
  const pageUrl = `${siteUrl}${route.path}`;

  const replaceMetaByName = (source, name, content) =>
    source.replace(
      new RegExp(`<meta\\s+name=["']${name}["'][\\s\\S]*?>`, "i"),
      `<meta name="${name}" content="${content}" />`
    );

  const replaceMetaByProperty = (source, prop, content) =>
    source.replace(
      new RegExp(`<meta\\s+property=["']${prop}["'][\\s\\S]*?>`, "i"),
      `<meta property="${prop}" content="${content}" />`
    );

  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`);

  out = replaceMetaByName(out, "description", route.description);
  out = replaceMetaByProperty(out, "og:title", route.title);
  out = replaceMetaByProperty(out, "og:description", route.description);
  out = replaceMetaByProperty(out, "og:url", pageUrl);
  out = replaceMetaByName(out, "twitter:title", route.title);
  out = replaceMetaByName(out, "twitter:description", route.description);
  out = out.replace(/<link\s+rel=["']canonical["'][^>]*href=["'][^"']*["'][^>]*>/i, `<link rel="canonical" href="${pageUrl}" />`);

  out = out.replace(/<script type="application\/ld\+json" id="route-jsonld">[\s\S]*?<\/script>/i, "");

  if (route.schema) {
    const mergedSchema = { ...route.schema, url: pageUrl, description: route.description };
    const schemaScript = `<script type="application/ld+json" id="route-jsonld">${JSON.stringify(mergedSchema)}</script>`;
    out = out.replace("</head>", `  ${schemaScript}\n</head>`);
  }

  return out;
};

for (const route of routes) {
  const html = updateHtml(baseTemplate, route);

  if (route.path === "/") {
    fs.writeFileSync(templatePath, html, "utf8");
    continue;
  }

  const dir = path.join(distDir, route.path.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
}

const sitemap = [
  "<?xml version=\"1.0\" encoding=\"UTF-8\"?>",
  "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">",
  ...routes.map((route) => [
    "  <url>",
    `    <loc>${siteUrl}${route.path}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    route.path === "/" ? "    <changefreq>weekly</changefreq>" : "    <changefreq>monthly</changefreq>",
    route.path === "/" ? "    <priority>1.0</priority>" : "    <priority>0.7</priority>",
    "  </url>",
  ].join("\n")),
  "</urlset>",
].join("\n");

fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf8");
console.log("Post-build SEO completed: route HTML and sitemap generated.");
