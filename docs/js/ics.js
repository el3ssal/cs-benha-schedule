/* ics.js — client-side iCalendar (.ics) export, generated offline.
 *
 * Times are floating local time (no TZID): calendar apps read them in the
 * device time zone, which is correct for students in Egypt and avoids
 * hard-coding Africa/Cairo DST rules. The timetable data carries no term
 * dates, so by default each lecture starts on its next weekday occurrence
 * and repeats weekly for TERM_WEEKS weeks. When meta.json later gains
 * term_start/term_end (YYYY-MM-DD), those bound the recurrence instead.
 */

"use strict";

const ICS_TERM_WEEKS = 14;
const ICS_WEEKDAY_INDEX = {
  الأحد: 0,
  الإثنين: 1,
  الثلاثاء: 2,
  الأربعاء: 3,
  الخميس: 4,
  الجمعة: 5,
  السبت: 6,
};

function escape_ics_text(value) {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n|\r|\n/g, "\\n");
}

/* RFC 5545 lines are at most 75 octets; fold with CRLF + one space,
 * never splitting a multi-byte UTF-8 character. */
function fold_ics_line(line) {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;
  const parts = [];
  let current = "";
  let current_bytes = 0;
  for (const char of line) {
    const char_bytes = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (current_bytes + char_bytes > limit) {
      parts.push(current);
      current = char;
      current_bytes = char_bytes;
    } else {
      current += char;
      current_bytes += char_bytes;
    }
  }
  if (current) parts.push(current);
  return parts.join("\r\n ");
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function format_ics_local(date, time_value) {
  const parts = String(time_value).split(":");
  return (
    date.getFullYear() +
    pad2(date.getMonth() + 1) +
    pad2(date.getDate()) +
    "T" +
    pad2(Number(parts[0]) || 0) +
    pad2(Number(parts[1]) || 0) +
    "00"
  );
}

function format_ics_utc(date) {
  return (
    date.getUTCFullYear() +
    pad2(date.getUTCMonth() + 1) +
    pad2(date.getUTCDate()) +
    "T" +
    pad2(date.getUTCHours()) +
    pad2(date.getUTCMinutes()) +
    pad2(date.getUTCSeconds()) +
    "Z"
  );
}

function parse_iso_date(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

/* First date on/after `from` that falls on the Arabic weekday name. */
function next_weekday_date(day_name, from) {
  const target = ICS_WEEKDAY_INDEX[day_name];
  if (target === undefined) return null;
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (date.getDay() !== target) date.setDate(date.getDate() + 1);
  return date;
}

function ics_uid(event) {
  const raw = [
    event.day,
    event.level,
    event.group || "",
    event.track || "",
    event.section,
    event.start,
    event.text,
  ].join("|");
  let hash = 0;
  for (let i = 0; i < raw.length; i += 1) hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
  return "cs-benha-" + hash.toString(16) + "@el3ssal.github.io";
}

function build_ics(events, options) {
  const opts = options || {};
  const now = opts.now || new Date();
  const term_start = parse_iso_date(opts.term_start);
  const term_end = parse_iso_date(opts.term_end);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//el3ssal//cs-benha-schedule//AR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];
  if (opts.calendar_name) lines.push("X-WR-CALNAME:" + escape_ics_text(opts.calendar_name));
  for (const event of events) {
    const first = next_weekday_date(event.day, term_start || now);
    if (!first) continue;
    lines.push("BEGIN:VEVENT");
    lines.push("UID:" + ics_uid(event));
    lines.push("DTSTAMP:" + format_ics_utc(now));
    lines.push("DTSTART:" + format_ics_local(first, event.start));
    lines.push("DTEND:" + format_ics_local(first, event.end));
    if (term_end && term_end >= first) {
      const until = new Date(term_end.getFullYear(), term_end.getMonth(), term_end.getDate());
      until.setDate(until.getDate() + 1);
      lines.push("RRULE:FREQ=WEEKLY;UNTIL=" + format_ics_local(until, "0:00"));
    } else {
      lines.push("RRULE:FREQ=WEEKLY;COUNT=" + ICS_TERM_WEEKS);
    }
    lines.push("SUMMARY:" + escape_ics_text(event.text));
    const location = event.location || event.room || "";
    if (location) lines.push("LOCATION:" + escape_ics_text(location));
    const details = [];
    if (event.level) details.push("Level " + event.level);
    if (event.track) details.push(event.track);
    else if (event.group) details.push("Group " + event.group);
    if (event.section) details.push("Section " + event.section);
    if (opts.demo) details.push("Demo data - not an official timetable");
    if (details.length) lines.push("DESCRIPTION:" + escape_ics_text(details.join(" - ")));
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold_ics_line).join("\r\n") + "\r\n";
}
