import { useEffect, useState } from 'react';
import styles from './DotNav.module.css';

/**
 * Fixed right-hand anchor menu (replaces Wix "Anchor Menu").
 * Active item = last anchor whose top has passed the middle of the viewport.
 */
export function DotNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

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
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? 'location' : undefined}>
              <span className={styles.label}>{i.label}</span>
              <span className={styles.dot} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
