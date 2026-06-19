import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="info-page">
      <header className="info-header">
        <div>
          <p className="nav-tag">About</p>
          <h2>eRescue Network</h2>
        </div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>

      <main className="info-content">
        <section className="info-card wide">
          <p className="eyebrow">Our mission</p>
          <h1>Connecting communities during emergencies.</h1>
          <p>
            eRescue helps families, barangays, responders, and local authorities collaborate faster
            when every second matters.
          </p>
        </section>

        <section className="info-grid">
          <article className="info-card">
            <h3>What we do</h3>
            <p>Coordinate live incident updates, alert volunteers, and support evacuation tracking.</p>
          </article>
          <article className="info-card">
            <h3>Who it serves</h3>
            <p>Residents, responders, and local government units working together on one platform.</p>
          </article>
          <article className="info-card">
            <h3>Why it matters</h3>
            <p>Better visibility means faster action, safer families, and smarter resource use.</p>
          </article>
        </section>
      </main>
    </div>
  )
}

export default About
