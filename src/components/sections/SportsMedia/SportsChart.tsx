import { useState } from 'react';
import styles from './SportsChart.module.css';

export type ChartDatum = {
  label: string;
  value: number;
  color: string;
};

type SportsChartProps = {
  title: string;
  data: readonly ChartDatum[];
};

const center = 100;
const radius = 96;

function pointAt(turn: number) {
  const angle = turn * 2 * Math.PI;
  return [
    center + radius * Math.sin(angle),
    center - radius * Math.cos(angle),
  ].join(' ');
}

function slicePath(start: number, end: number) {
  const largeArc = end - start > 0.5 ? 1 : 0;
  return `M ${center} ${center} L ${pointAt(start)} A ${radius} ${radius} 0 ${largeArc} 1 ${pointAt(end)} Z`;
}

export default function SportsChart({ title, data }: SportsChartProps) {
  const [hoveredLabel, setHoveredLabel] = useState<string>();
  const [focusedLabel, setFocusedLabel] = useState<string>();
  const [selectedLabel, setSelectedLabel] = useState<string>();

  const activeLabel = hoveredLabel ?? focusedLabel ?? selectedLabel;
  const activeDatum = data.find(({ label }) => label === activeLabel);
  const slices = data.filter(
    ({ value }) => Number.isFinite(value) && value > 0
  );
  const total = slices.reduce((sum, { value }) => sum + value, 0);
  let turn = 0;

  function toggleSelection(label: string) {
    setSelectedLabel((selected) => (selected === label ? undefined : label));
  }

  return (
    <figure className={styles.chart}>
      <figcaption className={styles.title}>{title}</figcaption>

      <div className={styles.plot}>
        <svg
          className={styles.pie}
          viewBox="0 0 200 200"
          aria-hidden="true"
          focusable="false"
        >
          {slices.map(({ label, value, color }) => {
            // Keep the recorded percentages when their total differs from 100.
            const start = turn;
            turn += value / total;

            return (
              <g
                key={label}
                className={styles.slice}
                data-muted={
                  activeDatum && activeLabel !== label ? true : undefined
                }
                fill={color}
                onPointerEnter={() => setHoveredLabel(label)}
                onPointerLeave={() => setHoveredLabel(undefined)}
                onClick={() => toggleSelection(label)}
              >
                {slices.length === 1 ? (
                  <circle cx={center} cy={center} r={radius} />
                ) : (
                  <path d={slicePath(start, turn)} />
                )}
              </g>
            );
          })}
        </svg>

        {activeDatum && (
          <div className={styles.tooltip} aria-hidden="true">
            <span>{activeDatum.label}</span>
            <strong>{activeDatum.value}%</strong>
          </div>
        )}
      </div>

      <ul className={styles.legend} aria-label={`${title} percentages`}>
        {data.map(({ label, value, color }) => (
          <li className={styles.legendItem} key={label}>
            <button
              type="button"
              className={styles.legendButton}
              aria-pressed={selectedLabel === label}
              data-active={activeLabel === label ? true : undefined}
              onPointerEnter={() => setHoveredLabel(label)}
              onPointerLeave={() => setHoveredLabel(undefined)}
              onFocus={() => setFocusedLabel(label)}
              onBlur={() => setFocusedLabel(undefined)}
              onClick={() => toggleSelection(label)}
            >
              <span
                className={styles.swatch}
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              <span className={styles.label}>{label}</span>
              <strong className={styles.value}>{value}%</strong>
            </button>
          </li>
        ))}
      </ul>
    </figure>
  );
}
