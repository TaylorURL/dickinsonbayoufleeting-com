#!/usr/bin/env node
// Every Tailwind scale here is replaced, not extended, so a class naming a
// missing step compiles to nothing with no warning. This fails lint on those.
const fs = require("fs");
const path = require("path");
const resolveConfig = require("tailwindcss/resolveConfig");

const ROOT = path.join(__dirname, "..");
const theme = resolveConfig(
  require(path.join(ROOT, "tailwind.config.js")),
).theme;

const CORNER = /^(?:t|r|b|l|s|e|tl|tr|br|bl|ss|se|es|ee)-/;

// text-* covers a type step, a color and these keywords; a token is wrong only if it's none.
const TEXT_KEYWORDS = new Set([
  "left",
  "center",
  "right",
  "justify",
  "start",
  "end",
  "wrap",
  "nowrap",
  "balance",
  "pretty",
  "ellipsis",
  "clip",
]);

// Each utility must be checked against the scale it really reads: h-* has steps
// the spacing scale lacks, so checking it against spacing gives false failures.
const SCALES = [
  ["min-h", theme.minHeight],
  ["min-w", theme.minWidth],
  ["max-w", theme.maxWidth],
  ["max-h", theme.maxHeight],
  ["scroll-mt", theme.scrollMargin],
  ["scroll-m", theme.scrollMargin],
  ["scroll-p", theme.scrollPadding],
  ["translate-x", theme.translate],
  ["translate-y", theme.translate],
  ["space-x", theme.space],
  ["space-y", theme.space],
  ["inset-x", theme.inset],
  ["inset-y", theme.inset],
  ["gap-x", theme.gap],
  ["gap-y", theme.gap],
  ["inset", theme.inset],
  ["gap", theme.gap],
  ["mt", theme.margin],
  ["mr", theme.margin],
  ["mb", theme.margin],
  ["ml", theme.margin],
  ["mx", theme.margin],
  ["my", theme.margin],
  ["pt", theme.padding],
  ["pr", theme.padding],
  ["pb", theme.padding],
  ["pl", theme.padding],
  ["px", theme.padding],
  ["py", theme.padding],
  ["top", theme.inset],
  ["right", theme.inset],
  ["bottom", theme.inset],
  ["left", theme.inset],
  ["basis", theme.flexBasis],
  ["size", theme.size || theme.spacing],
  ["m", theme.margin],
  ["p", theme.padding],
  ["w", theme.width],
  ["h", theme.height],
  ["tracking", theme.letterSpacing],
  ["duration", theme.transitionDuration],
  ["shadow", theme.boxShadow],
  ["z", theme.zIndex],
  ["rounded", theme.borderRadius, { trim: CORNER }],
  [
    "text",
    theme.fontSize,
    {
      also: (key) => key in theme.textColor || TEXT_KEYWORDS.has(key),
    },
  ],
];

// SVG path data looks like a class list, so it is skipped by shape.
const PATH_DATA = /^[MmLlHhVvCcSsQqTtAaZz0-9\s.,+-]+$/;
const STRING = /"([^"\n]*)"|'([^'\n]*)'|`([^`]*)`/g;

function sources(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...sources(full));
    else if (/\.(js|jsx)$/.test(entry.name)) found.push(full);
  }
  return found;
}

// Arbitrary values like w-[3px] carry their own length and are skipped.
function step(token) {
  const bare = token.slice(token.lastIndexOf(":") + 1).replace(/^-/, "");
  if (bare.includes("[")) return null;
  for (const [prefix, scale, options = {}] of SCALES) {
    if (!bare.startsWith(prefix + "-")) continue;
    if (!scale) return null;
    const key = options.trim
      ? bare.slice(prefix.length + 1).replace(options.trim, "")
      : bare.slice(prefix.length + 1);
    if (key in scale) return null;
    if (options.also && options.also(key)) return null;
    return { utility: bare, prefix, scale };
  }
  return null;
}

const failures = [];
for (const file of sources(path.join(ROOT, "src"))) {
  const text = fs.readFileSync(file, "utf8");
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    for (const match of line.matchAll(STRING)) {
      const literal = match[1] ?? match[2] ?? match[3] ?? "";
      if (!literal.trim() || PATH_DATA.test(literal)) continue;
      for (const token of literal.split(/[\s${}()]+/)) {
        if (!token) continue;
        const bad = step(token);
        if (bad) {
          failures.push({
            file: path.relative(ROOT, file),
            line: i + 1,
            ...bad,
          });
        }
      }
    }
  });
}

if (failures.length) {
  console.error(
    `\n${failures.length} utility(s) name a step this project's scales do not carry.`,
  );
  console.error(
    "Each compiles to no CSS at all, so what it was meant to do is simply absent.\n",
  );
  for (const f of failures) {
    console.error(
      `  ${f.file}:${f.line}  ${f.utility}\n      ${f.prefix}-* accepts: ${Object.keys(f.scale).join(", ")}`,
    );
  }
  console.error("");
  process.exit(1);
}

console.log("Scales: every utility in src resolves to a real step.");
