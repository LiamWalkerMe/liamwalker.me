/*
Attributes:

- navigation link groups
- social and contact links
- copyright name and year
- mobile column layout
- back-to-top link optional

Format of link groups:
- id: string (stable)
- title: string
- links: array of { id, label, href }

Format of social/contact links:
- id: string (stable)
- label: string
- href: string

Placement props:
- brand, homeHref: portfolio name and home link
- brandColor: portfolio name color
- archivedPages: entries with an id, label, and optional href and target
- socials: social links

*/

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import DropDown from '../elements/DropDown';
import styles from './Footer.module.css';

// Archive entry
export type ArchivedPage = {
  id: string;
  label: string;
  href?: string;
  target?: ComponentPropsWithoutRef<'a'>['target'];
};

// Archive arrow
const newTabArrow = (
  <svg
    className={styles.archiveArrow}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m4 12 8-8M6 4h6v6" />
  </svg>
);

// Footer props
export type FooterProps = ComponentPropsWithoutRef<'footer'> & {
  brand?: ReactNode;
  brandColor?: CSSProperties['color'];
  homeHref?: string;
  archivedPages?: readonly ArchivedPage[];
  socials?: ReactNode;
};

// Footer component
export default function Footer({
  brand = 'Liam’s Digital Portfolio',
  brandColor,
  homeHref = '#home',
  archivedPages = [],
  socials,
  children,
  className,
  ...footerProps
}: FooterProps = {}) {
  // Footer classes
  const footerClasses = [styles.footer, className].filter(Boolean).join(' ');

  return (
    <footer {...footerProps} className={footerClasses}>
      <div className={styles.content}>
        <div className={styles.brandGroup}>
          {/* Portfolio brand */}
          <a
            className={styles.brand}
            href={homeHref}
            style={{ color: brandColor }}
          >
            {brand}
          </a>

          {/* Archive disclosure */}
          {archivedPages.length > 0 && (
            <DropDown
              label="Archived Pages"
              direction="up"
              className={styles.archive}
              triggerClassName={styles.archiveToggle}
            >
              <ul
                className={styles.archiveMenu}
                role="list"
                aria-label="Archived pages"
              >
                {archivedPages.map(({ id, label, href, target }) => {
                  const opensInNewTab = target === '_blank';

                  return (
                    <li key={id}>
                      {href ? (
                        <a
                          className={styles.archiveEntry}
                          href={href}
                          target={target}
                          rel={
                            opensInNewTab ? 'noopener noreferrer' : undefined
                          }
                          aria-label={
                            opensInNewTab
                              ? `${label} (opens in a new tab)`
                              : undefined
                          }
                        >
                          {label}
                          {opensInNewTab && newTabArrow}
                        </a>
                      ) : (
                        <span className={styles.archiveEntry}>{label}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </DropDown>
          )}
        </div>

        {/* Social links */}
        {socials != null && (
          <nav className={styles.socials} aria-label="Social links">
            {socials}
          </nav>
        )}
      </div>

      {/* Footer content */}
      {children}
    </footer>
  );
}
