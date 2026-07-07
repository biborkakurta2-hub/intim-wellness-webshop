"use client";

import { useMemo, useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

/**
 * SSR-safe localStorage read.
 * Returns `undefined` on the server / first paint (unknown), `null` when the
 * key is missing, otherwise the stored string.
 */
export function useLocalStorageString(key: string): string | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key),
    () => undefined,
  );
}

/** SSR-safe parsed JSON array from localStorage. */
export function useLocalStorageArray<T>(key: string): T[] {
  const raw = useLocalStorageString(key);
  return useMemo(() => {
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }, [raw]);
}
