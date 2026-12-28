import type { CSSProperties } from 'react';
import type { Callout as CalloutData } from '../../content/types';
import styles from './Callout.module.css';

interface Props {
  data: CalloutData;
  /** which bottom corner the speech-bubble tail sits on */
  tail?: 'left' | 'right';
  className?: string;
  style?: CSSProperties;
}

/** Yellow speech-bubble card. Shows its title; hover/focus reveals the body text (as on the Wix site). */
export function Callout({ data, tail = 'left', className = '', style }: Props) {
  return (
    <aside className={`${styles.callout} ${styles[tail]} ${className}`} style={style} tabIndex={0}>
      <p className={styles.title}>{data.title}</p>
      <p className={styles.body}>{data.body}</p>
    </aside>
  );
}
