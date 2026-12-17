import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import styles from './Section.module.css';

// Section props
export type SectionProps = Omit<
  ComponentPropsWithoutRef<'section'>,
  'children'
> & {
  children: ReactNode;
  background?: CSSProperties['background'];
  titleShadow?: boolean;
  isCentered?: boolean;
  padding?: CSSProperties['padding'];
  paddingY?: CSSProperties['paddingBlock'];
  paddingX?: CSSProperties['paddingInline'];
  align?: 'left' | 'center' | 'right';
  maxWidth?: CSSProperties['maxWidth'];
  fullWidth?: boolean;
  contentClassName?: string;
};

// Default options
function Section({
  children,
  background,
  titleShadow = false,
  isCentered = false,
  padding,
  paddingY,
  paddingX,
  align,
  maxWidth,
  fullWidth = false,
  className,
  contentClassName,
  style,
  ...sectionProps
}: SectionProps) {
  // Style overrides
  const sectionStyle: CSSProperties = {
    background,
    paddingBlock: paddingY ?? padding,
    paddingInline: paddingX ?? padding,
    textAlign: align ?? (isCentered ? 'center' : undefined),
    ...style,
  };

  // Wrapper classes
  const sectionClasses = [styles.section, className].filter(Boolean).join(' ');

  // Content classes
  const contentClasses = [
    styles.content,
    fullWidth && styles.fullWidth,
    contentClassName,
  ]
    .filter(Boolean)
    .join(' ');

  // Section markup
  return (
    <section
      {...sectionProps}
      className={sectionClasses}
      style={sectionStyle}
      data-title-shadow={titleShadow || undefined}
    >
      {/* Content container */}
      <div
        className={contentClasses}
        style={!fullWidth && maxWidth !== undefined ? { maxWidth } : undefined}
      >
        {children}
      </div>
    </section>
  );
}

export default Section;
