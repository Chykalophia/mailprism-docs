import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import styles from './guide.module.css';

/** A region of a screenshot, in percent of its width and height. */
export type Spot = {x: number; y: number; w: number; h: number};

const box = (s: Spot): React.CSSProperties => ({left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, height: `${s.h}%`});

/** A screenshot in a step (Read and Step by step views), with a ring on the spot. */
export function Shot({src, srcDark, alt, spot}: {src: string; srcDark?: string; alt: string; spot?: Spot}) {
  const light = useBaseUrl(src);
  const dark = useBaseUrl(srcDark ?? src);
  return (
    <figure className={styles.shot}>
      <a href={light} target="_blank" rel="noopener" aria-label={`Open full-size screenshot: ${alt}`}>
        <ThemedImage alt={alt} sources={{light, dark}} loading="lazy" decoding="async" />
        {spot && <span className={styles.ring} style={box(spot)} aria-hidden="true" />}
      </a>
    </figure>
  );
}

/** The walkthrough stage: the real screen, dimmed except for the spot, with a bubble. */
export function Stage({src, srcDark, alt, spot, label, hint}: {src: string; srcDark?: string; alt: string; spot?: Spot; label: string; hint?: string}) {
  const light = useBaseUrl(src);
  const dark = useBaseUrl(srcDark ?? src);
  // Under the spot, or above it when the spot is low. Without a spot, at the bottom left.
  const below = spot ? spot.y + spot.h < 62 : false;
  const place = {
    '--spot-x': `${spot ? Math.min(Math.max(spot.x, 2), 58) : 4}%`,
    '--spot-y': spot ? `${below ? spot.y + spot.h : 100 - spot.y}%` : '6% - 14px',
  } as React.CSSProperties;
  return (
    <figure className={styles.stage}>
      <ThemedImage alt={alt} sources={{light, dark}} decoding="async" />
      {spot && <span className={styles.spot} style={box(spot)} aria-hidden="true" />}
      {hint && (
        <figcaption className={clsx(styles.caption, below && styles.captionBelow)} style={place}>
          <span className={styles.bubble}>
            <b>{label}</b>
            {hint}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
