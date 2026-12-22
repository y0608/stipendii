"use client";

import { getStatus, SOON_DAYS, statusText } from "@/lib/status";
import type { Scholarship } from "@/lib/types";
import { useToday } from "@/lib/use-today";

const DOT: Record<string, string> = {
  open: "bg-open",
  soon: "bg-redpen",
  upcoming: "bg-pen",
  rolling: "bg-pen",
  closed: "bg-[#b9b4a8]",
};

/** "Остават 40 дни" etc. Renders nothing until the visitor's date is known. */
export function StatusLine({ s, className = "" }: { s: Scholarship; className?: string }) {
  const today = useToday();
  if (!today) return <span className={`block h-[1.5em] ${className}`} aria-hidden />;
  const st = getStatus(s, today);
  const tone = st.kind === "open" && st.daysLeft <= SOON_DAYS ? "soon" : st.kind;
  return (
    <span
      className={`flex items-start gap-2 ${
        tone === "soon" ? "font-medium text-redpen" : tone === "open" ? "font-medium text-open" : "text-muted"
      } ${className}`}
    >
      <span aria-hidden className={`mt-[0.5em] size-2 shrink-0 rounded-full ${DOT[tone]}`} />
      {st.kind === "open" ? `Приемът е отворен. ${statusText(st)}` : statusText(st)}
    </span>
  );
}
