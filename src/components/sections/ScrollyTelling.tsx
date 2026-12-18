/*
Attributes:

- font and font color
- background gradient - radial
- step count from steps.length
- highlighted element image
- image description optional (caption)
- sticky image position
- active step trigger while scrolling
- stacked layout on mobile
- image transitions optional, with reduced-motion support

Format of imported array:
- id: string (stable)
- title: string
- description?: string
- image: string
- alt: string
- caption?: string (overrides the description under the image)
- thumbnailSrc?: string (separate image beside the highlighted title)
- highlightedTitle?: string

Placement props:
- title, steps: section heading and scenes
- titleFont, fontColor, background: section theme
- aspectRatio: optional frame shape, defaults to the source proportions
- fade: enable scene crossfades

*/

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import Section, { type SectionProps } from '../Section';
import Image from '../elements/Image';
import styles from './ScrollyTelling.module.css';

// Scene data
export type ScrollyTellingStep = {
  id: string;
  title: string;
  image: string;
  alt: string;
  description?: string;
  caption?: string;
  thumbnailSrc?: string;
  highlightedTitle?: string;
};

// Section props
export type ScrollyTellingProps = Omit<SectionProps, 'children' | 'title'> & {
  title?: string;
  steps?: readonly ScrollyTellingStep[];
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  aspectRatio?: CSSProperties['aspectRatio'];
  fade?: boolean;
  children?: ReactNode;
};

// Theme variables
type StoryStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--story-color'?: CSSProperties['color'];
  '--story-ratio'?: CSSProperties['aspectRatio'];
  '--story-steps': number;
};

// Scene figure
function SceneFigure({
  step,
  active = true,
}: {
  step: ScrollyTellingStep;
  active?: boolean;
}) {
  const caption = step.caption ?? step.description;

  return (
    <figure
      className={styles.figure}
      data-active={active}
      aria-hidden={active ? undefined : true}
      inert={!active}
    >
      <Image
        className={styles.image}
        src={step.image}
        alt={step.alt}
        naturalSize
        fit="contain"
      />
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}

// Story section
export default function ScrollyTelling({
  title = 'Scrollytelling Title',
  steps = [],
  titleFont,
  fontColor,
  aspectRatio,
  fade = true,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: ScrollyTellingProps = {}) {
  // Story state
  const [activeIndex, setActiveIndex] = useState(0);
  const [inFlow, setInFlow] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const visibleTitleId = inFlow ? `${titleId}-flow` : titleId;
  const scenesId = useId();
  const stepCount = steps.length;
  const currentIndex = Math.min(activeIndex, stepCount - 1);

  // Scroll position
  useEffect(() => {
    const story = storyRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!story || !track || !stage || stepCount === 0) return;

    let frame: number | undefined;

    const updateScene = () => {
      frame = undefined;
      const stepHeight = track.getBoundingClientRect().height / stepCount;
      if (stepHeight <= 0) return;

      const stageTooTall = stage.offsetHeight > stepHeight + 1;
      setInFlow(stageTooTall);
      if (stageTooTall) return;

      const distance = -story.getBoundingClientRect().top;
      const index = Math.floor((distance + stepHeight / 2) / stepHeight);
      setActiveIndex(Math.min(stepCount - 1, Math.max(0, index)));
    };

    const scheduleUpdate = () => {
      if (frame === undefined)
        frame = window.requestAnimationFrame(updateScene);
    };

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(stage);
    observer.observe(track);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    updateScene();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [stepCount]);

  // Scene jump
  function jumpToScene(index: number) {
    const story = storyRef.current;
    const track = trackRef.current;
    if (!story || !track) return;

    const stepHeight = track.getBoundingClientRect().height / stepCount;
    const storyTop = window.scrollY + story.getBoundingClientRect().top;
    window.scrollTo({ top: storyTop + stepHeight * index, behavior: 'auto' });
  }

  // Story styles
  const storyStyle: StoryStyle = {
    '--font-title': titleFont,
    '--story-color': fontColor,
    '--story-ratio': aspectRatio,
    '--story-steps': stepCount,
    ...style,
  };

  // Section classes
  const sectionClasses = [styles.section, className].filter(Boolean).join(' ');
  const contentClasses = [styles.content, contentClassName]
    .filter(Boolean)
    .join(' ');

  return (
    <Section
      aria-labelledby={title ? visibleTitleId : undefined}
      reveal="title"
      {...sectionProps}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={storyStyle}
    >
      {stepCount > 0 ? (
        <div
          className={styles.story}
          ref={storyRef}
          data-in-flow={inFlow}
          data-fade={fade}
        >
          {/* Scroll track */}
          <div className={styles.track} ref={trackRef} aria-hidden="true" />

          {/* Sticky stage */}
          <div
            className={styles.stage}
            ref={stageRef}
            aria-hidden={inFlow || undefined}
            inert={inFlow}
          >
            {title && (
              <h2 className={styles.title} id={inFlow ? undefined : titleId}>
                {title}
              </h2>
            )}
            <div className={styles.layout}>
              <div className={styles.scenes} id={scenesId}>
                {steps.map((step, index) => (
                  <SceneFigure
                    key={step.id}
                    step={step}
                    active={index === currentIndex}
                  />
                ))}
              </div>

              {/* Scene list */}
              <ol
                className={styles.steps}
                role="list"
                aria-label="Story scenes"
              >
                {steps.map((step, index) => {
                  const active = index === currentIndex;

                  return (
                    <li key={step.id}>
                      <button
                        className={styles.step}
                        type="button"
                        aria-current={active ? 'step' : undefined}
                        aria-controls={scenesId}
                        onClick={() => jumpToScene(index)}
                      >
                        {step.thumbnailSrc && (
                          <img
                            className={styles.thumbnail}
                            src={step.thumbnailSrc}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        <span className={styles.stepLabel}>
                          {active
                            ? (step.highlightedTitle ?? step.title)
                            : step.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Readable fallback */}
          {inFlow && (
            <div className={styles.flow}>
              {title && (
                <h2 className={styles.title} id={visibleTitleId}>
                  {title}
                </h2>
              )}
              <ol
                className={styles.flowList}
                role="list"
                aria-label="Story scenes"
              >
                {steps.map((step) => (
                  <li className={styles.flowScene} key={step.id}>
                    <h3 className={styles.flowTitle}>{step.title}</h3>
                    <SceneFigure step={step} />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      ) : (
        title && (
          <h2 className={`${styles.title} ${styles.emptyTitle}`} id={titleId}>
            {title}
          </h2>
        )
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
