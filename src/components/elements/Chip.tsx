/*
Attributes:

- font color (fontColor)
- chip color (chipColor)

*/

import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import styles from './Chip.module.css';

// Style props
type ChipAppearanceProps = {
  fontColor?: CSSProperties['color'];
  chipColor?: CSSProperties['color'];
};

// Chip props
type StaticChipProps = ComponentPropsWithoutRef<'span'> & ChipAppearanceProps & {
  href?: never;
};

type LinkedChipProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & ChipAppearanceProps & {
  href: string;
};

export type ChipProps = StaticChipProps | LinkedChipProps;

// Color variables
type ChipStyle = CSSProperties & {
  '--chip-color'?: CSSProperties['color'];
  '--chip-font-color'?: CSSProperties['color'];
};

// Chip component
export default function Chip({
  children,
  fontColor,
  chipColor,
  className,
  style,
  ...chipProps
}: ChipProps = {}) {
  // Chip classes
  const chipClasses = [styles.chip, chipProps.href !== undefined && styles.link, className]
    .filter(Boolean)
    .join(' ');

  // Chip colors
  const chipStyle: ChipStyle = {
    '--chip-color': chipColor,
    '--chip-font-color': fontColor,
    ...style,
  };

  // Link markup
  if (chipProps.href !== undefined) {
    return (
      <a {...chipProps} className={chipClasses} style={chipStyle}>
        {/* Chip content */}
        {children}
      </a>
    );
  }

  // Static markup
  return (
    <span {...chipProps} className={chipClasses} style={chipStyle}>
      {/* Chip content */}
      {children}
    </span>
  );
}
