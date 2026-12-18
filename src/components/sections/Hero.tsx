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
- stacked images or logo video optional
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
- descriptionBold: bold subtitle text
- media: two stacked images or one autoplay video
- hideTitle: keep the title accessible when media is the heading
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

// Hero media
type HeroImage = {
  src: string;
  alt: string;
};

type HeroMedia =
  | { type: 'images'; images: readonly [HeroImage, HeroImage] }
  | {
      type: 'video';
      src: string;
      poster?: string;
      width?: number;
      height?: number;
    };

// Hero props
export type HeroProps = Omit<SectionProps, 'children' | 'title'> & {
  title: string;
  eyebrow?: ReactNode;
  description?: ReactNode;
  descriptionBold?: boolean;
  media?: HeroMedia;
  hideTitle?: boolean;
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
  descriptionBold = false,
  media,
  hideTitle = false,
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
  const titleClasses = hideTitle
    ? styles.visuallyHidden
    : [
        styles.title,
        titleSize === 'large' && styles.largeTitle,
        titleGradient !== false && styles.gradient,
      ]
        .filter(Boolean)
        .join(' ');

  return (
    <Section
      aria-labelledby={titleId}
      reveal={hideTitle ? 'content' : 'title'}
      {...sectionProps}
      background={background}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={heroStyle}
    >
      {/* Intro text */}
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}

      {/* Page title */}
      <h1 id={titleId} className={titleClasses}>
        {title}
      </h1>

      {/* Hero media */}
      {media?.type === 'images' && (
        <div className={styles.media}>
          {media.images.map((image, index) => (
            <img key={index} src={image.src} alt={image.alt} />
          ))}
        </div>
      )}
      {media?.type === 'video' && (
        <div className={styles.media}>
          <video
            className={media.poster ? styles.videoWithPoster : undefined}
            src={media.src}
            poster={media.poster}
            width={media.width}
            height={media.height}
            autoPlay
            muted
            playsInline
            aria-hidden="true"
          />
          {media.poster && (
            <img
              className={styles.videoPoster}
              src={media.poster}
              width={media.width}
              height={media.height}
              alt=""
            />
          )}
        </div>
      )}

      {/* Optional description */}
      {description && (
        <div
          className={styles.description}
          data-bold={descriptionBold || undefined}
        >
          {description}
        </div>
      )}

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
