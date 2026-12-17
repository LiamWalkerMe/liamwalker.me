/*
Attributes:

- font color (fontColor)
- button color (buttonColor)
- solid or outlined (variant)
- link (href)

*/

import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import styles from './Button.module.css';

// Style props
type ButtonAppearanceProps = {
  fontColor?: CSSProperties['color'];
  buttonColor?: CSSProperties['color'];
  variant?: 'solid' | 'outlined';
};

// Button props
export type ButtonActionProps = ComponentPropsWithoutRef<'button'> & ButtonAppearanceProps & {
  href?: never;
};

export type ButtonLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & ButtonAppearanceProps & {
  href: string;
};

export type ButtonProps = ButtonActionProps | ButtonLinkProps;

// Color variables
type ButtonStyle = CSSProperties & {
  '--button-color'?: CSSProperties['color'];
  '--button-font-color'?: CSSProperties['color'];
};

// Button component
export default function Button({
  children,
  fontColor,
  buttonColor,
  variant = 'solid',
  className,
  style,
  ...buttonProps
}: ButtonProps = {}) {
  // Button classes
  const buttonClasses = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  // Button colors
  const buttonStyle: ButtonStyle = {
    '--button-color': buttonColor,
    '--button-font-color': fontColor,
    ...style,
  };

  // Linked button
  if (buttonProps.href !== undefined) {
    return (
      <a {...buttonProps} className={buttonClasses} style={buttonStyle}>
        {/* Button content */}
        {children}
      </a>
    );
  }

  // Action button
  return (
    <button
      {...buttonProps}
      type={buttonProps.type ?? 'button'}
      className={buttonClasses}
      style={buttonStyle}
    >
      {/* Button content */}
      {children}
    </button>
  );
}
