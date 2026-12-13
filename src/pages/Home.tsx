import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'
import stadiumPhoto from '../assets/stadium.webp'

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">MY CHILDHOOD DREAM</p>
            <h1>I wanted to be a <span>soccer player.</span></h1>
            <p className="hero-description">When I was growing up, soccer was the sport I dreamed about. I loved the excitement of scoring goals, supporting my team, and watching my favorite players compete.</p>
            <Link to="/players" className="btn btn-lime btn-lg">See My Favorite Players <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-art">
            <img className="hero-photo" src={stadiumPhoto} alt="Aerial view of a soccer stadium and its field" />
          </div>
        </div>
      </section>

      <section className="container section-spacing">
        <div className="section-title">
          <p className="eyebrow">WHY I LOVE THE GAME</p>
          <h2>More than just a sport</h2>
          <p>Soccer teaches skills that matter both on and off the field.</p>
        </div>
        <div className="row g-4">
          <div className="col-md-4"><FeatureCard icon="⚽" title="The excitement" description="Every goal, assist, and last-minute comeback makes the game unforgettable." /></div>
          <div className="col-md-4"><FeatureCard icon="🤝" title="Teamwork" description="Players have to communicate, trust each other, and work toward one goal." /></div>
          <div className="col-md-4"><FeatureCard icon="🏆" title="Big dreams" description="I enjoy watching talented players represent their countries on the biggest stage." /></div>
        </div>
      </section>
    </main>
  )
}

export default Home
