// Depth tests for the browser logic in docs/js (previously only syntax-
// checked): escaping, time ordering, selection matching, language
// precedence, stored-selection parsing, and schedule-data validation.
// Loaded in a vm with DOM stubs; the page itself stays zero-dependency.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import assert from "node:assert";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");

function loadApp({ search = "", stored = {} } = {}) {
  const ctx = vm.createContext({
    console,
    URLSearchParams,
    window: {
      location: { search },
      localStorage: { getItem: (k) => stored[k] ?? null, setItem: () => {} },
      history: { replaceState: () => {} },
      addEventListener: () => {},
    },
    document: { addEventListener: () => {}, getElementById: () => null },
    navigator: {},
    fetch: async () => {
      throw new Error("no network in tests");
    },
  });
  ctx.window.localStorage = ctx.window.localStorage;
  // app.js/data.js reference bare `window`/`document`; expose storage too.
  vm.runInContext(
    read("docs/js/app.js") +
      read("docs/js/data.js") +
      ";globalThis.__x = { TEXT, escape_html, minutes_of, cat_of_student," +
      " event_matches, read_params, load_stored, initial_language," +
      " display_day, display_cat, load_schedule, load_meta," +
      " setLang: (v) => { current_language = v; } };",
    ctx,
  );
  return ctx.__x;
}

const x = loadApp();
// Bilingual parity for every UI string.
assert.deepStrictEqual(Object.keys(x.TEXT.ar).sort(), Object.keys(x.TEXT.en).sort());
for (const lang of ["ar", "en"])
  for (const [key, value] of Object.entries(x.TEXT[lang]))
    assert.ok(String(value).trim(), `${lang}.${key} empty`);
// Demo labelling must survive in both languages (never official/current).
assert.ok(x.TEXT.ar.demo.includes("تجريبية"));
assert.ok(x.TEXT.en.demo.toLowerCase().includes("demo"));

// Escaping: schedule text is data, never markup.
assert.strictEqual(
  x.escape_html('<script>alert("x")</script>\'&'),
  "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;&#39;&amp;",
);

// Time ordering helper, including garbage input sorting last.
assert.strictEqual(x.minutes_of("08:30"), 510);
assert.strictEqual(x.minutes_of("23:59"), 1439);
assert.strictEqual(x.minutes_of("junk"), Number.MAX_SAFE_INTEGER);
assert.ok(x.minutes_of("09:00") < x.minutes_of("10:00"));

// Group/track split: levels 1-2 use group, levels 3-4 use track.
assert.strictEqual(x.cat_of_student({ level: "2", group: "G1", track: "T" }), "G1");
assert.strictEqual(x.cat_of_student({ level: "3", group: "G1", track: "T" }), "T");
const ev = { level: "3", group: "G1", track: "علوم حاسب", section: "2" };
assert.strictEqual(x.event_matches(ev, { level: "3", cat: "علوم حاسب", section: "2" }), true);
assert.strictEqual(x.event_matches(ev, { level: "3", cat: "G1", section: "2" }), false);
assert.strictEqual(x.event_matches(ev, { level: "2", cat: "علوم حاسب", section: "2" }), false);
assert.strictEqual(x.event_matches(ev, { level: "3", cat: "علوم حاسب", section: "9" }), false);

// Display names translate only in English; unknown values pass through.
x.setLang("en");
assert.strictEqual(x.display_day("السبت"), "Saturday");
assert.strictEqual(x.display_day("يوم"), "يوم");
assert.strictEqual(x.display_cat("علوم حاسب"), "Computer Science");
x.setLang("ar");
assert.strictEqual(x.display_day("السبت"), "السبت");

// URL params + stored selection parsing (corrupt storage = empty, no throw).
const withParams = loadApp({ search: "?level=3&cat=X&section=2&lang=en" });
assert.deepStrictEqual({ ...withParams.read_params() }, { level: "3", cat: "X", section: "2" });
assert.strictEqual(withParams.initial_language(), "en");
assert.strictEqual(loadApp({ search: "?lang=fr" }).initial_language(), "ar");
const corrupt = loadApp({
  stored: { cs_benha_schedule_selection_v1: "{bad json", cs_benha_schedule_language_v1: "en" },
});
assert.deepStrictEqual({ ...corrupt.load_stored() }, { level: "", cat: "", section: "" });
assert.strictEqual(corrupt.initial_language(), "en");

// Schedule-data validation: shape errors are explicit, meta is optional.
{
  const good = { days: [], events: [], students: [], pages: {} };
  const ctx2 = vm.createContext({
    console,
    URLSearchParams,
    window: {
      location: { search: "" },
      localStorage: { getItem: () => null },
      addEventListener: () => {},
    },
    document: { addEventListener: () => {} },
    navigator: {},
    fetch: async () => ({ ok: true, status: 200, json: async () => good }),
  });
  vm.runInContext(
    read("docs/js/data.js") + ";globalThis.__x = { load_schedule, load_meta };",
    ctx2,
  );
  assert.strictEqual(await ctx2.__x.load_schedule("x"), good);

  ctx2.fetch = async () => ({ ok: false, status: 404, json: async () => ({}) });
  await assert.rejects(() => ctx2.__x.load_schedule("x"), /404/);
  assert.strictEqual(await ctx2.__x.load_meta("x"), null); // meta failure is soft

  ctx2.fetch = async () => ({ ok: true, status: 200, json: async () => ({ days: [] }) });
  await assert.rejects(() => ctx2.__x.load_schedule("x"), /missing/);
  ctx2.fetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({ days: {}, events: [], students: [], pages: [] }),
  });
  await assert.rejects(() => ctx2.__x.load_schedule("x"), /invalid/);
}

console.log("app/data JS tests OK");
