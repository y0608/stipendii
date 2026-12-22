import type { Amount } from "@/lib/types";

export const MONTHS = [
  "януари", "февруари", "март", "април", "май", "юни",
  "юли", "август", "септември", "октомври", "ноември", "декември",
];

export const MONTHS_SHORT = [
  "яну", "фев", "мар", "апр", "май", "юни", "юли", "авг", "сеп", "окт", "ное", "дек",
];

/** "2026-12-14" → "14 декември 2026" */
export function formatDate(iso: string, withYear = true): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}${withYear ? ` ${y}` : ""}`;
}

export function monthOf(iso: string): number {
  return Number(iso.slice(5, 7));
}

const SYMBOL = { EUR: "€", USD: "$" } as const;

/** 1600 → "1 600", 383.47 → "383,47" (Bulgarian style, non-breaking space). */
export function formatNumber(value: number): string {
  const [int, dec] = value.toFixed(2).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  return dec === "00" ? grouped : `${grouped},${dec}`;
}

export function formatMoney(a: Pick<Amount, "value" | "currency">): string {
  return `${formatNumber(a.value)}\u00a0${SYMBOL[a.currency]}`;
}

export const PERIOD_LABELS: Record<Amount["period"], string> = {
  month: "на месец",
  year: "на година",
  once: "еднократно",
  total: "общо",
};
