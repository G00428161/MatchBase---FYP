
function Dashboard({ tournament, setPage, user }) {
  const canManage = user && tournament &&
    (user.role === 'admin' || tournament.owner === user.id)

  return (
    <section className="page-content tournament-dashboard">
      <div className="dashboard-heading">
        <div>
          <h1>Tournament Dashboard</h1>
          <p>Manage your tournament from one place.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setPage(user ? 'Create Tournament' : 'Login')}
        >
          + Create Tournament
        </button>
      </div>

      {tournament ? (
        <div className="tournament-overview">

          <div className="tournament-banner">
            <span>TOURNAMENT OVERVIEW</span>
            <h2>{tournament.name}</h2>
            <p>{tournament.format} | {tournament.date}</p>
          </div>

          <div className="tournament-stats">

            <div className="tournament-stat">
              <p>Football Pitches</p>
              <h3>{tournament.pitches}</h3>
            </div>

            <div className="tournament-stat">
              <p>Match Duration</p>
              <h3>{tournament.matchDuration} min</h3>
            </div>

            <div className="tournament-stat">
              <p>Rest Period</p>
              <h3>{tournament.restTime} min</h3>
            </div>

            <div className="tournament-stat">
              <p>Tournament Schedule</p>
              <h3>{tournament.startTime} - {tournament.endTime}</h3>
            </div>

          </div>

          <div className="tournament-actions">
            {canManage && (
              <button
                className="primary-button"
                onClick={() => setPage('Teams')}
              >
                Register Teams
              </button>
            )}

            <button
              className="primary-button"
              onClick={() => setPage('Fixtures')}
            >
              View Fixtures
            </button>
          </div>

        </div>
      ) : (
        <p>No tournament created yet.</p>
      )}
    </section>
  )
}

export default Dashboard
