import { formatMoney, PERIOD_LABELS } from "@/lib/format";
import type { Scholarship } from "@/lib/types";

/** The headline amount for a row: the largest award, with "до" when there are several. */
export function RowAmount({ s }: { s: Scholarship }) {
  if (s.amounts.length === 0) {
    return <span className="font-medium">{s.amountShort ?? "Вижте условията"}</span>;
  }
  const top = s.amounts.reduce((a, b) => (b.value > a.value ? b : a));
  const prefix = s.amounts.length > 1 || top.label?.startsWith("до") ? "до " : "";
  return (
    <span className="flex flex-col sm:items-end">
      <span className="num font-display text-xl font-bold tracking-tight text-ink">
        {prefix}
        {formatMoney(top)}
      </span>
      <span className="text-sm text-muted">{PERIOD_LABELS[top.period]}</span>
    </span>
  );
}
