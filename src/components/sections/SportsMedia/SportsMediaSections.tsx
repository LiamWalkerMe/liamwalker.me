import Button from '../../elements/Button';
import Section from '../../Section';
import Hero, { type HeroAction } from '../Hero';
import SportsChart from './SportsChart';
import SportsMediaHeader from './SportsMediaHeader';
import {
  mensSentiment,
  mensThemes,
  projectDataUrl,
  womensSentiment,
  womensThemes,
  type SportsAuthor,
} from './sportsMediaData';
import styles from './SportsMedia.module.css';

const heroActions: HeroAction[] = [
  {
    id: 'authors',
    label: 'See Authors',
    href: '#authors',
    buttonColor: '#111a2d',
  },
  {
    id: 'posts',
    label: 'Recent Posts',
    href: '#recent-posts',
    buttonColor: '#111a2d',
    variant: 'outlined',
  },
];

type SportsMediaProps = {
  authors: readonly SportsAuthor[];
};

function Authors({ authors }: SportsMediaProps) {
  return (
    <Section
      aria-labelledby="authors"
      className={styles.authors}
      reveal="title"
    >
      <h2 id="authors" className={styles.sectionTitle}>
        Authors
      </h2>
      <div className={styles.authorList}>
        {authors.map((author, index) => (
          <section key={author.id} aria-labelledby={author.id}>
            <div className={styles.profile}>
              <div>
                <h3 id={author.id} className={styles.authorName}>
                  {author.name}
                </h3>
                <p className={styles.role}>{author.role}</p>
              </div>
              <img
                className={styles.portrait}
                src={author.image}
                width={100}
                height={100}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            {author.bio && <p className={styles.bio}>{author.bio}</p>}
            {author.posts.length > 0 && (
              <div className={styles.posts}>
                <h4
                  id={index === 0 ? 'recent-posts' : undefined}
                  className={styles.postsTitle}
                >
                  Recent Posts
                </h4>
                <div className={styles.postList}>
                  {author.posts.map((post) => (
                    <article id={post.id} className={styles.post} key={post.id}>
                      <p className={styles.category}>{post.category}</p>
                      <h5 className={styles.postTitle}>{post.title}</h5>
                      <p className={styles.summary}>{post.description}</p>
                      {post.href && (
                        <Button
                          href={post.href}
                          buttonColor="#111a2d"
                          aria-label={`Read ${post.title}`}
                        >
                          Read Now
                        </Button>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        ))}
      </div>
    </Section>
  );
}

function ProjectData() {
  return (
    <Section aria-labelledby="data" className={styles.data} reveal="title">
      <h2 id="data" className={styles.sectionTitle}>
        Project Data
      </h2>

      <section aria-labelledby="sentiment" className={styles.chartGroup}>
        <h3 id="sentiment" className={styles.chartGroupTitle}>
          Sentiment
        </h3>
        <div className={styles.charts}>
          <SportsChart title="Men’s Count of Sentiment" data={mensSentiment} />
          <SportsChart
            title="Women’s Count of Sentiment"
            data={womensSentiment}
          />
        </div>
        <div className={styles.findings}>
          <p>
            <strong>Sexualization</strong> showed the largest relative
            difference in sentiment. We categorized 37 comments on women’s
            videos (3.7%) and one on men’s videos (0.1%) as sexualized. Comments
            ranged from expressions of attraction to explicit remarks, which
            were generally in other languages.
          </p>
          <p>
            <strong>Negativity</strong> was much less common in comments on
            women’s videos than on men’s videos.
          </p>
        </div>
      </section>

      <section aria-labelledby="theme" className={styles.chartGroup}>
        <h3 id="theme" className={styles.chartGroupTitle}>
          Theme
        </h3>
        <div className={styles.charts}>
          <SportsChart title="Women’s Count of Theme" data={womensThemes} />
          <SportsChart title="Men’s Count of Theme" data={mensThemes} />
        </div>
        <div className={styles.findings}>
          <p>
            <strong>Appearance or body</strong> accounted for 7.8% of comments
            on women’s videos and 0.8% of comments on men’s videos.
          </p>
        </div>
      </section>

      <p className={styles.dataLink}>
        <a href={projectDataUrl} target="_blank" rel="noopener noreferrer">
          Link to Data
        </a>
      </p>
    </Section>
  );
}

export default function SportsMediaSections({ authors }: SportsMediaProps) {
  return (
    <div className={styles.page}>
      <SportsMediaHeader />

      <Hero
        id="sports-media"
        className={styles.hero}
        title="Sports and Media"
        description="Sports and Media Final Project"
        titleGradient={false}
        fontColor="#111a2d"
        actions={heroActions}
      />

      <Authors authors={authors} />
      <ProjectData />
    </div>
  );
}
