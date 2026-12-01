import { useState } from 'react'
import './App.css'
import CreateTournament from './pages/CreateTournament'
import Dashboard from './pages/Dashboard'
import Teams from './pages/Teams'
import Fixtures from './pages/Fixtures'

function App() {
  const [page, setPage] = useState('Home')
  const [tournament, setTournament] = useState(null)
  const [teams, setTeams] = useState([])

function handleCreateTournament(data) {
  setTournament(data)
  setPage('Dashboard')
}

  const pages = [
    'Home',
    'Dashboard',
    'Teams',
    'Fixtures',
    'Reschedule',
    'Results',
    'League Table',
    'Shop'
  ]

  return (
    <div className="app">
      <header className="navbar">
        <h2 className="logo">Match<span>Base</span></h2>

        <nav>
          {pages.map((item) => (
            <button
              key={item}
              className={page === item ? 'active' : ''}
              onClick={() => setPage(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      <main className="main-content">
        {page === 'Home' ? (
          <>
            <section className="hero">
              <div className="hero-content">
                <p className="eyebrow">
                  GRASSROOTS FOOTBALL MANAGEMENT
                </p>

                <h1>Plan. Play. Manage.</h1>

                <p className="hero-description">
                  A simple platform for creating local football
                  tournaments, managing teams and organising
                  match day schedules.
                </p>

                <div className="hero-buttons">
                  <button
                    className="primary-button"
                    onClick={() => setPage('Create Tournament')}
                  >
                    Create Tournament
                  </button>

                  <button
                    className="secondary-button"
                    onClick={() => setPage('Dashboard')}
                  >
                    View Tournaments
                  </button>
                </div>
              </div>

              <div className="hero-image">
                Tournament Image
              </div>
            </section>

            <section className="features">
              <article className="feature-card">
                <span>01</span>
                <h3>Create a tournament</h3>
                <p>
                  Enter the event details and choose a
                  competition format.
                </p>
              </article>

              <article className="feature-card">
                <span>02</span>
                <h3>Register teams</h3>
                <p>
                  Add participating teams and review the
                  final team list.
                </p>
              </article>

              <article className="feature-card">
                <span>03</span>
                <h3>Generate fixtures</h3>
                <p>
                  Create a schedule with pitches and
                  rest times considered.
                </p>
              </article>
            </section>
          </>
   ) : page === 'Create Tournament' ? (
  <CreateTournament onCreate={handleCreateTournament} />
) : page === 'Dashboard' ? (
  <Dashboard tournament={tournament} setPage={setPage} />
) : page === 'Teams' ? (
  <Teams teams={teams} setTeams={setTeams} setPage={setPage} />
) : page === 'Fixtures' ? (
  <Fixtures teams={teams} tournament={tournament} />
) : (
  <section className="page-content">
            <h1>{page}</h1>
            <p>This page is currently under development.</p>
          </section>
        )}
      </main>

      <footer>
        MatchBase | Grassroots Football Management
      </footer>
    </div>
  )
}

export default App