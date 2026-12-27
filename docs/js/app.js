/* app.js — bilingual selections + rendering (vanilla, snake_case identifiers). */

"use strict";

const STORAGE_KEY = "cs_benha_schedule_selection_v1";
const LANGUAGE_KEY = "cs_benha_schedule_language_v1";
const WEEKDAY_NAMES = {
  ar: {
    0: "الأحد",
    1: "الإثنين",
    2: "الثلاثاء",
    3: "الأربعاء",
    4: "الخميس",
    5: "الجمعة",
    6: "السبت",
  },
  en: {
    0: "Sunday",
    1: "Monday",
    2: "Tuesday",
    3: "Wednesday",
    4: "Thursday",
    5: "Friday",
    6: "Saturday",
  },
};
const DAY_NAMES_EN = {
  السبت: "Saturday",
  الأحد: "Sunday",
  الإثنين: "Monday",
  الثلاثاء: "Tuesday",
  الأربعاء: "Wednesday",
  الخميس: "Thursday",
  الجمعة: "Friday",
};
const TRACK_NAMES_EN = {
  "حسابات علمية": "Scientific Computing",
  "ذكاء اصطناعى": "Artificial Intelligence",
  "علوم حاسب": "Computer Science",
  "نظم معلومات": "Information Systems",
};
const TEXT = {
  ar: {
    title: "جدول محاضرات حاسبات بنها — بيانات تجريبية",
    skip: "تخطَّ إلى النتائج",
    kicker: "جامعة بنها · كلية الحاسبات والذكاء الاصطناعي",
    toggle: "English",
    toggle_label: "Switch to English",
    heading: "جدول المحاضرات",
    lede: "اختر المستوى والمجموعة/التخصص والسكشن لعرض مواعيدك — تُحفظ اختياراتك على جهازك.",
    demo: "<strong>بيانات تجريبية (Demo):</strong> المعروض حاليًا للعرض والاختبار فقط، وليس جدولًا رسميًا أو حاليًا.",
    update: "يتوفر تحديث للموقع.",
    reload: "إعادة التحميل",
    selectors: "اختيار الجدول",
    level: "المستوى",
    cat: "المجموعة / التخصص",
    section: "السكشن",
    choose: "— اختر —",
    current: "اختيارك الحالي:",
    prompt: "اختر المستوى ثم المجموعة/التخصص ثم السكشن لعرض جدولك.",
    today: "مواعيد اليوم",
    week: "الأسبوع",
    week_label: "باقي الأسبوع",
    full_week: "عرض الأسبوع كاملًا",
    complete: "أكمل اختيارك أعلاه لعرض مواعيدك.",
    none: "لا توجد محاضرات اليوم.",
    none_day: "لا توجد محاضرات.",
    print: "طباعة / PDF",
    export_all: "تصدير للتقويم (.ics)",
    export_course: "أضف للتقويم (.ics)",
    exported: "نُزّل ملف التقويم — افتحه لإضافة المحاضرات أسبوعيًا لمدة 14 أسبوعًا.",
    export_empty: "أكمل اختيارك أولًا لتصدير جدولك للتقويم.",
    last_updated: "آخر تحديث للبيانات:",
    share: "مشاركة رابط اختياري",
    data_status: "حالة البيانات",
    copied: "نُسخ رابط اختيارك — شاركه مع زملائك.",
    share_failed: "تعذرت المشاركة. انسخ الرابط من شريط العنوان.",
    share_title: "جدولي الدراسي التجريبي",
    loading: "جارٍ تحميل البيانات التجريبية…",
    footer: "الحالة: بيانات تجريبية للعرض فقط — ليست رسمية أو حالية · ",
    offline: "يعمل دون اتصال بعد أول زيارة (PWA). نصوص المحاضرات نفسها عربية لأنها بيانات الجدول.",
    meta_loading: "جارٍ تحميل بيانات التحديث…",
    meta_failed: "تعذر تحميل بيانات التحديث.",
    updated: "بيانات demo بتاريخ",
    lectures: "محاضرة تجريبية",
    sections: "سكشن تجريبي",
    dialog_title: "حالة البيانات",
    dialog_body:
      "البيانات الحالية تجريبية (Demo) للعرض والاختبار فقط، وليست جدولًا رسميًا أو حاليًا. تحديث البيانات الحقيقية يتم عبر مراجعة بشرية وPull Request، ولا يوجد رفع ملفات من الموقع.",
    dialog_details: "التفاصيل في README وdocumentation/DATA_CONTRACT.md داخل المستودع.",
    close: "إغلاق",
  },
  en: {
    title: "FCAI Benha Lecture Schedule — Demo Data",
    skip: "Skip to results",
    kicker: "Benha University · Faculty of Computers and Artificial Intelligence",
    toggle: "العربية",
    toggle_label: "التبديل إلى العربية",
    heading: "Lecture Schedule",
    lede: "Choose your level, group/track and section to see your timetable — your selection is saved on this device.",
    demo: "<strong>Demo data:</strong> What is shown now is for illustration and testing only; it is not an official or current timetable.",
    update: "A site update is available.",
    reload: "Reload",
    selectors: "Schedule selection",
    level: "Level",
    cat: "Group / Track",
    section: "Section",
    choose: "— Choose —",
    current: "Your current selection:",
    prompt: "Choose a level, then a group/track and section to see your timetable.",
    today: "Today's lectures",
    week: "Week",
    week_label: "Rest of the week",
    full_week: "Show the full week",
    complete: "Complete your selection above to see your timetable.",
    none: "No lectures today.",
    none_day: "No lectures.",
    print: "Print / PDF",
    export_all: "Export to calendar (.ics)",
    export_course: "Add to calendar (.ics)",
    exported: "Calendar file downloaded — open it to add the lectures weekly for 14 weeks.",
    export_empty: "Complete your selection first to export your timetable.",
    last_updated: "Data last updated:",
    share: "Share my selection link",
    data_status: "Data status",
    copied: "Your selection link was copied — share it with your classmates.",
    share_failed: "Sharing failed. Copy the link from the address bar.",
    share_title: "My demo timetable",
    loading: "Loading demo data…",
    footer: "Status: demo data for illustration only — not official or current · ",
    offline:
      "Works offline after the first visit (PWA). Lecture text itself remains Arabic because it is timetable data.",
    meta_loading: "Loading update details…",
    meta_failed: "Could not load update details.",
    updated: "Demo data dated",
    lectures: "demo lectures",
    sections: "demo sections",
    dialog_title: "Data status",
    dialog_body:
      "The current data is demo data for illustration and testing only; it is not an official or current timetable. Real data updates go through human review and a pull request, and there is no file upload on this site.",
    dialog_details: "See README and documentation/DATA_CONTRACT.md in the repository.",
    close: "Close",
  },
};

const dom = {};
let schedule_data = null;
let level_events = [];
let selection_events = [];
let meta_data = null;
let current_selection = { level: "", cat: "", section: "" };
let current_language = "ar";

function t(key) {
  return TEXT[current_language][key];
}
function escape_html(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function bdi_html(value) {
  return '<bdi dir="ltr">' + escape_html(value) + "</bdi>";
}
function ics_label_html(text) {
  return escape_html(text).replace("(.ics)", bdi_html("(.ics)"));
}
function append_bdi(parent, value) {
  const bdi = document.createElement("bdi");
  bdi.dir = "ltr";
  bdi.textContent = value;
  parent.append(bdi);
}
function set_ics_label(element, text) {
  const marker = "(.ics)";
  const at = text.indexOf(marker);
  element.textContent = at < 0 ? text : text.slice(0, at);
  if (at < 0) return;
  append_bdi(element, marker);
  const rest = text.slice(at + marker.length);
  if (rest) element.append(document.createTextNode(rest));
}
function minutes_of(time_value) {
  const parts = String(time_value).split(":");
  const value = Number(parts[0]) * 60 + Number(parts[1]);
  return Number.isFinite(value) ? value : Number.MAX_SAFE_INTEGER;
}
function display_day(day_name) {
  return current_language === "en" ? DAY_NAMES_EN[day_name] || day_name : day_name;
}
function display_cat(value) {
  return current_language === "en" ? TRACK_NAMES_EN[value] || value : value;
}
function get_dom() {
  for (const id of [
    "skip_link",
    "kicker",
    "language_toggle",
    "page_title",
    "lede",
    "demo_banner",
    "updated_stamp",
    "update_banner",
    "update_text",
    "reload_button",
    "selectors",
    "level_title",
    "cat_title",
    "section_title",
    "level_pills",
    "level_select",
    "cat_pills",
    "cat_select",
    "section_pills",
    "section_select",
    "selection_summary",
    "today_card",
    "week_section",
    "week_title",
    "week_grid",
    "full_week_toggle",
    "full_week_label",
    "print_button",
    "export_button",
    "share_button",
    "update_button",
    "update_dialog",
    "update_dialog_title",
    "dialog_body",
    "dialog_details",
    "dialog_close",
    "action_status",
    "footer_source",
    "footer_offline",
    "meta_line",
  ])
    dom[id] = document.getElementById(id);
}
function cat_of_student(student) {
  return student.level === "3" || student.level === "4" ? student.track : student.group;
}
function event_matches(event, selection) {
  if (event.level !== selection.level) return false;
  const event_cat = event.level === "3" || event.level === "4" ? event.track : event.group;
  return event_cat === selection.cat && event.section === selection.section;
}
function read_params() {
  const params = new URLSearchParams(window.location.search);
  return {
    level: params.get("level") || "",
    cat: params.get("cat") || "",
    section: params.get("section") || "",
  };
}
function load_stored() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      level: String(parsed.level || ""),
      cat: String(parsed.cat || ""),
      section: String(parsed.section || ""),
    };
  } catch (err) {
    return { level: "", cat: "", section: "" };
  }
}
function initial_language() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("lang") === "en" || params.get("lang") === "ar") return params.get("lang");
  try {
    const stored = window.localStorage.getItem(LANGUAGE_KEY);
    if (stored === "en" || stored === "ar") return stored;
  } catch (err) {
    /* ignore */
  }
  return "ar";
}
function persist_selection() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current_selection));
  } catch (err) {
    /* ignore */
  }
  const params = new URLSearchParams();
  if (current_selection.level) params.set("level", current_selection.level);
  if (current_selection.cat) params.set("cat", current_selection.cat);
  if (current_selection.section) params.set("section", current_selection.section);
  params.set("lang", current_language);
  window.history.replaceState(null, "", "?" + params.toString());
}
function apply_language() {
  document.documentElement.lang = current_language;
  document.documentElement.dir = current_language === "ar" ? "rtl" : "ltr";
  document.title = t("title");
  dom.skip_link.textContent = t("skip");
  dom.kicker.textContent = t("kicker");
  dom.language_toggle.textContent = t("toggle");
  dom.language_toggle.setAttribute("aria-label", t("toggle_label"));
  dom.page_title.textContent = t("heading");
  dom.lede.textContent = t("lede");
  dom.demo_banner.innerHTML = t("demo");
  dom.update_text.textContent = t("update");
  dom.reload_button.textContent = t("reload");
  dom.selectors.setAttribute("aria-label", t("selectors"));
  dom.level_title.textContent = t("level");
  dom.cat_title.textContent = t("cat");
  dom.section_title.textContent = t("section");
  dom.today_card.setAttribute("aria-label", t("today"));
  dom.week_section.setAttribute("aria-label", t("week_label"));
  dom.week_title.textContent = t("week");
  dom.full_week_label.textContent = t("full_week");
  dom.print_button.textContent = t("print");
  set_ics_label(dom.export_button, t("export_all"));
  dom.share_button.textContent = t("share");
  dom.update_button.textContent = t("data_status");
  dom.update_dialog_title.textContent = t("dialog_title");
  dom.dialog_body.textContent = t("dialog_body");
  dom.dialog_details.textContent = t("dialog_details");
  dom.dialog_close.textContent = t("close");
  dom.footer_offline.textContent = t("offline");
  try {
    window.localStorage.setItem(LANGUAGE_KEY, current_language);
  } catch (err) {
    /* ignore */
  }
  render_meta(meta_data);
}
function fill_controls(select_el, pills_el, options, current_value, field_name) {
  select_el.innerHTML = "";
  pills_el.innerHTML = "";
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = t("choose");
  select_el.appendChild(placeholder);
  for (const option_value of options) {
    const option_el = document.createElement("option");
    option_el.value = option_value;
    option_el.textContent = display_cat(option_value);
    if (option_value === current_value) option_el.selected = true;
    select_el.appendChild(option_el);
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "pill";
    pill.textContent = display_cat(option_value);
    pill.setAttribute("aria-pressed", option_value === current_value ? "true" : "false");
    pill.addEventListener("click", () => set_field(field_name, option_value));
    pills_el.appendChild(pill);
  }
}
function level_options() {
  return [...new Set(schedule_data.students.map((student) => student.level))].sort();
}
function cat_options(level) {
  const cats = [
    ...new Set(schedule_data.students.filter((s) => s.level === level).map(cat_of_student)),
  ];
  return cats.every((cat) => /^\d+$/.test(cat))
    ? cats.sort((a, b) => Number(a) - Number(b))
    : cats.sort();
}
function section_options(level, cat) {
  return [
    ...new Set(
      schedule_data.students
        .filter((s) => s.level === level && cat_of_student(s) === cat)
        .map((s) => s.section),
    ),
  ].sort((a, b) => Number(a) - Number(b));
}
function set_field(field_name, value) {
  if (field_name === "level") current_selection = { level: value, cat: "", section: "" };
  else if (field_name === "cat")
    current_selection = { level: current_selection.level, cat: value, section: "" };
  else
    current_selection = {
      level: current_selection.level,
      cat: current_selection.cat,
      section: value,
    };
  persist_selection();
  render_controls();
  if (field_name === "level" && value) {
    load_level(value)
      .then((events) => {
        if (current_selection.level !== value) return;
        level_events = events;
        render_results();
      })
      .catch((err) => {
        dom.action_status.textContent = err.message;
      });
  }
  render_results();
}
function render_controls() {
  const before = JSON.stringify(current_selection);
  const levels = level_options();
  if (current_selection.level && !levels.includes(current_selection.level))
    current_selection = { level: "", cat: "", section: "" };
  fill_controls(dom.level_select, dom.level_pills, levels, current_selection.level, "level");
  const cats = current_selection.level ? cat_options(current_selection.level) : [];
  if (current_selection.cat && !cats.includes(current_selection.cat)) {
    current_selection.cat = "";
    current_selection.section = "";
  }
  fill_controls(dom.cat_select, dom.cat_pills, cats, current_selection.cat, "cat");
  const sections = current_selection.cat
    ? section_options(current_selection.level, current_selection.cat)
    : [];
  if (current_selection.section && !sections.includes(current_selection.section))
    current_selection.section = "";
  fill_controls(
    dom.section_select,
    dom.section_pills,
    sections,
    current_selection.section,
    "section",
  );
  if (JSON.stringify(current_selection) !== before) persist_selection();
  const parts = [];
  if (current_selection.level) parts.push(t("level") + " " + escape_html(current_selection.level));
  if (current_selection.cat) parts.push(escape_html(display_cat(current_selection.cat)));
  if (current_selection.section)
    parts.push(t("section") + " " + escape_html(current_selection.section));
  dom.selection_summary.innerHTML = parts.length
    ? escape_html(t("current")) + " <strong>" + parts.join(" · ") + "</strong>"
    : escape_html(t("prompt"));
}
function event_card_html(event) {
  const index = selection_events.indexOf(event);
  return (
    '<div class="event"><div class="event-time"><span class="time">' +
    escape_html(event.start) +
    " - " +
    escape_html(event.end) +
    '</span></div><p class="event-text">' +
    escape_html(event.text) +
    '</p><button class="btn btn-small event-export" type="button" data-export-index="' +
    index +
    '">' +
    ics_label_html(t("export_course")) +
    "</button></div>"
  );
}
function events_for_day(day_name) {
  return selection_events
    .filter((event) => event.day === day_name)
    .sort((a, b) => minutes_of(a.start) - minutes_of(b.start));
}
function download_ics(events, filename) {
  const text = build_ics(events, {
    calendar_name: t("share_title"),
    demo: !meta_data || meta_data.status === "demo",
    term_start: meta_data && meta_data.term_start,
    term_end: meta_data && meta_data.term_end,
  });
  const url = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  dom.action_status.textContent = t("exported");
}
function render_results() {
  if (!schedule_data) return;
  selection_events = level_events.filter((event) => event_matches(event, current_selection));
  if (!current_selection.section) {
    dom.today_card.innerHTML =
      "<h2>" +
      escape_html(t("today")) +
      '</h2><p class="state">' +
      escape_html(t("complete")) +
      "</p>";
    dom.week_grid.innerHTML = "";
    return;
  }
  const today_index = new Date().getDay();
  const today_ar = WEEKDAY_NAMES.ar[today_index];
  const today_events = today_ar === "الجمعة" ? [] : events_for_day(today_ar);
  let today_html =
    "<h2>" + escape_html(t("today")) + " (" + escape_html(display_day(today_ar)) + ")</h2>";
  today_html += today_events.length
    ? today_events.map(event_card_html).join("")
    : '<p class="state">' + escape_html(t("none")) + "</p>";
  dom.today_card.innerHTML = today_html;
  const show_all = dom.full_week_toggle.checked;
  const schedule_today_index = schedule_data.days.indexOf(today_ar);
  let week_html = "";
  for (const day_name of schedule_data.days) {
    if (
      !show_all &&
      schedule_today_index >= 0 &&
      schedule_data.days.indexOf(day_name) < schedule_today_index
    )
      continue;
    const day_events = events_for_day(day_name);
    week_html +=
      '<article class="card day-card"><h3>' + escape_html(display_day(day_name)) + "</h3>";
    week_html += day_events.length
      ? day_events.map(event_card_html).join("")
      : '<p class="state">' + escape_html(t("none_day")) + "</p>";
    week_html += "</article>";
  }
  dom.week_grid.innerHTML = week_html;
}
function render_meta(meta) {
  meta_data = meta;
  if (dom.updated_stamp) {
    const stamp_date = meta && meta.generated_at ? String(meta.generated_at).slice(0, 10) : "";
    dom.updated_stamp.textContent = t("last_updated") + " ";
    if (stamp_date) append_bdi(dom.updated_stamp, stamp_date);
    else dom.updated_stamp.append(document.createTextNode(t("meta_loading")));
  }
  if (!dom.footer_source) return;
  dom.footer_source.textContent = "";
  dom.footer_source.append(document.createTextNode(t("footer")));
  const span = document.createElement("span");
  span.id = "meta_line";
  if (!meta)
    span.textContent = meta === null && schedule_data ? t("meta_failed") : t("meta_loading");
  else {
    span.textContent = t("updated") + ": ";
    append_bdi(span, String(meta.generated_at || "").slice(0, 10));
    span.append(
      document.createTextNode(
        " · " +
          meta.events_count +
          " " +
          t("lectures") +
          " · " +
          meta.students_count +
          " " +
          t("sections"),
      ),
    );
  }
  dom.footer_source.append(span);
  dom.meta_line = span;
}
function bind_static_events() {
  dom.level_select.addEventListener("change", (ev) => set_field("level", ev.target.value));
  dom.cat_select.addEventListener("change", (ev) => set_field("cat", ev.target.value));
  dom.section_select.addEventListener("change", (ev) => set_field("section", ev.target.value));
  dom.full_week_toggle.addEventListener("change", render_results);
  dom.print_button.addEventListener("click", () => window.print());
  dom.export_button.addEventListener("click", () => {
    if (!current_selection.section || !selection_events.length) {
      dom.action_status.textContent = t("export_empty");
      return;
    }
    download_ics(
      selection_events,
      "cs-benha-schedule-level-" +
        current_selection.level +
        "-section-" +
        current_selection.section +
        ".ics",
    );
  });
  document.addEventListener("click", (ev) => {
    const button = ev.target.closest("[data-export-index]");
    if (!button) return;
    const event = selection_events[Number(button.dataset.exportIndex)];
    if (event) download_ics([event], "cs-benha-course.ics");
  });
  dom.language_toggle.addEventListener("click", () => {
    current_language = current_language === "ar" ? "en" : "ar";
    apply_language();
    persist_selection();
    if (schedule_data) {
      render_controls();
      render_results();
    }
  });
  dom.reload_button.addEventListener("click", () => window.location.reload());
  dom.update_button.addEventListener("click", () => {
    if (typeof dom.update_dialog.showModal === "function") dom.update_dialog.showModal();
    else dom.update_dialog.setAttribute("open", "");
  });
  dom.share_button.addEventListener("click", async () => {
    const share_url = window.location.href;
    try {
      if (navigator.share)
        await navigator.share({ title: document.title, text: t("share_title"), url: share_url });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(share_url);
        dom.action_status.textContent = t("copied");
      } else dom.action_status.textContent = share_url;
    } catch (err) {
      dom.action_status.textContent = err && err.name === "AbortError" ? "" : t("share_failed");
    }
  });
}
function register_service_worker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./sw.js");
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller)
            dom.update_banner.hidden = false;
        });
      });
    } catch (err) {
      /* offline support is progressive enhancement */
    }
  });
}
async function init_app() {
  get_dom();
  current_language = initial_language();
  bind_static_events();
  apply_language();
  try {
    schedule_data = await load_index("./data/index.json");
  } catch (err) {
    dom.today_card.innerHTML =
      "<h2>" +
      escape_html(t("today")) +
      '</h2><p class="state-error">' +
      escape_html(err.message) +
      "</p>";
    dom.week_grid.innerHTML = "";
    return;
  }
  const from_params = read_params();
  const stored = load_stored();
  current_selection = {
    level: from_params.level || stored.level,
    cat:
      from_params.cat ||
      (from_params.level && from_params.level !== stored.level ? "" : stored.cat),
    section:
      from_params.section ||
      (from_params.level && from_params.level !== stored.level ? "" : stored.section),
  };
  render_controls();
  render_results();
  if (current_selection.level) {
    try {
      level_events = await load_level(current_selection.level);
      render_results();
    } catch (err) {
      dom.action_status.textContent = err.message;
    }
  }
  load_meta("./data/meta.json")
    .then(render_meta)
    .catch(() => render_meta(null));
  register_service_worker();
}
document.addEventListener("DOMContentLoaded", init_app);
