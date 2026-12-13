import PageHeader from '../components/PageHeader'
import NewsCard from '../components/NewsCard'
import { stories } from '../data/stories'
import messiPhoto from '../assets/messi.webp'

function News() {
  return (
    <main className="container content-page">
      <PageHeader label="THE BEAUTIFUL GAME" title="Soccer Stories" subtitle="A few topics that remind me why I wanted to play soccer as a kid." />
      <div className="row g-4 mb-4">
        {stories.map(story => (
          <div key={story.id} className="col-md-4"><NewsCard story={story} /></div>
        ))}
      </div>
      <section className="spotlight">
        <img className="spotlight-image" src={messiPhoto} alt="Lionel Messi in an Argentina soccer jersey" />
        <div>
          <p className="eyebrow">PLAYER SPOTLIGHT</p>
          <h2>Lionel Messi</h2>
          <p>Messi is one of the players who inspires me the most. I admire his ball control, quick decisions, and ability to create chances for his teammates.</p>
          <p className="spotlight-note mb-0">This page contains personal soccer topics, not live news.</p>
        </div>
      </section>
    </main>
  )
}

export default News
