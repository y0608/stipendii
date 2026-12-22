// Checks every scholarship file: required fields, valid dates and levels, no stale checks.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const DIR = path.join(import.meta.dirname, "..", "content", "scholarships");
const LEVELS = new Set(["uchenik", "bakalavar", "magistar", "doktorant"]);
const PERIODS = new Set(["month", "year", "once", "total"]);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const STALE_DAYS = 90;
const today = new Date().toISOString().slice(0, 10);

const errors = [];
const warnings = [];

for (const file of readdirSync(DIR).filter((f) => f.endsWith(".json"))) {
  const err = (m) => errors.push(`${file}: ${m}`);
  let s;
  try {
    s = JSON.parse(readFileSync(path.join(DIR, file), "utf8"));
  } catch (e) {
    err(`invalid JSON (${e.message})`);
    continue;
  }
  if (`${s.slug}.json` !== file) err(`slug "${s.slug}" does not match the file name`);
  for (const k of ["name", "provider", "summary", "sourceUrl", "lastChecked"]) {
    if (typeof s[k] !== "string" || !s[k].trim()) err(`missing ${k}`);
  }
  for (const k of ["levels", "fields", "amounts", "criteria", "howToApply", "documents"]) {
    if (!Array.isArray(s[k])) err(`${k} must be an array`);
  }
  if (!s.levels?.length) err("needs at least one level");
  s.levels?.forEach((l) => LEVELS.has(l) || err(`unknown level "${l}"`));
  s.amounts?.forEach((a, i) => {
    if (typeof a.value !== "number" || !["EUR", "USD"].includes(a.currency) || !PERIODS.has(a.period)) {
      err(`amounts[${i}] is malformed`);
    }
  });
  if (!s.amounts?.length && !(s.amountNote && s.amountShort)) err("without amounts, needs amountNote and amountShort");
  for (const k of ["opens", "deadline", "lastChecked"]) {
    if (s[k] != null && !ISO.test(s[k])) err(`${k} must be YYYY-MM-DD`);
  }
  if (s.opens && s.deadline && s.opens > s.deadline) err("opens is after deadline");
  if (!s.deadline && !s.expectedMonth && !s.rolling && !s.deadlineNote) {
    err("no deadline: add expectedMonth, rolling or deadlineNote");
  }
  if (s.sourceUrl && !/^https:\/\//.test(s.sourceUrl)) err("sourceUrl must be https");
  if (s.lastChecked && (Date.parse(today) - Date.parse(s.lastChecked)) / 864e5 > STALE_DAYS) {
    warnings.push(`${file}: last checked ${s.lastChecked}, more than ${STALE_DAYS} days ago`);
  }
}

warnings.forEach((w) => console.warn(`warn  ${w}`));
errors.forEach((e) => console.error(`error ${e}`));
console.log(`${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
