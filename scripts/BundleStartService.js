#!/usr/bin/env node
// Starts the bundle one frame after first paint, so it doesn't slow the first
// screen. Must run before PrerenderService.js, which copies this document per route.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const BUILD = path.join(ROOT, "build");

const fail = (why) => {
  console.error(`bundle start: ${why}`);
  process.exit(1);
};

const indexPath = path.join(BUILD, "index.html");
if (!fs.existsSync(indexPath))
  fail("no build/index.html to read - run the build first");

const manifest = JSON.parse(
  fs.readFileSync(path.join(BUILD, "asset-manifest.json"), "utf8"),
);
const entry = (manifest.entrypoints || []).find((file) => file.endsWith(".js"));
if (!entry) fail("the asset manifest names no JavaScript entrypoint");
const entryUrl = `/${entry.replace(/^\//, "")}`;

let html = fs.readFileSync(indexPath, "utf8");
if (html.includes("data-bundle-start")) {
  console.log("the bundle already starts after the first frame");
  process.exit(0);
}

const ENTRY_TAG = new RegExp(
  `<script[^>]*\\bsrc="${entryUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*>\\s*</script>`,
);
if (!ENTRY_TAG.test(html)) fail(`build/index.html does not load ${entryUrl}`);
html = html.replace(ENTRY_TAG, "");

const bootstrap =
  `<script data-bundle-start>(function(){` +
  `var started=false,tries=0;` +
  `function load(){` +
  `var script=document.createElement("script");` +
  `script.src=${JSON.stringify(entryUrl)};` +
  // Marked as retrying so the page's error handler skips it; only a final failure is reported.
  `script.setAttribute("data-retrying","");` +
  // Only a failed request lands here; a bundle that throws raises a window error.
  // The hashed file name is known only to the document, so the reporter decides whether to reload it.
  `script.onerror=function(){` +
  `if(++tries<3){setTimeout(load,600*tries);return}` +
  `var r=window.__reporter,m="Failed to load script: "+script.src;` +
  `if(r&&r.recover){r.recover(script.src,m)}` +
  `else if(r&&r.report){r.report("resource",m)}};` +
  `document.head.appendChild(script)}` +
  `function start(){if(started)return;started=true;load()}` +
  // Two frames: the first is the paint, the second proves it landed. The timer
  // covers background tabs, which draw no frames.
  `requestAnimationFrame(function(){requestAnimationFrame(start)});` +
  `setTimeout(start,3000)})()</script>`;

if (!html.includes("</body>"))
  fail("build/index.html has no body to write into");
html = html.replace("</body>", `${bootstrap}</body>`);
fs.writeFileSync(indexPath, html);
console.log(`${path.basename(entryUrl)} now starts after the first frame`);
