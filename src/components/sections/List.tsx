/*
Attributes:

- font and font color
- solid background color
- item gradient color
- item count from items.length
- item description
- item width
- numbered optional
- link arrow optional
- whole item or arrow-only link target
- mobile stacking
- long titles and descriptions wrap

Format of imported array:
- id: string (stable)
- title: string
- description: string
- color?: row accent and gradient tint
- icon?: decorative icon before the row text
- href?: string
- target?: use '_blank' for a new tab

Placement props:
- title, items: heading and rows
- titleFont, fontColor: section typography
- itemColor, itemGradientColor: row accent and gradient
- maxWidth: list width
- numbered: show the number badges
- linkMode, showArrow: row link behavior

*/

import {
  useId,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import Section, { type SectionProps } from '../Section';
import styles from './List.module.css';

// Item data
export type ListItem = {
  id: string;
  title: string;
  description: string;
  color?: CSSProperties['color'];
  icon?: ReactNode;
  href?: string;
  target?: ComponentPropsWithoutRef<'a'>['target'];
};

// Section props
export type ListProps = Omit<SectionProps, 'children' | 'title'> & {
  title?: string;
  items?: readonly ListItem[];
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  itemColor?: CSSProperties['color'];
  itemGradientColor?: CSSProperties['color'];
  numbered?: boolean;
  linkMode?: 'row' | 'arrow';
  showArrow?: boolean;
  children?: ReactNode;
};

// Theme variables
type ListStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--list-color'?: CSSProperties['color'];
  '--list-accent'?: CSSProperties['color'];
  '--list-gradient'?: CSSProperties['color'];
};

// Link arrow
const linkArrow = (
  <svg
    className={styles.arrow}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 8h10m-4-4 4 4-4 4" />
  </svg>
);

// List component
export default function List({
  title = 'List Title',
  items = [],
  titleFont,
  fontColor,
  itemColor,
  itemGradientColor,
  numbered = true,
  linkMode = 'row',
  showArrow = false,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: ListProps = {}) {
  const titleId = useId();
  const ListTag = numbered ? 'ol' : 'ul';

  // List colors
  const listStyle: ListStyle = {
    '--font-title': titleFont,
    '--list-color': fontColor,
    '--list-accent': itemColor,
    '--list-gradient': itemGradientColor,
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
      style={listStyle}
    >
      {/* Section title */}
      {title && (
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      )}

      {/* List items */}
      {items.length > 0 && (
        <ListTag className={styles.items} role="list">
          {items.map((item, index) => {
            const {
              id,
              title: itemTitle,
              description,
              color,
              icon,
              href,
              target,
            } = item;
            const rowHref = linkMode === 'row' ? href : undefined;
            const Row = rowHref ? 'a' : 'div';
            const rel = target === '_blank' ? 'noopener noreferrer' : undefined;
            const rowStyle: ListStyle | undefined = color
              ? {
                  '--list-accent': color,
                  '--list-gradient': `color-mix(in srgb, ${color} 24%, #ffffff)`,
                }
              : undefined;

            return (
              <li key={id}>
                <Row
                  className={styles.row}
                  style={rowStyle}
                  href={rowHref}
                  target={rowHref ? target : undefined}
                  rel={rowHref ? rel : undefined}
                >
                  {numbered && (
                    <span className={styles.number} aria-hidden="true">
                      {index + 1}
                    </span>
                  )}
                  {icon != null && (
                    <span className={styles.itemIcon} aria-hidden="true">
                      {icon}
                    </span>
                  )}
                  <div className={styles.copy}>
                    <h3 className={styles.itemTitle}>{itemTitle}</h3>
                    {description && (
                      <p className={styles.description}>{description}</p>
                    )}
                  </div>
                  {href && linkMode === 'arrow' && (
                    <a
                      className={styles.arrowLink}
                      href={href}
                      target={target}
                      rel={rel}
                      aria-label={itemTitle}
                    >
                      {linkArrow}
                    </a>
                  )}
                  {rowHref && showArrow && linkArrow}
                </Row>
              </li>
            );
          })}
        </ListTag>
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
