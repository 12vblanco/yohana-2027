import { useEffect, useRef, useState } from 'react';
import styles from './DotNav.module.css';

/**
 * Fixed right-hand anchor menu (replaces Wix "Anchor Menu").
 * Active item = last anchor whose top has passed the middle of the viewport.
 * Each link takes the tone of the [data-nav-tone] zone behind it (innermost wins): dark text on light zones, light text on dark ones.
 */
export function DotNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let current = items[0]?.id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= mid) current = i.id;
      }
      // the last anchor can't reach mid-screen: activate it once the page bottom is reached
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = items[items.length - 1]?.id;
      setActive(current);

      const zones = [...document.querySelectorAll<HTMLElement>('[data-nav-tone]')].map((z) => ({ r: z.getBoundingClientRect(), tone: z.dataset.navTone }));
      for (const link of list.current?.querySelectorAll<HTMLElement>('a') ?? []) {
        const r = link.getBoundingClientRect();
        const y = r.top + r.height / 2;
        let tone = 'dark';
        // document order: nested zones come after their parents, so the last hit is the innermost
        for (const z of zones) if (z.r.top <= y && z.r.bottom > y && z.tone) tone = z.tone;
        link.dataset.tone = tone;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav className={styles.nav} aria-label="Sections">
      <ul className={styles.list} ref={list}>
        {items.map((i) => (
          <li key={i.id} className={styles.item}>
            <a className={styles.link} href={`#${i.id}`} aria-current={active === i.id ? 'location' : undefined}>
              <span className={styles.label}>{i.label}</span>
              <span className={styles.dot} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
