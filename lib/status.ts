import { MONTHS } from "@/lib/format";
import type { Scholarship } from "@/lib/types";

export type Status =
  | { kind: "open"; daysLeft: number }
  | { kind: "upcoming"; opens: string }
  | { kind: "closed"; nextMonth: number | null }
  | { kind: "rolling"; text: string };

const DAY = 86_400_000;

function days(fromIso: string, toIso: string): number {
  return Math.round((Date.parse(toIso) - Date.parse(fromIso)) / DAY);
}

export const SOON_DAYS = 14;

/** Status of a call on `today` (YYYY-MM-DD, the visitor's local date). */
export function getStatus(s: Scholarship, today: string): Status {
  if (s.deadline && today <= s.deadline) {
    if (s.opens && today < s.opens) return { kind: "upcoming", opens: s.opens };
    return { kind: "open", daysLeft: days(today, s.deadline) };
  }
  if (s.rolling) return { kind: "rolling", text: s.rolling };
  return { kind: "closed", nextMonth: deadlineMonth(s) };
}

/** Month the deadline falls in (actual or usual). */
export function deadlineMonth(s: Scholarship): number | null {
  if (s.deadline) return Number(s.deadline.slice(5, 7));
  return s.expectedMonth ?? null;
}

export function statusText(st: Status): string {
  switch (st.kind) {
    case "open":
      return st.daysLeft === 0
        ? "Срокът изтича днес"
        : st.daysLeft === 1
          ? "Остава 1 ден"
          : `Остават ${st.daysLeft} дни`;
    case "upcoming":
      return "Приемът още не е започнал";
    case "closed":
      return st.nextMonth
        ? `Следващият прием се очаква около ${MONTHS[st.nextMonth - 1]}`
        : "Приемът е затворен";
    case "rolling":
      return st.text;
  }
}

/** Sort: open calls by nearest deadline, then upcoming, then rolling, then closed by next expected month. */
export function sortKey(s: Scholarship, today: string): [number, number] {
  const st = getStatus(s, today);
  const month = Number(today.slice(5, 7));
  switch (st.kind) {
    case "open":
      return [0, st.daysLeft];
    case "upcoming":
      return [1, days(today, st.opens)];
    case "rolling":
      return [2, 0];
    case "closed":
      return [3, st.nextMonth ? (st.nextMonth - month + 12) % 12 : 99];
  }
}

export function localToday(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
