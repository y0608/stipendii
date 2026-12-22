"use client";

import { useSyncExternalStore } from "react";

const KEY = "stipendii:saved";
const EMPTY: string[] = [];
let cachedRaw: string | null = null;
let cached: string[] = EMPTY;
const listeners = new Set<() => void>();

function read(): string[] {
  const raw = localStorage.getItem(KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cached = raw ? (JSON.parse(raw) as string[]) : EMPTY;
    } catch {
      cached = EMPTY;
    }
  }
  return cached;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

export function useSaved(): string[] | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function toggleSaved(slug: string) {
  const list = read();
  const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}
