/*
Attributes:

- font and font color
- background gradient - radial
- aspect ratio and contain/cover behavior
- focal point when cropped
- full-size image link optional

Image fields:
- src: string
- alt: string
- caption?: string (visible text, separate from alt text)

Placement props:
- title: defaults to Image Viewer Title
- titleFont, fontColor: heading styles
- src, alt: image source and description
- aspectRatio: optional frame shape, defaults to the source proportions
- fit: cover or contain
- focalPoint: crop position, such as center or 50% 25%
- href: optional full-size image destination
- linkTarget: optional target for the image link
- fullscreen: controls whether the image can open in the viewer
- fullSizeSrc: optional larger source for the fullscreen viewer
- srcSet, sizes: optional responsive image sources
- loading: lazy by default

*/

import { useId, type CSSProperties, type ReactNode } from 'react';
import Section, { type SectionProps } from '../Section';
import Image, { type ImageProps } from '../elements/Image';
import styles from './SingleImage.module.css';

// Section props
export type SingleImageProps = Omit<SectionProps, 'children' | 'title'> &
  Omit<ImageProps, 'className' | 'style'> & {
    title?: string;
    caption?: ReactNode;
    titleFont?: CSSProperties['fontFamily'];
    fontColor?: CSSProperties['color'];
    children?: ReactNode;
  };

// Theme variables
type SingleImageStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--single-image-color'?: CSSProperties['color'];
};

// Section component
export default function SingleImage({
  title = 'Image Viewer Title',
  src,
  alt,
  caption,
  titleFont,
  fontColor,
  aspectRatio,
  naturalSize = aspectRatio === undefined || aspectRatio === 'auto',
  fit = naturalSize ? 'contain' : 'cover',
  focalPoint,
  href,
  linkTarget,
  fullscreen,
  fullSizeSrc,
  srcSet,
  sizes,
  loading,
  width,
  height,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: SingleImageProps) {
  const titleId = useId();

  // Section colors
  const sectionStyle: SingleImageStyle = {
    '--font-title': titleFont,
    '--single-image-color': fontColor,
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
      style={sectionStyle}
    >
      {/* Section title */}
      {title && (
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      )}

      {/* Image frame */}
      <figure className={styles.figure}>
        <Image
          src={src}
          alt={alt}
          href={href}
          linkTarget={linkTarget}
          fullscreen={fullscreen}
          fullSizeSrc={fullSizeSrc}
          aspectRatio={aspectRatio}
          naturalSize={naturalSize}
          fit={fit}
          focalPoint={focalPoint}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          loading={loading}
        />
        {caption && (
          <figcaption className={styles.caption}>{caption}</figcaption>
        )}
      </figure>

      {/* Section content */}
      {children}
    </Section>
  );
}
