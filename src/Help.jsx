import { Link } from 'react-router-dom'

const faqs = [
  {
    question: 'How do I submit an emergency report?',
    answer: 'Use the report form from the dashboard and include your location, incident type, and details.',
  },
  {
    question: 'Can I track family safety updates?',
    answer: 'Yes, the dashboard includes a family check-in section for resident safety monitoring.',
  },
  {
    question: 'How do I contact support?',
    answer: 'Reach out through the emergency coordination center listed in the contact section below.',
  },
]

function Help() {
  return (
    <div className="info-page">
      <header className="info-header">
        <div>
          <p className="nav-tag">Help</p>
          <h2>Support Center</h2>
        </div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main className="info-content">
        <section className="info-card wide">
          <p className="eyebrow">Need assistance?</p>
          <h1>We’re here to help.</h1>
          <p>Find answers to common questions and guidance for using the emergency response tools.</p>
        </section>

        <section className="info-grid help-grid">
          <article className="info-card">
            <h3>FAQs</h3>
            <div className="faq-list">
              {faqs.map((item) => (
                <div key={item.question} className="faq-item">
                  <h4>{item.question}</h4>
                  <p>{item.answer}</p>
                </div>
              ))}
            </div>
          </article>
          <article className="info-card">
            <h3>Emergency Support</h3>
            <ul className="support-list">
              <li><strong>Hotline:</strong> 911 / 123-4567</li>
              <li><strong>Operations Center:</strong> 24/7 monitoring</li>
              <li><strong>Email:</strong> support@erescue.ph</li>
            </ul>
          </article>
        </section>
      </main>
    </div>
  )
}

export default Help
