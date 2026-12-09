import { useState } from 'react'

function Fixtures({ teams, tournament, fixtures, setFixtures, setResults, canManage }) {
  const [message, setMessage] = useState('')

  function toMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number)
    return hours * 60 + minutes
  }

  function formatTime(time) {
    const hours = Math.floor(time / 60)
    const minutes = time % 60

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
  }

  function generateFixtures() {
    if (!canManage) {
  setMessage('Only the tournament owner or an admin can generate fixtures.')
  return
}

if (fixtures.length > 0) {
  const confirmed = window.confirm(
    'Generating new fixtures will clear existing match results. Continue?'
  )

  if (!confirmed) return
}

setResults([])
    setFixtures([])
    setMessage('')

    if (!tournament || teams.length < 2) {
      setMessage('Create a tournament and register at least two teams.')
      return
    }

    const matches = []
    const schedule = []
    const teamAvailable = {}

    const start = toMinutes(tournament.startTime)
    const end = toMinutes(tournament.endTime)
    const duration = tournament.matchDuration
    const rest = tournament.restTime

    for (let i = 0; i < teams.length; i++) {
      for (let j = i + 1; j < teams.length; j++) {
        matches.push({
          home: teams[i],
          away: teams[j]
        })
      }
    }

    let time = start

    while (matches.length > 0 && time + duration <= end) {
      for (let pitch = 1; pitch <= tournament.pitches; pitch++) {
        const index = matches.findIndex(match =>
          (teamAvailable[match.home] ?? start) <= time &&
          (teamAvailable[match.away] ?? start) <= time
        )

        if (index === -1) continue

        const match = matches.splice(index, 1)[0]

        schedule.push({
          ...match,
          pitch,
          time: formatTime(time)
        })

        teamAvailable[match.home] = time + duration + rest
        teamAvailable[match.away] = time + duration + rest
      }

      time += duration
    }

    if (matches.length > 0) {
      setMessage('Not enough time to schedule all matches using this schedule.')
      return
    }

    setFixtures(schedule)
    setMessage('Fixtures generated successfully.')
  }


  return (
    <section className="page-content fixtures-page">
      <h1>Automatic Fixture Generator</h1>
      <p>Generate a schedule based on your tournament settings.</p>

      <div className="fixture-generator-card">
        <div>
          <h2>Generate Match Schedule</h2>
          <p>Registered Teams: {teams.length}</p>
        </div>

        <button
          className="primary-button"
          onClick={generateFixtures}
        >
          Generate Fixtures
        </button>
      </div>

      {message && (
        <p className="fixture-message" role="status">
          {message}
        </p>
      )}

      {fixtures.length > 0 && (
        <div className="fixtures-heading">
          <h2>Generated Fixtures</h2>
          <span className="team-count">
            {fixtures.length} Matches
          </span>
        </div>
      )}

      <div className="fixtures-grid">
        {fixtures.map((match, index) => (
          <div className="match-card" key={index}>

            <div className="match-card-header">
              <span>Match {index + 1}</span>
              <span>Pitch {match.pitch}</span>
            </div>

            <div className="match-teams">

              <div className="match-team">
                <div className="team-initials">
                  {match.home.slice(0, 2).toUpperCase()}
                </div>
                <h3>{match.home}</h3>
              </div>

              <div className="match-centre">
                <h2>VS</h2>
                <p>{match.time}</p>
              </div>

              <div className="match-team">
                <div className="team-initials">
                  {match.away.slice(0, 2).toUpperCase()}
                </div>
                <h3>{match.away}</h3>
              </div>

            </div>

            <div className="match-card-footer">
              Scheduled Match
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}

export default Fixtures
