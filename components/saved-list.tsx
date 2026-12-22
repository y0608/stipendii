"use client";

import Link from "next/link";
import { RowAmount } from "@/components/amount";
import { StatusLine } from "@/components/status-line";
import { toggleSaved, useSaved } from "@/lib/saved";
import type { Scholarship } from "@/lib/types";

export function SavedList({ scholarships }: { scholarships: Scholarship[] }) {
  const saved = useSaved();
  if (saved === null) return null;
  const list = scholarships.filter((s) => saved.includes(s.slug));

  if (list.length === 0) {
    return (
      <div className="mt-10 rounded-lg bg-tint px-6 py-8">
        <p className="font-medium">Още нямате запазени стипендии.</p>
        <p className="mt-1 text-muted">
          Отворете стипендия и натиснете „Запази“. Списъкът се пази само в този браузър.
        </p>
        <Link href="/" className="link mt-4 inline-block">
          Разгледайте всички стипендии
        </Link>
      </div>
    );
  }

  return (
    <ul className="mt-10 divide-y divide-line border-y border-line">
      {list.map((s) => (
        <li key={s.slug} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href={`/${s.slug}/`} className="text-lg font-semibold hover:text-pen">
              {s.name}
            </Link>
            <StatusLine s={s} className="mt-1 text-[0.95rem]" />
          </div>
          <div className="flex items-center gap-6">
            <RowAmount s={s} />
            <button type="button" onClick={() => toggleSaved(s.slug)} className="link text-[0.95rem]">
              Премахни
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
