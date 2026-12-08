import { useState, useEffect } from 'react'
import './App.css'
import CreateTournament from './pages/CreateTournament'
import Dashboard from './pages/Dashboard'
import Teams from './pages/Teams'
import Fixtures from './pages/Fixtures'
import Gallery from './pages/Gallery'
import Register from './pages/Register'
import Login from './pages/Login'
import Admin from './pages/Admin'

function App() {
  const [page, setPage] = useState('Home')
  const [tournament, setTournament] = useState(null)
  const [teams, setTeams] = useState([])
  const [user, setUser] = useState(null)
const [token, setToken] = useState(null)
const canManage = user && tournament &&
  (user.role === 'admin' || tournament.owner === user.id)

  useEffect(() => {
  fetch('http://localhost:5000/api/tournaments')
    .then(response => response.json())
    .then(data => {
      if (data.length > 0) {
        setTournament(data[data.length - 1])
      }
    })
    .catch(error => console.log(error))
}, [])

useEffect(() => {
  const savedToken = sessionStorage.getItem('matchbaseToken')

  if (savedToken) {
    fetch('http://localhost:5000/api/me', {
      headers: {
        Authorization: `Bearer ${savedToken}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Invalid session')
        }

        return response.json()
      })
      .then(data => {
        setUser(data)
        setToken(savedToken)
      })
      .catch(() => {
        sessionStorage.removeItem('matchbaseToken')
        setUser(null)
        setToken(null)
      })
  }
}, [])
function handleLogin(userData, userToken) {
  setUser(userData)
  setToken(userToken)
  sessionStorage.setItem('matchbaseToken', userToken)
  setPage('Home')
}

function handleLogout() {
  setUser(null)
  setToken(null)
  sessionStorage.removeItem('matchbaseToken')
  setPage('Home')
}

async function handleCreateTournament(data) {
  try {
    const response = await fetch('http://localhost:5000/api/tournaments', {
      method: 'POST',
     headers: {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`
},
      body: JSON.stringify(data)
    })

    if (!response.ok) {
      throw new Error('Failed to save tournament')
    }

    const savedTournament = await response.json()

    setTournament(savedTournament)
    setTeams([])
    setPage('Dashboard')
  } catch (error) {
    alert('Unable to save tournament. Please try again.')
  }
}

 const pages = [
  'Home',
  'Dashboard',
  'Teams',
  'Fixtures',
  'Reschedule',
  'Results',
   'League Table',
  'Shop',
  'Gallery',
  'Admin',
  'Login',
  'Register'
]

  return (
    <div className="app">
      <header className="navbar">
      <h2 className="logo">
  Match<span>Base</span>
  <img
    src="/images/logo.png"
    alt="MatchBase logo"
    className="brand-icon"
  />
</h2>
      <nav>
  {pages
    .filter(item => !user || (item !== 'Login' && item !== 'Register'))
.filter(item => item !== 'Admin' || user?.role === 'admin')
    .map(item => (
      <button
        key={item}
        className={`${page === item ? 'active' : ''} ${item === 'Register' ? 'register-btn' : ''}`}
        onClick={() => setPage(item)}
      >
        {item}
      </button>
    ))}

  {user && (
    <>
      <span className="nav-username">
        {user.username}
      </span>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>
    </>
  )}
</nav>
      </header>

      <main className="main-content">
        {page === 'Home' ? (
          <>
            <section className="hero">
              <div className="hero-content">
                <p className="eyebrow">
                	FOOTBALL TOURNAMENT MANAGEMENT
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
         onClick={() => setPage(user ? 'Create Tournament' : 'Login')}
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
  <img
    src="/images/football.png"
    alt="G	Local football match"
  />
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
            <section className="gallery-section">
  <h2>Football in Action</h2>
  <p>Real players. Local communities. A shared passion for football.</p>

  <div className="gallery-grid">
    {[1, 2, 3].map(number => (
      <img
        key={number}
        src={`/images/Picture${number}.jpeg`}
        alt={`Local football photo ${number}`}
        loading="lazy"
      />
    ))}
  </div>
</section>
          </>
   ) : page === 'Create Tournament' ? (
  <CreateTournament onCreate={handleCreateTournament} />
) : page === 'Dashboard' ? (
 <Dashboard
  tournament={tournament}
  setPage={setPage}
  user={user}
/>
) : page === 'Teams' ? (
  canManage ? (
    <Teams teams={teams} setTeams={setTeams} setPage={setPage} />
  ) : (
    <section className="page-content">
      <h1>Access Restricted</h1>
      <p>Only the tournament owner or an admin can manage teams.</p>

      <button
        className="primary-button"
        onClick={() => setPage('Dashboard')}
      >
        Back to Dashboard
      </button>
    </section>
  )
) : page === 'Fixtures' ? (
  <Fixtures teams={teams} tournament={tournament} />
) : page === 'Gallery' ? (
  <Gallery />
) : page === 'Register' ? (
  <Register />
) : page === 'Login' ? (
  <Login onLogin={handleLogin} />
) : page === 'Admin' ? (
  user?.role === 'admin' ? (
    <Admin token={token} />
  ) : (
    <section className="page-content">
      <h1>Access Restricted</h1>
      <p>Only administrators can access this page.</p>
    </section>
  )
) : (
  <section className="page-content">
            <h1>{page}</h1>
            <p>This page is currently under development.</p>
          </section>
        )}
      </main>

      <footer>
        MatchBase |  MatchBase | Football Tournament Management
      </footer>
    </div>
  )
}

export default App