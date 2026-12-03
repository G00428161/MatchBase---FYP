import { useState } from 'react'

function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://localhost:5000/api/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            username,
            email,
            password
          })
        }
      )

      const data = await response.json()
      setMessage(data.message)

      if (response.ok) {
        setUsername('')
        setEmail('')
        setPassword('')
      }
    } catch (error) {
      setMessage('Unable to connect to the server')
    }
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <h1>Create an Account</h1>
        <p>Join the MatchBase community.</p>

        <form onSubmit={handleRegister}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <button type="submit">
            Create Account
          </button>
        </form>

        {message && <p role="status">{message}</p>}
      </div>
    </section>
  )
}

export default Register