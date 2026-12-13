import type { Story } from '../types'

type NewsCardProps = {
  story: Story
}

function NewsCard({ story }: NewsCardProps) {
  return (
    <article className="news-card h-100">
      <img className="news-image" src={story.image} alt={story.imageAlt} />
      <div className="news-content">
        <span className="news-tag">{story.tag}</span>
        <h2>{story.title}</h2>
        <p>{story.description}</p>
      </div>
    </article>
  )
}

export default NewsCard
