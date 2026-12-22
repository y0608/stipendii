export type Level = "uchenik" | "bakalavar" | "magistar" | "doktorant";

export type Amount = {
  value: number;
  currency: "EUR" | "USD";
  /** month: per month; year: per year; once: one-off; total: for the whole award. */
  period: "month" | "year" | "once" | "total";
  label?: string;
};

export type Scholarship = {
  slug: string;
  name: string;
  provider: string;
  providerUrl?: string;
  summary: string;
  levels: Level[];
  abroad: boolean;
  fields: string[];
  amounts: Amount[];
  amountNote?: string;
  /** Two or three words for the list when there is no number, e.g. "Напълно финансирана". */
  amountShort?: string;
  count?: string;
  duration?: string;
  criteria: string[];
  /** ISO dates. `deadline: null` means no fixed deadline (see `rolling` / `deadlineNote`). */
  opens: string | null;
  deadline: string | null;
  /** Month (1–12) the deadline usually falls in, when `deadline` is null. */
  expectedMonth?: number;
  /** Shown instead of a date for calls that run all the time or every semester. */
  rolling?: string;
  deadlineNote?: string;
  howToApply: string[];
  documents: string[];
  sourceUrl: string;
  lastChecked: string;
};
