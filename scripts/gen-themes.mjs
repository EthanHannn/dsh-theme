// dsh-themes — theme pack generator.
//
// Single source of truth for every theme family in the pack. Each file in
// families/ exports one family: `{ id, names: { zh, en }, light: {…params},
// dark: {…params} }` plus optional `styles: ["minimal", "vivid"]` (default
// both), optional `vivid: { light, dark }` param overrides, and optional
// `kin: "<family-id>"` when the family re-exports another family's palette
// (the settings row then renders the two as one palette group). This script expands each family's parameters into the
// full --dsw-* token vocabulary that the harness ThemeRuntime consumes
// (neutral ramp + static accent ramps + alias layer + specific surfaces +
// shiki syntax slots), writes per-skin token tables to themes/*.json, and
// embeds the whole catalog into lib/client.js from lib/client.tpl.js.
//
// Adding a new theme = dropping one file into families/ and re-running
// this script. No dependencies, Node 20+.
//
// Usage: node scripts/gen-themes.mjs

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { webpDimensions } from "./wallpaper-layout.mjs";
import { bundleCatalog } from "./catalog-bundle.mjs";
import { buildArtworkVariants, interfaceDecor } from "./artwork-variants.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Literal CSS color-mix string: `pct`% of `color` over `base`. */
const mix = (color, pct, base) => `color-mix(in srgb, ${color} ${pct}%, ${base})`;

/**
 * Expand the 11 anchor stops of a neutral ramp into the full 21-stop
 * vocabulary (midpoints are 50% mixes of the adjacent anchors), keyed by
 * stop name.
 */
function expandRamp(a) {
  return {
    "00": a["00"],
    "50": mix(a["00"], 50, a["60"]),
    "60": a["60"],
    "75": mix(a["60"], 50, a["100"]),
    "100": a["100"],
    "150": mix(a["100"], 50, a["200"]),
    "200": a["200"],
    "250": mix(a["200"], 50, a["300"]),
    "300": a["300"],
    "400": mix(a["300"], 50, a["500"]),
    "500": a["500"],
    "550": mix(a["500"], 50, a["600"]),
    "600": a["600"],
    "700": mix(a["600"], 50, a["750"]),
    "750": a["750"],
    "800": mix(a["750"], 50, a["850"]),
    "850": a["850"],
    "875": mix(a["850"], 50, a["900"]),
    "900": a["900"],
    "950": mix(a["900"], 50, a["1000"]),
    "1000": a["1000"],
  };
}

/** Build the complete token table for one skin from its parameters. */
function buildTokens(mode, p) {
  const light = mode === "light";
  const r = expandRamp(p.ramp);
  // Tint bases, following the reference token sheets: tints aimed at the
  // paper mix toward the light end of the ramp, tints aimed at depth mix
  // toward the dark end (900 on light skins, 850 on dark skins).
  const lo = r["00"];
  const hi = light ? r["900"] : r["850"];
  const t = {};

  // -- neutral ramp (plain + bluish twins) -------------------------------
  for (const [stop, value] of Object.entries(r)) {
    t[`--dsw-static-neutral-bluish-${stop}`] = value;
    t[`--dsw-static-neutral-${stop}`] = value;
  }

  // -- static accent ramps ------------------------------------------------
  // brand ramp (the harness's own "deepseek" slots, reclaimed for the family brand)
  t["--dsw-static-deepseek-50"] = mix(p.brand, light ? 60 : 55, lo);
  t["--dsw-static-deepseek-100"] = mix(p.brand, light ? 40 : 35, lo);
  t["--dsw-static-deepseek-200"] = p.brandSoft;
  t["--dsw-static-deepseek-300"] = mix(p.brand, light ? 75 : 70, light ? lo : hi);
  t["--dsw-static-deepseek-400"] = p.brand;
  t["--dsw-static-deepseek-450"] = p.brand;
  t["--dsw-static-deepseek-500"] = p.brand;
  t["--dsw-static-deepseek-600"] = mix(p.brand, light ? 65 : 60, hi);
  t["--dsw-static-deepseek-800"] = mix(p.brand, 30, hi);
  t["--dsw-static-deepseek-900"] = mix(p.brand, light ? 18 : 20, hi);
  t["--dsw-static-deepseek-700-delete"] = mix(p.brand, 45, hi);

  // blue ramp (links / info). The 450/500 core follows the brand by
  // default; families whose brand is too light for link text on the paper
  // (e.g. chainsaw's Pochita orange) set `blueCore` to a text-safe variant.
  t["--dsw-static-blue-50"] = mix(p.blue, 55, lo);
  t["--dsw-static-blue-75"] = mix(p.blue, 35, lo);
  t["--dsw-static-blue-100"] = mix(p.blue, light ? 28 : 25, lo);
  t["--dsw-static-blue-300"] = mix(p.blue, light ? 78 : 75, light ? lo : hi);
  t["--dsw-static-blue-400"] = mix(p.blue, light ? 88 : 85, light ? lo : hi);
  t["--dsw-static-blue-450"] = p.blueCore ?? p.brand;
  t["--dsw-static-blue-500"] = p.blueCore ?? p.brand;
  t["--dsw-static-blue-600"] = mix(p.blue, 70, hi);
  t["--dsw-static-blue-800"] = mix(p.blue, 50, hi);
  t["--dsw-static-blue-900"] = mix(p.blue, 35, hi);
  t["--dsw-static-blue-950"] = mix(p.blue, 25, hi);
  t["--dsw-static-blue-50p"] = mix(p.blue, light ? 48 : 45, lo);

  // green ramp (success)
  t["--dsw-static-green-100"] = mix(p.success, light ? 35 : 30, lo);
  t["--dsw-static-green-400"] = mix(p.success, light ? 80 : 75, light ? lo : hi);
  t["--dsw-static-green-500"] = p.success;
  t["--dsw-static-green-900"] = mix(p.success, 35, hi);

  // red ramp (error)
  t["--dsw-static-red-50"] = mix(p.error, light ? 45 : 40, lo);
  t["--dsw-static-red-100"] = mix(p.error, light ? 28 : 25, lo);
  t["--dsw-static-red-400"] = mix(p.error, light ? 78 : 75, light ? lo : hi);
  t["--dsw-static-red-500"] = p.error;
  t["--dsw-static-red-600"] = mix(p.error, light ? 68 : 65, hi);
  t["--dsw-static-red-900"] = mix(p.error, 35, hi);

  // amber ramp (warning)
  t["--dsw-static-amber-100"] = mix(p.amberSoft, light ? 35 : 30, lo);
  t["--dsw-static-amber-400"] = mix(p.amberSoft, light ? 88 : 85, light ? lo : hi);
  t["--dsw-static-amber-500"] = p.amber;
  t["--dsw-static-amber-600"] = p.amber;
  t["--dsw-static-amber-900"] = mix(p.amber, 40, hi);

  // -- signature accents ---------------------------------------------------
  // Family-specific signature variables (--dsw-gnd-*, --dsw-csm-*, …),
  // emitted verbatim so per-family token tables stay stable.
  for (const [key, value] of Object.entries(p.signature)) {
    t[key] = value;
  }
  // Pack-wide generic accents: the surface-tint rules in lib/client.tpl.js
  // reference these so the rules work unchanged for every family.
  // - accent:        the family brand (focus color)
  // - accent-soft:   a lighter brand variant
  // - signature:     the family's second signature color (gundam red,
  //                  chainsaw blood red, …) — decorative accents, not
  //                  state semantics
  t["--dsw-pack-accent"] = p.brand;
  t["--dsw-pack-accent-soft"] = p.brandSoft;
  t["--dsw-pack-signature"] = p.signatureAccent;
  // accent reserved for deep colored surfaces (the vivid sidebar): the
  // one color guaranteed to pop on the family's dark fill
  t["--dsw-pack-deep-accent"] = p.deepAccent;
  // solid ground color painted on <body> by the vivid rules, underneath
  // the (possibly translucent) bg-base surfaces and the wallpaper veil
  t["--dsw-pack-paper"] = p.paper ?? p.bgBase;

  // -- alias layer ---------------------------------------------------------
  t["--dsw-alias-bg-base"] = p.bgBase;
  t["--dsw-alias-bg-layer-1"] = p.layer1;
  t["--dsw-alias-bg-layer-2"] = p.layer2;
  t["--dsw-alias-bg-layer-3"] = p.layer3;
  t["--dsw-alias-bg-overlay"] = p.overlay;
  t["--dsw-alias-bg-mask-1"] = p.masks[0];
  t["--dsw-alias-bg-mask-2"] = p.masks[1];
  t["--dsw-alias-bg-mask-3"] = p.masks[2];
  t["--dsw-alias-bg-module-platform"] = p.layer2;
  t["--dsw-alias-bg-multi-select"] = p.layer2;
  t["--dsw-alias-bg-skeleton"] = p.skeleton;
  t["--dsw-alias-border-l1"] = p.borders[0];
  t["--dsw-alias-border-l2"] = p.borders[1];
  t["--dsw-alias-border-l3"] = p.borders[2];
  t["--dsw-alias-border-l4"] = p.borders[3];
  t["--dsw-alias-label-primary"] = p.textPrimary;
  t["--dsw-alias-label-secondary"] = p.textSecondary;
  t["--dsw-alias-label-tertiary"] = p.textTertiary;
  t["--dsw-alias-label-caption"] = p.textTertiary;
  t["--dsw-alias-label-dimmed"] = p.textTertiary;
  t["--dsw-alias-label-deep-diving"] = mix(p.brand, 55, p.textPrimary);
  t["--dsw-alias-label-deep-diving-shimmer"] = mix(p.brand, 65, light ? p.paper ?? p.bgBase : p.textPrimary);
  t["--dsw-alias-chart-messages"] = p.brand;
  t["--dsw-alias-chart-system"] = p.textTertiary;
  t["--dsw-alias-chart-tools"] = p.shiki.parameter;
  for (const [state, color] of [["added", p.success], ["deleted", p.error]]) {
    const background = p.paper ?? p.bgBase;
    t[`--dsw-alias-code-diff-${state}`] = mix(color, light ? 8 : 12, background);
    t[`--dsw-alias-file-diff-${state}-bg`] = mix(color, light ? 10 : 14, background);
    t[`--dsw-alias-file-diff-${state}-gutter`] = mix(color, light ? 18 : 23, background);
    t[`--dsw-alias-file-diff-${state}-marker`] = color;
  }
  t["--dsw-alias-json-tree-hover"] = p.interactive.hover;
  t["--dsw-alias-json-tree-icon"] = p.shiki.comment;
  t["--dsw-alias-json-tree-keyword"] = p.shiki.keyword;
  t["--dsw-alias-json-tree-number"] = p.shiki.constant;
  t["--dsw-alias-json-tree-property"] = p.shiki.parameter;
  t["--dsw-alias-json-tree-punctuation"] = p.shiki.punctuation;
  t["--dsw-alias-json-tree-string"] = p.shiki.string;
  t["--dsw-alias-bg-document-preview"] = p.paper ?? p.bgBase;
  t["--dsw-alias-label-document-preview"] = p.textPrimary;
  t["--dsw-alias-card-fill"] = p.layer2;
  t["--dsw-alias-card-fill-hover"] = p.interactive.hoverSolid;
  t["--dsw-alias-brand-primary"] = p.brand;
  t["--dsw-alias-brand-text"] = p.brandText;
  t["--dsw-alias-button-primary-hover"] = p.brandHover;
  t["--dsw-alias-button-primary-dimmed"] = p.layer2;
  t["--dsw-alias-button-elevated-fill"] = p.elevatedFill;
  t["--dsw-alias-button-floating-fill"] = p.floatingFill;
  t["--dsw-alias-button-floating-hover"] = p.floatingHover;
  t["--dsw-alias-button-ghost-active-border"] = p.ghostBorder;
  t["--dsw-alias-button-ghost-active-fill"] = p.ghostFill;
  t["--dsw-alias-button-ghost-active-hover"] = p.ghostHover;
  t["--dsw-alias-state-business-primary"] = p.brand;
  t["--dsw-alias-state-business-tertiary"] = p.layer2;
  t["--dsw-alias-state-error-primary"] = p.error;
  t["--dsw-alias-state-error-secondary"] = p.error;
  t["--dsw-alias-state-success-primary"] = p.success;
  t["--dsw-alias-state-success-secondary"] = p.success;
  t["--dsw-alias-state-success-tertiary"] = p.layer2;
  t["--dsw-alias-state-warn-label"] = p.warnLabel;
  t["--dsw-alias-state-warn-primary"] = p.warn;
  t["--dsw-alias-state-warn-secondary"] = p.warn;
  t["--dsw-alias-state-warn-tertiary"] = p.layer2;
  t["--dsw-alias-interactive-bg-hover"] = p.interactive.hover;
  t["--dsw-alias-interactive-bg-active"] = p.interactive.active;
  t["--dsw-alias-interactive-bg-hover-accent"] = p.interactive.hoverAccent;
  t["--dsw-alias-interactive-bg-hover-danger"] = p.interactive.hoverDanger;
  t["--dsw-alias-interactive-bg-hover-solid"] = p.interactive.hoverSolid;
  t["--dsw-alias-markdown-code-block"] = p.md.codeBlock;
  t["--dsw-alias-markdown-code-block-banner"] = p.md.banner;
  t["--dsw-alias-markdown-code-segment-selected"] = p.md.segSelected;
  t["--dsw-alias-markdown-code-segment-unselected"] = p.md.segUnselected;
  t["--dsw-alias-markdown-citation"] = p.layer2;
  t["--dsw-alias-markdown-inline-code"] = p.layer2;
  t["--dsw-alias-markdown-placeholder"] = p.layer2;
  t["--dsw-alias-markdown-tag"] = p.layer2;
  t["--dsw-alias-toast-bg"] = p.toastBg;
  t["--dsw-alias-toast-label"] = p.textPrimary;
  t["--dsw-alias-tooltip-bg"] = p.tooltipBg;
  t["--dsw-alias-tooltip-label"] = p.textPrimary;
  t["--dsw-alias-separator-primary"] = p.separator;
  t["--dsw-alias-scrollbar-bg-l1"] = p.scrollbar[0];
  t["--dsw-alias-scrollbar-bg-l2"] = p.scrollbar[1];
  t["--dsw-alias-scrollbar-hover-l1"] = p.scrollbar[2];
  t["--dsw-alias-scrollbar-hover-l2"] = p.scrollbar[2];
  t["--dsw-alias-bg-mask-photo"] = "rgba(0, 0, 0, 0.88)";
  t["--dsw-alias-bg-mask-drop"] = p.maskDrop;
  t["--dsw-alias-border-inverted"] = p.borderInverted[0];
  t["--dsw-alias-border-inverted2"] = p.borderInverted[1];
  t["--dsw-alias-border-l2-darkmode-thin"] = p.borderThin;
  t["--dsw-alias-brand-primary-invert"] = p.brandInvert;
  t["--dsw-alias-brand-primary-new-colorprimary-new-color"] = p.brand;
  t["--dsw-alias-button-contrast-fill"] = p.brandInvert;
  t["--dsw-alias-button-info-fill"] = p.brand;
  t["--dsw-alias-button-info-hover"] = p.infoHover;
  t["--dsw-alias-button-primary-fill"] = p.brand;
  t["--dsw-alias-button-tool-bar-fill"] = p.toolbar[0];
  t["--dsw-alias-button-tool-bar-fill-invisible"] = p.toolbar[1];
  t["--dsw-alias-button-tool-bar-hover"] = p.toolbar[2];
  t["--dsw-alias-label-primary-bluish"] = p.textPrimary;
  t["--dsw-alias-label-primary-dimmed"] = p.textSecondary;
  t["--dsw-alias-label-primary-foreground"] = p.labelForeground;
  t["--dsw-alias-label-primary-inverted"] = p.labelInverted;

  // -- specific surfaces ---------------------------------------------------
  t["--dsw-specific-sidebar-fill"] = p.sidebar.fill;
  t["--dsw-specific-sidebar-nav-item-active"] = p.sidebar.active;
  // Harness paints the question card's "recommended" badge with this token as
  // its plate and --dsw-alias-button-info-fill as the label ink. Vivid skins
  // pass a solid accent here, which would make that label vanish into its own
  // plate; normalize solid accents to a translucent wash like the built-in
  // palettes, while leaving the hand-tuned rgba() values untouched.
  const activeAccent = p.sidebar.activeAccent;
  t["--dsw-specific-sidebar-nav-item-active-accent"] = /^#[0-9a-f]{6}$/i.test(activeAccent)
    ? `color-mix(in srgb, ${activeAccent} ${light ? 14 : 20}%, transparent)`
    : activeAccent;
  t["--dsw-specific-sidebar-nav-item-hover"] = p.sidebar.hover;
  t["--dsw-specific-bubble"] = p.layer2;
  t["--dsw-specific-bubble-highlight"] = p.bubbleHighlight;
  t["--dsw-specific-input-major"] = p.inputMajor;
  t["--dsw-specific-login-input"] = p.loginInput;
  t["--dsw-specific-menu"] = p.layer2;
  t["--dsw-specific-guide-hero"] = mix(p.brand, light ? 8 : 12, p.layer2);
  t["--dsw-specific-selector"] = p.selector;
  t["--dsw-specific-tip"] = p.layer2;

  // -- shiki syntax slots ----------------------------------------------------
  t["--shiki-foreground"] = p.shiki.foreground;
  t["--shiki-background"] = p.shiki.background;
  t["--shiki-token-constant"] = p.shiki.constant;
  t["--shiki-token-string"] = p.shiki.string;
  t["--shiki-token-comment"] = p.shiki.comment;
  t["--shiki-token-keyword"] = p.shiki.keyword;
  t["--shiki-token-parameter"] = p.shiki.parameter;
  t["--shiki-token-function"] = p.shiki.function;
  t["--shiki-token-string-expression"] = p.shiki.string;
  t["--shiki-token-punctuation"] = p.shiki.punctuation;
  t["--shiki-token-link"] = p.shiki.link;

  return t;
}

// ---------------------------------------------------------------------------

// Discover families (sorted filenames → deterministic output).
const familyDir = join(root, "families");
const familyFiles = readdirSync(familyDir).filter((f) => f.endsWith(".mjs")).sort();
if (familyFiles.length === 0) throw new Error("families/ holds no .mjs files");

// Every skin must expose the identical shared token vocabulary. Family
// signature variables (--dsw-gnd-*, --dsw-csm-*, …) differ per family by
// design, so they are excluded from the comparison.
const built = [];
const catalog = [];

/**
 * Optional asset for a skin, embedded as a data URI:
 * families/assets/<name>.webp. Returns the CSS url(...) value, or null
 * when the asset does not exist. Wallpapers/panels/pals are transparent-
 * background cutouts, so they composite cleanly on any surface tint.
 */
function assetDataUri(name) {
  const file = join(familyDir, "assets", `${name}.webp`);
  if (!existsSync(file)) return null;
  return `data:image/webp;base64,${readFileSync(file).toString("base64")}`;
}

function assetValue(name) {
  const uri = assetDataUri(name);
  return uri ? `url("${uri}")` : null;
}

const FLUID_MODES = new Set(["sway", "flame", "water", "spark"]);
const GLOW_A_MODES = new Set(["beacon", "breathe", "beam", "screen"]);

function buildWallpaperMotion(family, artworks) {
  if (!family.wallpaperMotion) return {};
  if (typeof family.wallpaperMotion !== "object") {
    throw new Error(`${family.id}: wallpaperMotion must be a scene map with WebGL mask specs`);
  }
  const scenes = [["original", family.id], ...artworks.map(({ id }) => [id, `${family.id}-${id}`])];
  const validIds = new Set(scenes.map(([id]) => id));
  for (const key of Object.keys(family.wallpaperMotion)) {
    if (!validIds.has(key)) throw new Error(`${family.id}: wallpaperMotion references unknown scene "${key}"`);
  }
  const entries = {};
  for (const [id, prefix] of scenes) {
    const sceneSpec = family.wallpaperMotion[id];
    if (!sceneSpec) continue;
    const modes = {};
    for (const mode of ["light", "dark"]) {
      const spec = sceneSpec[mode];
      if (!spec) continue;
      const maskName = `${prefix}-motion-mask-${mode}`;
      const maskFile = join(familyDir, "assets", `${maskName}.webp`);
      const dims = webpDimensions(readFileSync(maskFile));
      if (dims.width < 32 || dims.height < 32 || dims.width > 512 || dims.height > 512) {
        throw new Error(`${maskFile}: motion mask should be a compact RGB control mask (32–512 px)`);
      }
      if (spec.fluid && !FLUID_MODES.has(spec.fluid.mode)) {
        throw new Error(`${family.id}/${id}/${mode}: unknown fluid mode "${spec.fluid.mode}"`);
      }
      if (spec.glowA && !GLOW_A_MODES.has(spec.glowA.mode)) {
        throw new Error(`${family.id}/${id}/${mode}: unknown glowA mode "${spec.glowA.mode}"`);
      }
      if (spec.floaters && (!Array.isArray(spec.floaters) || spec.floaters.length > 4)) {
        throw new Error(`${family.id}/${id}/${mode}: floaters must be an array of at most 4 regions`);
      }
      modes[mode] = { mask: assetDataUri(maskName), ...spec };
    }
    if (Object.keys(modes).length) entries[id] = modes;
  }
  if (!Object.keys(entries).length) throw new Error(`${family.id}: wallpaperMotion has no valid scene specs`);
  return { wallpaperMotion: entries };
}

/**
 * 头部装饰构图参数。延展时绘制在标题行，限于标题时保留原图绘制尺寸，
 * 由标题容器裁切可见范围；两种范围共用横幅与旧式漫画图的构图参数。
 * - "panel": the classic right-end manga panel (auto height, melts at the
 *   bottom edge), plus the small accent chip behind its top corner;
 * - "banner": a wide atmospheric scroll spanning the whole header strip
 *   (cover, anchored right-center, fading in from the left over the text
 *   zone, melting into the chat below). The accent chip steps aside — the
 *   scroll carries the decoration on its own.
 * Every skin emits the full set so the shared vocabulary check holds.
 */
function headerArtTokens(kind, bakedHorizontalFade = false) {
  if (kind === "banner") {
    const softMask = "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.55) 30%, #000 52%, #000 82%, transparent 98%), linear-gradient(#000 55%, transparent 92%)";
    // Baked paper colors can still differ from the live header background.
    // Feather both edges to transparency, keeping the central artwork clear.
    const wideMask = "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.18) 2%, rgba(0, 0, 0, 0.65) 5%, #000 9%, #000 86%, rgba(0, 0, 0, 0.65) 92%, rgba(0, 0, 0, 0.18) 97%, transparent 100%), linear-gradient(#000 74%, transparent 98%)";
    return {
      "--dsw-pack-header-art-left": "0px",
      "--dsw-pack-header-art-width": "auto",
      "--dsw-pack-header-art-position": "right center",
      "--dsw-pack-header-art-size": "cover",
      "--dsw-pack-header-art-mask": softMask,
      "--dsw-pack-header-art-wide-mask": bakedHorizontalFade ? wideMask : softMask,
      "--dsw-pack-header-chip": "none",
    };
  }
  return {
    "--dsw-pack-header-art-left": "auto",
    "--dsw-pack-header-art-width": "min(480px, 62%)",
    "--dsw-pack-header-art-position": "right top",
    "--dsw-pack-header-art-size": "auto 100%",
    "--dsw-pack-header-art-mask": "linear-gradient(#000 62%, transparent 96%)",
    "--dsw-pack-header-art-wide-mask": "linear-gradient(#000 62%, transparent 96%)",
    "--dsw-pack-header-chip": "block",
  };
}

/** All pal images of a family (assets/<id>-pal-N.webp), sorted, as data URIs. */
function palDataUris(familyId) {
  return readdirSync(join(familyDir, "assets"))
    .filter((f) => f.startsWith(`${familyId}-pal-`) && f.endsWith(".webp"))
    .sort()
    .map((f) => assetDataUri(f.slice(0, -".webp".length)))
    .filter(Boolean);
}

/** One-level merge: plain-object values merge, everything else replaces. */
function mergeParams(base, over) {
  if (!over) return base;
  const out = { ...base };
  for (const [key, value] of Object.entries(over)) {
    out[key] =
      value !== null && typeof value === "object" && !Array.isArray(value) && typeof base[key] === "object" && base[key] !== null
        ? { ...base[key], ...value }
        : value;
  }
  return out;
}

const categories = JSON.parse(readFileSync(join(familyDir, "categories.json"), "utf8"));

function buildIcons(family) {
  if (!family.icons) return {};
  const icons = {};
  for (const [glyph, source] of Object.entries(family.icons)) {
    for (const [weight, stroke] of [["regular", 1], ["medium", 1.3]]) {
      const markup = typeof source === "function" ? source(stroke) : source?.[weight];
      const svg = typeof markup === "string" ? markup.trim() : "";
      const id = `dsw-icon-${glyph}-${weight}`;
      const ids = [...svg.matchAll(/\s+id\s*=\s*(["'])(.*?)\1/gi)].map((match) => match[2]);
      if (!/^[a-z][a-z0-9-]*$/.test(glyph) ||
          !/^<svg\b[^>]*\bxmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>/i.test(svg) ||
          !/\bviewBox="[^"]+"/.test(svg) || !svg.endsWith("</svg>") ||
          !svg.includes("currentColor") || /<(?:style|script)\b/i.test(svg) ||
          new Set(ids).size !== ids.length || ids.some((name) => !name.startsWith(`${id}-`))) {
        throw new Error(`${family.id}: invalid ${glyph} ${weight} icon SVG`);
      }
      icons[id] = svg;
    }
  }
  return Object.keys(icons).length ? { icons } : {};
}

function validateSvgOrDataUri(owner, value, label) {
  if (value === undefined) return;
  if (typeof value !== "string") throw new Error(`${owner}: invalid ${label}`);
  const trimmed = value.trim();
  const isSvg = /^<svg\b[^>]*\bxmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>/i.test(trimmed) &&
    /\bviewBox="[^"]+"/.test(trimmed) && trimmed.endsWith("</svg>") && !/<(?:script|foreignObject)\b|\son[a-z]+\s*=/i.test(trimmed);
  const isDataUri = /^data:image\/(?:webp|png|svg\+xml);/i.test(trimmed);
  if (!isSvg && !isDataUri) throw new Error(`${owner}: invalid ${label}`);
}

function validateBrandDecor(owner, brand) {
  if (brand === undefined) return;
  if (!brand || typeof brand !== "object" || Array.isArray(brand)) throw new Error(`${owner}: decor.brand must be an object`);
  if (typeof brand.mark === "string") validateSvgOrDataUri(owner, brand.mark, "brand mark");
  else if (brand.mark && typeof brand.mark === "object") {
    validateSvgOrDataUri(owner, brand.mark.light, "brand mark (light)");
    validateSvgOrDataUri(owner, brand.mark.dark, "brand mark (dark)");
  } else if (brand.mark !== undefined) {
    throw new Error(`${owner}: invalid brand mark`);
  }
}

function validateSendButtonDecor(owner, sendButton) {
  if (sendButton === undefined) return;
  if (!sendButton || typeof sendButton !== "object" || Array.isArray(sendButton)) throw new Error(`${owner}: decor.sendButton must be an object`);
  if (typeof sendButton.icon === "string") validateSvgOrDataUri(owner, sendButton.icon, "sendButton icon");
  else if (sendButton.icon && typeof sendButton.icon === "object") {
    validateSvgOrDataUri(owner, sendButton.icon.light, "sendButton icon (light)");
    validateSvgOrDataUri(owner, sendButton.icon.dark, "sendButton icon (dark)");
  } else if (sendButton.icon !== undefined) {
    throw new Error(`${owner}: invalid sendButton icon`);
  }
}

for (const file of familyFiles) {
  const family = (await import(pathToFileURL(join(familyDir, file)).href)).default;
  if (
    !family?.id ||
    !family.names?.zh ||
    !family.names?.en ||
    !family.light?.signatureAccent ||
    !family.dark?.signatureAccent ||
    !family.light?.deepAccent ||
    !family.dark?.deepAccent
  ) {
    throw new Error(`families/${file}: must export { id, names: { zh, en }, light, dark } with signatureAccent + deepAccent per mode`);
  }
  // A family may restrict which styles it ships via `styles` (default:
  // both). The IP families ship vivid only — their restrained palettes
  // live on as the standalone neutral families (slate/umber).
  const famStyles = family.styles ?? ["minimal", "vivid"];
  const vividIcons = buildIcons(family);
  const skins = [];
  for (const mode of ["light", "dark"]) {
    const modeLabel = mode === "light" ? "Light" : "Dark";
    const wallpaper = assetValue(`${family.id}-${mode}`);
    const dimensions = wallpaper ? webpDimensions(readFileSync(join(familyDir, "assets", `${family.id}-${mode}.webp`))) : null;
    const panel = assetValue(`${family.id}-panel`);
    // Header scroll: <id>-banner-<mode>.webp, falling back to a shared
    // <id>-banner.webp. When present it supersedes the manga panel as the
    // skin's header artwork (the panel file itself stays in assets).
    const banner = assetValue(`${family.id}-banner-${mode}`) ?? assetValue(`${family.id}-banner`);
    const folder = assetValue(`${family.id}-folder-${mode}`);
    const folderOpen = assetValue(`${family.id}-folder-open-${mode}`);
    const sceneProps = assetValue(`${family.id}-props-${mode}`) ?? assetValue(`${family.id}-props`);
    // minimal skin: the restrained look, no imagery
    if (famStyles.includes("minimal")) {
      skins.push({
        id: `${family.id}-${mode}`,
        name: `${family.names.en} ${modeLabel}`,
        colorScheme: mode,
        tokens: {
          ...buildTokens(mode, family[mode]),
          "--dsw-pack-wallpaper": "none",
          "--dsw-pack-wallpaper-ratio": "1",
          "--dsw-pack-panel": "none",
          "--dsw-pack-folder": "none",
          "--dsw-pack-folder-open": "none",
          "--dsw-pack-scene-props": "none",
          "--dsw-pack-scene-props-secondary": "none",
          "--dsw-pack-scene-props-size": "contain",
          ...headerArtTokens("panel"),
        },
      });
    }
    // vivid skin: bolder params (tinted papers, brand sidebar) + imagery.
    // "Vivid" only goes into the name when the family also ships a minimal
    // skin — otherwise the vivid look is the family's only one.
    if (famStyles.includes("vivid")) {
      skins.push({
        id: `${family.id}-${mode}-vivid`,
        name: `${family.names.en} ${modeLabel}${famStyles.includes("minimal") ? " Vivid" : ""}`,
        colorScheme: mode,
        ...vividIcons,
        tokens: {
          ...buildTokens(mode, mergeParams(family[mode], family.vivid?.[mode])),
          "--dsw-pack-wallpaper": wallpaper ?? "none",
          "--dsw-pack-wallpaper-ratio": dimensions ? String(dimensions.width / dimensions.height) : "1",
          "--dsw-pack-panel": (banner ?? panel) ?? "none",
          "--dsw-pack-folder": folder ?? "none",
          "--dsw-pack-folder-open": folderOpen ?? folder ?? "none",
          "--dsw-pack-scene-props": sceneProps ?? folderOpen ?? folder ?? "none",
          "--dsw-pack-scene-props-secondary": sceneProps ? "none" : folder ?? "none",
          "--dsw-pack-scene-props-size": sceneProps ? "contain" : "142px 142px",
          ...headerArtTokens(banner ? "banner" : "panel", family.decor?.headerArt?.bakedHorizontalFade === true),
        },
      });
      if (!wallpaper) {
        console.warn(`warning: families/assets/${family.id}-${mode}.webp missing — ${family.id} vivid skins ship without a wallpaper`);
      }
      if (!banner && !panel) {
        console.warn(`warning: families/assets/${family.id}-panel.webp missing — ${family.id} vivid skins ship without a header panel`);
      }
    }
  }
  for (const skin of skins) {
    built.push({ skin, signatureKeys: Object.keys(family[skin.colorScheme].signature) });
  }
  // Settings-entry character voice + pal images for the vivid style. The
  // pal entry (sidebar.footer.action) needs these as component data, not
  // CSS tokens, so they ride on the catalog entry, not on skins.
  const pals = palDataUris(family.id);
  const phrases = family.decor?.phrases;
  if (famStyles.includes("vivid")) {
    if (pals.length === 0) {
      console.warn(`warning: families/assets/${family.id}-pal-*.webp missing — ${family.id} vivid skins ship without a settings pal entry`);
    }
    if (!Array.isArray(phrases?.zh) || phrases.zh.length === 0 || !Array.isArray(phrases?.en) || phrases.en.length === 0) {
      console.warn(`warning: families/${file}: vivid family ships no decor.phrases { zh, en } — the pal entry stays silent`);
    }
  }
  const category = categories[family.kin ?? family.id];
  if (!["anime", "game", "other"].includes(category)) throw new Error(`Missing category for ${family.id}`);
  const artworks = buildArtworkVariants(family, {
    assetValue,
    dimensions:(name) => webpDimensions(readFileSync(join(familyDir, "assets", `${name}.webp`))),
    pals:palDataUris,
    headerTokens:headerArtTokens,
  });
  validateBrandDecor(family.id, family.decor?.brand);
  validateSendButtonDecor(family.id, family.decor?.sendButton);
  for (const variant of artworks) {
    validateBrandDecor(`${family.id}:${variant.id}`, variant.decor?.brand);
    validateSendButtonDecor(`${family.id}:${variant.id}`, variant.decor?.sendButton);
  }
  catalog.push({ category, id: family.id, names: family.names, kin: family.kin ?? null, decor: {
    pals,
    phrases: phrases ?? null,
    ...interfaceDecor(family.decor),
    ...(family.decor?.wallpaperSize ? { wallpaperSize: family.decor.wallpaperSize } : {}),
    ...(family.decor?.wallpaperPosition ? { wallpaperPosition: family.decor.wallpaperPosition } : {}),
    ...(family.decor?.heroTranslate ? { heroTranslate: family.decor.heroTranslate } : {}),
    ...(family.decor?.heroMaxWidth ? { heroMaxWidth: family.decor.heroMaxWidth } : {}),
  }, ...(family.originalArtworkNames ? { originalArtworkNames:family.originalArtworkNames } : {}), ...(family.legacyFamilies ? { legacyFamilies:family.legacyFamilies } : {}), ...(artworks.length ? { artworks } : {}), ...buildWallpaperMotion(family, artworks), skins });
}

// 按中文显示名的拼音顺序排列，数字按数值比较；简约配对仍由选择器紧随主主题。
const familyNameOrder = new Intl.Collator("zh-CN-u-co-pinyin", { numeric: true });
catalog.sort((a, b) => familyNameOrder.compare(a.names.zh, b.names.zh) || a.id.localeCompare(b.id, "en"));

// 旧入口必须唯一，且指向实际存在的场景，避免静默丢失使用偏好。
const legacyFamilyIds = new Set();
for (const family of catalog) {
  if (family.originalArtworkNames && !["zh", "en"].every((lang) => typeof family.originalArtworkNames[lang] === "string" && family.originalArtworkNames[lang].trim())) {
    throw new Error(`${family.id}: originalArtworkNames needs bilingual names`);
  }
  if (family.legacyFamilies !== undefined && !Array.isArray(family.legacyFamilies)) throw new Error(`${family.id}: legacyFamilies must be an array`);
  for (const legacy of family.legacyFamilies ?? []) {
    if (!legacy || typeof legacy.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(legacy.id) || catalog.some((entry) => entry.id === legacy.id) || legacyFamilyIds.has(legacy.id)) {
      throw new Error(`${family.id}: legacy family ids must be unique and no longer shipped`);
    }
    if (legacy.artwork !== undefined && !family.artworks?.some((entry) => entry.id === legacy.artwork)) throw new Error(`${legacy.id}: missing target artwork`);
    legacyFamilyIds.add(legacy.id);
  }
}

// A neutral family's `kin` declares the IP family whose palette it
// re-exports; the settings row renders the pair as one palette group.
// The reference must resolve to a family that actually ships.
for (const entry of catalog) {
  if (entry.kin !== null && !catalog.some((other) => other.id === entry.kin)) {
    throw new Error(`${entry.id}: kin "${entry.kin}" does not match any family id`);
  }
  if (entry.kin !== null && catalog.some((other) => other !== entry && other.kin === entry.kin)) {
    throw new Error(`${entry.id}: kin "${entry.kin}" is already claimed by another family — one kin per palette group`);
  }
}

const sharedKeys = ({ skin, signatureKeys }) =>
  Object.keys(skin.tokens).filter((k) => !signatureKeys.includes(k)).sort();
const reference = sharedKeys(built[0]);
for (const entry of built) {
  const keys = sharedKeys(entry);
  if (JSON.stringify(keys) !== JSON.stringify(reference)) {
    const missing = reference.filter((k) => !keys.includes(k));
    const extra = keys.filter((k) => !reference.includes(k));
    throw new Error(`${entry.skin.id}: token mismatch (missing: ${missing}; extra: ${extra})`);
  }
}

mkdirSync(join(root, "themes"), { recursive: true });
for (const { skins } of catalog) {
  for (const skin of skins) {
    const file = join(root, "themes", `${skin.id}.json`);
    writeFileSync(file, JSON.stringify(skin, null, 2) + "\n");
    console.log(`wrote themes/${skin.id}.json (${Object.keys(skin.tokens).length} tokens)`);
  }
}

const template = readFileSync(join(root, "lib", "client.tpl.js"), "utf8");
if (!template.includes("__CATALOG__")) {
  throw new Error("lib/client.tpl.js is missing the __CATALOG__ placeholder");
}
const bundle = bundleCatalog(catalog);
const libDir = join(root, "lib");
for (const file of readdirSync(libDir)) {
  if (/^client\.assets-[a-z0-9-]+-[a-f0-9]{12}\.js$/.test(file) && !bundle.chunks.has(file)) {
    rmSync(join(libDir, file));
  }
}
for (const [file, source] of bundle.chunks) writeFileSync(join(libDir, file), source);
const embedded = bundle.source
  .split("\n")
  .map((line, i) => (i === 0 ? line : "    " + line))
  .join("\n");
writeFileSync(join(root, "lib", "client.js"), template.replace("__CATALOG__", embedded));
console.log(`wrote lib/client.js (${catalog.length} families, ${catalog.reduce((n, f) => n + f.skins.length, 0)} skins, ${bundle.chunks.size} image chunks)`);

// ---------------------------------------------------------------------------
// Local preview page (docs/ is gitignored — the file never leaves the
// working copy). One card per skin: paper, layers, text ramp, brand
// button, accent chips and a shiki sample, so palette taste can be judged
// without installing the plugin.

function previewCard(family, skin) {
  const t = skin.tokens;
  const chip = (label, color, text = "#fff") =>
    `<span style="display:inline-block;padding:4px 10px;border-radius:6px;background:${color};color:${text};font-size:12px">${label}</span>`;
  const line = (label, color) =>
    `<div style="color:${color};font-size:14px;line-height:1.6">${label}</div>`;
  // Asset tokens are url("data:...") — the double quotes would terminate
  // the style="" attribute, so strip them; a bare data URI is valid
  // unquoted url() (base64 carries no whitespace, quotes or parens).
  const bareUrl = (v) => v.replace(/^url\("(.+)"\)$/, "url($1)");
  const wallpaper = t["--dsw-pack-wallpaper"];
  const wallpaperDiv = wallpaper === "none"
    ? ""
    : `<div style="margin-top:12px;height:180px;border-radius:10px;border:1px solid ${t["--dsw-alias-border-l2"]};background:${t["--dsw-alias-bg-base"]} ${bareUrl(wallpaper)} no-repeat right bottom / auto 100%"></div>`;
  // Header artwork mock: a fake title bar (crumbs left, action pill right)
  // with the panel/banner painted behind it exactly as client.js does —
  // geometry and masks come from the skin's own header-art tokens, and the
  // art overflows below the bar to show the melt into the chat area.
  const headerArt = t["--dsw-pack-panel"];
  const headerDiv = headerArt === "none" ? "" : `
    <div style="margin-top:12px;border-radius:10px;border:1px solid ${t["--dsw-alias-border-l2"]};overflow:hidden">
      <div style="position:relative;height:54px;display:flex;align-items:center;gap:10px;padding:0 14px;background:${t["--dsw-alias-bg-base"]}">
        <div style="position:absolute;top:-2px;bottom:-34px;left:${t["--dsw-pack-header-art-left"]};right:4px;width:${t["--dsw-pack-header-art-width"]};background:${bareUrl(headerArt)} no-repeat ${t["--dsw-pack-header-art-position"]} / ${t["--dsw-pack-header-art-size"]};-webkit-mask-image:${t["--dsw-pack-header-art-mask"]};mask-image:${t["--dsw-pack-header-art-mask"]};-webkit-mask-composite:source-in;mask-composite:intersect;pointer-events:none"></div>
        <span style="position:relative;z-index:1;color:${t["--dsw-alias-label-primary"]};font-size:13px;font-weight:600">新的会话</span>
        <span style="position:relative;z-index:1;color:${t["--dsw-alias-label-secondary"]};font-size:12px">dsh-themes 演示会话</span>
        <span style="flex:1"></span>
        <span style="position:relative;z-index:1;padding:3px 10px;border-radius:999px;border:1px solid ${t["--dsw-alias-border-l2"]};color:${t["--dsw-alias-label-secondary"]};font-size:12px;background:${t["--dsw-alias-bg-layer-2"]}">会话日志</span>
      </div>
      <div style="height:44px;background:${t["--dsw-alias-bg-layer-2"]}"></div>
    </div>`;
  return `
  <section id="skin-${skin.id}" style="border-radius:12px;overflow:hidden;border:1px solid ${t["--dsw-alias-border-l2"]}">
    <div style="background:${t["--dsw-alias-bg-base"]};padding:20px 24px">
      <h2 style="margin:0 0 4px;color:${t["--dsw-alias-label-primary"]};font-size:18px">${family.names.zh} · ${skin.colorScheme === "light" ? "浅色" : "深色"}${skin.id.endsWith("-vivid") ? " · 氛围" : " · 简约"} <code style="font-size:12px;color:${t["--dsw-alias-label-secondary"]}">${skin.id}</code></h2>
      ${line("正文文字 label-primary — The quick brown fox.", t["--dsw-alias-label-primary"])}
      ${line("次要文字 label-secondary — jumped over the lazy dog.", t["--dsw-alias-label-secondary"])}
      <div style="margin:12px 0;padding:14px 16px;border-radius:10px;background:${t["--dsw-alias-bg-layer-2"]};color:${t["--dsw-alias-label-primary"]};font-size:13px">
        侧栏 / 气泡表面（layer-2），<a href="#" style="color:${t["--dsw-static-blue-500"]}">链接 link</a> 与
        <span style="color:${t["--dsw-pack-signature"]}">签名色标题</span>。
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        ${chip("主按钮 brand", t["--dsw-alias-brand-primary"], t["--dsw-alias-brand-text"])}
        ${chip("悬停 hover", t["--dsw-alias-button-primary-hover"], t["--dsw-alias-brand-text"])}
        ${chip("签名 signature", t["--dsw-pack-signature"])}
        ${chip("错误 error", t["--dsw-alias-state-error-primary"])}
        ${chip("警告 warn", t["--dsw-alias-state-warn-primary"], skin.colorScheme === "dark" ? "#241108" : "#fff")}
        ${chip("成功 success", t["--dsw-alias-state-success-primary"])}
      </div>
      <pre style="margin:12px 0 0;padding:12px 16px;border-radius:10px;background:${t["--shiki-background"]};font-size:13px;line-height:1.7"><code><span style="color:${t["--shiki-token-keyword"]}">const</span> <span style="color:${t["--shiki-token-function"]}">sortie</span><span style="color:${t["--shiki-token-punctuation"]}"> =</span> <span style="color:${t["--shiki-token-parameter"]}">unit</span> <span style="color:${t["--shiki-token-punctuation"]}">=></span> <span style="color:${t["--shiki-token-string"]}">"RX-78-2"</span> <span style="color:${t["--shiki-token-comment"]}">// comment</span> <span style="color:${t["--shiki-token-constant"]}">42</span></code></pre>
      ${headerDiv}
      ${wallpaperDiv}
    </div>
  </section>`;
}

function renderPreview() {
  const cards = [];
  for (const family of catalog) {
    for (const skin of family.skins) cards.push(previewCard(family, skin));
  }
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>dsh-themes preview</title></head>
<body style="margin:0;padding:24px;font-family:system-ui,sans-serif;background:#888;display:flex;flex-direction:column;gap:20px;max-width:860px">
${cards.join("\n")}
</body></html>
`;
}

mkdirSync(join(root, "docs"), { recursive: true });
writeFileSync(join(root, "docs", "preview.html"), renderPreview());
console.log("wrote docs/preview.html (local only, gitignored)");
