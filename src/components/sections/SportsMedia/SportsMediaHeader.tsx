import styles from './SportsMedia.module.css';

export default function SportsMediaHeader({
  basePath = '',
}: {
  basePath?: string;
}) {
  return (
    <header id="top" className={styles.header}>
      <a href={basePath || '#sports-media'} className={styles.brand}>
        Sports and Media
      </a>
      <nav aria-label="Sports and Media" className={styles.navigation}>
        <a href={basePath + '#top'}>Home</a>
        <a href={basePath + '#authors'}>Authors</a>
        <a href={basePath + '#data'}>Data</a>
      </nav>
    </header>
  );
}
