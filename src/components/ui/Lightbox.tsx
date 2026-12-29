import { useEffect, useRef } from 'react';
import { Img } from './Img';
import { Chevron } from './icons';
import styles from './Lightbox.module.css';

export interface LightboxItem {
  uri: string;
  alt: string;
  title?: string;
  description?: string;
}

interface Props {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Fullscreen image viewer with caption, built on the native <dialog> element. */
export function Lightbox({ items, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = (step: number) => {
    if (index === null) return;
    onChange((index + step + items.length) % items.length);
  };

  const item = index !== null ? items[index] : null;
  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      onClick={(e) => e.target === ref.current && onChange(null)}
      aria-label={item?.title || item?.alt || 'Image viewer'}
    >
      {item && (
        <figure className={styles.figure}>
          <Img uri={item.uri} alt={item.alt} fit="contain" sizes="90vw" className={styles.img} eager />
          {(item.title || item.description) && (
            <figcaption className={styles.caption}>
              {item.title && <strong className={styles.captionTitle}>{item.title}</strong>}
              {item.description && <p className={styles.captionText}>{item.description}</p>}
            </figcaption>
          )}
        </figure>
      )}
      <button className={styles.close} onClick={() => onChange(null)} aria-label="Close image viewer">
        <span aria-hidden="true">×</span>
      </button>
      {items.length > 1 && (
        <>
          <button className={`${styles.nav} ${styles.prev}`} onClick={() => go(-1)} aria-label="Previous image">
            <Chevron dir="left" />
          </button>
          <button className={`${styles.nav} ${styles.next}`} onClick={() => go(1)} aria-label="Next image">
            <Chevron dir="right" />
          </button>
        </>
      )}
    </dialog>
  );
}
