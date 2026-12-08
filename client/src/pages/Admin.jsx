import { useState, useEffect } from 'react'

function Admin({ token }) {
  const [users, setUsers] = useState([])
  const [tournamentCount, setTournamentCount] = useState(0)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('http://localhost:5000/api/admin/users', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to access admin data')
        }

        return response.json()
      })
      .then(data => setUsers(data))
      .catch(error => setMessage(error.message))
  }, [token])

  useEffect(() => {
  fetch('http://localhost:5000/api/tournaments')
    .then(response => {
      if (!response.ok) {
        throw new Error('Unable to retrieve tournaments')
      }
      return response.json()
    })
    .then(data => setTournamentCount(data.length))
    .catch(error => setMessage(error.message))
}, [])

  return (
    <section className="page-content">
      <h1>Admin Dashboard</h1>
      <p>Manage and monitor MatchBase accounts.</p>

<div className="admin-stats">
  <div className="admin-stat-card">
    <h3>Total Users</h3>
    <h2>{users.length}</h2>
  </div>

  <div className="admin-stat-card">
    <h3>Total Tournaments</h3>
    <h2>{tournamentCount}</h2>
  </div>
</div>

      {message && <p>{message}</p>}

      <h2>Registered Users</h2>
      <div className="admin-users">

      {users.map(user => (
        <div className="feature-card" key={user._id}>
          <h3>{user.username}</h3>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
          <p>Registered: {new Date(user.createdAt).toLocaleDateString('en-IE')}</p>
        </div>
      ))}
      </div>
    </section>
  )
}

export default Admin