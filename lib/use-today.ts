"use client";

import { useSyncExternalStore } from "react";
import { localToday } from "@/lib/status";

const subscribe = () => () => {};

/** The visitor's date, or null during prerender and hydration, so the static HTML never claims a status. */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, localToday, () => null);
}
