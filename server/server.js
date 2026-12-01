require('dotenv').config()

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const Tournament = require('./models/Tournament')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('MatchBase API is running')
})

app.post('/api/tournaments', async (req, res) => {
  try {
    const tournament = await Tournament.create(req.body)
    res.status(201).json(tournament)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

app.get('/api/tournaments', async (req, res) => {
  try {
    const tournaments = await Tournament.find()
    res.json(tournaments)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

mongoose.connect(process.env.MONGO_URI, {
  dbName: 'matchbase'
})
  .then(() => {
    console.log('Connected to MatchBase MongoDB')

    app.listen(5000, () => {
      console.log('MatchBase server running on port 5000')
    })
  })
  .catch(error => {
    console.log('Database connection failed:', error.message)
  })