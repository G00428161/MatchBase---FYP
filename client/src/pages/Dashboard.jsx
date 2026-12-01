function Dashboard({ tournament, setPage }) {
  return (
    <section className="page-content">
      <h1>Tournament Dashboard</h1>

      {tournament ? (
        <div className="feature-card">
          <h2>{tournament.name}</h2>

          <p>Format: {tournament.format}</p>
          <p>Date: {tournament.date}</p>
          <p>Pitches: {tournament.pitches}</p>
          <p>Match Duration: {tournament.matchDuration} minutes</p>
          <p>Rest Time: {tournament.restTime} minutes</p>
          <p>Start Time: {tournament.startTime}</p>
          <p>End Time: {tournament.endTime}</p>

          <button
            className="primary-button"
            onClick={() => setPage('Teams')}
          >
            Register Teams
          </button>
        </div>
      ) : (
        <>
          <p>No tournament created yet.</p>

          <button
            className="primary-button"
            onClick={() => setPage('Create Tournament')}
          >
            Create Tournament
          </button>
        </>
      )}
    </section>
  )
}

export default Dashboard