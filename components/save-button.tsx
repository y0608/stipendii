"use client";

import { toggleSaved, useSaved } from "@/lib/saved";

export function SaveButton({ slug }: { slug: string }) {
  const saved = useSaved();
  const isSaved = saved?.includes(slug) ?? false;
  return (
    <button
      type="button"
      onClick={() => toggleSaved(slug)}
      aria-pressed={isSaved}
      className={`inline-flex h-11 items-center gap-2 rounded-md border px-4 font-medium transition-colors ${
        isSaved ? "border-pen bg-pen-soft text-pen" : "border-line text-ink hover:border-ink"
      }`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M6 3h12v18l-6-4-6 4z" strokeLinejoin="round" />
      </svg>
      {isSaved ? "Запазена" : "Запази"}
    </button>
  );
}
