import { Link } from 'react-router-dom'

function Profile({ user, onLogout }) {
  return (
    <div className="info-page">
      <header className="info-header">
        <div>
          <p className="nav-tag">Profile</p>
          <h2>Account Overview</h2>
        </div>
        <nav>
          <Link to="/">Dashboard</Link>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </nav>
      </header>

      <main className="info-content profile-content">
        <section className="info-card profile-summary">
          <div>
            <p className="eyebrow">Signed in as</p>
            <h1>{user?.email || 'User'}</h1>
          </div>
          <span className="profile-status">Verified</span>
        </section>

        <section className="info-grid profile-grid">
          <article className="info-card">
            <h3>Personal Details</h3>
            <ul className="support-list">
              <li><strong>Name:</strong> Emergency Coordinator</li>
              <li><strong>Role:</strong> Administrator</li>
              <li><strong>Region:</strong> Metro District</li>
            </ul>
          </article>
          <article className="info-card">
            <h3>Notification Preferences</h3>
            <ul className="support-list">
              <li>SMS alerts enabled</li>
              <li>Email updates enabled</li>
              <li>Push notifications enabled</li>
            </ul>
          </article>
        </section>
      </main>
    </div>
  )
}

export default Profile
