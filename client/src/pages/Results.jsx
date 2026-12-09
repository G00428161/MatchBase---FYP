function Results({ fixtures, results, setResults, canManage }) {

  function saveResult(index, homeGoals, awayGoals) {
    if (!canManage) return

    const updatedResults = [...results]

    updatedResults[index] = {
      homeGoals: Number(homeGoals),
      awayGoals: Number(awayGoals)
    }

    setResults(updatedResults)
  }

  return (
    <section className="page-content results-page">

      <h1>Match Results</h1>
      <p>View and record tournament match scores.</p>

      {fixtures.length === 0 && (
        <p>Generate fixtures before recording results.</p>
      )}

      <div className="results-grid">

        {fixtures.map((match, index) => {
          const result = results[index]

          return (
            <div className="result-card" key={index}>

              <div className="result-header">
                <span>Match {index + 1}</span>
                <span>Pitch {match.pitch} | {match.time}</span>
              </div>

              <form onSubmit={(event) => {
                event.preventDefault()

                const data = new FormData(event.currentTarget)

                saveResult(
                  index,
                  data.get('homeGoals'),
                  data.get('awayGoals')
                )
              }}>

                <div className="result-score">

                  <div className="result-team">
                    <h3>{match.home}</h3>
                    <input
                      type="number"
                      name="homeGoals"
                      aria-label={`${match.home} goals`}
                      min="0"
                      step="1"
                      defaultValue={result?.homeGoals ?? ''}
                      disabled={!canManage}
                      required
                    />
                  </div>

                  <strong>VS</strong>

                  <div className="result-team">
                    <h3>{match.away}</h3>
                    <input
                      type="number"
                      name="awayGoals"
                      aria-label={`${match.away} goals`}
                      min="0"
                      step="1"
                      defaultValue={result?.awayGoals ?? ''}
                      disabled={!canManage}
                      required
                    />
                  </div>

                </div>

                {canManage && (
                  <button type="submit" className="primary-btn">
                    {result ? 'Update Result' : 'Save Result'}
                  </button>
                )}

              </form>

              <div className="result-status">
                {result
                  ? result.homeGoals === result.awayGoals
                    ? 'Full Time - Draw'
                    : `Full Time - ${
                        result.homeGoals > result.awayGoals
                          ? match.home
                          : match.away
                      } win`
                  : 'Awaiting Result'}
              </div>

            </div>
          )
        })}

      </div>
    </section>
  )
}

export default Results