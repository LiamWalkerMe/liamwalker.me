import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { sportsMediaArticles, sportsMediaAuthors } from '../data/sportsMediaArticles'
import '../styles/sports-media.css'

const bio = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc eget iaculis nulla, vitae sollicitudin elit. Vestibulum tristique laoreet pellentesque. Duis molestie odio ut nunc commodo, eget convallis metus interdum. Morbi egestas, odio tincidunt porttitor volutpat, urna odio cursus lectus, eu volutpat odio erat sit amet mauris. Duis bibendum facilisis magna a ullamcorper. Duis maximus felis velit, sed tincidunt tellus pretium eget. Aenean rutrum auctor tellus sit amet condimentum. Donec in aliquet eros, eu lacinia eros. Integer sodales, ligula id faucibus varius, lectus dolor ullamcorper lacus, nec eleifend lorem purus dignissim lectus. Integer rhoncus sed velit nec rutrum.'

function RecentPosts({ author }: { author: string }) {
  const articles = sportsMediaArticles.filter((article) => article.author === author)

  return (
    <section className="sm-posts" id={author === sportsMediaAuthors[0].name ? 'recent-posts' : undefined}>
      <h3>{author}’s Recent Posts</h3>
      <div className="sm-card-list">
        {articles.map((article) => (
          <article className="sm-card" key={article.slug}>
            <Link className="sm-category" to={`/sports-media/${article.slug}`}>{article.category}</Link>
            <h4>{article.title}</h4>
            <p>{article.description}</p>
            <Link className="sm-button" to={`/sports-media/${article.slug}`}>Read Now</Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function SportsMedia() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return

    const target = document.getElementById(location.hash.slice(1))
    if (!target) return

    requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [location.hash])

  return (
    <div className="sports-media">
      <header className="sm-hero page-hero-under-header">
        <div className="sm-hero-content">
          <h1>Sports and Media</h1>
          <p>Sports and Media Final Project</p>
          <nav aria-label="Jump to an author">
            {sportsMediaAuthors.map(({ slug, name }) => (
              <a className="sm-button" href={`#${slug}`} key={slug}>{name.split(' ')[0]}</a>
            ))}
          </nav>
        </div>
      </header>
      <section id="authors" className="sm-content" aria-labelledby="authors-title">
        <h2 id="authors-title" className="sm-page-title">Authors</h2>
        {sportsMediaAuthors.map(({ slug, name, imageSrc }) => (
          <section className="sm-author" id={slug} key={slug}>
            <div className="sm-author-heading">
              <img className="sm-avatar" src={imageSrc} alt="" width={80} height={80} loading="lazy" decoding="async" />
              <div>
                <h3>{name}</h3>
                <span>Staff writer</span>
              </div>
            </div>
            <p className="sm-bio">{bio}</p>
            <RecentPosts author={name} />
          </section>
        ))}
      </section>
    </div>
  )
}
