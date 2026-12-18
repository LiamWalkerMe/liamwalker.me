/*
Attributes:

- font and font color (titleFont, fontColor)
- solid background color (background)
- heading and explanatory message (title, message)
- next destination
- availability text optional
- illustration/icon optional
- contact or back button optional

Placement props:
- title: defaults to COMING SOON
- message: optional supporting text
- children: optional artwork, availability text, or buttons

*/

import { useId, type CSSProperties, type ReactNode } from 'react';
import Section, { type SectionProps } from '../Section';
import styles from './ComingSoon.module.css';

// Section props
export type ComingSoonProps = Omit<SectionProps, 'children' | 'title'> & {
  title?: string;
  message?: ReactNode;
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  children?: ReactNode;
};

// Theme variables
type ComingSoonStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--coming-soon-color'?: CSSProperties['color'];
};

// Section component
export default function ComingSoon({
  title = 'MORE COMING SOON',
  message,
  titleFont,
  fontColor,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: ComingSoonProps = {}) {
  const titleId = useId();

  // Section colors
  const sectionStyle: ComingSoonStyle = {
    '--font-title': titleFont,
    '--coming-soon-color': fontColor,
    ...style,
  };

  // Section classes
  const sectionClasses = [styles.section, className].filter(Boolean).join(' ');
  const contentClasses = [styles.content, contentClassName]
    .filter(Boolean)
    .join(' ');

  return (
    <Section
      aria-labelledby={titleId}
      {...sectionProps}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={sectionStyle}
    >
      {/* Section title */}
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>

      {/* Optional message */}
      {message && <div className={styles.message}>{message}</div>}

      {/* Section content */}
      {children}
    </Section>
  );
}
