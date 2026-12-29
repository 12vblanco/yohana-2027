import { useEffect } from 'react';

/**
 * Marks every `[data-reveal]` element with `data-revealed` once it scrolls into view (once only).
 * The negative bottom margin waits until the element is a fifth of the way up the viewport, so the fade is seen.
 * The fade-up itself lives in global.css. Everything is revealed at once when reduced motion is
 * requested or IntersectionObserver is unavailable, so nothing is ever left hidden.
 */
export function useRevealOnScroll(threshold = 0.5, rootMargin = '0px 0px -20% 0px') {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])');
    const reveal = (el: Element) => el.setAttribute('data-revealed', '');

    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [threshold, rootMargin]);
}
