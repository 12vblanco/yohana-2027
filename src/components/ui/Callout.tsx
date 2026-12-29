import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { Callout as CalloutData } from '../../content/types';
import { useInView } from '../../lib/useInView';
import styles from './Callout.module.css';

interface Props {
  data: CalloutData;
  /** which bottom corner the speech-bubble tail sits on */
  tail?: 'left' | 'right';
  className?: string;
  style?: CSSProperties;
}

/**
 * Yellow speech-bubble card. Tilts upright on its tail corner when scrolled into view.
 * Shows its title; hover/focus swaps it for the body text (as on the Wix site).
 */
export function Callout({ data, tail = 'left', className = '', style }: Props) {
  const [ref, inView] = useInView<HTMLElement>();
  const titleId = useId();
  return (
    <aside
      ref={ref}
      className={`${styles.callout} ${styles[tail]} ${inView ? styles.shown : styles.pending} ${className}`}
      style={style}
      tabIndex={0}
      aria-labelledby={titleId}
    >
      <p id={titleId} className={styles.title}>{data.title}</p>
      <p className={styles.body}>{data.body}</p>
    </aside>
  );
}
