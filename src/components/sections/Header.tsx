/*
Attributes:

- logo or name links home
- navigation labels and destinations
- active-page indication
- mobile menu layout and opening/closing behavior
- keyboard controls and focus handling
- sticky positioning optional

Format of navigation array:
- id: string (stable)
- label: string
- href: link destination
- links: dropdown destinations

Logo details:
- image and alt text, or a text name
- home link destination

Placement props:
- brand: portfolio name or logo
- homeHref: brand destination
- links: navigation array
- activeHref: current page or section
- overlay: places the header over the hero background
- socials: social links

*/

import {
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import DropDown from '../elements/DropDown';
import styles from './Header.module.css';

// Navigation data
type HeaderNavLink = {
  id: string;
  label: string;
  href: string;
  target?: ComponentPropsWithoutRef<'a'>['target'];
};

type HeaderNavGroup = {
  id: string;
  label: string;
  links: readonly HeaderNavLink[];
};

export type HeaderNavItem = HeaderNavLink | HeaderNavGroup;

// Header props
export type HeaderProps = ComponentPropsWithoutRef<'header'> & {
  brand?: ReactNode;
  homeHref?: string;
  links?: readonly HeaderNavItem[];
  activeHref?: string;
  overlay?: boolean;
  socials?: ReactNode;
};

// Header component
export default function Header({
  brand = 'Liam’s Digital Portfolio',
  homeHref = '#home',
  links = [],
  activeHref,
  overlay = false,
  socials,
  children,
  className,
  onKeyDown,
  ...headerProps
}: HeaderProps = {}) {
  // Menu state
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);

  // Header classes
  const headerClasses = [styles.header, overlay && styles.overlay, className]
    .filter(Boolean)
    .join(' ');

  // Navigation link
  function renderLink(link: HeaderNavLink) {
    return (
      <a
        className={styles.navLink}
        href={link.href}
        target={link.target}
        rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
        aria-current={link.href === activeHref ? 'page' : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {link.label}
      </a>
    );
  }

  return (
    <header
      {...headerProps}
      className={headerClasses}
      data-open={menuOpen}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === 'Escape' && menuOpen && !event.defaultPrevented) {
          event.preventDefault();
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={styles.bar}>
        {/* Portfolio brand */}
        <a
          className={styles.brand}
          href={homeHref}
          onClick={() => setMenuOpen(false)}
        >
          {brand}
        </a>

        {/* Mobile toggle */}
        <button
          ref={menuButton}
          type="button"
          className={styles.menuToggle}
          aria-label={
            menuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-controls={menuId}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.menuIcon} aria-hidden="true" />
        </button>

        {/* Main navigation */}
        <nav
          id={menuId}
          className={styles.navigation}
          aria-label="Main navigation"
        >
          <ul className={styles.links} role="list">
            {links.map((item) => (
              <li key={item.id}>
                {'links' in item ? (
                  <DropDown
                    name={menuId}
                    label={item.label}
                    className={styles.navGroup}
                    triggerClassName={styles.navLink}
                    panelClassName={styles.groupPanel}
                    data-active={
                      item.links.some((link) => link.href === activeHref) ||
                      undefined
                    }
                  >
                    <ul
                      className={styles.groupMenu}
                      role="list"
                      aria-label={item.label}
                    >
                      {item.links.map((link) => (
                        <li key={link.id}>{renderLink(link)}</li>
                      ))}
                    </ul>
                  </DropDown>
                ) : (
                  renderLink(item)
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Social links */}
        {socials != null && (
          <nav className={styles.socials} aria-label="Social links">
            {socials}
          </nav>
        )}
      </div>

      {/* Header content */}
      {children}
    </header>
  );
}
