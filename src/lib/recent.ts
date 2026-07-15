import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "emtex.recent.v1";
const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

export type RecentScope = "product" | "job" | "news";

type Entry = { firstSeenAt: number; dismissed: boolean };
type Store = Record<string, Record<string, Entry>>;

function readStore(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Store) : {};
  } catch {
    return {};
  }
}

function writeStore(store: Store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    /* ignore */
  }
}

export function useRecentBadge(scope: RecentScope, id: string) {
  const [entry, setEntry] = useState<Entry | null>(null);

  useEffect(() => {
    const store = readStore();
    const scopeMap = store[scope] ?? {};
    let current = scopeMap[id];
    if (!current) {
      current = { firstSeenAt: Date.now(), dismissed: false };
      store[scope] = { ...scopeMap, [id]: current };
      writeStore(store);
    }
    setEntry(current);
  }, [scope, id]);

  const dismiss = useCallback(() => {
    const store = readStore();
    const scopeMap = store[scope] ?? {};
    const current = scopeMap[id] ?? { firstSeenAt: Date.now(), dismissed: false };
    const next: Entry = { ...current, dismissed: true };
    store[scope] = { ...scopeMap, [id]: next };
    writeStore(store);
    setEntry(next);
  }, [scope, id]);

  const isNew =
    !!entry && !entry.dismissed && Date.now() - entry.firstSeenAt < THREE_DAYS_MS;

  return { isNew, dismiss };
}
