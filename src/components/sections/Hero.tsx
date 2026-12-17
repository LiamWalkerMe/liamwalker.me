/*
Attributes:

- font and font color
- background gradient - any
- # of buttons derived from the button array
- description optional
- top view
- fixed height (This Website)
- title text
- eyebrow/subtitle optional
- image/video optional
- image alt text separate from visible captions
- mobile content order
- mobile height behavior when text wraps
- background overlay strength optional

Format of button array:
- id: string (stable)
- label: string
- href: string
- variant?: string

Placement props:
- title, eyebrow, description: page content
- actions: links rendered with the shared Button element
- titleFont, fontColor: typography overrides
- titleSize: default or large heading
- titleGradient: heading gradient, or false for solid text
- background: full hero background, including beneath an overlay header
- height, minHeight: optional sizing overrides

*/

import { useId, type CSSProperties, type ReactNode } from 'react';
import Button, { type ButtonLinkProps } from '../elements/Button';
import Section, { type SectionProps } from '../Section';
import styles from './Hero.module.css';

// Action data
export type HeroAction = Omit<ButtonLinkProps, 'children'> & {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
};

// Hero props
export type HeroProps = Omit<SectionProps, 'children' | 'title'> & {
  title: string;
  eyebrow?: ReactNode;
  description?: ReactNode;
  actions?: HeroAction[];
  titleFont?: CSSProperties['fontFamily'];
  titleSize?: 'default' | 'large';
  fontColor?: CSSProperties['color'];
  titleGradient?: CSSProperties['backgroundImage'] | false;
  height?: CSSProperties['height'];
  minHeight?: CSSProperties['minHeight'];
  children?: ReactNode;
};

// Theme variables
type HeroStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--hero-color'?: CSSProperties['color'];
  '--hero-title-gradient'?: CSSProperties['backgroundImage'];
};

// Hero component
export default function Hero({
  title,
  eyebrow,
  description,
  actions = [],
  background,
  titleFont,
  titleSize = 'default',
  fontColor,
  titleGradient,
  height,
  minHeight,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: HeroProps) {
  const titleId = useId();

  // Hero settings
  const heroStyle: HeroStyle = {
    '--font-title': titleFont,
    '--hero-color': fontColor,
    '--hero-title-gradient':
      titleGradient === false ? undefined : titleGradient,
    height,
    minHeight: minHeight ?? (height !== undefined ? 0 : undefined),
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
      background={background}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={heroStyle}
    >
      {/* Intro text */}
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}

      {/* Page title */}
      <h1
        id={titleId}
        className={[
          styles.title,
          titleSize === 'large' && styles.largeTitle,
          titleGradient !== false && styles.gradient,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {title}
      </h1>

      {/* Optional description */}
      {description && <div className={styles.description}>{description}</div>}

      {/* Hero actions */}
      {actions.length > 0 && (
        <div className={styles.actions}>
          {actions.map(
            ({
              id,
              label,
              icon,
              className: actionClassName,
              ...buttonProps
            }) => (
              <Button
                key={id}
                {...buttonProps}
                className={[
                  styles.action,
                  buttonProps.variant === 'outlined' && styles.outlinedAction,
                  actionClassName,
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {label}
                {icon && (
                  <span className={styles.actionIcon} aria-hidden="true">
                    {icon}
                  </span>
                )}
              </Button>
            )
          )}
        </div>
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
