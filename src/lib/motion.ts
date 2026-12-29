import { useSyncExternalStore } from 'react';

/**
 * Site-wide "pause motion" switch (WCAG 2.2.2): stops background videos, carousel/slideshow autoplay
 * and the drifting photo strip. Starts paused when the OS asks for reduced motion; the visitor's
 * own choice is remembered for later visits.
 */
const KEY = 'motion-paused';
const listeners = new Set<() => void>();
const reduceQuery = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

function read(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = localStorage.getItem(KEY);
  if (saved !== null) return saved === '1';
  return reduceQuery?.matches ?? false;
}

let paused = read();
const emit = () => listeners.forEach((l) => l());

reduceQuery?.addEventListener('change', () => {
  if (localStorage.getItem(KEY) === null) {
    paused = read();
    emit();
  }
});

export function setMotionPaused(value: boolean) {
  paused = value;
  localStorage.setItem(KEY, value ? '1' : '0');
  emit();
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/** True while moving content should stay still. Server render assumes motion is on. */
export const useMotionPaused = () =>
  useSyncExternalStore(
    subscribe,
    () => paused,
    () => false,
  );
