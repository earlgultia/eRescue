import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'
import { supabase } from './supabaseClient'

const initialReports = [
  {
    id: 1,
    title: 'Flooding near Poblacion',
    place: 'Poblacion',
    status: 'Responding',
    time: '4 mins ago',
    type: 'Flood',
  },
  {
    id: 2,
    title: 'Medical emergency reported',
    place: 'Barangay 2',
    status: 'Priority',
    time: '12 mins ago',
    type: 'Medical',
  },
  {
    id: 3,
    title: 'Road closure on highway',
    place: 'San Roque',
    status: 'Monitoring',
    time: '22 mins ago',
    type: 'Road',
  },
]

const initialAlerts = [
  { type: 'Flood Warning', area: 'Zone 3', priority: 'High' },
  { type: 'Typhoon Advisory', area: 'Municipality', priority: 'Medium' },
  { type: 'Evacuation Order', area: 'Barangay 5', priority: 'Critical' },
]

const volunteerTeams = [
  { name: 'Medical Team A', count: '8 responders' },
  { name: 'Rescue Team B', count: '5 responders' },
  { name: 'Logistics Unit', count: '7 responders' },
]

const familyStatus = [
  { name: 'Maria Santos', status: 'Safe', note: 'At evacuation center' },
  { name: 'Juan Santos', status: 'Need Assistance', note: 'Needs medicine' },
  { name: 'Ana Cruz', status: 'Emergency', note: 'Priority response' },
]

const modules = [
  'Emergency Incident Reporting',
  'Live Incident Map',
  'SOS Panic Button',
  'Family Safety Check-In',
  'Missing Person Registry',
  'Evacuation Center Management',
  'Relief Distribution Tracking',
  'Emergency Alerts',
  'Volunteer Management',
  'Resource Management',
]

function App({ user, onLogout }) {
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('erescue-reports')
    return saved ? JSON.parse(saved) : initialReports
  })
  const [activeTab, setActiveTab] = useState('dashboard')
  const [activeFilter, setActiveFilter] = useState('All')
  const [syncMessage, setSyncMessage] = useState('Live demo data ready')
  const [form, setForm] = useState({
    title: '',
    type: 'Fire',
    place: '',
    reporter: '',
    details: '',
  })

  useEffect(() => {
    const loadReports = async () => {
      if (!supabase) {
        setSyncMessage('Using local demo data')
        return
      }

      try {
        const { data, error } = await supabase
          .from('incidents')
          .select('type, description, location, status, date_reported')
          .order('date_reported', { ascending: false })
          .limit(6)

        if (!error && Array.isArray(data) && data.length > 0) {
          const formatted = data.map((item, index) => ({
            id: item.id ?? index + 1,
            title: item.description?.slice(0, 40) ?? 'Incident report',
            place: item.location ?? 'Unknown',
            status: item.status ?? 'New',
            time: item.date_reported
              ? new Date(item.date_reported).toLocaleString()
              : 'Recently',
            type: item.type ?? 'Other',
          }))

          setReports(formatted)
          setSyncMessage('Connected to Supabase')
          return
        }
      } catch {
        setSyncMessage('Using local demo data')
      }

      setSyncMessage('Using local demo data')
    }

    loadReports()
  }, [])

  useEffect(() => {
    localStorage.setItem('erescue-reports', JSON.stringify(reports))
  }, [reports])

  const metrics = useMemo(() => {
    const active = reports.filter((report) => report.status !== 'Resolved').length
    const priority = reports.filter((report) => report.status === 'Priority').length

    return [
      { label: 'Total Incidents', value: String(reports.length + 242), change: '+12.4%' },
      { label: 'Active Emergencies', value: String(active), change: `${priority} priority` },
      { label: 'Safe Residents', value: '5,120', change: '+318 today' },
      { label: 'Evacuation Occupancy', value: '68%', change: '180 available' },
    ]
  }, [reports])

  const filteredReports = useMemo(() => {
    if (activeFilter === 'All') {
      return reports
    }

    return reports.filter((report) => report.type === activeFilter)
  }, [activeFilter, reports])

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.title || !form.place || !form.reporter) {
      return
    }

    const payload = {
      incident_id: Date.now(),
      type: form.type.toLowerCase(),
      description: `${form.title} — ${form.details || 'No additional details provided'} (Reporter: ${form.reporter})`,
      location: form.place,
      status: 'pending',
      reporter_name: form.reporter,
      reporter_contact: form.reporter,
      date_reported: new Date().toISOString(),
    }

    if (supabase) {
      try {
        const { error } = await supabase.from('incidents').insert([payload])

        if (!error) {
          setSyncMessage('Report saved to Supabase')
        } else {
          setSyncMessage('Saved locally; Supabase insert failed')
        }
      } catch {
        setSyncMessage('Saved locally; Supabase insert failed')
      }
    } else {
      setSyncMessage('Saved locally; Supabase is not configured')
    }

    const newReport = {
      id: Date.now(),
      title: form.title,
      place: form.place,
      status: 'New',
      time: 'Just now',
      type: form.type,
    }

    setReports((current) => [newReport, ...current])
    setForm({
      title: '',
      type: 'Fire',
      place: '',
      reporter: '',
      details: '',
    })
    setActiveTab('dashboard')
  }

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div>
          <p className="nav-tag">Emergency Coordination</p>
          <h2>eRescue Network</h2>
        </div>
        <nav>
          <button className={activeTab === 'dashboard' ? 'nav-link active' : 'nav-link'} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
          <button className={activeTab === 'reports' ? 'nav-link active' : 'nav-link'} onClick={() => setActiveTab('reports')}>Reports</button>
          <button className={activeTab === 'alerts' ? 'nav-link active' : 'nav-link'} onClick={() => setActiveTab('alerts')}>Alerts</button>
          <button className={activeTab === 'resources' ? 'nav-link active' : 'nav-link'} onClick={() => setActiveTab('resources')}>Resources</button>
        </nav>
        <div className="nav-actions">
          <span className="user-pill">{user?.email || 'User'}</span>
          <Link to="/profile" className="nav-link profile-nav-link">Profile</Link>
          <Link to="/help" className="nav-link profile-nav-link">Help</Link>
          <button className="nav-button" onClick={() => setActiveTab('reports')}>+ New Report</button>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div>
            <span className="eyebrow">Community Emergency Response & Coordination</span>
            <h1>One report can save lives.</h1>
            <p>
              Citizens, responders, barangays, and LGUs can coordinate emergencies in real time
              through one centralized platform.
            </p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => setActiveTab('reports')}>Submit Emergency Report</button>
              <button className="secondary-btn" onClick={() => setActiveTab('dashboard')}>View Live Map</button>
            </div>
          </div>
          <div className="hero-panel">
            <div className="status-pill">Operational Today</div>
            <h3>Live Response Center</h3>
            <div className="hero-stat-row">
              <div>
                <strong>24</strong>
                <span>Rescuers online</span>
              </div>
              <div>
                <strong>12</strong>
                <span>Vehicles ready</span>
              </div>
            </div>
            <p className="system-status">System status: {syncMessage}</p>
          </div>
        </section>

        <section className="metrics-grid" id="dashboard">
          {metrics.map((item) => (
            <article key={item.label} className="metric-card">
              <p>{item.label}</p>
              <h3>{item.value}</h3>
              <span>{item.change}</span>
            </article>
          ))}
        </section>

        <section className="content-grid">
          <article className="map-panel">
            <div className="panel-header">
              <div>
                <p className="panel-label">Live Incident Map</p>
                <h3>Emergency Coverage</h3>
              </div>
              <button>Filter</button>
            </div>
            <div className="map-placeholder">
              <span className="map-pin red">●</span>
              <span className="map-pin orange">●</span>
              <span className="map-pin blue">●</span>
              <span className="map-pin green">●</span>
            </div>
          </article>

          <article className="incident-panel">
            <div className="panel-header">
              <div>
                <p className="panel-label">Latest Reports</p>
                <h3>Active Incidents</h3>
              </div>
              <a href="#">See all</a>
            </div>
            <div className="filter-row">
              {['All', 'Flood', 'Medical', 'Fire', 'Road'].map((filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? 'filter-pill active' : 'filter-pill'}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="incident-list">
              {filteredReports.map((incident) => (
                <div key={incident.id} className="incident-item">
                  <div>
                    <h4>{incident.title}</h4>
                    <p>{incident.place}</p>
                  </div>
                  <div>
                    <span>{incident.status}</span>
                    <small>{incident.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="tools-grid">
          <article className="tools-card">
            <div className="panel-header">
              <div>
                <p className="panel-label">Emergency Tools</p>
                <h3>SOS & Response</h3>
              </div>
            </div>
            <button className="sos-btn">SOS Panic Button</button>
            <div className="tool-stats">
              <div><strong>7</strong><span>Responders nearby</span></div>
              <div><strong>3</strong><span>Ambulances en route</span></div>
            </div>
          </article>

          <article className="tools-card">
            <div className="panel-header">
              <div>
                <p className="panel-label">Family Safety</p>
                <h3>Check-in Status</h3>
              </div>
            </div>
            <div className="family-list">
              {familyStatus.map((person) => (
                <div key={person.name} className="family-item">
                  <div>
                    <h4>{person.name}</h4>
                    <p>{person.note}</p>
                  </div>
                  <span className={`status-${person.status.replace(/\s+/g, '-').toLowerCase()}`}>{person.status}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="tools-card">
            <div className="panel-header">
              <div>
                <p className="panel-label">Volunteer Teams</p>
                <h3>Available Personnel</h3>
              </div>
            </div>
            <div className="volunteer-list">
              {volunteerTeams.map((team) => (
                <div key={team.name} className="volunteer-item">
                  <div>
                    <h4>{team.name}</h4>
                    <p>{team.count}</p>
                  </div>
                  <button>Assign</button>
                </div>
              ))}
            </div>
          </article>
        </section>

        {activeTab === 'reports' && (
          <section className="report-section">
            <div className="section-title">
              <p className="panel-label">Incident Reporting</p>
              <h3>Submit a new emergency report</h3>
            </div>
            <form className="report-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Incident Title
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Power outage in barangay" />
                </label>
                <label>
                  Incident Type
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    <option>Fire</option>
                    <option>Flood</option>
                    <option>Medical</option>
                    <option>Road</option>
                    <option>Earthquake</option>
                  </select>
                </label>
                <label>
                  Location
                  <input value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} placeholder="Barangay or exact area" />
                </label>
                <label>
                  Reporter Name
                  <input value={form.reporter} onChange={(e) => setForm({ ...form, reporter: e.target.value })} placeholder="Your full name" />
                </label>
              </div>
              <label>
                Details
                <textarea value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} rows="4" placeholder="Describe what is happening..." />
              </label>
              <button className="primary-btn" type="submit">Submit Report</button>
            </form>
          </section>
        )}

        <section className="modules-section" id="modules">
          <div className="section-title">
            <p className="panel-label">Core System Modules</p>
            <h3>What the platform covers</h3>
          </div>
          <div className="modules-grid">
            {modules.map((module) => (
              <article key={module} className="module-card">
                <span>◆</span>
                <h4>{module}</h4>
              </article>
            ))}
          </div>
        </section>

        <section className="operations-grid">
          <article className="operations-card" id="alerts">
            <div className="panel-header">
              <div>
                <p className="panel-label">Emergency Alerts</p>
                <h3>Public Notifications</h3>
              </div>
            </div>
            <div className="alerts-list">
              {initialAlerts.map((alert) => (
                <div key={alert.type} className="alert-item">
                  <div>
                    <h4>{alert.type}</h4>
                    <p>{alert.area}</p>
                  </div>
                  <span>{alert.priority}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="operations-card" id="resources">
            <div className="panel-header">
              <div>
                <p className="panel-label">Resources</p>
                <h3>Available Teams</h3>
              </div>
            </div>
            <ul className="resource-list">
              <li><strong>Ambulances</strong><span>6 ready</span></li>
              <li><strong>Rescue Boats</strong><span>2 deployed</span></li>
              <li><strong>Medical Supplies</strong><span>85% stocked</span></li>
              <li><strong>Volunteers</strong><span>38 active</span></li>
            </ul>
          </article>
        </section>
      </main>

      <footer className="footer">
        <p>eRescue Network • Built for faster emergency coordination</p>
      </footer>
    </div>
  )
}

export default App
