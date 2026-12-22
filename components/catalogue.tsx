"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RowAmount } from "@/components/amount";
import { StatusLine } from "@/components/status-line";
import { YearBand } from "@/components/year-band";
import { AUDIENCES, type Audience } from "@/lib/constants";
import { MONTHS, MONTHS_SHORT } from "@/lib/format";
import { deadlineMonth, getStatus, sortKey } from "@/lib/status";
import type { Scholarship } from "@/lib/types";
import { useToday } from "@/lib/use-today";

function matches(s: Scholarship, a: Audience) {
  return a === "abroad" ? s.abroad : s.levels.includes(a);
}

export function Catalogue({
  scholarships,
  audience: fixedAudience,
}: {
  scholarships: Scholarship[];
  /** Set on the level pages: hides the audience switch. */
  audience?: Audience;
}) {
  const today = useToday();
  const [audience, setAudience] = useState<Audience | "all">(fixedAudience ?? "all");
  const [month, setMonth] = useState<number | null>(null);
  const [openOnly, setOpenOnly] = useState(false);

  const inAudience = useMemo(
    () => scholarships.filter((s) => audience === "all" || matches(s, audience)),
    [scholarships, audience]
  );

  const shown = useMemo(() => {
    let list = inAudience.filter((s) => month === null || deadlineMonth(s) === month);
    if (openOnly && today) list = list.filter((s) => getStatus(s, today).kind === "open");
    if (today) {
      list = [...list].sort((a, b) => {
        const [ka, kb] = [sortKey(a, today), sortKey(b, today)];
        return ka[0] - kb[0] || ka[1] - kb[1];
      });
    }
    return list;
  }, [inAudience, month, openOnly, today]);

  const openCount = today ? inAudience.filter((s) => getStatus(s, today).kind === "open").length : null;

  return (
    <div>
      <YearBand scholarships={inAudience} selected={month} onSelect={setMonth} />

      <div className="mt-12 flex flex-col gap-4 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
        {!fixedAudience ? (
          <div role="group" aria-label="За кого" className="flex flex-wrap gap-1.5">
            {[{ id: "all" as const, label: "Всички" }, ...AUDIENCES].map((a) => {
              const active = audience === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setAudience(a.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-[0.95rem] transition-colors ${
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-ink hover:border-ink"
                  }`}
                >
                  {a.label}
                </button>
              );
            })}
          </div>
        ) : (
          <span />
        )}
        <label className="flex cursor-pointer select-none items-center gap-2 text-[0.95rem]">
          <input
            type="checkbox"
            checked={openOnly}
            onChange={(e) => setOpenOnly(e.target.checked)}
            className="size-4 accent-[var(--color-pen)]"
          />
          Само с отворен прием{openCount !== null ? ` (${openCount})` : ""}
        </label>
      </div>

      <div className="flex min-h-10 flex-wrap items-center gap-3 py-3 text-[0.95rem] text-muted" aria-live="polite">
        <span>
          {shown.length === 1 ? "1 стипендия" : `${shown.length} стипендии`}
          {month !== null && ` със срок през ${MONTHS[month - 1]}`}
        </span>
        {month !== null && (
          <button type="button" onClick={() => setMonth(null)} className="link">
            Покажи всички месеци
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-lg bg-tint px-6 py-8">
          <p className="font-medium">Няма стипендии по тези филтри.</p>
          <p className="mt-1 text-muted">
            {openOnly
              ? "В момента няма отворен прием. Махнете отметката, за да видите кога се очаква следващият."
              : "Изберете друг месец или друга група."}
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {shown.map((s) => (
            <li key={s.slug}>
              <Row s={s} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DateCell({ s }: { s: Scholarship }) {
  const today = useToday();
  const closed = today ? getStatus(s, today).kind === "closed" : false;
  const tone = closed ? "text-[#a6a194]" : "text-ink";
  if (s.deadline) {
    const [, m, d] = s.deadline.split("-").map(Number);
    return (
      <span className={`flex flex-col leading-none ${tone}`}>
        <span className="num font-display text-[2rem] font-extrabold tracking-tight">{d}</span>
        <span className="mt-1 text-sm font-medium">{MONTHS_SHORT[m - 1]}</span>
      </span>
    );
  }
  if (s.expectedMonth) {
    return (
      <span className={`flex flex-col leading-none ${tone}`}>
        <span className="font-display text-xl font-bold tracking-tight">{MONTHS_SHORT[s.expectedMonth - 1]}</span>
        <span className="mt-1 text-sm">обикновено</span>
      </span>
    );
  }
  return <span className="font-display text-xl font-bold text-muted">—</span>;
}

function Row({ s }: { s: Scholarship }) {
  return (
    <Link
      href={`/${s.slug}/`}
      className="group -mx-3 grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-3 rounded-md px-3 py-5 hover:bg-tint sm:grid-cols-[5.5rem_1fr_11rem] sm:gap-x-6"
    >
      <DateCell s={s} />
      <span className="min-w-0">
        <span className="block text-lg font-semibold leading-snug text-ink group-hover:text-pen">
          {s.name}
        </span>
        <span className="mt-0.5 block text-[0.95rem] text-muted">{s.provider}</span>
        <span className="mt-2 hidden max-w-[62ch] text-[0.95rem] text-ink/80 sm:block">{s.summary}</span>
        <StatusLine s={s} className="mt-2 text-[0.95rem]" />
      </span>
      <span className="col-start-2 sm:col-start-3 sm:row-start-1 sm:text-right">
        <RowAmount s={s} />
      </span>
    </Link>
  );
}
