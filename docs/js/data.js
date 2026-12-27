/* data.js — load the split schedule data (no frameworks).
 *
 * Startup fetches only data/index.json (days, pages, students, level list).
 * Lecture events live in data/level-<n>.json and are lazy-loaded when a
 * level is selected, so cheap phones never parse the whole timetable.
 * data/schedule.json stays the canonical pipeline artifact; the split
 * files are generated from it by tools/split_schedule.py and verified
 * against it in scripts/check_site.py.
 */

"use strict";

const level_cache = new Map();

async function fetch_json(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(
      "تعذر تحميل بيانات الجدول التجريبية (خطأ " +
        response.status +
        ") / Could not load demo schedule data (HTTP " +
        response.status +
        ")",
    );
  }
  return response.json();
}

function require_shape(data, keys, arrays) {
  const missing = keys.filter((key) => !(key in data));
  if (missing.length > 0) {
    throw new Error("بيانات الجدول ناقصة / Schedule data is missing: " + missing.join(", "));
  }
  for (const key of arrays) {
    if (!Array.isArray(data[key])) {
      throw new Error("بنية بيانات الجدول غير صالحة / Schedule data structure is invalid");
    }
  }
}

async function load_index(url) {
  const data = await fetch_json(url);
  require_shape(data, ["days", "students", "pages", "levels"], ["days", "students", "levels"]);
  if (typeof data.pages !== "object" || data.pages === null || Array.isArray(data.pages)) {
    throw new Error("بنية بيانات الجدول غير صالحة / Schedule data structure is invalid");
  }
  return data;
}

async function load_level(level) {
  if (level_cache.has(level)) return level_cache.get(level);
  const data = await fetch_json("./data/level-" + encodeURIComponent(level) + ".json");
  require_shape(data, ["level", "events"], ["events"]);
  if (String(data.level) !== String(level)) {
    throw new Error("بنية بيانات الجدول غير صالحة / Schedule data structure is invalid");
  }
  level_cache.set(level, data.events);
  return data.events;
}

async function load_meta(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) return null;
  return response.json();
}
