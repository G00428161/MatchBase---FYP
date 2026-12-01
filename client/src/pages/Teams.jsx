import { useState } from 'react'

function Teams({ teams, setTeams, setPage }) {
  const [teamName, setTeamName] = useState('')

  function addTeam(e) {
    e.preventDefault()

    const name = teamName.trim()

    if (name === '') return

    if (teams.some(team => team.toLowerCase() === name.toLowerCase())) {
      alert('This team is already registered.')
      return
    }

    setTeams([...teams, name])
    setTeamName('')
  }

  function removeTeam(name) {
    setTeams(teams.filter(team => team !== name))
  }

  return (
    <section className="page-content">
      <h1>Team Registration</h1>
      <p>Add the teams participating in your tournament.</p>

      <form className="tournament-form" onSubmit={addTeam}>
        <label>Team Name</label>

        <input
          value={teamName}
          onChange={e => setTeamName(e.target.value)}
          placeholder="Enter team name"
          required
        />

        <button className="primary-button">
          Add Team
        </button>
      </form>

      <h2>Registered Teams ({teams.length})</h2>

      {teams.map(team => (
        <div className="feature-card" key={team}>
          <h3>{team}</h3>

          <button
            className="secondary-button"
            onClick={() => removeTeam(team)}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        className="primary-button"
        disabled={teams.length < 2}
        onClick={() => setPage('Fixtures')}
      >
        Proceed to Fixtures
      </button>
    </section>
  )
}

export default Teams