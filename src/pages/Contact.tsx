import PageHeader from '../components/PageHeader'
import ContactForm from '../components/ContactForm'
import soccerBallPhoto from '../assets/football.webp'

function Contact() {
  return (
    <main className="container content-page">
      <PageHeader label="GET IN TOUCH" title="Contact Us" subtitle="Share your favorite soccer player or what you love about the game." />
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="white-panel"><ContactForm /></div>
        </div>
        <div className="col-lg-5">
          <div className="contact-aside">
            <img src={soccerBallPhoto} className="contact-ball-photo" alt="World Cup soccer ball" />
            <h2>What's your soccer dream?</h2>
            <p>I created this website because soccer was an important part of my childhood. This page is a demonstration form for my React class project.</p>
            <span className="contact-pill">⚡ Keep chasing your goals</span>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact
