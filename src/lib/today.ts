import { useSyncExternalStore } from 'react';

declare const __BUILD_TIME__: number;

/**
 * The current date, refreshed at each local midnight while the page stays open.
 * The prerendered HTML is built with the build date; hydration starts from that same value
 * and then switches to the visitor's real date, so date-based text never mismatches.
 */
const listeners = new Set<() => void>();
let today = Date.now();
let timer = 0;

function scheduleMidnight() {
  const next = new Date(today);
  next.setHours(24, 0, 1, 0);
  timer = window.setTimeout(() => {
    today = Date.now();
    listeners.forEach((l) => l());
    scheduleMidnight();
  }, next.getTime() - Date.now());
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  if (!timer) scheduleMidnight();
  return () => {
    listeners.delete(fn);
    if (!listeners.size) {
      window.clearTimeout(timer);
      timer = 0;
    }
  };
};

/** Today's date (ms), live: re-renders at midnight. */
export const useToday = () =>
  useSyncExternalStore(
    subscribe,
    () => today,
    () => __BUILD_TIME__,
  );

/** Whole years elapsed since `start` on `now` (local time). */
export function yearsBetween(start: Date, now: Date): number {
  const beforeAnniversary = now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
  return now.getFullYear() - start.getFullYear() - (beforeAnniversary ? 1 : 0);
}
