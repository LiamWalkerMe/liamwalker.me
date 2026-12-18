import { useState } from 'react';
import styles from './SportsLikesChart.module.css';

const likes = [
  { label: 'Performance or ability', value: 8 },
  { label: 'Appearance or body', value: 4.1 },
  { label: 'Sexualized', value: 0.9 },
  { label: 'Harassment or body shaming', value: 0 },
];

const ticks = [10, 8, 6, 4, 2, 0];

export default function SportsLikesChart() {
  const [selected, setSelected] = useState<string>();

  return (
    <figure className={styles.chart}>
      <figcaption>Avg likes vs. Comment type</figcaption>
      <div className={styles.grid}>
        <div className={styles.axis} aria-hidden="true">
          {ticks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
        <ul
          className={styles.columns}
          aria-label="Average likes by comment type"
        >
          {likes.map(({ label, value }) => (
            <li key={label}>
              <button
                type="button"
                className={styles.barButton}
                aria-label={`${label}, ${value} average likes`}
                aria-pressed={selected === label}
                onClick={() =>
                  setSelected(selected === label ? undefined : label)
                }
              >
                <span className={styles.plot} aria-hidden="true">
                  <span
                    className={styles.bar}
                    style={{ height: `${value * 10}%` }}
                  />
                  <span
                    className={styles.tooltip}
                    style={{ bottom: `${value * 10}%` }}
                  >
                    {value}
                  </span>
                </span>
                <span>{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
