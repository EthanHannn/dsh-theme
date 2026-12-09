import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const original = "dragon-ball-kame";
const companion = `${original}-minimal`;
const stateSlot = "conversation.composer.dock";
const hintSlot = "conversation.input.placeholder";
const selected = (family = original, mode = "light") => ({ family, mode, style:family === companion ? "minimal" : "vivid" });
const skinId = (family, mode = "light") => `${family}-${mode}${family === companion ? "" : "-vivid"}`;

function evaluate(js, window = {}, globals = {}) {
  let plugin;
  window.__ModuleLoader__ = {
    load:({ factory }) => {
      plugin = factory((id) => id === "react" ? {
        createElement:(type, props, ...children) => ({ type, props, children }),
        useSyncExternalStore:(_, getSnapshot) => getSnapshot(),
      } : { defineStore:(value) => value });
    },
  };
  window.matchMedia ??= () => ({ matches:false, addEventListener() {}, removeEventListener() {} });
  vm.runInNewContext(js, { window, ...globals });
  return plugin;
}

const built = evaluate(source("lib/client.js"));
const catalog = JSON.parse(JSON.stringify(built.CATALOG.filter((entry) => [original, companion, "gundam", "hearthstone-jaina", "conan-ensemble", "wow-northrend-expedition", "wow-blood-elf", "makima", "overwatch-tracer"].includes(entry.id))));
const kame = catalog.find((entry) => entry.id === original);
for (const skin of kame.skins) skin.tokens["--dsw-pack-wallpaper"] = "url(kame.webp)";
const hearthstone = catalog.find((entry) => entry.id === "hearthstone-jaina");
for (const skin of hearthstone.skins) skin.tokens["--dsw-pack-wallpaper"] = "url(hearthstone.webp)";
for (const art of hearthstone.artworks ?? []) for (const mode of ["light", "dark"]) if (art.modes?.[mode]) art.modes[mode]["--dsw-pack-wallpaper"] = `url(hearthstone-${art.id}-${mode}.webp)`;
const wowClassic = catalog.find((entry) => entry.id === "wow-blood-elf");
for (const skin of wowClassic.skins) skin.tokens["--dsw-pack-wallpaper"] = "url(wow-classic.webp)";
const conanEnsemble = catalog.find((entry) => entry.id === "conan-ensemble");
for (const skin of conanEnsemble.skins) skin.tokens["--dsw-pack-wallpaper"] = "url(conan-ensemble.webp)";
const northrend = catalog.find((entry) => entry.id === "wow-northrend-expedition");
for (const skin of northrend.skins) skin.tokens["--dsw-pack-wallpaper"] = "url(northrend.webp)";
const makima = catalog.find((entry) => entry.id === "makima");
for (const skin of makima.skins) skin.tokens["--dsw-pack-wallpaper"] = "url(makima.webp)";
const overwatch = catalog.find((entry) => entry.id === "overwatch-tracer");
for (const skin of overwatch.skins) skin.tokens["--dsw-pack-wallpaper"] = "url(overwatch.webp)";
const template = source("lib/client.tpl.js");
const mockSource = (entries) => template.replace("__CATALOG__", () => JSON.stringify(entries));

function observable(value) {
  const subscribers = new Set();
  return {
    getSnapshot:() => value,
    subscribe:(fn) => { subscribers.add(fn); return () => subscribers.delete(fn); },
    set(next) { value = next; for (const fn of subscribers) fn(); },
    size:() => subscribers.size,
  };
}

function boot(saved = { selected:selected(), version:8 }, options = {}) {
  const cleanups = [];
  const events = new Map();
  const nodes = new Set();
  const styles = new Map();
  const slots = new Map();
  const commands = new Map();
  const shortcuts = new Map();
  const current = observable({});
  const list = observable({ byId:{} });
  const pending = observable(new Map());
  const timers = new Map();
  const body = {
    dataset:{},
    style:{ setProperty:(key, value) => styles.set(key, value), removeProperty:(key) => styles.delete(key), getPropertyValue:(key) => styles.get(key) ?? "" },
    appendChild(node) { node.isConnected = true; nodes.add(node); },
    setAttribute(key, value) { this[key] = value; },
    removeAttribute(key) { delete this[key]; },
  };
  let stored = JSON.stringify(saved);
  let now = 0;
  let domRunning = false;
  let observerCallback;
  let language = "zh";
  let preference = options.nativeMode ?? "system";
  let revision = 0;
  const registry = new Map(["light", "dark"].map((id) => [id, { id, colorScheme:id, tokens:{} }]));
  const document = {
    body, head:body,
    querySelector:(selector) => selector.includes("data-chat-running") && domRunning ? {} : null,
    createElement:() => ({ isConnected:false, setAttribute() {}, remove() { this.isConnected = false; nodes.delete(this); } }),
  };
  const plugin = evaluate(mockSource(options.catalog ?? catalog), {
    localStorage:{ getItem:() => stored, setItem:(_, value) => { stored = value; } },
  }, {
    document, Date:class extends Date { static now() { return now; } },
    MutationObserver:class {
      constructor(callback) { observerCallback = callback; }
      observe() {}
      disconnect() { observerCallback = undefined; }
    },
    setTimeout(fn, delay = 0) { const id = Symbol(); timers.set(id, { due:now + delay, fn }); return id; },
    clearTimeout:(id) => timers.delete(id),
  });
  const snapshot = () => ({ preference, active:registry.get(preference === "system" ? "light" : preference), themes:[...registry.values()], revision });
  const emit = (name, value) => { for (const listener of events.get(name) ?? []) listener(value); };
  const publish = () => { revision++; emit("theme/change", snapshot()); };
  const register = (map, key, value) => {
    assert.ok(!map.has(key), key);
    map.set(key, value);
    return () => map.delete(key);
  };
  const services = {
    uiSession:{ adapter:{ current }, [options.legacy ? "sessionStatus" : "pendingInteractions"]:pending },
    sessions:{ list },
    commandUi:{ register:(command) => register(commands, command.name, command) },
    shortcuts:{ register:(shortcut) => register(shortcuts, shortcut.id, shortcut) },
  };
  const ctx = {
    theme:{
      getTheme:snapshot,
      register(definition) {
        const dispose = register(registry, definition.id, definition);
        publish();
        return () => {
          dispose();
          if (preference === definition.id) preference = "system";
          publish();
        };
      },
      setTheme(id) {
        assert.ok(id === "system" || registry.has(id), id);
        if (preference === id) return;
        preference = id;
        publish();
      },
    },
    effect(fn) { const dispose = fn(); cleanups.push(dispose); return dispose; },
    on(name, listener) {
      if (!events.has(name)) events.set(name, new Set());
      events.get(name).add(listener);
      const off = () => events.get(name).delete(listener);
      cleanups.push(off);
      return off;
    },
    inject(names, fn) { if (!options.bare) fn(Object.assign(Object.create(ctx), Object.fromEntries(names.map((name) => [name, services[name]])))); },
    locale:{ getLocale:() => ({ active:language }), register:() => () => {} },
    slots:{
      inject(name, fn) {
        if (options.legacy && name === hintSlot) return () => {};
        const dispose = fn();
        cleanups.push(dispose);
        return dispose;
      },
      register(meta, render) { return register(slots, meta.name, { meta, render }); },
      entriesOfSlot:() => [],
    },
  };
  plugin.apply(ctx);
  const settings = slots.get("settings.section").meta;
  const store = settings.store.init();
  const actions = settings.inject(Object.fromEntries(Object.entries(settings.store.actions).map(([key, run]) =>
    [key, (...args) => run(store, ...args)])));
  const advance = (ms) => {
    const end = now + ms;
    let count = 0;
    for (;;) {
      const next = [...timers].filter(([, task]) => task.due <= end).sort((a, b) => a[1].due - b[1].due)[0];
      if (!next) break;
      assert.ok(count++ < 100, "计时器应在期限内稳定");
      timers.delete(next[0]);
      now = next[1].due;
      next[1].fn();
    }
    now = end;
  };
  return {
    plugin, body, styles, slots, nodes, commands, shortcuts, current, list, pending, store, actions, snapshot, advance,
    saved:() => JSON.parse(stored),
    activate(sessionId, session = observable({ running:false })) { current.set({ props:{ sessionId }, hooks:{ session } }); return session; },
    locale(value) { language = value; emit("locale/change"); },
    dom(value) { domRunning = value; observerCallback([{ type:"childList", addedNodes:value ? [{ matches:() => true }] : [], removedNodes:value ? [] : [{ matches:() => true }] }]); },
    hint(sessionId) {
      const entry = slots.get(hintSlot);
      const matched = entry?.meta.select({ sessionId }) ?? null;
      return matched === null ? null : entry.render({ matched });
    },
    badge(sessionId) { return slots.get(stateSlot).render({ sessionId }); },
    dispose() { for (const cleanup of cleanups.reverse()) cleanup(); },
  };
}

test("生成皮肤共用新版语义词表，只有龟仙流氛围皮肤包含精灵图标", () => {
  const sharedKeys = (tokens) => Object.keys(tokens).filter((key) => /^(--dsw-(alias|specific|pack|static)-|--shiki-)/.test(key)).sort();
  const keys = sharedKeys(built.SKINS[0].tokens);
  const aliases = [
    "label-deep-diving", "label-deep-diving-shimmer", "chart-messages", "chart-system", "chart-tools",
    "code-diff-added", "code-diff-deleted", "file-diff-added-bg", "file-diff-added-gutter", "file-diff-added-marker",
    "file-diff-deleted-bg", "file-diff-deleted-gutter", "file-diff-deleted-marker",
    "json-tree-hover", "json-tree-icon", "json-tree-keyword", "json-tree-number", "json-tree-property", "json-tree-punctuation", "json-tree-string",
    "bg-document-preview", "label-document-preview", "card-fill", "card-fill-hover",
  ];
  const iconFamilies = [original, "hearthstone-jaina", "conan-ensemble", "wow-northrend-expedition", "wow-blood-elf", "makima", "overwatch-tracer"];
  const iconSkinIds = new Set(iconFamilies.flatMap((id) => [skinId(id, "light"), skinId(id, "dark")]));
  for (const skin of built.SKINS) {
    const t = skin.tokens;
    assert.deepEqual(sharedKeys(t), keys, skin.id);
    assert.ok(aliases.every((key) => typeof t[`--dsw-alias-${key}`] === "string"));
    assert.ok(t["--dsw-specific-guide-hero"]);
    assert.equal(t["--dsw-alias-json-tree-keyword"], t["--shiki-token-keyword"]);
    assert.equal(t["--dsw-alias-file-diff-added-marker"], t["--dsw-alias-state-success-primary"]);
    if (!iconSkinIds.has(skin.id)) assert.equal(skin.icons, undefined, skin.id);
  }
  for (const familyId of iconFamilies) {
    for (const mode of ["light", "dark"]) {
      const id = skinId(familyId, mode);
      const { icons } = built.SKINS.find((skin) => skin.id === id);
      assert.deepEqual(JSON.parse(source(`themes/${id}.json`)).icons, JSON.parse(JSON.stringify(icons)));
      assert.equal(Object.keys(icons).length, 8);
      for (const glyph of ["new-chat-outline", "search-outline", "think-outline", "deliver-doc"]) {
        for (const [weight, width] of [["regular", "1"], ["medium", "1.3"]]) {
          const svg = icons[`dsw-icon-${glyph}-${weight}`];
          assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 16 16".*<\/svg>$/);
          assert.ok(svg.includes(`stroke-width="${width}"`) && svg.includes("currentColor"));
          assert.doesNotMatch(svg, /<(?:script|style)\b|\sid=/i);
        }
      }
    }
  }
});

test("主会话切换重放一次掠光，待确认优先于运行并只为归属会话渲染徽标", () => {
  const r = boot();
  const state = () => r.body.dataset.dshThemesSessionState;
  assert.equal(state(), "idle");
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#438D80");
  assert.equal(r.badge("a"), null);
  const running = r.activate("a");
  running.set({ running:true });
  assert.equal(state(), "running");
  const sweep = r.body.dataset.dshThemesRunSweep;
  running.set({ running:true });
  assert.equal(r.body.dataset.dshThemesRunSweep, sweep);
  r.activate("b", observable({ running:true }));
  assert.equal(running.size(), 0);
  assert.notEqual(r.body.dataset.dshThemesRunSweep, sweep);
  r.pending.set(new Map([["a", {}]]));
  assert.equal(state(), "running");
  r.pending.set(new Map([["b", {}]]));
  assert.equal(state(), "pending");
  assert.equal(r.badge("a"), null);
  assert.equal(r.badge("b").children[0].children[0], "等待确认");
  r.locale("en");
  assert.equal(r.badge("b").children[0].children[0], "Waiting for confirmation");
  assert.equal(r.body.dataset.dshThemesRunSweep, undefined);
  r.actions.saveDraft({ ...selected(), composerStatus:false });
  assert.equal(state(), undefined);
  assert.equal(r.badge("b"), null);
  assert.equal(r.hint("b"), null);
  r.dispose();
  assert.equal(r.current.size(), 0);
  assert.equal(r.pending.size(), 0);
});

test("缺少可选服务时使用运行态 DOM，旧版会话状态仍支持待确认", () => {
  const bare = boot(undefined, { bare:true });
  assert.deepEqual([...bare.plugin.inject], ["slots", "theme", "locale"]);
  assert.equal(bare.commands.size, 0);
  assert.equal(bare.shortcuts.size, 0);
  bare.dom(true);
  assert.equal(bare.body.dataset.dshThemesSessionState, "running");
  bare.dom(false);
  assert.equal(bare.body.dataset.dshThemesSessionState, "idle");
  const legacy = boot(undefined, { legacy:true });
  legacy.activate("a");
  legacy.pending.set(new Map([["a", { pendingInteraction:{} }]]));
  assert.equal(legacy.body.dataset.dshThemesSessionState, "pending");
  assert.equal(legacy.hint("a"), null);
  bare.dispose();
  legacy.dispose();
});

test("四场景双语占位跟随原生命令，简约与默认皮肤让位给原生提示", async () => {
  const r = boot();
  r.activate("a");
  const scene = r.commands.get("scene");
  assert.equal(scene.available(), true);
  assert.equal((await scene.ui.options()).filter((row) => row.active).length, 1);
  const lines = [
    ["original", "写下今天的修行课题，悟空和克林随时待命…", "Write today's training task — Goku and Krillin are ready…"],
    ["shell-training", "背好龟壳，今天先攻克哪一段代码？", "Shells strapped on — which piece of code are we tackling first?"],
    ["seaside-fishing", "海风正好，慢慢说说你想解决的问题…", "Nice sea breeze — take your time and share what you're working on…"],
    ["watermelon-break", "切好西瓜了，顺手记下下一步想法吧…", "Watermelon's sliced — jot down your next idea…"],
  ];
  for (const [id, zh, en] of lines) {
    scene.ui.onSelect({ id:`${original}:${id}` });
    r.locale("zh");
    assert.equal(r.hint("a"), zh);
    assert.equal(r.hint("other"), null);
    r.locale("en");
    assert.equal(r.hint("a"), en);
  }
  const theme = r.commands.get("theme");
  const rows = await theme.ui.options();
  assert.equal(rows[0].id, "default");
  assert.equal(rows.find((row) => row.id === original).active, true);
  assert.equal(rows.find((row) => row.id === companion).badge, "Minimal");
  theme.ui.onSelect({ id:companion });
  assert.equal(scene.available(), false);
  assert.equal(r.hint("a"), null);
  assert.equal(r.snapshot().preference, skinId(companion));
  theme.ui.onSelect({ id:"default" });
  assert.equal(r.snapshot().preference, "light");
  assert.equal(r.hint("a"), null);
  assert.equal(r.body.dataset.dshThemesSessionState, undefined);
  r.dispose();
});

test("Zen 和图标开关立即更新精灵、印章和插图，恢复时保留原有部位偏好", () => {
  const r = boot({ version:8, selected:selected(original, "dark"), appearance:{ header:false, pal:false } });
  r.activate("a");
  const { run } = r.commands.get("zen").ui;
  assert.equal(r.snapshot().preference, skinId(original, "dark"));
  assert.ok(r.snapshot().active.icons);
  assert.equal(r.styles.get("--dsh-theme-running-shimmer"), "#F4BA68");
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"龟仙流印"');
  assert.ok([...r.nodes].some((node) => node.id === "dsh-themes-veil"));
  run();
  assert.equal(r.saved().zen, true);
  assert.equal(r.snapshot().preference, skinId(original, "dark"));
  assert.equal(r.snapshot().active.icons, undefined);
  assert.equal(r.body.dataset.dshThemesSeal, undefined);
  assert.equal(r.hint("a"), null);
  assert.equal(r.body.dataset.dshThemesSessionState, "idle");
  assert.equal([...r.nodes].some((node) => node.id === "dsh-themes-veil"), false);
  run();
  assert.equal(r.saved().zen, false);
  assert.equal(r.saved().appearance.header, false);
  assert.equal(r.saved().appearance.pal, false);
  assert.ok(r.hint("a"));
  assert.ok(r.snapshot().active.icons);
  r.locale("en");
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"KAME"');
  assert.ok([...r.nodes].some((node) => node.id === "dsh-themes-veil"));
  assert.ok([...r.nodes].some((node) => node.textContent?.includes('[data-dsh-themes-seal] [data-presented-file]::after')));
  const draft = r.actions.cancelPreview();
  r.actions.saveDraft({ ...draft, iconsAndSeals:false });
  assert.equal(r.snapshot().active.icons, undefined);
  assert.equal(r.styles.has("--dsh-theme-seal-text"), false);
  r.actions.saveDraft({ ...draft, iconsAndSeals:true });
  assert.ok(r.snapshot().active.icons);
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"KAME"');
  r.dispose();
});

test("变体可以覆盖印章和部分状态颜色，数组提示按会话稳定选取", () => {
  const entries = structuredClone(catalog);
  const scene = entries.find((entry) => entry.id === original).artworks[0];
  scene.decor.placeholders = { zh:["甲", "乙"], en:["First", "Second"] };
  scene.decor.composerState = { light:{ shimmer:"#CC6633" } };
  scene.decor.deliverableSeal = { zh:"晨练", en:"TRAIN" };
  const r = boot(undefined, { catalog:entries });
  r.commands.get("scene").ui.onSelect({ id:`${original}:${scene.id}` });
  r.activate("a");
  assert.equal(r.hint("a"), "乙");
  assert.equal(r.hint("a"), "乙");
  r.activate("b");
  assert.equal(r.hint("b"), "甲");
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#438D80");
  assert.equal(r.styles.get("--dsh-theme-running-shimmer"), "#CC6633");
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"晨练"');
  r.locale("en");
  assert.equal(r.hint("b"), "First");
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"TRAIN"');
  r.dispose();
});

test("快捷键按宿主契约解析和触发，场景与主题受可用条件约束", () => {
  const r = boot({ version:8, selected:selected(), rotation:{ activeList:"builtin:favorites", lists:[] }, favorites:[companion, original] });
  const run = (name, code) => {
    const shortcut = r.shortcuts.get(`dshThemes.${name}`);
    assert.equal(shortcut.defaults["web:windows"].code, code);
    assert.deepEqual([...shortcut.defaults["desktop:linux"].modifiers], ["alt", "shift"]);
    const result = shortcut.resolve({ region:"page" });
    assert.equal(result.status, "handled");
    result.run();
  };
  run("nextScene", "BracketRight");
  assert.equal(r.saved().families[original].artwork.variant, "shell-training");
  run("nextTheme", "KeyN");
  assert.equal(r.snapshot().preference, skinId(companion));
  assert.equal(r.shortcuts.get("dshThemes.nextScene").resolve({}).status, "pass");
  run("toggleZen", "KeyZ");
  assert.equal(r.saved().zen, true);
  r.dispose();
  assert.equal(r.commands.size, 0);
  assert.equal(r.shortcuts.size, 0);
});

test("工作区绑定覆盖场景和主题，跨主题时钟暂停而同主题场景仍轮换", () => {
  const r = boot({
    version:8, selected:selected("gundam", "dark"), favorites:[original, "gundam"],
    rotation:{ activeList:"builtin:favorites", lists:[], enabled:true, interval:1, sceneInterval:1, mode:"fixed" },
    workspacePins:{ " D:\\Projects\\Island\\ ":{ family:original, artwork:"seaside-fishing" }, "/invalid":{ family:"unknown" }, "/bad-scene":{ family:companion, artwork:"missing" } },
    families:{ [original]:{ mode:"light", artwork:{ interval:2 } } },
  });
  r.list.set({ byId:{ island:{ cwd:"d:/PROJECTS/Island/" }, elsewhere:{ cwd:"/home/Elsewhere" } } });
  r.activate("island");
  assert.equal(r.store.workspace, "Island");
  assert.equal(r.snapshot().preference, skinId(original, "dark"));
  assert.match(r.hint("island"), /海风/);
  assert.deepEqual(r.saved().workspacePins, { "d:/projects/island":{ family:original, artwork:"seaside-fishing" }, "/bad-scene":{ family:companion } });
  r.advance(119000);
  assert.match(r.hint("island"), /海风/);
  r.advance(1000);
  assert.match(r.hint("island"), /西瓜/);
  assert.equal(r.saved().workspacePins["d:/projects/island"].artwork, "seaside-fishing");
  r.advance(6 * 60000);
  assert.equal(r.snapshot().preference, skinId(original, "dark"));
  assert.equal(r.saved().selected.family, "gundam");
  r.activate("elsewhere");
  assert.equal(r.store.workspace, "Elsewhere");
  assert.equal(r.snapshot().preference, skinId("gundam", "dark"));
  r.activate("island");
  assert.match(r.hint("island"), /海风/);
  r.actions.toggleWorkspacePin();
  assert.equal(r.snapshot().preference, skinId("gundam", "dark"));
  assert.equal(r.saved().workspacePins["d:/projects/island"], undefined);
  r.actions.toggleWorkspacePin();
  assert.deepEqual(r.saved().workspacePins["d:/projects/island"], { family:"gundam", artwork:"original" });
  r.commands.get("theme").ui.onSelect({ id:companion });
  assert.deepEqual(r.saved().workspacePins["d:/projects/island"], { family:companion });
  assert.equal(r.snapshot().preference, skinId(companion, "dark"));
  r.activate("elsewhere");
  assert.equal(r.snapshot().preference, skinId("gundam", "dark"));
  r.dispose();
});

test("工作区列表后到和切换期间保持预览，退出时恢复生效主题及原生默认模式", () => {
  const r = boot({ version:7, workspacePins:{ "/work":{ family:original, artwork:"shell-training" } } }, { nativeMode:"dark" });
  r.activate("a");
  r.actions.previewTheme(selected(companion, "light"));
  r.list.set({ byId:{ a:{ cwd:"/work/" } } });
  assert.equal(r.snapshot().preference, skinId(companion));
  r.actions.cancelPreview();
  assert.equal(r.snapshot().preference, skinId(original, "dark"));
  assert.match(r.hint("a"), /龟壳/);
  r.actions.previewTheme(selected(companion, "light"));
  r.activate("b");
  assert.equal(r.snapshot().preference, skinId(companion));
  r.actions.cancelPreview();
  assert.equal(r.snapshot().preference, "dark");
  assert.equal(r.saved().selected, null);
  assert.equal(r.saved().zen, false);
  r.dispose();
});

test("龟仙流左上角铭牌、首页四星龙珠、格言标题、海风微云画布与发送按钮实时联动", () => {
  const r = boot();
  const markSlot = () => r.slots.get("sidebar.brand.mark");
  const heroSlot = () => r.slots.get("conversation.hero.brand.mark");
  const frameSlot = () => r.slots.get("conversation.hero.frame");
  const nameSlot = () => r.slots.get("sidebar.brand.name");
  assert.equal(markSlot().meta.priority, -10);
  assert.equal(heroSlot().meta.priority, -10);
  assert.equal(frameSlot().meta.priority, -10);
  assert.equal(frameSlot().meta.id, "pixel-whale");
  assert.equal(nameSlot().meta.priority, -10);
  const lightMark = markSlot().render({ size:24 });
  assert.equal(lightMark.type, "img");
  assert.equal(lightMark.props.width, 24);
  assert.match(lightMark.props.src, /^data:image\/svg\+xml;charset=utf-8,/);
  assert.ok(decodeURIComponent(lightMark.props.src).includes("#FFE28A"));
  const heroMark = heroSlot().render({ size:34 });
  assert.equal(heroMark.props.width, 34);
  assert.equal(heroMark.props.src, lightMark.props.src);
  const frameOnHero = frameSlot().render({ hero:true, children:"body" });
  assert.equal(frameOnHero.children[0].type, "canvas");
  assert.equal(frameSlot().render({ hero:false, children:"body" }).children[0], null);
  assert.equal(r.body.dataset.dshThemesHeroHeadline, "");
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"认真修行，尽情生活"');
  assert.equal(r.body.dataset.dshThemesSendIcon, "");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#F4A535/);
  assert.match(r.styles.get("--dsh-theme-send-icon-image"), /^url\("data:image\/svg\+xml;charset=utf-8,/);
  const readName = () => {
    const node = nameSlot().render({});
    return { title:node.children[0].children[0], subtitle:node.children[1]?.children[0] ?? null };
  };
  assert.deepEqual(readName(), { title:"七龙珠", subtitle:"龟仙流夏日 · 海岛修行" });
  r.commands.get("scene").ui.onSelect({ id:`${original}:shell-training` });
  assert.deepEqual(readName(), { title:"七龙珠", subtitle:"龟仙流夏日 · 龟壳晨练" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"步履虽沉，终至高远"');
  r.locale("en");
  assert.deepEqual(readName(), { title:"Dragon Ball", subtitle:"Turtle School Days · Turtle Shell Workout" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"Steady steps reach far"');
  r.actions.applyDraft({ ...selected(original, "dark") });
  const darkMark = markSlot().render({ size:24 });
  assert.notEqual(darkMark.props.src, lightMark.props.src);
  assert.ok(decodeURIComponent(darkMark.props.src).includes("#FFE89A"));
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#F6BC54/);
  r.actions.saveDraft({ ...selected(original, "dark"), brandNameplate:false, iconsAndSeals:false });
  assert.equal(markSlot(), undefined);
  assert.equal(heroSlot(), undefined);
  assert.equal(frameSlot(), undefined);
  assert.equal(nameSlot(), undefined);
  assert.equal(r.body.dataset.dshThemesHeroHeadline, undefined);
  assert.equal(r.body.dataset.dshThemesSendIcon, undefined);
  assert.equal(r.styles.has("--dsh-theme-send-bg"), false);
  r.actions.saveDraft({ ...selected(original, "dark"), brandNameplate:true, iconsAndSeals:true });
  assert.ok(markSlot() && heroSlot() && frameSlot() && nameSlot());
  assert.equal(r.body.dataset.dshThemesSendIcon, "");
  r.commands.get("zen").ui.run();
  assert.equal(markSlot(), undefined);
  assert.equal(heroSlot(), undefined);
  assert.equal(frameSlot(), undefined);
  assert.equal(nameSlot(), undefined);
  assert.equal(r.body.dataset.dshThemesHeroHeadline, undefined);
  assert.equal(r.body.dataset.dshThemesSendIcon, undefined);
  r.commands.get("zen").ui.run();
  assert.ok(markSlot() && heroSlot() && frameSlot() && nameSlot());
  assert.equal(r.body.dataset.dshThemesSendIcon, "");
  r.commands.get("theme").ui.onSelect({ id:"gundam" });
  assert.equal(markSlot(), undefined);
  assert.equal(heroSlot(), undefined);
  assert.equal(frameSlot(), undefined);
  assert.equal(nameSlot(), undefined);
  assert.equal(r.body.dataset.dshThemesHeroHeadline, undefined);
  assert.equal(r.body.dataset.dshThemesSendIcon, undefined);
  r.commands.get("theme").ui.onSelect({ id:original });
  assert.ok(markSlot() && heroSlot() && frameSlot() && nameSlot());
  r.dispose();
  assert.equal(markSlot(), undefined);
  assert.equal(heroSlot(), undefined);
  assert.equal(frameSlot(), undefined);
  assert.equal(nameSlot(), undefined);
  assert.equal(r.body.dataset.dshThemesHeroHeadline, undefined);
  assert.equal(r.body.dataset.dshThemesSendIcon, undefined);
});

test("炉石传说界面扩展：符文石铭牌、四场景标语/占位语/运行色与火漆印章联动", () => {
  const hs = "hearthstone-jaina";
  const r = boot({ selected:{ family:hs, mode:"light", style:"vivid" }, version:8 });
  const markSlot = () => r.slots.get("sidebar.brand.mark");
  const heroSlot = () => r.slots.get("conversation.hero.brand.mark");
  const frameSlot = () => r.slots.get("conversation.hero.frame");
  const nameSlot = () => r.slots.get("sidebar.brand.name");
  const hint = () => r.slots.get(hintSlot);
  const readName = () => {
    const node = nameSlot().render({});
    return { title:node.children[0].children[0], subtitle:node.children[1]?.children[0] ?? null };
  };
  // 校验四套自定义图标均已生成 regular/medium，且四场景浅深 WebGL 主图动效遮罩齐备
  const hsEntry = built.CATALOG.find((entry) => entry.id === hs);
  const vividLight = hsEntry.skins.find((s) => s.id === `${hs}-light-vivid`);
  for (const glyph of ["new-chat-outline", "search-outline", "think-outline", "deliver-doc"]) {
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-regular`], `missing ${glyph} regular`);
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-medium`], `missing ${glyph} medium`);
  }
  for (const sceneId of ["original", "frost-arcane", "frozen-throne", "explorers"]) {
    for (const mode of ["light", "dark"]) {
      const spec = hsEntry.wallpaperMotion?.[sceneId]?.[mode];
      const hasMask = typeof spec?.mask === "string"
        ? spec.mask.startsWith("data:image/webp;base64,")
        : Number.isInteger(spec?.mask?.$dshAsset);
      assert.ok(hasMask, `missing motion mask ${sceneId}/${mode}`);
    }
  }
  assert.equal(hsEntry.wallpaperMotion["frost-arcane"].light.floaters.length, 4);
  assert.deepEqual(readName(), { title:"炉石传说", subtitle:"旅店炉火" });
  const lightMark = markSlot().render({ size:24 });
  assert.ok(decodeURIComponent(lightMark.props.src).includes("#8EF0FF"));
  assert.equal(heroSlot().render({ size:34 }).props.src, lightMark.props.src);
  assert.equal(frameSlot().render({ hero:true, children:"body" }).children[0].type, "canvas");
  assert.equal(frameSlot().render({ hero:false, children:"body" }).children[0], null);
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"炉火正旺，且来一局"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"炉石印"');
  assert.equal(r.styles.get("--dsh-theme-seal-ink"), "#945C1C");
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#B37426");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#3D7AC0/);
  assert.equal(hint().meta.select({ sessionId:"s1" }), "炉火正旺，坐下来出你的下一张牌吧…");

  // 切换至冰冠王座与英文模式，验证逐场景标语、运行色、占位语和铭牌联动
  r.commands.get("scene").ui.onSelect({ id:`${hs}:frozen-throne` });
  assert.deepEqual(readName(), { title:"炉石传说", subtitle:"冰冠王座" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"霜雪纵烈，心火不熄"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#2B5D87");
  assert.equal(hint().meta.select({ sessionId:"s1" }), "寒风渐起，交出棘手任务，一步步拆解…");

  r.locale("en");
  assert.deepEqual(readName(), { title:"Hearthstone", subtitle:"Frozen Throne" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"Steady heart against the frost"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"HEARTH"');

  // 切深色模式验证深色符文石、深色运行色和深色发送按钮（默认场景与冰冠王座场景）
  r.actions.applyDraft({ family:hs, mode:"dark", style:"vivid" });
  const darkMark = markSlot().render({ size:24 });
  assert.notEqual(darkMark.props.src, lightMark.props.src);
  assert.ok(decodeURIComponent(darkMark.props.src).includes("#A6F6FF"));
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#E4B86B");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#5395DC/);
  r.commands.get("scene").ui.onSelect({ id:`${hs}:frozen-throne` });
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#69B9F0");

  // 禅模式关闭后自动注销并还原
  r.commands.get("zen").ui.run();
  assert.equal(markSlot(), undefined);
  assert.equal(frameSlot(), undefined);
  assert.equal(r.body.dataset.dshThemesSendIcon, undefined);
  r.commands.get("zen").ui.run();
  assert.ok(markSlot() && frameSlot());
  assert.equal(r.body.dataset.dshThemesSendIcon, "");
  r.dispose();
});

test("魔兽世界经典四族界面扩展：日盾铭牌、四场景标语/占位语/运行色与艾泽拉斯印章联动", () => {
  const wow = "wow-blood-elf";
  const r = boot({ selected:{ family:wow, mode:"light", style:"vivid" }, version:8 });
  const markSlot = () => r.slots.get("sidebar.brand.mark");
  const heroSlot = () => r.slots.get("conversation.hero.brand.mark");
  const frameSlot = () => r.slots.get("conversation.hero.frame");
  const nameSlot = () => r.slots.get("sidebar.brand.name");
  const hint = () => r.slots.get(hintSlot);
  const readName = () => {
    const node = nameSlot().render({});
    return { title:node.children[0].children[0], subtitle:node.children[1]?.children[0] ?? null };
  };
  const vividLight = built.CATALOG.find((entry) => entry.id === wow).skins.find((s) => s.id === `${wow}-light-vivid`);
  for (const glyph of ["new-chat-outline", "search-outline", "think-outline", "deliver-doc"]) {
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-regular`], `missing ${glyph} regular`);
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-medium`], `missing ${glyph} medium`);
  }
  assert.deepEqual(readName(), { title:"魔兽世界", subtitle:"经典旧世 · 血精灵" });
  const lightMark = markSlot().render({ size:24 });
  assert.ok(decodeURIComponent(lightMark.props.src).includes("#F2C45A"));
  assert.equal(heroSlot().render({ size:34 }).props.src, lightMark.props.src);
  assert.equal(frameSlot().render({ hero:true, children:"body" }).children[0].type, "canvas");
  assert.equal(frameSlot().render({ hero:false, children:"body" }).children[0], null);
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"晨光映金，从容启卷"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"艾泽拉斯"');
  assert.equal(r.styles.get("--dsh-theme-seal-ink"), "#8C2A37");
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#9E2F3D");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#B88326/);
  assert.equal(hint().meta.select({ sessionId:"s1" }), "银月露台晨光正好，翻开今天要处理的一页…");

  // 切换至矮人、兽人战士、牛头人德鲁伊及英文模式
  r.commands.get("scene").ui.onSelect({ id:`${wow}:dwarf` });
  assert.deepEqual(readName(), { title:"魔兽世界", subtitle:"经典旧世 · 矮人" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"炉火千锤，稳步成器"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#A66B22");
  assert.equal(hint().meta.select({ sessionId:"s1" }), "铁炉堡的锻炉正旺，把硬骨头搬上铁砧吧…");

  r.commands.get("scene").ui.onSelect({ id:`${wow}:orc` });
  assert.deepEqual(readName(), { title:"魔兽世界", subtitle:"经典旧世 · 兽人战士" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"长风烈火，笃行不辍"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#A83B2E");

  r.commands.get("scene").ui.onSelect({ id:`${wow}:tauren` });
  assert.deepEqual(readName(), { title:"魔兽世界", subtitle:"经典旧世 · 牛头人德鲁伊" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"草木生息，星月同守"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#2F7A62");

  r.locale("en");
  assert.deepEqual(readName(), { title:"World of Warcraft", subtitle:"Classic Azeroth · Tauren Druid" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"Living earth under gentle moon"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"AZEROTH"');

  // 切深色模式验证深色徽标、深色运行色和深色发送按钮
  r.actions.applyDraft({ family:wow, mode:"dark", style:"vivid" });
  const darkMark = markSlot().render({ size:24 });
  assert.notEqual(darkMark.props.src, lightMark.props.src);
  assert.ok(decodeURIComponent(darkMark.props.src).includes("#FAD06C"));
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#F07B8E");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#D9A443/);
  r.commands.get("scene").ui.onSelect({ id:`${wow}:tauren` });
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#6ED8B4");

  // 禅模式关闭后自动注销并还原
  r.commands.get("zen").ui.run();
  assert.equal(markSlot(), undefined);
  assert.equal(frameSlot(), undefined);
  assert.equal(r.body.dataset.dshThemesSendIcon, undefined);
  r.commands.get("zen").ui.run();
  assert.ok(markSlot() && frameSlot());
  assert.equal(r.body.dataset.dshThemesSendIcon, "");
  r.dispose();
});

test("名侦探柯南米花协奏界面扩展：钥匙孔铭牌、四场景标语/占位语/运行色与米花案卷印章联动", () => {
  const cn = "conan-ensemble";
  const r = boot({ selected:{ family:cn, mode:"light", style:"vivid" }, version:8 });
  const markSlot = () => r.slots.get("sidebar.brand.mark");
  const heroSlot = () => r.slots.get("conversation.hero.brand.mark");
  const frameSlot = () => r.slots.get("conversation.hero.frame");
  const nameSlot = () => r.slots.get("sidebar.brand.name");
  const hint = () => r.slots.get(hintSlot);
  const readName = () => {
    const node = nameSlot().render({});
    return { title:node.children[0].children[0], subtitle:node.children[1]?.children[0] ?? null };
  };
  const vividLight = built.CATALOG.find((entry) => entry.id === cn).skins.find((s) => s.id === `${cn}-light-vivid`);
  for (const glyph of ["new-chat-outline", "search-outline", "think-outline", "deliver-doc"]) {
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-regular`], `missing ${glyph} regular`);
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-medium`], `missing ${glyph} medium`);
  }
  assert.deepEqual(readName(), { title:"名侦探柯南", subtitle:"米花协奏 · 钟楼线索" });
  const lightMark = markSlot().render({ size:24 });
  assert.ok(decodeURIComponent(lightMark.props.src).includes("#F24B61"));
  assert.equal(heroSlot().render({ size:34 }).props.src, lightMark.props.src);
  assert.equal(frameSlot().render({ hero:true, children:"body" }).children[0].type, "canvas");
  assert.equal(frameSlot().render({ hero:false, children:"body" }).children[0], null);
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"抽丝剥茧，真相自现"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"米花案卷"');
  assert.equal(r.styles.get("--dsh-theme-seal-ink"), "#9A3749");
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#365B8D");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#3E6CA6/);
  assert.equal(hint().meta.select({ sessionId:"s1" }), "摊开案卷与线索，写下今天要破解的难题…");

  r.commands.get("scene").ui.onSelect({ id:`${cn}:window-deduction` });
  assert.deepEqual(readName(), { title:"名侦探柯南", subtitle:"米花协奏 · 窗边暗号" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"灯下细推，密语成章"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#8B5E34");

  r.commands.get("scene").ui.onSelect({ id:`${cn}:rain-alley` });
  assert.deepEqual(readName(), { title:"名侦探柯南", subtitle:"米花协奏 · 雨巷取证" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"微雨寻踪，不遗毫厘"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#356699");

  r.commands.get("scene").ui.onSelect({ id:`${cn}:rooftop-faceoff` });
  assert.deepEqual(readName(), { title:"名侦探柯南", subtitle:"米花协奏 · 天台追踪" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"月下交锋，步步先机"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#3D588A");

  r.locale("en");
  assert.deepEqual(readName(), { title:"Detective Conan", subtitle:"Beika Ensemble · Rooftop Pursuit" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"Moonlit pursuit, one step ahead"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"BEIKA"');

  r.actions.applyDraft({ family:cn, mode:"dark", style:"vivid" });
  const darkMark = markSlot().render({ size:24 });
  assert.notEqual(darkMark.props.src, lightMark.props.src);
  assert.ok(decodeURIComponent(darkMark.props.src).includes("#FF667B"));
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#8FB9F0");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#568AD0/);
  r.dispose();
});

test("魔兽世界诺森德纪行界面扩展：冰冠霜冠铭牌、四场景标语/占位语/运行色与诺森德印联动", () => {
  const nr = "wow-northrend-expedition";
  const r = boot({ selected:{ family:nr, mode:"light", style:"vivid" }, version:8 });
  const markSlot = () => r.slots.get("sidebar.brand.mark");
  const heroSlot = () => r.slots.get("conversation.hero.brand.mark");
  const frameSlot = () => r.slots.get("conversation.hero.frame");
  const nameSlot = () => r.slots.get("sidebar.brand.name");
  const hint = () => r.slots.get(hintSlot);
  const readName = () => {
    const node = nameSlot().render({});
    return { title:node.children[0].children[0], subtitle:node.children[1]?.children[0] ?? null };
  };
  const vividLight = built.CATALOG.find((entry) => entry.id === nr).skins.find((s) => s.id === `${nr}-light-vivid`);
  for (const glyph of ["new-chat-outline", "search-outline", "think-outline", "deliver-doc"]) {
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-regular`], `missing ${glyph} regular`);
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-medium`], `missing ${glyph} medium`);
  }
  assert.deepEqual(readName(), { title:"魔兽世界", subtitle:"诺森德纪行 · 灰熊林驿" });
  const lightMark = markSlot().render({ size:24 });
  assert.ok(decodeURIComponent(lightMark.props.src).includes("#36A8F0"));
  assert.equal(heroSlot().render({ size:34 }).props.src, lightMark.props.src);
  assert.equal(frameSlot().render({ hero:true, children:"body" }).children[0].type, "canvas");
  assert.equal(frameSlot().render({ hero:false, children:"body" }).children[0], null);
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"雪林映火，远途可期"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"诺森德印"');
  assert.equal(r.styles.get("--dsh-theme-seal-ink"), "#234E73");
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#2F665E");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#2E6A9E/);
  assert.equal(hint().meta.select({ sessionId:"s1" }), "摊开诺森德地图，今天打算从哪一站启程…");

  r.commands.get("scene").ui.onSelect({ id:`${nr}:wyrmrest-sanctum` });
  assert.deepEqual(readName(), { title:"魔兽世界", subtitle:"诺森德纪行 · 龙眠圣殿" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"龙焰长明，守护生机"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#B33E36");

  r.commands.get("scene").ui.onSelect({ id:`${nr}:ulduar-observatory` });
  assert.deepEqual(readName(), { title:"魔兽世界", subtitle:"诺森德纪行 · 奥杜尔星厅" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"星轨流转，洞察万物"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#3C62A8");

  r.commands.get("scene").ui.onSelect({ id:`${nr}:icecrown-watch` });
  assert.deepEqual(readName(), { title:"魔兽世界", subtitle:"诺森德纪行 · 冰冠霜望" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"凛霜在侧，步履从容"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#265A8C");

  r.locale("en");
  assert.deepEqual(readName(), { title:"World of Warcraft", subtitle:"Northrend Expedition · Icecrown Citadel Watch" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"Calm steps through the frost"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"NORTHREND"');

  r.actions.applyDraft({ family:nr, mode:"dark", style:"vivid" });
  const darkMark = markSlot().render({ size:24 });
  assert.notEqual(darkMark.props.src, lightMark.props.src);
  assert.ok(decodeURIComponent(darkMark.props.src).includes("#5CC6FF"));
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#6FDCC0");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#4B95D6/);
  r.dispose();
});

test("电锯人玛奇玛界面扩展：圈纹眼铭牌、四场景标语/占位语/运行色与特异四课印章联动", () => {
  const mkm = "makima";
  const r = boot({ selected:{ family:mkm, mode:"light", style:"vivid" }, version:8 });
  const markSlot = () => r.slots.get("sidebar.brand.mark");
  const heroSlot = () => r.slots.get("conversation.hero.brand.mark");
  const frameSlot = () => r.slots.get("conversation.hero.frame");
  const nameSlot = () => r.slots.get("sidebar.brand.name");
  const hint = () => r.slots.get(hintSlot);
  const readName = () => {
    const node = nameSlot().render({});
    return { title:node.children[0].children[0], subtitle:node.children[1]?.children[0] ?? null };
  };
  const vividLight = built.CATALOG.find((entry) => entry.id === mkm).skins.find((s) => s.id === `${mkm}-light-vivid`);
  for (const glyph of ["new-chat-outline", "search-outline", "think-outline", "deliver-doc"]) {
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-regular`], `missing ${glyph} regular`);
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-medium`], `missing ${glyph} medium`);
  }
  assert.deepEqual(readName(), { title:"电锯人", subtitle:"玛奇玛 · 神社密令" });
  const lightMark = markSlot().render({ size:24 });
  assert.ok(decodeURIComponent(lightMark.props.src).includes("#E8B63E"));
  assert.equal(heroSlot().render({ size:34 }).props.src, lightMark.props.src);
  assert.equal(frameSlot().render({ hero:true, children:"body" }).children[0].type, "canvas");
  assert.equal(frameSlot().render({ hero:false, children:"body" }).children[0], null);
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"静默落子，万物入掌"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"特异四课"');
  assert.equal(r.styles.get("--dsh-theme-seal-ink"), "#833C38");
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#973F3D");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#A37B2B/);
  assert.equal(hint().meta.select({ sessionId:"s1" }), "京都晨雾渐起，把此刻要交代的事说清楚吧…");

  // 切换至公安日程、与犬相伴、电影之约及英文模式
  r.commands.get("scene").ui.onSelect({ id:`${mkm}:office` });
  assert.deepEqual(readName(), { title:"电锯人", subtitle:"玛奇玛 · 公安日程" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"晨光阅卷，井然有度"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#806022");
  assert.equal(hint().meta.select({ sessionId:"s1" }), "咖啡刚泡好，把今天的报告和日程放桌上吧…");

  r.commands.get("scene").ui.onSelect({ id:`${mkm}:dogs` });
  assert.deepEqual(readName(), { title:"电锯人", subtitle:"玛奇玛 · 与犬相伴" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"秋风暖阳，步履从容"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#9E6435");

  r.commands.get("scene").ui.onSelect({ id:`${mkm}:cinema` });
  assert.deepEqual(readName(), { title:"电锯人", subtitle:"玛奇玛 · 电影之约" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"银幕微光，片刻余温"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#8C3B47");

  r.locale("en");
  assert.deepEqual(readName(), { title:"Chainsaw Man", subtitle:"Makima · A Date at the Movies" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"Silver screen, lingering warmth"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"DIV. 4"');

  // 切深色模式验证深色圈纹眼徽标、深色运行色与发送按钮
  r.actions.applyDraft({ family:mkm, mode:"dark", style:"vivid" });
  const darkMark = markSlot().render({ size:24 });
  assert.notEqual(darkMark.props.src, lightMark.props.src);
  assert.ok(decodeURIComponent(darkMark.props.src).includes("#F5C64E"));
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#E7A09A");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#E2BE74/);
  r.commands.get("scene").ui.onSelect({ id:`${mkm}:cinema` });
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#D9929E");

  // 禅模式关闭后自动注销并还原
  r.commands.get("zen").ui.run();
  assert.equal(markSlot(), undefined);
  assert.equal(frameSlot(), undefined);
  assert.equal(r.body.dataset.dshThemesSendIcon, undefined);
  r.commands.get("zen").ui.run();
  assert.ok(markSlot() && frameSlot());
  assert.equal(r.body.dataset.dshThemesSendIcon, "");
  r.dispose();
});

test("守望先锋界面扩展：折翼双人字徽标、四场景标语/占位语/运行色与守望档案印章联动", () => {
  const ow = "overwatch-tracer";
  const r = boot({ selected:{ family:ow, mode:"light", style:"vivid" }, version:8 });
  const markSlot = () => r.slots.get("sidebar.brand.mark");
  const heroSlot = () => r.slots.get("conversation.hero.brand.mark");
  const frameSlot = () => r.slots.get("conversation.hero.frame");
  const nameSlot = () => r.slots.get("sidebar.brand.name");
  const hint = () => r.slots.get(hintSlot);
  const readName = () => {
    const node = nameSlot().render({});
    return { title:node.children[0].children[0], subtitle:node.children[1]?.children[0] ?? null };
  };
  const vividLight = built.CATALOG.find((entry) => entry.id === ow).skins.find((s) => s.id === `${ow}-light-vivid`);
  for (const glyph of ["new-chat-outline", "search-outline", "think-outline", "deliver-doc"]) {
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-regular`], `missing ${glyph} regular`);
    assert.ok(vividLight.icons?.[`dsw-icon-${glyph}-medium`], `missing ${glyph} medium`);
  }
  assert.deepEqual(readName(), { title:"守望先锋", subtitle:"英雄集结 · 国王大道闪现" });
  const lightMark = markSlot().render({ size:24 });
  assert.ok(decodeURIComponent(lightMark.props.src).includes("#FFB443"));
  assert.equal(heroSlot().render({ size:34 }).props.src, lightMark.props.src);
  assert.equal(frameSlot().render({ hero:true, children:"body" }).children[0].type, "canvas");
  assert.equal(frameSlot().render({ hero:false, children:"body" }).children[0], null);
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"时空闪现，即刻驰援"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"守望档案"');
  assert.equal(r.styles.get("--dsh-theme-seal-ink"), "#9E5313");
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#C46312");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#E3841C/);
  assert.equal(hint().meta.select({ sessionId:"s1" }), "国王大道的钟声刚敲响，说说现在要冲刺哪项任务…");

  // 切换至花村樱下、直布罗陀整备、荣耀与守望及英文模式
  r.commands.get("scene").ui.onSelect({ id:`${ow}:hanamura-blossoms` });
  assert.deepEqual(readName(), { title:"守望先锋", subtitle:"英雄集结 · 花村樱下" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"落樱听风，守护相随"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#C45B7A");
  assert.equal(hint().meta.select({ sessionId:"s1" }), "花村樱风正静，把需要细心梳理的事交给这里吧…");

  r.commands.get("scene").ui.onSelect({ id:`${ow}:watchpoint-gibraltar` });
  assert.deepEqual(readName(), { title:"守望先锋", subtitle:"英雄集结 · 直布罗陀整备" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"星图校定，整备启航"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#2A6196");

  r.commands.get("scene").ui.onSelect({ id:`${ow}:honor-and-watch` });
  assert.deepEqual(readName(), { title:"守望先锋", subtitle:"英雄集结 · 荣耀与守望" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"举盾同行，荣光常在"');
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#B87E1A");

  r.locale("en");
  assert.deepEqual(readName(), { title:"Overwatch", subtitle:"Heroes Assemble · Honor and Watch" });
  assert.equal(r.styles.get("--dsh-theme-hero-headline"), '"Shield raised, honor unbroken"');
  assert.equal(r.styles.get("--dsh-theme-seal-text"), '"OVERWATCH"');

  // 切深色模式验证深色折翼双人字徽标、深色运行色与发送按钮
  r.actions.applyDraft({ family:ow, mode:"dark", style:"vivid" });
  const darkMark = markSlot().render({ size:24 });
  assert.notEqual(darkMark.props.src, lightMark.props.src);
  assert.ok(decodeURIComponent(darkMark.props.src).includes("#FFC561"));
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#F5A345");
  assert.match(r.styles.get("--dsh-theme-send-bg"), /#F5A345/);
  r.commands.get("scene").ui.onSelect({ id:`${ow}:honor-and-watch` });
  assert.equal(r.styles.get("--dsh-theme-running-line"), "#F4C252");

  // 禅模式关闭后自动注销并还原
  r.commands.get("zen").ui.run();
  assert.equal(markSlot(), undefined);
  assert.equal(frameSlot(), undefined);
  assert.equal(r.body.dataset.dshThemesSendIcon, undefined);
  r.commands.get("zen").ui.run();
  assert.ok(markSlot() && frameSlot());
  assert.equal(r.body.dataset.dshThemesSendIcon, "");
  r.dispose();
});
