import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import styles from './Section.module.css';

// Section props
export type SectionProps = Omit<
  ComponentPropsWithoutRef<'section'>,
  'children'
> & {
  children: ReactNode;
  background?: CSSProperties['background'];
  titleShadow?: boolean;
  reveal?: 'content' | 'title';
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
  reveal = 'content',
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
  // Entrance motion
  const contentRef = useRef<HTMLDivElement>(null);
  const hasRevealed = useRef(false);
  const labelledBy = sectionProps['aria-labelledby'];

  useEffect(() => {
    const content = contentRef.current;
    if (
      !content ||
      hasRevealed.current ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let target: Element | null = content;
    if (reveal === 'title') {
      const labelledTitle = labelledBy
        ? document.getElementById(labelledBy)
        : null;
      target =
        labelledTitle && content.contains(labelledTitle)
          ? labelledTitle
          : content.querySelector('h1, h2');
    }
    if (!target) return;

    const viewportHeight = document.documentElement.clientHeight;
    const { top, bottom } = target.getBoundingClientRect();
    const startsOffscreen = top >= viewportHeight || bottom <= 0;
    const enterClass = startsOffscreen ? styles.scrollReveal : styles.reveal;
    const viewInset = Math.min(32, viewportHeight * 0.08);

    if (startsOffscreen) target.classList.add(styles.awaitingReveal);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        hasRevealed.current = true;
        target.classList.remove(styles.awaitingReveal);

        if (!target.contains(document.activeElement)) {
          target.classList.add(enterClass);
        }
      },
      { rootMargin: `-${viewInset}px 0px` }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
      target.classList.remove(styles.awaitingReveal, enterClass);
    };
  }, [labelledBy, reveal]);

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
        ref={contentRef}
        className={contentClasses}
        style={!fullWidth && maxWidth !== undefined ? { maxWidth } : undefined}
      >
        {children}
      </div>
    </section>
  );
}

export default Section;
