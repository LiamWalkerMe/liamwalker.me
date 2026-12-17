/*
Attributes:

- font and font color
- solid background color
- item gradient color
- item count from items.length
- dates or date ranges
- chronological or reverse order
- ongoing item label
- single-column layout on mobile
- item links optional

Format of imported array:
- id: string (stable)
- startDate?: string (YYYY, YYYY-MM, or YYYY-MM-DD)
- endDate?: string (same format as startDate)
- ongoing?: boolean
- image: string
- alt: string
- title: string
- description: string
- href?: string
- gradientColor?: string

Placement props:
- title, items: section heading and milestones
- titleFont, fontColor: section typography
- background, gradientColor: section background
- order: chronological or reverse by start date
- aspectRatio, fit: optional frame shape and crop, defaults to the source proportions

*/

import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import Button from '../elements/Button';
import Image from '../elements/Image';
import Section, { type SectionProps } from '../Section';
import motion from '../SectionMotion.module.css';
import styles from './Timeline.module.css';

// Milestone data
export type TimelineItem = {
  id: string;
  startDate?: string;
  endDate?: string;
  ongoing?: boolean;
  image: string;
  alt: string;
  title: string;
  description: string;
  href?: string;
  gradientColor?: CSSProperties['color'];
};

// Section props
export type TimelineProps = Omit<SectionProps, 'children' | 'title'> & {
  title?: string;
  items?: readonly TimelineItem[];
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  gradientColor?: CSSProperties['color'];
  order?: 'chronological' | 'reverse';
  aspectRatio?: CSSProperties['aspectRatio'];
  fit?: 'cover' | 'contain';
  children?: ReactNode;
};

// Theme variables
type TimelineStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--timeline-color'?: CSSProperties['color'];
  '--timeline-gradient'?: CSSProperties['color'];
  '--timeline-ratio'?: CSSProperties['aspectRatio'];
  '--timeline-fit'?: CSSProperties['objectFit'];
};

// Date formats
const monthFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
const dayFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

function formatDate(date: string) {
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(date)) return date;

  const parsed = new Date(date);
  if (Number.isNaN(parsed.valueOf())) return date;

  return (date.length === 7 ? monthFormat : dayFormat).format(parsed);
}

function getDateLabel({ startDate, endDate, ongoing }: TimelineItem) {
  const start = startDate ? formatDate(startDate) : undefined;
  const end = ongoing ? 'Present' : endDate && formatDate(endDate);

  return [start, end].filter(Boolean).join(' – ');
}

// Arrow icon
const arrowIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 12h16m-7-7 7 7-7 7" />
  </svg>
);

// Timeline section
export default function Timeline({
  title = 'Timeline Title',
  items = [],
  titleFont,
  fontColor,
  gradientColor,
  order = 'chronological',
  aspectRatio,
  fit,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: TimelineProps = {}) {
  const [selectedId, setSelectedId] = useState<string>();
  const titleId = useId();
  const panelId = useId();
  const milestoneList = useRef<HTMLOListElement>(null);

  // Milestone order
  const orderedItems = [...items].sort((first, second) => {
    if (!first.startDate) return second.startDate ? 1 : 0;
    if (!second.startDate) return -1;

    const comparison = first.startDate.localeCompare(second.startDate);
    return order === 'reverse' ? -comparison : comparison;
  });

  const activeIndex = Math.max(
    0,
    orderedItems.findIndex((item) => item.id === selectedId)
  );
  const activeItem = orderedItems[activeIndex];
  const activeDates = activeItem ? getDateLabel(activeItem) : '';
  const naturalSize = aspectRatio === undefined || aspectRatio === 'auto';

  // Timeline settings
  const timelineStyle: TimelineStyle = {
    '--font-title': titleFont,
    '--timeline-color': fontColor,
    '--timeline-gradient': activeItem?.gradientColor ?? gradientColor,
    '--timeline-ratio': aspectRatio,
    '--timeline-fit': fit ?? (naturalSize ? 'contain' : 'cover'),
    ...style,
  };

  // Section classes
  const sectionClasses = [styles.section, className].filter(Boolean).join(' ');
  const contentClasses = [styles.content, contentClassName]
    .filter(Boolean)
    .join(' ');

  // Milestone selection
  function selectItem(index: number, focusMilestone = false) {
    const item = orderedItems[index];
    if (!item) return;

    if (item.id !== activeItem?.id) setSelectedId(item.id);

    const list = milestoneList.current;
    const milestone = list?.querySelectorAll('button')[index];
    if (!list || !milestone) return;

    if (focusMilestone) milestone.focus({ preventScroll: true });

    // Keep visible
    const bounds = list.getBoundingClientRect();
    const marker = milestone.getBoundingClientRect();
    if (marker.left < bounds.left) list.scrollLeft += marker.left - bounds.left;
    if (marker.right > bounds.right)
      list.scrollLeft += marker.right - bounds.right;
  }

  // Keyboard navigation
  function handleMilestoneKeyDown(event: KeyboardEvent<HTMLOListElement>) {
    let index: number;

    switch (event.key) {
      case 'ArrowLeft':
        index = Math.max(0, activeIndex - 1);
        break;
      case 'ArrowRight':
        index = Math.min(orderedItems.length - 1, activeIndex + 1);
        break;
      case 'Home':
        index = 0;
        break;
      case 'End':
        index = orderedItems.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectItem(index, true);
  }

  return (
    <Section
      aria-labelledby={title ? titleId : undefined}
      {...sectionProps}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={timelineStyle}
    >
      {/* Section title */}
      {title && (
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      )}

      {/* Timeline controls */}
      {orderedItems.length > 1 && (
        <div
          className={styles.controls}
          role="group"
          aria-label="Timeline controls"
        >
          <ol
            ref={milestoneList}
            className={styles.milestones}
            role="list"
            aria-label="Milestones"
            onKeyDown={handleMilestoneKeyDown}
          >
            {orderedItems.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.milestone}
                  aria-label={`Show milestone ${index + 1}: ${item.title}`}
                  aria-controls={panelId}
                  aria-pressed={index === activeIndex}
                  tabIndex={index === activeIndex ? 0 : -1}
                  onClick={() => selectItem(index)}
                />
              </li>
            ))}
          </ol>
          <div className={styles.arrows}>
            <button
              type="button"
              className={`${styles.arrow} ${styles.previous}`}
              aria-label="Previous milestone"
              aria-controls={panelId}
              aria-disabled={activeIndex === 0}
              onClick={() => selectItem(activeIndex - 1)}
            >
              {arrowIcon}
            </button>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Next milestone"
              aria-controls={panelId}
              aria-disabled={activeIndex === orderedItems.length - 1}
              onClick={() => selectItem(activeIndex + 1)}
            >
              {arrowIcon}
            </button>
          </div>
        </div>
      )}

      {/* Active milestone */}
      {activeItem && (
        <article className={styles.detail} id={panelId} aria-live="polite">
          <div
            key={activeItem.id}
            className={selectedId === activeItem.id ? motion.fadeIn : undefined}
          >
            <Image
              className={styles.image}
              src={activeItem.image}
              alt={activeItem.alt}
              naturalSize={naturalSize}
            />
            <div className={styles.copy}>
              {activeDates && <p className={styles.date}>{activeDates}</p>}
              <h3 className={styles.itemTitle}>{activeItem.title}</h3>
              {activeItem.description && (
                <p className={styles.description}>{activeItem.description}</p>
              )}
              {activeItem.href && (
                <Button
                  className={styles.link}
                  href={activeItem.href}
                  variant="outlined"
                  buttonColor={fontColor ?? '#002142'}
                  aria-label={`Learn more about ${activeItem.title}`}
                >
                  Learn More
                </Button>
              )}
            </div>
          </div>
        </article>
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
