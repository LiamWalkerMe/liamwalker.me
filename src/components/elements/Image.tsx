import { useId, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties, type MouseEvent } from 'react';
import Button from './Button';
import styles from './Image.module.css';

// Image props
export type ImageProps = Pick<ComponentPropsWithoutRef<'img'>, 'width' | 'height' | 'srcSet' | 'sizes' | 'loading'> & {
  src: string;
  alt: string;
  fullscreen?: boolean;
  fullscreenOnClick?: boolean;
  fullSizeSrc?: string;
  href?: string;
  linkTarget?: ComponentPropsWithoutRef<'a'>['target'];
  aspectRatio?: CSSProperties['aspectRatio'];
  naturalSize?: boolean;
  fit?: 'cover' | 'contain';
  focalPoint?: CSSProperties['objectPosition'];
  className?: string;
  style?: CSSProperties;
};

// Image variables
type ImageStyle = CSSProperties & {
  '--image-ratio'?: CSSProperties['aspectRatio'];
  '--image-fit'?: CSSProperties['objectFit'];
  '--image-position'?: CSSProperties['objectPosition'];
};

// Expand icon
const expandIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />
  </svg>
);

export default function Image({
  src,
  alt,
  fullscreen = true,
  fullscreenOnClick = false,
  fullSizeSrc,
  href,
  linkTarget,
  aspectRatio,
  naturalSize = false,
  fit,
  focalPoint,
  className,
  style,
  loading = 'lazy',
  width,
  height,
  srcSet,
  sizes,
}: ImageProps) {
  const viewerId = useId();
  const viewerRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [hasViewed, setHasViewed] = useState(false);

  // Open viewer
  function openViewer(event: MouseEvent<HTMLButtonElement>) {
    const viewer = viewerRef.current;
    if (!viewer || viewer.open) return;

    triggerRef.current = event.currentTarget;
    viewer.inert = false;
    viewer.showModal();
    setHasViewed(true);
  }

  // Viewer trigger
  const opensFromPreview = fullscreen && fullscreenOnClick && !href;
  const openViewerProps = {
    'aria-label': alt ? `View full screen: ${alt}` : 'View full screen',
    'aria-haspopup': 'dialog' as const,
    'aria-controls': viewerId,
    onClick: openViewer,
  };

  // Image settings
  const imageStyle: ImageStyle = {
    '--image-ratio': aspectRatio,
    '--image-fit': fit,
    '--image-position': focalPoint,
    ...style,
  };
  const imageClasses = [styles.element, naturalSize && styles.naturalSize, className].filter(Boolean).join(' ');
  const preview = (
    <img className={styles.image} src={src} alt={alt} srcSet={srcSet} sizes={sizes} width={width} height={height} loading={loading} decoding="async" />
  );

  return (
    <>
      <div className={imageClasses} style={imageStyle}>
        <div className={styles.frame}>
          {href ? (
            <a
              className={styles.previewTrigger}
              href={href}
              target={linkTarget}
              rel={linkTarget === '_blank' ? 'noopener noreferrer' : undefined}
              aria-label={alt ? `View full-size image: ${alt}` : 'View full-size image'}
            >
              {preview}
            </a>
          ) : opensFromPreview ? (
            <button
              type="button"
              className={styles.previewTrigger}
              {...openViewerProps}
            >
              {preview}
              <span className={`${styles.expand} ${styles.expandBadge}`}>
                {expandIcon}
              </span>
            </button>
          ) : preview}
        </div>
        {fullscreen && !opensFromPreview && (
          <Button
            className={styles.expand}
            buttonColor="var(--image-expand-background)"
            fontColor="var(--image-expand-color)"
            {...openViewerProps}
          >
            {expandIcon}
          </Button>
        )}
      </div>

      {/* Fullscreen viewer */}
      {fullscreen && (
        <dialog
          id={viewerId}
          ref={viewerRef}
          className={styles.viewer}
          aria-label="Full-screen image"
          onKeyDown={(event) => event.stopPropagation()}
          onTouchStart={(event) => event.stopPropagation()}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onClose={(event) => {
            if (event.currentTarget.open) return;
            event.currentTarget.inert = true;
            triggerRef.current?.focus({ preventScroll: true });
          }}
        >
          <Button
            className={styles.close}
            buttonColor="#ffffff"
            fontColor="#002142"
            aria-label="Close image viewer"
            onClick={() => viewerRef.current?.close()}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </Button>
          {hasViewed && (
            <img
              className={styles.fullImage}
              src={fullSizeSrc ?? src}
              srcSet={fullSizeSrc ? undefined : srcSet}
              sizes={srcSet && !fullSizeSrc ? '100vw' : undefined}
              alt={alt}
              decoding="async"
            />
          )}
        </dialog>
      )}
    </>
  );
}
