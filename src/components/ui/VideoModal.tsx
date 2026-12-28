import { useEffect, useRef } from 'react';
import styles from './VideoModal.module.css';

interface Props {
  src: string;
  poster?: string;
  title: string;
  open: boolean;
  onClose: () => void;
}

/** Fullscreen video player with controls, built on the native <dialog> element. */
export function VideoModal({ src, poster, title, open, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const d = dialog.current;
    const v = video.current;
    if (!d || !v) return;
    if (open && !d.open) {
      d.showModal();
      void v.play().catch(() => {});
    }
    if (!open && d.open) d.close();
    if (!open) v.pause();
  }, [open]);

  return (
    <dialog ref={dialog} className={styles.dialog} onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()} aria-label={title}>
      <video ref={video} className={styles.video} src={open ? src : undefined} poster={poster} controls playsInline loop />
      <button className={styles.close} onClick={onClose} aria-label="Close video">
        ×
      </button>
    </dialog>
  );
}
