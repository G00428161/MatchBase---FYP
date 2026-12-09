
import { useState } from 'react'

function Teams({ teams, setTeams, setPage, fixtures, setFixtures, setResults }) {
  const [teamName, setTeamName] = useState('')

  function confirmTeamChange() {
  if (fixtures.length > 0) {
    return window.confirm(
      'Changing the teams will clear existing fixtures and results. Continue?'
    )
  }

  return true
}

function addTeam(e) {
  e.preventDefault()

  const name = teamName.trim()

  if (name === '') return

  if (teams.some(team => team.toLowerCase() === name.toLowerCase())) {
    alert('This team is already registered.')
    return
  }

  if (!confirmTeamChange()) return

  setTeams([...teams, name])
  setFixtures([])
  setResults([])
  setTeamName('')
}

function removeTeam(name) {
  if (!confirmTeamChange()) return

  setTeams(teams.filter(team => team !== name))
  setFixtures([])
  setResults([])
}

  return (
    <section className="page-content teams-page">
      <h1>Team Registration</h1>
      <p>Add the teams participating in your tournament.</p>

      <div className="team-registration-card">
        <h2>Register a Team</h2>

        <form className="team-registration-form" onSubmit={addTeam}>
          <label htmlFor="teamName">Team Name</label>

          <div className="team-input-row">
            <input
              id="teamName"
              value={teamName}
              onChange={e => setTeamName(e.target.value)}
              placeholder="Enter team name"
              required
            />

            <button className="primary-button">
              + Add Team
            </button>
          </div>
        </form>
      </div>

      <div className="teams-heading">
        <h2>Registered Teams</h2>
        <span className="team-count">{teams.length} Teams</span>
      </div>

      {teams.length === 0 && (
        <p>No teams registered yet.</p>
      )}

      <div className="teams-grid">
        {teams.map(team => (
          <div className="team-card" key={team}>

            <div className="team-initials">
              {team.slice(0, 2).toUpperCase()}
            </div>

            <div className="team-details">
              <h3>{team}</h3>
              <p>Registered Team</p>
            </div>

            <button
              className="team-remove-button"
              onClick={() => removeTeam(team)}
            >
              Remove
            </button>

          </div>
        ))}
      </div>

      <div className="teams-actions">
        <button
          className="primary-button"
          disabled={teams.length < 2}
          onClick={() => setPage('Fixtures')}
        >
          Proceed to Fixtures
        </button>
      </div>
    </section>
  )
}

export default Teams
