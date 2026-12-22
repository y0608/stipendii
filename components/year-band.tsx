"use client";

import { MONTHS, MONTHS_SHORT } from "@/lib/format";
import { deadlineMonth, getStatus, SOON_DAYS } from "@/lib/status";
import type { Scholarship } from "@/lib/types";
import { useToday } from "@/lib/use-today";

/**
 * The scholarship year: twelve months, one tick per deadline, a red-pen line at today.
 * Clicking a month filters the list below.
 */
export function YearBand({
  scholarships,
  selected,
  onSelect,
}: {
  scholarships: Scholarship[];
  selected: number | null;
  onSelect: (month: number | null) => void;
}) {
  const today = useToday();
  const byMonth = Array.from({ length: 12 }, (_, i) =>
    scholarships.filter((s) => deadlineMonth(s) === i + 1)
  );
  const max = Math.max(4, ...byMonth.map((m) => m.length));

  let todayPos: number | null = null;
  if (today) {
    const [y, m, d] = today.split("-").map(Number);
    const daysInMonth = new Date(y, m, 0).getDate();
    todayPos = ((m - 1 + (d - 0.5) / daysInMonth) / 12) * 100;
  }

  return (
    <figure>
      <figcaption className="mb-3 flex items-baseline justify-between gap-4 text-[0.95rem] text-muted">
        <span>Крайните срокове през годината. Изберете месец, за да видите стипендиите.</span>
      </figcaption>
      <div className="relative">
        <div className="grid grid-cols-12 gap-1 sm:gap-2">
          {byMonth.map((list, i) => {
            const month = i + 1;
            const active = selected === month;
            return (
              <button
                key={month}
                type="button"
                disabled={list.length === 0}
                aria-pressed={active}
                aria-label={`${MONTHS[i]}: ${list.length === 1 ? "1 срок" : `${list.length} срока`}`}
                onClick={() => onSelect(active ? null : month)}
                className={`group flex flex-col items-stretch rounded-md px-0.5 pb-1.5 pt-2 transition-colors sm:px-1.5 ${
                  active ? "bg-marker" : list.length ? "hover:bg-tint" : "cursor-default"
                }`}
              >
                <span
                  className="flex flex-col-reverse gap-[3px]"
                  style={{ height: `calc(${max} * 13px)` }}
                >
                  {list.map((s, j) => {
                    const st = today ? getStatus(s, today) : null;
                    const color =
                      st?.kind === "open"
                        ? st.daysLeft <= SOON_DAYS
                          ? "bg-redpen"
                          : "bg-open"
                        : st?.kind === "upcoming"
                          ? "bg-pen"
                          : "bg-ink/20";
                    return (
                      <span
                        key={s.slug}
                        title={s.name}
                        className={`band-tick block h-[10px] rounded-[3px] ${color}`}
                        style={{ animationDelay: `${i * 40 + j * 30}ms` }}
                      />
                    );
                  })}
                </span>
                <span
                  className={`mt-2 text-center text-xs sm:text-sm ${
                    active ? "font-semibold text-ink" : "text-muted group-hover:text-ink"
                  }`}
                >
                  <span className="sm:hidden">{MONTHS_SHORT[i].slice(0, 1)}</span>
                  <span className="hidden sm:inline">{MONTHS_SHORT[i]}</span>
                </span>
              </button>
            );
          })}
        </div>
        {todayPos !== null && (
          <div
            aria-hidden
            className="pointer-events-none absolute -top-5 bottom-7 w-0.5 bg-redpen"
            style={{ left: `${todayPos}%` }}
          >
            <span className="absolute -top-0.5 left-1.5 whitespace-nowrap text-xs font-semibold text-redpen">
              днес
            </span>
          </div>
        )}
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        <Legend className="bg-open">отворен прием</Legend>
        <Legend className="bg-redpen">изтича до {SOON_DAYS} дни</Legend>
        <Legend className="bg-ink/20">затворен, очаква се пак</Legend>
      </p>
    </figure>
  );
}

function Legend({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5">
      <span aria-hidden className={`inline-block h-2.5 w-4 rounded-[3px] ${className}`} />
      {children}
    </span>
  );
}
