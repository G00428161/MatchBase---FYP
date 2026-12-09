function LeagueTable({ teams, fixtures, results }) {

  const standings = teams.map(team => ({
    name: team,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    points: 0
  }))

  fixtures.forEach((match, index) => {
    const result = results[index]

    if (!result) return

    const home = standings.find(team => team.name === match.home)
    const away = standings.find(team => team.name === match.away)

    if (!home || !away) return

    home.played++
    away.played++

    home.gf += result.homeGoals
    home.ga += result.awayGoals

    away.gf += result.awayGoals
    away.ga += result.homeGoals

    if (result.homeGoals > result.awayGoals) {
      home.won++
      away.lost++
      home.points += 3
    } else if (result.awayGoals > result.homeGoals) {
      away.won++
      home.lost++
      away.points += 3
    } else {
      home.drawn++
      away.drawn++
      home.points++
      away.points++
    }
  })

  standings.forEach(team => {
    team.gd = team.gf - team.ga
  })

  standings.sort((a, b) =>
    b.points - a.points ||
    b.gd - a.gd ||
    b.gf - a.gf
  )

  return (
    <section className="page-content league-page">
      <h1>League Table</h1>
      <p>Automatically updated tournament standings.</p>

      {teams.length === 0 ? (
        <p>Register teams to view the league table.</p>
      ) : (
        <div className="league-table-wrapper">
          <table className="league-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Team</th>
                <th>P</th>
                <th>W</th>
                <th>D</th>
                <th>L</th>
                <th>GF</th>
                <th>GA</th>
                <th>GD</th>
                <th>Pts</th>
              </tr>
            </thead>

            <tbody>
              {standings.map((team, index) => (
                <tr key={team.name}>
                  <td>{index + 1}</td>
                  <td>{team.name}</td>
                  <td>{team.played}</td>
                  <td>{team.won}</td>
                  <td>{team.drawn}</td>
                  <td>{team.lost}</td>
                  <td>{team.gf}</td>
                  <td>{team.ga}</td>
                  <td>{team.gd > 0 ? '+' : ''}{team.gd}</td>
                  <td>{team.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default LeagueTable