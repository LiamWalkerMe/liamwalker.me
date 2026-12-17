import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import styles from './DropDown.module.css';

// Dropdown props
export type DropDownProps = Omit<ComponentPropsWithoutRef<'details'>, 'children' | 'open'> & {
  label: ReactNode;
  children: ReactNode;
  direction?: 'up' | 'down';
  triggerClassName?: string;
  panelClassName?: string;
};

// Dropdown disclosure
export default function DropDown({
  label,
  children,
  direction = 'down',
  className,
  triggerClassName,
  panelClassName,
  onBlur,
  onKeyDown,
  onPointerEnter,
  onPointerLeave,
  ...detailsProps
}: DropDownProps) {
  const dropdownRef = useRef<HTMLDetailsElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const openedByHover = useRef(false);

  // Outside clicks
  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const dropdown = dropdownRef.current;
      if (dropdown?.open && event.target instanceof Node && !dropdown.contains(event.target)) {
        dropdown.open = false;
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  // Dropdown classes
  const dropdownClasses = [styles.dropdown, className].filter(Boolean).join(' ');
  const triggerClasses = [styles.trigger, triggerClassName].filter(Boolean).join(' ');
  const panelClasses = [styles.panel, panelClassName].filter(Boolean).join(' ');

  return (
    <details
      {...detailsProps}
      ref={dropdownRef}
      className={dropdownClasses}
      data-direction={direction}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        const dropdown = event.currentTarget;
        if (!event.defaultPrevented && event.pointerType === 'mouse' && !dropdown.open) {
          openedByHover.current = true;
          dropdown.open = true;
        }
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (event.defaultPrevented || event.pointerType !== 'mouse' || !openedByHover.current) return;

        if (!panelRef.current?.contains(document.activeElement)) {
          event.currentTarget.open = false;
        }
        openedByHover.current = false;
      }}
      onBlur={(event) => {
        onBlur?.(event);
        if (!event.defaultPrevented && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        const dropdown = event.currentTarget;
        if (event.key === 'Escape' && dropdown.open && !event.defaultPrevented) {
          event.preventDefault();
          dropdown.open = false;
          dropdown.querySelector('summary')?.focus();
        }
      }}
    >
      <summary
        className={triggerClasses}
        onClick={(event) => {
          if (event.detail > 0 && openedByHover.current && dropdownRef.current?.open) {
            event.preventDefault();
          }
          openedByHover.current = false;
        }}
      >
        {label}
        <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={direction === 'up' ? 'm2 11 6-6 6 6' : 'm2 5 6 6 6-6'} />
        </svg>
      </summary>
      <div ref={panelRef} className={panelClasses}>
        <div className={styles.panelContent}>{children}</div>
      </div>
    </details>
  );
}
