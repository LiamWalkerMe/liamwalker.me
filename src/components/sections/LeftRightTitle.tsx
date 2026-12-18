/*
Attributes:

- font and font color
- tint background percent
- background image
- title left/right
- title text and width
- optional body text opposite the title
- background image focal point
- mobile title placement

Placement props:
- title, align: one heading, placed left or right
- description: optional body text on the other side
- titleFont, fontColor, titleWidth: heading styles
- backgroundImage, backgroundAlt, focalPoint: optional photo, description, and crop
- tintPercent, tintColor: overlay strength from 0 to 100 and its color
- background: solid color or gradient from Section

*/

import { useId, type CSSProperties } from 'react';
import Section, { type SectionProps } from '../Section';
import Image from '../elements/Image';
import styles from './LeftRightTitle.module.css';

// Section props
export type LeftRightTitleProps = Omit<
  SectionProps,
  'children' | 'title' | 'align' | 'isCentered'
> & {
  title: string;
  description?: string;
  align?: 'left' | 'right';
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  titleWidth?: CSSProperties['maxInlineSize'];
  backgroundImage?: string;
  backgroundAlt?: string;
  focalPoint?: CSSProperties['objectPosition'];
  tintPercent?: number;
  tintColor?: CSSProperties['backgroundColor'];
};

// Theme variables
type TitleStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--banner-color'?: CSSProperties['color'];
  '--banner-title-width'?: CSSProperties['maxInlineSize'];
  '--banner-position'?: CSSProperties['objectPosition'];
  '--banner-tint'?: CSSProperties['backgroundColor'];
  '--banner-opacity': number;
};

// Title banner
export default function LeftRightTitle({
  title,
  description,
  align = 'left',
  titleFont,
  fontColor,
  titleWidth,
  backgroundImage,
  backgroundAlt = '',
  focalPoint,
  tintPercent = 0,
  tintColor,
  className,
  contentClassName,
  style,
  ...sectionProps
}: LeftRightTitleProps) {
  const titleId = useId();

  // Banner settings
  const bannerStyle: TitleStyle = {
    '--font-title': titleFont,
    '--banner-color': fontColor,
    '--banner-title-width': titleWidth,
    '--banner-position': focalPoint,
    '--banner-tint': tintColor,
    '--banner-opacity': Number.isFinite(tintPercent)
      ? Math.min(100, Math.max(0, tintPercent)) / 100
      : 0,
    ...style,
  };

  // Section classes
  const sectionClasses = [styles.section, className].filter(Boolean).join(' ');
  const contentClasses = [
    description && styles.withDescription,
    description && align === 'right' && styles.reversed,
    contentClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Section
      aria-labelledby={titleId}
      reveal="title"
      {...sectionProps}
      align={align}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={bannerStyle}
    >
      {/* Tinted background */}
      {backgroundImage && (
        <Image
          className={styles.backdrop}
          src={backgroundImage}
          alt={backgroundAlt}
          fullscreen={false}
        />
      )}

      {/* Section title */}
      <h2 className={styles.title} id={titleId}>
        {title}
      </h2>

      {/* Body text */}
      {description && <p className={styles.description}>{description}</p>}
    </Section>
  );
}
