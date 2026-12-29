import { useRef, useState } from 'react';
import type { Video } from '../../content/types';
import { Carousel3D } from './Carousel3D';
import { PlayIcon } from './icons';
import styles from './VideoPlaylist.module.css';

// poster frames are stored locally by scripts/fetch-youtube-thumbs.mjs
const thumb = (id: string, w: 1280 | 320) => `/media/youtube/${id}-${w}.webp`;

/**
 * Main YouTube player + cover-flow carousel of every video (replaces Wix Video channel).
 * Drag or use the arrows to browse; clicking the centre poster plays it in the main player.
 * The iframe only loads after the visitor presses play (privacy + performance).
 */
export function VideoPlaylist({ items }: { items: Video[] }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const v = items[current];

  const select = (i: number) => {
    setCurrent(i);
    setPlaying(true);
    player.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className={styles.playlist}>
      <div className={styles.player} ref={player}>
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

      <Carousel3D
        items={items}
        label="Videos"
        openLabel="Play video:"
        autoplay={false}
        centreScale={1}
        caption={false}
        className={styles.carousel}
        onOpen={select}
        renderSlide={(i) => (
          <>
            <img className={styles.thumbImage} src={thumb(items[i].youtubeId, 1280)} alt="" loading="lazy" draggable={false} />
            <span className={styles.thumbTitle}>{items[i].title}</span>
            {i === current && playing && <span className={styles.nowPlaying}>Now Playing</span>}
          </>
        )}
      />
    </div>
  );
}
