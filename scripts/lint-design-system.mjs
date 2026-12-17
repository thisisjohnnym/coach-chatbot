import fs from "node:fs";
import path from "node:path";

const SRC_DIR = path.resolve("src");

const RAW_PALETTE_RE =
  /\b(?:bg|text|border|ring|from|via|to|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:\d+|50|950)\b/;

const ARBITRARY_CLASS_RE = /\b[a-z-]+-\[[^\]]+\]/;
const FIGMA_TEMP_URL_RE = /figma\.com\/api\/mcp\/asset/;
const TRANSITION_ALL_RE = /\btransition-all\b/;

// Token names retired in the Dec 2026 cleanup, mapped to what replaces them.
// Keeps old muscle memory and stale Figma/Dev Mode snippets out of the codebase.
const RETIRED_TOKENS = {
  surface: "paper",
  "surface-muted": "well",
  "surface-photo": "photo",
  "surface-tabs": "ink-soft",
  "surface-portrait": "portrait",
  "surface-orb": "orb",
  "surface-orb-glow": "(deleted)",
  "surface-modal-scrim": "scrim-modal",
  "surface-recommend": "success",
  "surface-scrollbar": "(deleted)",
  "surface-sheet": "sheet",
  "surface-sheet-wash": "sheet-wash",
  "surface-scrim": "scrim",
  "surface-tile": "tile",
  "surface-tile-hover": "tile-hover",
  "surface-glass": "glass",
  "surface-dock": "dock",
  "surface-selector": "selector",
  "surface-active": "active",
  "surface-user": "user",
  "ink-primary": "ink",
  "ink-charcoal": "ink-soft",
  "ink-inverse": "paper",
  "ink-inverse-muted": "paper-muted",
  "ink-inverse-soft": "(deleted)",
  "ink-sheet": "on-sheet",
  "ink-sheet-soft": "on-sheet-soft",
  "ink-sheet-muted": "on-sheet-muted",
  "ink-subtle": "on-sheet-faint",
  "ink-user": "on-user",
  "border-strong": "ink",
  "border-subtle": "line",
  "border-faint": "line-faint",
  "border-chip": "line-bold",
  "border-search": "line-strong",
  "border-glass": "line-glass",
  "border-glass-soft": "line-glass-soft",
  "border-dashed": "line-dashed",
  "border-divider": "line-divider",
  "border-dock": "line-dock",
  "stroke-ai-cyan": "ai-cyan",
  "stroke-ai-gold": "ai-gold",
  "stroke-ai-magenta": "ai-magenta",
};
const COLOR_PREFIXES =
  "bg|text|border|ring|fill|stroke|outline|divide|decoration|accent|caret|shadow|placeholder|from|via|to";
const RETIRED_COLOR_RE = new RegExp(
  `(?<![a-zA-Z0-9_-])(?:${COLOR_PREFIXES})-(${Object.keys(RETIRED_TOKENS)
    .sort((a, b) => b.length - a.length)
    .join("|")})(?![a-zA-Z0-9_-])`,
  "g",
);

// `var(--color-surface)` inside an SVG fill resolves to nothing once the token is gone,
// so the shape silently renders transparent. The class-prefix regex above cannot see these.
const RETIRED_VAR_RE = new RegExp(
  `var\\(\\s*--color-(${Object.keys(RETIRED_TOKENS)
    .sort((a, b) => b.length - a.length)
    .join("|")})\\s*[,)]`,
  "g",
);

const RETIRED_RADII = {
  sharp: "xs",
  slot: "sm",
  card: "md",
  tile: "lg",
  bubble: "xl",
  sheet: "2xl",
  dock: "3xl",
  pill: "full",
  stage: "(deleted)",
};
const RETIRED_RADIUS_RE = new RegExp(
  `(?<![a-zA-Z0-9_-])rounded-(?:(?:t|r|b|l|s|e|tl|tr|br|bl)-)?(${Object.keys(RETIRED_RADII).join("|")})(?![a-zA-Z0-9_-])`,
  "g",
);

const RETIRED_TRACKING = { items: "lg", "tight-title": "tight" };
const RETIRED_TRACKING_RE = new RegExp(
  `(?<![a-zA-Z0-9_-])tracking-(${Object.keys(RETIRED_TRACKING)
    .sort((a, b) => b.length - a.length)
    .join("|")})(?![a-zA-Z0-9_-])`,
  "g",
);

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(tsx?|css)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const violations = [];

for (const file of walk(SRC_DIR)) {
  const rel = path.relative(process.cwd(), file);
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split("\n");

  lines.forEach((line, idx) => {
    const prev = idx > 0 ? lines[idx - 1] : "";
    const hasEscape =
      line.includes("design-system-escape:") ||
      prev.includes("design-system-escape:");

    if (FIGMA_TEMP_URL_RE.test(line)) {
      violations.push(`${rel}:${idx + 1} Temporary Figma asset URL is forbidden.`);
    }

    if (TRANSITION_ALL_RE.test(line)) {
      violations.push(`${rel}:${idx + 1} "transition-all" is forbidden; specify exact properties.`);
    }

    for (const m of line.matchAll(RETIRED_COLOR_RE)) {
      violations.push(
        `${rel}:${idx + 1} Retired token "${m[1]}" — use "${RETIRED_TOKENS[m[1]]}" (see docs/design/tokens.md).`,
      );
    }

    for (const m of line.matchAll(RETIRED_VAR_RE)) {
      violations.push(
        `${rel}:${idx + 1} Retired token var(--color-${m[1]}) resolves to nothing — use "--color-${RETIRED_TOKENS[m[1]]}" (see docs/design/tokens.md).`,
      );
    }

    for (const m of line.matchAll(RETIRED_RADIUS_RE)) {
      violations.push(
        `${rel}:${idx + 1} Retired radius "rounded-${m[1]}" — use "rounded-${RETIRED_RADII[m[1]]}" (see docs/design/tokens.md).`,
      );
    }

    for (const m of line.matchAll(RETIRED_TRACKING_RE)) {
      violations.push(
        `${rel}:${idx + 1} Retired tracking "tracking-${m[1]}" — use "tracking-${RETIRED_TRACKING[m[1]]}" (see docs/design/tokens.md).`,
      );
    }

    if (file.endsWith(".tsx") || file.endsWith(".ts")) {
      if (RAW_PALETTE_RE.test(line) && !hasEscape) {
        violations.push(`${rel}:${idx + 1} Non-semantic Tailwind palette utility found: ${line.trim()}`);
      }
      if (ARBITRARY_CLASS_RE.test(line) && !hasEscape) {
        violations.push(`${rel}:${idx + 1} Arbitrary Tailwind value found: ${line.trim()}`);
      }
      if (line.includes("style={{") && !hasEscape) {
        violations.push(`${rel}:${idx + 1} Unlogged inline style={{...}} found (requires // design-system-escape: reason).`);
      }
      if (/\brelative\b/.test(line) && !line.includes("layout-relative-needed:") && !prev.includes("layout-relative-needed:")) {
        violations.push(`${rel}:${idx + 1} Unnecessary "relative" positioning found (use stack-grid/stack-cell or document // layout-relative-needed: reason).`);
      }
    }
  });
}

// Theme parity: every [data-theme] block must define the same --t-* set.
// A missing role silently inherits the previous theme's value, which is how
// white-on-white text and dark halos on light sheets get shipped.
const themeCss = fs.readFileSync(path.join(SRC_DIR, "index.css"), "utf8");
const themeBlocks = new Map();
for (const m of themeCss.matchAll(
  /(?:^|\n)(?::root,\s*)?\[data-theme="([a-z]+)"\]\s*\{([^}]*)\}/g,
)) {
  const roles = new Set(
    [...m[2].matchAll(/--t-([a-z0-9-]+)\s*:/g)].map((r) => r[1]),
  );
  themeBlocks.set(m[1], roles);
}

const allRoles = new Set([...themeBlocks.values()].flatMap((s) => [...s]));
for (const [theme, roles] of themeBlocks) {
  for (const role of allRoles) {
    if (!roles.has(role)) {
      violations.push(
        `src/index.css [data-theme="${theme}"] is missing --t-${role}; it would inherit another theme's value.`,
      );
    }
  }
}

if (violations.length > 0) {
  console.error("Design system & layout lint violations:\n" + violations.map((v) => `  - ${v}`).join("\n"));
  process.exit(1);
} else {
  console.log("Design system & layout contract passed with 0 violations.");
}
