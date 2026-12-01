import { useState } from 'react'

function CreateTournament({ onCreate }) {
  const [form, setForm] = useState({
    name: '',
    format: '5-a-side',
    date: '',
    pitches: 1,
    matchDuration: 15,
    restTime: 15,
    startTime: '10:00',
    endTime: '16:00'
  })

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (form.endTime <= form.startTime) {
      alert('End time must be after start time.')
      return
    }

    onCreate({
      ...form,
      pitches: Number(form.pitches),
      matchDuration: Number(form.matchDuration),
      restTime: Number(form.restTime)
    })
  }

  return (
    <section className="page-content">
      <h1>Create Tournament</h1>
      <p>Enter your tournament details below.</p>

      <form className="tournament-form" onSubmit={handleSubmit}>
        <label>Tournament Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Football Format</label>
        <select
          name="format"
          value={form.format}
          onChange={handleChange}
        >
          <option>5-a-side</option>
          <option>7-a-side</option>
        </select>

        <label>Tournament Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label>Number of Pitches</label>
        <input
          type="number"
          name="pitches"
          min="1"
          value={form.pitches}
          onChange={handleChange}
          required
        />

        <label>Match Duration (minutes)</label>
        <input
          type="number"
          name="matchDuration"
          min="1"
          value={form.matchDuration}
          onChange={handleChange}
          required
        />

        <label>Minimum Rest Time (minutes)</label>
        <input
          type="number"
          name="restTime"
          min="0"
          value={form.restTime}
          onChange={handleChange}
          required
        />

        <label>Start Time</label>
        <input
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          required
        />

        <label>End Time</label>
        <input
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit" className="primary-button">
          Create Tournament
        </button>
      </form>
    </section>
  )
}

export default CreateTournament