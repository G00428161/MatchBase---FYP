import { useState } from 'react'

function Fixtures({ teams, tournament }) {
  const [fixtures, setFixtures] = useState([])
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
    <section className="page-content">
      <h1>Automatic Fixture Generator</h1>
      <p>Generate a schedule based on your tournament settings.</p>

      <p>Registered Teams: {teams.length}</p>

      <button
        className="primary-button"
        onClick={generateFixtures}
      >
        Generate Fixtures
      </button>

      <p>{message}</p>

      {fixtures.map((match, index) => (
        <div className="feature-card" key={index}>
          <h3>{match.home} vs {match.away}</h3>
          <p>Pitch: {match.pitch}</p>
          <p>Start Time: {match.time}</p>
        </div>
      ))}
    </section>
  )
}

export default Fixtures