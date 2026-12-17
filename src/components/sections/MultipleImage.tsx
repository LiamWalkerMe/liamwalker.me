/*
Attributes:

- font and font color
- solid background color
- # of pictures derived from the image array
- image description optional (visible caption)
- mobile column count and image order
- consistent or natural image proportions
- per-image links optional
- enlarged view optional

Format of image array:
- id: string (stable)
- src: string
- alt: string
- caption?: string (separate from alt text)
- href?: string
- thumbnailSrc?: string

Placement props:
- title, images: section heading and gallery images
- titleFont, fontColor: section typography
- background: section color
- aspectRatio, fit: optional frame shape and crop, defaults to the source proportions
- linkToFullSize: link the main image to its source

*/

import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import Section, { type SectionProps } from '../Section';
import Image from '../elements/Image';
import motion from '../SectionMotion.module.css';
import styles from './MultipleImage.module.css';

// Image data
export type MultipleImageItem = {
  id: string;
  src: string;
  alt: string;
  caption?: ReactNode;
  href?: string;
  thumbnailSrc?: string;
};

// Section props
export type MultipleImageProps = Omit<SectionProps, 'children' | 'title'> & {
  title?: string;
  images?: readonly MultipleImageItem[];
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  aspectRatio?: CSSProperties['aspectRatio'];
  fit?: 'cover' | 'contain';
  linkToFullSize?: boolean;
  children?: ReactNode;
};

// Theme variables
type ViewerStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--viewer-color'?: CSSProperties['color'];
  '--viewer-ratio'?: CSSProperties['aspectRatio'];
  '--viewer-fit'?: CSSProperties['objectFit'];
};

// Image viewer
export default function MultipleImage({
  title = 'Image Viewer Title',
  images = [],
  titleFont,
  fontColor,
  aspectRatio,
  fit,
  linkToFullSize = false,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: MultipleImageProps = {}) {
  // Image selection
  const [selectedId, setSelectedId] = useState<string>();
  const activeImage =
    images.find((image) => image.id === selectedId) ?? images[0];
  const titleId = useId();
  const figureId = useId();
  const imageHref =
    activeImage?.href ?? (linkToFullSize ? activeImage?.src : undefined);
  const naturalSize = aspectRatio === undefined || aspectRatio === 'auto';

  // Viewer settings
  const viewerStyle: ViewerStyle = {
    '--font-title': titleFont,
    '--viewer-color': fontColor,
    '--viewer-ratio': aspectRatio,
    '--viewer-fit': fit ?? (naturalSize ? 'contain' : 'cover'),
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
      {...sectionProps}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={viewerStyle}
    >
      {/* Section title */}
      {title && (
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      )}

      {/* Image gallery */}
      {activeImage && (
        <div className={styles.viewer}>
          <figure
            key={activeImage.id}
            id={figureId}
            className={
              selectedId === activeImage.id
                ? `${styles.figure} ${motion.fadeIn}`
                : styles.figure
            }
          >
            <Image
              className={styles.image}
              src={activeImage.src}
              alt={activeImage.alt}
              href={imageHref}
              naturalSize={naturalSize}
            />
            {activeImage.caption && (
              <figcaption className={styles.caption}>
                {activeImage.caption}
              </figcaption>
            )}
          </figure>

          {/* Image thumbnails */}
          {images.length > 1 && (
            <ul
              className={styles.thumbnails}
              role="list"
              aria-label="Image thumbnails"
            >
              {images.map(({ id, src, alt, thumbnailSrc }, index) => (
                <li key={id}>
                  <button
                    type="button"
                    className={styles.thumbnail}
                    aria-label={`Show image ${index + 1}${alt ? `: ${alt}` : ''}`}
                    aria-controls={figureId}
                    aria-pressed={id === activeImage.id}
                    onClick={() => {
                      if (id !== activeImage.id) setSelectedId(id);
                    }}
                  >
                    <img
                      src={thumbnailSrc ?? src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
