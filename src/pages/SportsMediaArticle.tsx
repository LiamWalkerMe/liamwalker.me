import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { sportsMediaArticles, sportsMediaAuthors } from '../data/sportsMediaArticles'
import '../styles/sports-media.css'
import '../styles/sports-media-article.css'

export default function SportsMediaArticle() {
  const { articleSlug } = useParams()
  const article = sportsMediaArticles.find((item) => item.slug === articleSlug)

  if (!article) {
    return (
      <div className="sports-media sm-article-missing">
        <h1>Article not found</h1>
        <Link to="/sports-media">Back to Sports and Media</Link>
      </div>
    )
  }

  const author = sportsMediaAuthors.find(({ name }) => name === article.author)

  return (
    <article className="sports-media sm-article">
      <Link className="sm-article-back" to="/sports-media#recent-posts">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to posts
      </Link>
      <header className="sm-article-header">
        <Link className="sm-category" to="/sports-media#recent-posts">{article.category}</Link>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
      </header>
      <div className="sm-article-byline">
        <div className="sm-article-author">
          {author ? (
            <img className="sm-avatar" src={author.imageSrc} alt="" width={80} height={80} loading="lazy" decoding="async" />
          ) : (
            <div className="sm-avatar sm-article-avatar" aria-hidden="true">
              {article.author.split(' ').map((part) => part[0]).join('')}
            </div>
          )}
          <div>
            <span>{article.author}</span>
            <small>Staff writer</small>
          </div>
        </div>
        <div className="sm-article-meta">
          <span>{article.date}</span>
          <small>{article.readingTime}</small>
        </div>
      </div>
      <div className="sm-article-body">
        {article.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
    </article>
  )
}
