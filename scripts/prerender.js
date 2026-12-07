// After `vite build`, writes each company page as finished HTML so search engines and visitors without JavaScript see
// the text straight away. _redirects sends /about-us to about-us.html and every other path to the app shell.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const { render, PAGES } = await import(pathToFileURL(path.join(root, "dist-server/entry-server.js")).href);
const template = readFileSync(path.join(dist, "index.html"), "utf8");
const SITE = "https://jotechinnovations.com";

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

for (const page of PAGES) {
  const url = `${SITE}${page.path === "/" ? "/" : page.path}`;
  const head = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="website" />`,
  ].join("\n  ");
  const html = template
    .replace(/\s*<meta name="description"[^>]*>/, "")
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="true">${render(page.path)}</div>`);
  if (!html.includes('data-prerendered="true"')) throw new Error(`Could not find the root element for ${page.path}`);
  const file = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
  writeFileSync(path.join(dist, file), html);
}

// Rewrites run before the catch-all, so each company page gets its own file and every other path the empty app shell.
const rewrites = PAGES.filter((page) => page.path !== "/").map((page) => `${page.path}  ${page.path}.html  200`);
writeFileSync(path.join(dist, "_redirects"), [...rewrites, "/*  /app.html  200", ""].join("\n"));

// The app shell for every other path (design gallery, demos, unknown pages): empty, rendered in the browser.
writeFileSync(path.join(dist, "app.html"), template);

const urls = PAGES.map((page) => `  <url><loc>${SITE}${page.path}</loc></url>`).join("\n");
writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

rmSync(path.join(root, "dist-server"), { recursive: true, force: true });
console.log(`Prerendered ${PAGES.length} pages`);
