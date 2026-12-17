/*
Attributes:

- font and font color
- background gradient - radial
- slide count from slides.length
- previous/next arrows and slide dots
- swipe and keyboard controls
- wrap around or stop at ends
- image aspect ratio and crop position
- mobile slide layout
- autoplay optional, with pause control
- pause autoplay on hover or keyboard focus

Format of imported array:
- id: string (stable)
- image: string
- alt: string
- title: string
- description: string

Placement props:
- title, slides: section heading and cards
- titleFont, fontColor, background: section theme
- aspectRatio, fit, focalPoint: image crop
- loop: wrap around by default
- showDots: optional slide picker
- autoPlay, intervalMs: optional rotation speed

*/

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from 'react';
import Section, { type SectionProps } from '../Section';
import Image from '../elements/Image';
import styles from './Carousel.module.css';

// Slide data
export type CarouselSlide = {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
};

// Section props
export type CarouselProps = Omit<SectionProps, 'children' | 'title'> & {
  title?: string;
  slides?: readonly CarouselSlide[];
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  aspectRatio?: CSSProperties['aspectRatio'];
  fit?: 'cover' | 'contain';
  focalPoint?: CSSProperties['objectPosition'];
  loop?: boolean;
  showDots?: boolean;
  autoPlay?: boolean;
  intervalMs?: number;
  children?: ReactNode;
};

// Theme variables
type CarouselStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--carousel-color'?: CSSProperties['color'];
  '--carousel-ratio'?: CSSProperties['aspectRatio'];
  '--carousel-fit'?: CSSProperties['objectFit'];
  '--carousel-position'?: CSSProperties['objectPosition'];
};

// Slide motion
type SlideDirection = 'previous' | 'next';

type SlideSelection = {
  id?: string;
  outgoingId?: string;
  direction: SlideDirection;
};

// Arrow icon
const arrowIcon = (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m7 4 6 6-6 6" />
  </svg>
);

// Carousel section
export default function Carousel({
  title = 'Carousel Title',
  slides = [],
  titleFont,
  fontColor,
  aspectRatio,
  fit,
  focalPoint,
  loop = true,
  showDots = false,
  autoPlay = false,
  intervalMs = 6000,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: CarouselProps = {}) {
  // Slide selection
  const [selection, setSelection] = useState<SlideSelection>({
    direction: 'next',
  });
  const activeIndex = Math.max(
    0,
    slides.findIndex((slide) => slide.id === selection.id)
  );
  const activeSlide = slides[activeIndex];
  const activeId = activeSlide?.id;
  const outgoingSlide =
    selection.id === activeId && selection.outgoingId !== activeId
      ? slides.find((slide) => slide.id === selection.outgoingId)
      : undefined;
  const hasNavigation = slides.length > 1;
  const previousSlide =
    slides[activeIndex - 1] ?? (loop ? slides[slides.length - 1] : undefined);
  const nextSlide = slides[activeIndex + 1] ?? (loop ? slides[0] : undefined);
  const titleId = useId();
  const slideId = useId();
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  // Rotation state
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rotationAvailable = autoPlay && hasNavigation;
  const isPlaying = rotationAvailable && !paused && nextSlide !== undefined;
  const isRotating = isPlaying && !hovered && !focused;
  const nextId = nextSlide?.id;

  // Motion preference
  useEffect(() => {
    if (!rotationAvailable) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pauseForPreference = () => {
      if (preference.matches) setPaused(true);
    };

    pauseForPreference();
    preference.addEventListener('change', pauseForPreference);
    return () => preference.removeEventListener('change', pauseForPreference);
  }, [rotationAvailable]);

  // Rotation timer
  useEffect(() => {
    if (!isRotating || nextId === undefined) return;

    const delay = Number.isFinite(intervalMs)
      ? Math.max(1000, intervalMs)
      : 6000;
    const timer = window.setTimeout(() => {
      setSelection({ id: nextId, outgoingId: activeId, direction: 'next' });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [isRotating, intervalMs, nextId, activeId]);

  // Carousel settings
  const carouselStyle: CarouselStyle = {
    '--font-title': titleFont,
    '--carousel-color': fontColor,
    '--carousel-ratio': aspectRatio,
    '--carousel-fit': fit,
    '--carousel-position': focalPoint,
    ...style,
  };

  // Section classes
  const sectionClasses = [styles.section, className].filter(Boolean).join(' ');
  const contentClasses = [styles.content, contentClassName]
    .filter(Boolean)
    .join(' ');
  const frameClasses = [styles.frame, hasNavigation && styles.withArrows]
    .filter(Boolean)
    .join(' ');

  // Select slide
  function selectSlide(
    slide: CarouselSlide | undefined,
    direction: SlideDirection
  ) {
    if (slide && slide.id !== activeId) {
      setSelection({ id: slide.id, outgoingId: activeId, direction });
    }
  }

  function step(direction: SlideDirection) {
    selectSlide(
      direction === 'previous' ? previousSlide : nextSlide,
      direction
    );
  }

  // Remove outgoing
  function finishSlideAnimation() {
    setSelection((current) =>
      current === selection ? { ...current, outgoingId: undefined } : current
    );
  }

  // Keyboard navigation
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (
      !hasNavigation ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    step(event.key === 'ArrowLeft' ? 'previous' : 'next');
  }

  // Swipe navigation
  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    const touch = event.touches[0];
    swipeStart.current =
      hasNavigation && event.touches.length === 1
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch || event.touches.length > 0) return;

    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;
    if (Math.abs(distanceX) < 45 || Math.abs(distanceX) <= Math.abs(distanceY))
      return;

    step(distanceX < 0 ? 'next' : 'previous');
  }

  // Rotation control
  function toggleRotation() {
    if (!isPlaying && !nextSlide) selectSlide(slides[0], 'next');
    setPaused(isPlaying);
  }

  return (
    <Section
      aria-labelledby={title ? titleId : undefined}
      {...sectionProps}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={carouselStyle}
    >
      {/* Section title */}
      {title && (
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      )}

      {/* Carousel controls */}
      {activeSlide && (
        <div
          className={styles.carousel}
          role="group"
          aria-roledescription="carousel"
          aria-labelledby={title ? titleId : undefined}
          aria-label={title ? undefined : 'Image carousel'}
          onKeyDown={handleKeyDown}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setHovered(true);
          }}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setFocused(false);
          }}
        >
          <div className={frameClasses}>
            {hasNavigation && (
              <button
                type="button"
                className={`${styles.arrow} ${styles.previous}`}
                aria-label="Previous slide"
                aria-controls={slideId}
                aria-disabled={!previousSlide}
                onClick={() => step('previous')}
              >
                {arrowIcon}
              </button>
            )}

            {/* Slide viewport */}
            <div
              id={slideId}
              className={styles.viewport}
              role="group"
              aria-roledescription="slide"
              aria-label={`${activeIndex + 1} of ${slides.length}`}
              aria-live={isRotating ? 'off' : 'polite'}
              data-direction={selection.direction}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                swipeStart.current = null;
              }}
            >
              {(outgoingSlide
                ? [outgoingSlide, activeSlide]
                : [activeSlide]
              ).map((slide) => {
                const isOutgoing = slide === outgoingSlide;
                const slideClasses = [
                  styles.slide,
                  outgoingSlide &&
                    (isOutgoing ? styles.leaving : styles.entering),
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <article
                    key={slide.id}
                    className={slideClasses}
                    aria-hidden={isOutgoing || undefined}
                    inert={isOutgoing}
                    onAnimationEnd={
                      isOutgoing ? finishSlideAnimation : undefined
                    }
                  >
                    <Image
                      className={styles.image}
                      src={slide.image}
                      alt={slide.alt}
                    />
                    <div className={styles.copy}>
                      <h3 className={styles.slideTitle}>{slide.title}</h3>
                      {slide.description && (
                        <p className={styles.description}>
                          {slide.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {hasNavigation && (
              <button
                type="button"
                className={`${styles.arrow} ${styles.next}`}
                aria-label="Next slide"
                aria-controls={slideId}
                aria-disabled={!nextSlide}
                onClick={() => step('next')}
              >
                {arrowIcon}
              </button>
            )}
          </div>

          {/* Slide picker */}
          {showDots && hasNavigation && (
            <div
              className={styles.dots}
              role="group"
              aria-label="Choose a slide"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className={styles.dot}
                  aria-label={`Show slide ${index + 1}: ${slide.title}`}
                  aria-pressed={index === activeIndex}
                  aria-controls={slideId}
                  onClick={() =>
                    selectSlide(
                      slide,
                      index < activeIndex ? 'previous' : 'next'
                    )
                  }
                />
              ))}
            </div>
          )}

          {/* Rotation toggle */}
          {rotationAvailable && (
            <button
              type="button"
              className={styles.rotation}
              onClick={toggleRotation}
            >
              {isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            </button>
          )}
        </div>
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
