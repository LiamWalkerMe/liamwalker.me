/*
Attributes:

- font and font color
- solid background color
- Youtube link
- video URL/ID formats
- accessible video title
- responsive aspect ratio
- fullscreen availability
- autoplay behavior
- start time optional
- caption below video optional
- Watch on YouTube fallback link optional

Placement props:
- title: section heading
- videoUrl: YouTube URL or video ID
- videoTitle: player label, defaults to title
- titleFont: optional page-font override
- fontColor: optional heading-color override
- aspectRatio: defaults to the SVG's 3:2 frame
- autoplay: defaults to false; muted when enabled
- allowFullScreen: defaults to true
- startTime: optional starting point in seconds
- caption: optional text below the player
- showWatchLink: defaults to false

*/

import { useId, type CSSProperties, type ReactNode } from 'react';
import Section, { type SectionProps } from '../Section';
import styles from './YoutubeEmbed.module.css';

// Section props
export type YoutubeEmbedProps = Omit<SectionProps, 'children' | 'title'> & {
  title: string;
  videoUrl: string;
  videoTitle?: string;
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  aspectRatio?: CSSProperties['aspectRatio'];
  autoplay?: boolean;
  allowFullScreen?: boolean;
  startTime?: number;
  caption?: ReactNode;
  showWatchLink?: boolean;
  children?: ReactNode;
};

// Theme variables
type YoutubeStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--youtube-title-color'?: CSSProperties['color'];
  '--youtube-aspect-ratio'?: CSSProperties['aspectRatio'];
};

// Video parsing
function getVideoId(value: string): string | null {
  const input = value.trim();
  const idPattern = /^[a-zA-Z0-9_-]{11}$/;

  if (idPattern.test(input)) return input;

  try {
    const url = new URL(input.includes('://') ? input : `https://${input}`);
    const hostname = url.hostname.replace(/^(www\.|m\.)/, '');
    const segments = url.pathname.split('/').filter(Boolean);
    let videoId: string | null = null;

    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;

    if (hostname === 'youtu.be') {
      videoId = segments[0] ?? null;
    } else if (
      hostname === 'youtube.com' ||
      hostname === 'youtube-nocookie.com'
    ) {
      if (segments[0] === 'watch') {
        videoId = url.searchParams.get('v');
      } else if (['embed', 'shorts', 'live'].includes(segments[0])) {
        videoId = segments[1] ?? null;
      }
    }

    return videoId && idPattern.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
}

// Section component
export default function YoutubeEmbed({
  title,
  videoUrl,
  videoTitle,
  titleFont,
  fontColor,
  aspectRatio,
  autoplay = false,
  allowFullScreen = true,
  startTime = 0,
  caption,
  showWatchLink = false,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: YoutubeEmbedProps) {
  // Player settings
  const titleId = useId();
  const playerTitle = videoTitle || title || 'YouTube video';
  const videoId = getVideoId(videoUrl);
  const start = Number.isFinite(startTime)
    ? Math.max(0, Math.floor(startTime))
    : 0;
  const parameters = new URLSearchParams({ playsinline: '1' });

  if (start > 0) parameters.set('start', String(start));
  if (!allowFullScreen) parameters.set('fs', '0');
  if (autoplay) {
    parameters.set('autoplay', '1');
    parameters.set('mute', '1');
  }

  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}?${parameters.toString()}`
    : null;
  const watchUrl = videoId
    ? `https://www.youtube.com/watch?v=${videoId}`
    : null;

  // Section colors
  const sectionStyle: YoutubeStyle = {
    '--font-title': titleFont,
    '--youtube-title-color': fontColor,
    '--youtube-aspect-ratio': aspectRatio,
    ...style,
  };

  // Section classes
  const sectionClasses = [styles.section, className].filter(Boolean).join(' ');
  const contentClasses = [styles.content, contentClassName]
    .filter(Boolean)
    .join(' ');

  return (
    <Section
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : playerTitle}
      {...sectionProps}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={sectionStyle}
    >
      {/* Section title */}
      {title && (
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      )}

      {/* Video frame */}
      <figure className={styles.figure}>
        <div className={styles.frame}>
          {embedUrl ? (
            <iframe
              className={styles.player}
              src={embedUrl}
              title={playerTitle}
              width="900"
              height="600"
              loading={autoplay ? 'eager' : 'lazy'}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen={allowFullScreen}
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <p className={styles.unavailable} role="status">
              This video is unavailable.
            </p>
          )}
        </div>
        {caption && (
          <figcaption className={styles.caption}>{caption}</figcaption>
        )}
      </figure>

      {/* Watch link */}
      {showWatchLink && watchUrl && (
        <a className={styles.watchLink} href={watchUrl}>
          Watch on YouTube
        </a>
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
