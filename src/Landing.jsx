import { Link } from 'react-router-dom'

function Landing() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div>
          <p className="nav-tag">Emergency Coordination</p>
          <h2>eRescue Network</h2>
        </div>
        <nav>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <div>
            <span className="eyebrow">Community First Response</span>
            <h1>Fast help. Better coordination.</h1>
            <p>
              Support communities during emergencies with real-time incident updates,
              volunteer coordination, and safe family check-ins.
            </p>
            <div className="hero-actions">
              <Link className="primary-btn" to="/register">Get Started</Link>
              <Link className="secondary-btn" to="/login">Sign In</Link>
            </div>
          </div>
          <div className="landing-card">
            <h3>Why eRescue?</h3>
            <ul>
              <li>Instant incident reporting</li>
              <li>Live alerts for responders</li>
              <li>Resident safety tracking</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Landing
