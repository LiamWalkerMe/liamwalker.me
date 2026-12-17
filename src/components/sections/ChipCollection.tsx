/*
Attributes:

- font and font color
- background gradient - radial
- # of chip groups derived from the group array
- # of chips derived from each group's chip array
- single-line chip labels and centered rows
- one or two groups stack vertically
- static tags or links
- icons optional
- color variants optional (shared Chip element)

Format of group array:
- id: string (stable)
- subtitle: string
- chips: array

Format of chip array:
- id: string (stable)
- label: string
- href?: string
- icon?: ReactNode (decorative)
- chipColor?: string
- fontColor?: string

Placement props:
- title: defaults to Chips Title
- groups: array of groups and their chips
- titleFont, fontColor: heading styles
- chipColor, chipFontColor: default chip colors
- background: optional gradient override

*/

import { useId, type CSSProperties, type ReactNode } from 'react';
import Chip from '../elements/Chip';
import Section, { type SectionProps } from '../Section';
import styles from './ChipCollection.module.css';

// Chip data
export type ChipCollectionItem = {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  chipColor?: CSSProperties['color'];
  fontColor?: CSSProperties['color'];
};

// Group data
export type ChipGroup = {
  id: string;
  subtitle: string;
  chips: ChipCollectionItem[];
};

// Section props
export type ChipCollectionProps = Omit<SectionProps, 'children' | 'title'> & {
  title?: string;
  groups: ChipGroup[];
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  chipColor?: CSSProperties['color'];
  chipFontColor?: CSSProperties['color'];
  children?: ReactNode;
};

// Theme variables
type CollectionStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--collection-color'?: CSSProperties['color'];
  '--chip-color'?: CSSProperties['color'];
  '--chip-font-color'?: CSSProperties['color'];
};

// Section component
export default function ChipCollection({
  title = 'Chips Title',
  groups,
  titleFont,
  fontColor,
  chipColor,
  chipFontColor,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: ChipCollectionProps) {
  const titleId = useId();

  // Section colors
  const collectionStyle: CollectionStyle = {
    '--font-title': titleFont,
    '--collection-color': fontColor,
    '--chip-color': chipColor,
    '--chip-font-color': chipFontColor,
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
      style={collectionStyle}
    >
      {/* Section title */}
      {title && (
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      )}

      {/* Chip groups */}
      {groups.length > 0 && (
        <div
          className={styles.groups}
          data-stacked={groups.length < 3 || undefined}
        >
          {groups.map((group, groupIndex) => {
            const groupTitleId = `${titleId}-group-${groupIndex}`;

            return (
              <div key={group.id} className={styles.group}>
                <h3 id={groupTitleId} className={styles.subtitle}>
                  {group.subtitle}
                </h3>
                <ul className={styles.chips} aria-labelledby={groupTitleId}>
                  {group.chips.map((chip) => (
                    <li key={chip.id} className={styles.item}>
                      <Chip
                        className={styles.chip}
                        href={chip.href}
                        chipColor={chip.chipColor}
                        fontColor={chip.fontColor}
                      >
                        {chip.icon && (
                          <span className={styles.icon} aria-hidden="true">
                            {chip.icon}
                          </span>
                        )}
                        {chip.label}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
