const mongoose = require('mongoose')

const tournamentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  format: { type: String, required: true },
  date: { type: String, required: true },
  pitches: { type: Number, required: true },
  matchDuration: { type: Number, required: true },
  restTime: { type: Number, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
})

module.exports = mongoose.model('Tournament', tournamentSchema)