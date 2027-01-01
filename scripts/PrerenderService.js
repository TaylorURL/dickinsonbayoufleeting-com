#!/usr/bin/env node
// Writes each route's first screen and head into its own file, so the page paints
// before the bundle runs. vercel.json points each path at its file.
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const ROOT = path.join(__dirname, "..");
const BUILD = path.join(ROOT, "build");
const INDEX = path.join(BUILD, "index.html");
const ROOT_DIV = '<div id="root"></div>';

// vercel.json names this file in its 404 rewrite.
const NOT_FOUND_FILE = "404.html";
// Any path with no route renders the same page.
const UNKNOWN_PATH = "/404";

function fail(why) {
  console.error(`prerender: ${why}`);
  process.exit(1);
}

// Node can't run the source as is: webpack turns the route import() calls into
// browser-only chunk loads, so esbuild bundles a Node copy first.
async function bundle(outfile) {
  await esbuild.build({
    entryPoints: [path.join(__dirname, "PrerenderRouteUtility.jsx")],
    outfile,
    bundle: true,
    platform: "node",
    format: "cjs",
    target: "node22",
    jsx: "automatic",
    logLevel: "silent",
    // React resolves from node_modules so this bundle and react-dom/static
    // share one copy of it. Two would not see each other's hooks.
    external: ["react", "react/jsx-runtime", "react-dom", "react-dom/*"],
    loader: {
      ".js": "jsx",
      ".jsx": "jsx",
      // The document already links the built stylesheet; this needs markup only.
      ".css": "empty",
      ".woff": "empty",
      ".woff2": "empty",
    },
    define: { "process.env.NODE_ENV": '"production"' },
  });
}

function documentFor(route) {
  if (route === "/") return INDEX;
  return path.join(BUILD, route.replace(/^\//, ""), "index.html");
}

function bodyWords(html) {
  const body = html.slice(html.indexOf("<body"));
  const text = body
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/g, " ");
  return text.split(/\s+/).filter(Boolean).length;
}

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const attr = (value) => String(value).replace(/[&<>"]/g, (c) => ESCAPES[c]);

// Finds a tag by its key, not its position, because the minifier may reorder
// attributes.
function tagFor(selector, attribute) {
  return new RegExp(`<${selector}\\b[^>]*\\b${attribute}[^>]*>`, "i");
}

// Replace with a function, not a string: a "$" in a title or a rate would be
// read by String.replace as a pattern.
function replaceTag(html, pattern, tag) {
  if (tag == null) return html.replace(pattern, "");
  if (pattern.test(html)) return html.replace(pattern, () => tag);
  return html.replace("</head>", () => `${tag}</head>`);
}

function setMeta(html, kind, key, value) {
  const tag =
    value == null ? null : `<meta content="${attr(value)}" ${kind}="${key}"/>`;
  return replaceTag(html, tagFor("meta", `${kind}="${key}"`), tag);
}

function setCanonical(html, href) {
  const tag =
    href == null ? null : `<link href="${attr(href)}" rel="canonical"/>`;
  return replaceTag(html, tagFor("link", 'rel="canonical"'), tag);
}

function stampHead(html, meta) {
  const title = `<title>${attr(meta.title)}</title>`;
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, () => title);
  out = setMeta(out, "name", "description", meta.description);
  out = setMeta(out, "property", "og:title", meta.title);
  out = setMeta(out, "property", "og:description", meta.description);
  out = setMeta(out, "property", "og:url", meta.canonical);
  out = setMeta(out, "name", "twitter:title", meta.title);
  out = setMeta(out, "name", "twitter:description", meta.description);
  if (meta.robots) out = setMeta(out, "name", "robots", meta.robots);
  return setCanonical(out, meta.canonical);
}

function pageFor(shell, markup, { path: route, meta }) {
  // An unresolved Suspense boundary would ship the loading frame and hide
  // the page until the whole document is read.
  if (markup.includes('<template id="B:') || markup.includes("<!--$?-->")) {
    fail(`${route} rendered with an unresolved boundary, not its page`);
  }
  // The shell always draws the footer, so no footer means the route's
  // chunk never resolved.
  if (!markup.includes("<footer")) {
    fail(`${route} rendered without its page - the route chunk never came`);
  }
  const root = `<div id="root">${markup}</div>`;
  return stampHead(
    shell.replace(ROOT_DIV, () => root),
    meta,
  );
}

// Home is the trail's first step, so it has no trail of its own.
function stampTrail(html, route, { BREADCRUMB_SCRIPT_ID, breadcrumbSchema }) {
  if (route.path === "/") return html;
  const trail = JSON.stringify(breadcrumbSchema(route));
  const tag = `<script id="${BREADCRUMB_SCRIPT_ID}" type="application/ld+json">${trail}</script>`;
  return html.replace("</head>", () => `${tag}</head>`);
}

async function main() {
  if (!fs.existsSync(INDEX)) fail("no build/index.html to render into");
  const shell = fs.readFileSync(INDEX, "utf8");
  if (!shell.includes(ROOT_DIV)) fail(`build/index.html has no ${ROOT_DIV}`);

  const outfile = path.join(BUILD, ".prerender-bundle.js");
  await bundle(outfile);

  let rendered = 0;
  try {
    const site = require(outfile);
    const { renderRoute, ROUTES, NOT_FOUND_META } = site;
    // Safe to prerender only while no route's first screen depends on a
    // request, a session or the page before it.
    for (const route of ROUTES) {
      const page = pageFor(shell, await renderRoute(route.path), route);
      const html = stampTrail(page, route, site);
      const file = documentFor(route.path);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html);
      rendered += 1;
      console.log(
        `prerendered ${route.path} into ${path.relative(BUILD, file)} (${bodyWords(html)} words)`,
      );
    }
    fs.writeFileSync(
      path.join(BUILD, NOT_FOUND_FILE),
      pageFor(shell, await renderRoute(UNKNOWN_PATH), {
        path: UNKNOWN_PATH,
        meta: NOT_FOUND_META,
      }),
    );
  } finally {
    fs.rmSync(outfile, { force: true });
    fs.rmSync(`${outfile}.map`, { force: true });
  }

  console.log(
    `prerendered ${rendered} route(s); unknown paths get ${NOT_FOUND_FILE}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
