import Image from '../../elements/Image';
import Section from '../../Section';
import SportsLikesChart from './SportsLikesChart';
import SportsMediaHeader from './SportsMediaHeader';
import type { SportsAuthor, SportsPost } from './sportsMediaData';
import pageStyles from './SportsMedia.module.css';
import styles from './SportsArticle.module.css';

type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'image'; src: string; alt: string }
  | { type: 'chart' };

export type SportsArticleContent = {
  postId: string;
  date: string;
  blocks: readonly ArticleBlock[];
};

type SportsArticleProps = {
  author: SportsAuthor;
  post: SportsPost;
  article: SportsArticleContent;
};

const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

function ArticleBlockView({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p>{block.text}</p>;
    case 'quote':
      return <blockquote>{block.text}</blockquote>;
    case 'image':
      return (
        <figure className={styles.photo}>
          <Image src={block.src} alt={block.alt} fullscreenOnClick />
        </figure>
      );
    case 'chart':
      return <SportsLikesChart />;
  }
}

export default function SportsArticle({
  author,
  post,
  article,
}: SportsArticleProps) {
  return (
    <div className={pageStyles.page}>
      <SportsMediaHeader basePath="/sports-media" />
      <Section
        className={styles.section}
        reveal="title"
        aria-labelledby="article-title"
      >
        <article>
          <header className={styles.intro}>
            <p className={styles.category}>{post.category}</p>
            <h1 id="article-title">{post.title}</h1>
            <p className={styles.description}>{post.description}</p>
          </header>

          <div className={styles.byline}>
            <div className={styles.author}>
              <img
                src={author.image}
                alt=""
                width={64}
                height={64}
                className={styles.portrait}
              />
              <div>
                <div>{author.name}</div>
                <div className={styles.detail}>{author.role}</div>
              </div>
            </div>
            <div className={styles.published}>
              <time dateTime={article.date}>
                {dateFormat.format(new Date(article.date))}
              </time>
              <div className={styles.detail}>1 minute read</div>
            </div>
          </div>

          <div className={styles.body}>
            {article.blocks.map((block, index) => (
              <ArticleBlockView key={index} block={block} />
            ))}
          </div>

          <a className={styles.backLink} href={'/sports-media#' + post.id}>
            Back to Recent Posts
          </a>
        </article>
      </Section>
    </div>
  );
}
