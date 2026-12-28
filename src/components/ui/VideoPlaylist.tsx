import { useRef, useState } from 'react';
import type { Video } from '../../content/types';
import { ArrowRight, PlayIcon } from './icons';
import styles from './VideoPlaylist.module.css';

// poster frames are stored locally by scripts/fetch-youtube-thumbs.mjs
const thumb = (id: string, w: 1280 | 320) => `/media/youtube/${id}-${w}.webp`;

/**
 * Main YouTube player + thumbnail rail (replaces Wix Video channel).
 * The iframe only loads after the visitor presses play (privacy + performance).
 */
export function VideoPlaylist({ items }: { items: Video[] }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const rail = useRef<HTMLUListElement>(null);
  const v = items[current];

  const select = (i: number) => {
    setCurrent(i);
    setPlaying(true);
  };

  return (
    <div className={styles.playlist}>
      <div className={styles.player}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className={styles.poster} onClick={() => setPlaying(true)} aria-label={`Play video: ${v.title}`}>
            <img className={styles.posterImage} src={thumb(v.youtubeId, 1280)} alt="" loading="lazy" />
            <span className={styles.title}>{v.title}</span>
            <span className={styles.play}>
              <PlayIcon />
            </span>
          </button>
        )}
      </div>

      <ul className={styles.rail} ref={rail}>
        {items.map((item, i) => (
          <li key={item.youtubeId} className={styles.railItem}>
            <button className={styles.thumb} data-active={i === current} onClick={() => select(i)} aria-label={`Play video: ${item.title}`}>
              <img className={styles.thumbImage} src={thumb(item.youtubeId, 320)} alt="" loading="lazy" />
              <span className={styles.thumbTitle}>{i === current ? 'Now Playing' : item.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <button className={styles.next} onClick={() => rail.current?.scrollBy({ left: rail.current.clientWidth, behavior: 'smooth' })}>
        Next <ArrowRight />
      </button>
    </div>
  );
}
