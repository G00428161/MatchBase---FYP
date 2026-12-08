require('dotenv').config()

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const Tournament = require('./models/Tournament')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('./models/User')

async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Please log in first'
      })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decoded.id)
      .select('-password')

    if (!user) {
      return res.status(401).json({
        message: 'User not found'
      })
    }

    req.user = user
    next()

  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired session'
    })
  }
}

function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Admin access required'
    })
  }

  next()
}

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('MatchBase API is running')
})

app.post('/api/tournaments', requireAuth, async (req, res) => {
  try {
    const tournament = await Tournament.create({
      ...req.body,
      owner: req.user._id
    })

    res.status(201).json(tournament)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

app.get('/api/admin/users', requireAuth, requireAdmin, async (req, res) => {
  try {
    const users = await User.find()
      .select('username email role createdAt')

    res.json(users)
  } catch (error) {
    res.status(500).json({
      message: 'Unable to retrieve users'
    })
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

    app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body

    if (
      typeof username !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !username.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters and no more than 72 bytes'
      })
    }

    const existingUser = await User.findOne({
      $or: [
        { email: email.trim().toLowerCase() },
        { username: username.trim() }
      ]
    })

    if (existingUser) {
      return res.status(400).json({
        message: 'Username or email already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new User({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      role: 'user'
    })

    await user.save()

    res.status(201).json({
      message: 'Account created successfully'
    })

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Username or email already exists'
      })
    }

    res.status(500).json({
      message: 'Unable to create account'
    })
  }
})
    
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Please enter your email and password'
      })
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    })

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const validPassword = await bcrypt.compare(
      password, user.password
    )

    if (!validPassword) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    res.status(500).json({
      message: 'Unable to log in'
    })
  }
})
    app.get('/api/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Not logged in'
      })
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    )

    const user = await User.findById(decoded.id)
      .select('-password')

    if (!user) {
      return res.status(401).json({
        message: 'User not found'
      })
    }

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    })

  } catch (error) {
    res.status(401).json({
      message: 'Invalid or expired session'
    })
  }
})

    app.listen(5000, () => {
      console.log('MatchBase server running on port 5000')
    })
  })
  .catch(error => {
    console.log('Database connection failed:', error.message)
  })