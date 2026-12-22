import "server-only";
import { readdirSync, readFileSync } from "fs";
import path from "path";
import type { Audience } from "@/lib/constants";
import type { Scholarship } from "@/lib/types";

const DIR = path.join(process.cwd(), "content", "scholarships");

let cache: Scholarship[] | null = null;

/** All scholarships, by deadline month so the static HTML is in a sensible order. */
export function getScholarships(): Scholarship[] {
  cache ??= readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(path.join(DIR, f), "utf8")) as Scholarship)
    .sort((a, b) => (a.deadline ?? "9999").slice(5).localeCompare((b.deadline ?? "9999").slice(5)));
  return cache;
}

export function getScholarship(slug: string): Scholarship | undefined {
  return getScholarships().find((s) => s.slug === slug);
}

export function matchesAudience(s: Scholarship, audience: Audience): boolean {
  return audience === "abroad" ? s.abroad : s.levels.includes(audience);
}

/** Newest `lastChecked` across a set, for sitemap and page dates. */
export function latestCheck(list: Scholarship[]): string {
  return list.reduce((max, s) => (s.lastChecked > max ? s.lastChecked : max), "");
}
