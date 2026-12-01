/**
 * Build-time static HTML pre-renderer for Kashas Royal.
 *
 * Uses the Vite SSR bundle (`dist/server/entry-server.js`) to emit populated
 * static HTML — including per-route `<title>`, `<meta description>`,
 * `<link rel="canonical">`, Open Graph, Twitter Card, JSON-LD schema, `<h1>`,
 * and full body copy — for every public route in `dist/`.
 *
 * Runs automatically as the final step of `npm run build` with zero headless
 * browser dependencies, ensuring fast and reliable deploys on Netlify.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const serverEntryPath = join(distDir, "server", "entry-server.js");

const PUBLIC_ROUTES = [
  "/",
  "/the-venue",
  "/events-packages",
  "/gallery",
  "/visit-us",
  "/enquire",
];

const template = readFileSync(join(distDir, "index.html"), "utf8");
if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html is missing <!--app-head--> or <!--app-html--> placeholders.");
}

const { render } = await import(pathToFileURL(serverEntryPath).href);

for (const route of PUBLIC_ROUTES) {
  const { html, head } = render(route);
  const rendered = template
    .replace("<!--app-head-->", head)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-prerendered-route="${route}">${html}</div>`);

  if (!rendered.includes("<title") || !rendered.includes('rel="canonical"') || !rendered.includes("<h1")) {
    throw new Error(`Pre-render check failed for ${route}: missing title, canonical, or h1.`);
  }

  const outFile = route === "/" ? join(distDir, "index.html") : join(distDir, route.slice(1), "index.html");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, rendered, "utf8");
  console.log(`Pre-rendered ${route} -> ${outFile.slice(root.length + 1)}`);
}

// Verify Netlify Forms hidden mirror stayed intact in dist/index.html.
const homeHtml = readFileSync(join(distDir, "index.html"), "utf8");
if (!homeHtml.includes('name="venue-enquiry"')) {
  throw new Error("Netlify Forms hidden mirror form missing from dist/index.html.");
}

// Remove temporary SSR bundle so dist/ contains only static client assets.
rmSync(join(distDir, "server"), { recursive: true, force: true });
console.log(`Pre-rendered ${PUBLIC_ROUTES.length} routes cleanly.`);
